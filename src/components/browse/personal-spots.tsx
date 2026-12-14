"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { useState, useSyncExternalStore } from "react";

const key = "wwh.saved.v1";
function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener(key, refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener(key, refresh);
  };
}
function snapshot() {
  try { return localStorage.getItem(key) ?? "[]"; } catch { return ""; }
}
function savedSlugs(raw: string) {
  try {
    const data: unknown = JSON.parse(raw);
    if (Array.isArray(data)) return new Set<string>(data.filter(item => typeof item === "string"));
  } catch { /* Missing browser storage is handled in the UI. */ }
  return new Set<string>();
}
function useSaved() {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}

export function SaveSpot({ slug, inList = false, cardName }: { slug: string; inList?: boolean; cardName?: string }) {
  const raw = useSaved();
  const [failed, setFailed] = useState(false);
  const saved = savedSlugs(raw ?? "[]").has(slug);
  function toggle() {
    try {
      const current = savedSlugs(snapshot());
      if (current.has(slug)) current.delete(slug);
      else current.add(slug);
      localStorage.setItem(key, JSON.stringify([...current]));
      window.dispatchEvent(new Event(key));
      setFailed(false);
    } catch { setFailed(true); }
  }
  if (cardName) return <>
    <button type="button" className="spot-bookmark" aria-label={`Save ${cardName}`} aria-pressed={saved}
      disabled={raw === null} onClick={toggle} title={saved ? "Remove from saved" : "Save spot"}>
      <Icon name="bookmark" />
    </button>
    {failed && <p role="alert">Couldn’t save this spot in this browser.</p>}
  </>;
  return <div className="discovery-links">
    <button className="place-action" type="button" disabled={raw === null} aria-pressed={saved} onClick={toggle}>{saved ? "Remove from saved" : "Save spot"}</button>
    {!inList && <Link href="/saved">Saved spots</Link>}
    {failed && <span role="alert">Couldn’t update this browser’s saved spots.</span>}
  </div>;
}

type Spot = { slug: string; name: string; parish: string };
export function SavedSpots({ places }: { places: Spot[] }) {
  const raw = useSaved();
  if (raw === null) return <p>Loading saved spots…</p>;
  if (!raw) return <p role="alert">Browser storage is unavailable.</p>;
  const bySlug = new Map(places.map(place => [place.slug, place]));
  const saved = Array.from(savedSlugs(raw)).reverse();
  if (!saved.length) return <p>Choose “Save spot” on a listing to start your shortlist.</p>;
  return <ul className="personal-list">{saved.map(slug => {
    const spot = bySlug.get(slug);
    return <li key={slug}>
      {spot ? <Link href={`/places/${spot.slug}`}>{spot.name} · {spot.parish}</Link> : <span>Listing unavailable</span>}
      <SaveSpot slug={slug} inList />
    </li>;
  })}</ul>;
}

type Pin = Spot & { lat: number; lng: number };
export function distanceKm(latitude: number, longitude: number, pin: Pick<Pin, "lat" | "lng">) {
  const rad = Math.PI / 180;
  const a = Math.sin((pin.lat - latitude) * rad / 2) ** 2
    + Math.cos(latitude * rad) * Math.cos(pin.lat * rad) * Math.sin((pin.lng - longitude) * rad / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(a)));
}

export function NearbySpots({ places }: { places: Pin[] }) {
  const [results, setResults] = useState<(Pin & { km: number })[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "ready">("idle");
  function locate() {
    setResults([]);
    setStatus("loading");
    const fail = () => setStatus("error");
    if (!navigator.geolocation) return fail();
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setResults(places.map(place => ({ ...place, km: distanceKm(coords.latitude, coords.longitude, place) }))
        .sort((a, b) => a.km - b.km).slice(0, 20));
      setStatus("ready");
    }, fail, { timeout: 10000, maximumAge: 60000 });
  }
  if (!places.length) return <p>No spots have map coordinates yet.</p>;
  return <>
    <button className="btn btn-primary" type="button" disabled={status === "loading"} onClick={locate}>
      {status === "loading" ? "Finding nearby spots…" : "Use my location"}
    </button>
    <p role="status">{status === "error" ? "Location unavailable. Allow location access or browse by parish." :
      status === "ready" ? `Showing the closest ${results.length} mapped spots by straight-line distance.` : ""}</p>
    <ol className="personal-list">{results.map(place => <li key={place.slug}>
      <Link href={`/places/${place.slug}`}>{place.name} · {place.parish}</Link>
      <span>{place.km.toFixed(1)} km</span>
    </li>)}</ol>
  </>;
}

"use client";

import Link from "next/link";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import type { MapPlace } from "./map-view-wrapper";

const icon = L.icon({
  iconUrl: "/leaflet/marker-icon.png",
  iconRetinaUrl: "/leaflet/marker-icon-2x.png",
  shadowUrl: "/leaflet/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

type MapViewProps = {
  places: MapPlace[];
};

export default function MapView({ places }: MapViewProps) {
  const pins = places.filter((place): place is MapPlace & { lat: number; lng: number } =>
    Number.isFinite(place.lat) && Number.isFinite(place.lng));
  if (!pins.length) return <p role="status">No map coordinates for this page. See the listings below.</p>;
  const points = pins.map(({ lat, lng }): [number, number] => [lat, lng]);

  return (
    <div style={{ height: "clamp(310px, 55svh, 600px)", width: "100%", borderRadius: "12px", overflow: "hidden", zIndex: 0, border: "1px solid var(--border)", boxShadow: "var(--shadow)" }}>
      <MapContainer key={JSON.stringify(points)} bounds={points} boundsOptions={{ padding: [45, 50], maxZoom: 15 }} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {pins.map((place) => {
          return (
            <Marker key={place.slug} position={[place.lat, place.lng]} alt={place.name} icon={icon}>
              <Popup className="custom-popup" maxWidth={260}>
                <Link href={`/places/${place.slug}`}>{place.name}</Link>
                <p>{place.area || place.parish}</p>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

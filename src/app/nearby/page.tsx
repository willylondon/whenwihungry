import Link from "next/link";
import { NearbySpots } from "@/components/browse/personal-spots";
import { getAllApprovedPlaces } from "@/lib/community";

export const metadata = { title: "Food spots near me", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function NearbyPage() {
  const places = await getAllApprovedPlaces();
  return <section className="section container prose-page">
    <h1>Food spots near me</h1>
    <p>Your browser calculates distances on this device. We don’t store your location.</p>
    <NearbySpots places={places.flatMap(({ slug, name, parish, lat, lng }) =>
      lat == null || lng == null ? [] : [{ slug, name, parish, lat, lng }])} />
    <Link href="/browse">Browse by parish instead</Link>
  </section>;
}

import Link from "next/link";
import { SavedSpots } from "@/components/browse/personal-spots";
import { getAllApprovedPlaces } from "@/lib/community";

export const metadata = { title: "Saved spots", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function SavedPage() {
  const places = await getAllApprovedPlaces();
  return <section className="section container prose-page">
    <h1>Saved spots</h1>
    <p>Your shortlist stays in this browser on this device.</p>
    <SavedSpots places={places.map(({ slug, name, parish }) => ({ slug, name, parish }))} />
    <Link href="/browse">Browse food spots</Link>
  </section>;
}

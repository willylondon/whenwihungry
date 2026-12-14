import { Icon } from "@/components/ui/icon";
import Link from "next/link";
import type { PlaceV2 } from "@/lib/community";
import { getAllParishNames, getParishDisplayName, isPlaceSafeForParishPage } from "@/lib/location-validation";

export function ParishLinks({ places }: { places: PlaceV2[] }) {
  const parishes = getAllParishNames().map(parish => {
    const inParish = places.filter(place => isPlaceSafeForParishPage(place, parish));
    return {
      parish,
      name: parish === "kingston" ? "Greater Kingston" : getParishDisplayName(parish),
      count: inParish.length
    };
  }).filter(parish => parish.count > 0).sort((a, b) => b.count - a.count);

  return <section className="section container" id="parishes" aria-labelledby="parish-heading">
    <div className="section-heading"><div>
      <h2 id="parish-heading">Explore by parish</h2>
      <p>{parishes.length ? "Greater Kingston includes Kingston and St. Andrew." : "Parish listings are temporarily unavailable."}</p>
    </div></div>
    <nav aria-label="Restaurants by parish" className="parish-index">
      {parishes.map(({ parish, name, count }) => <Link key={parish} href={`/restaurants/${parish.replace(/ /g, "-")}`}>
        <strong>{name}</strong><span>{count} {count === 1 ? "spot" : "spots"}</span><Icon name="arrow-right-up" />
      </Link>)}
    </nav>
  </section>;
}

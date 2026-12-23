import Link from "next/link";
import { editorialGuides, guideHref } from "@/data/guides";
import type { CravingSlug } from "@/lib/cravings";

type GuideTopic = { parishSlug: string } | { craving: CravingSlug } | { placeSlug: string };

export function RelatedGuides(topic: GuideTopic) {
  const guides = editorialGuides.filter(guide => {
    if ("parishSlug" in topic) return guide.parishSlug === topic.parishSlug;
    if (guide.kind === "comparison") {
      return "placeSlug" in topic && guide.reviews.some(review => "placeSlug" in review && review.placeSlug === topic.placeSlug);
    }
    if ("craving" in topic) return guide.craving === topic.craving;
    return guide.stops.some(stop => stop.placeSlug === topic.placeSlug);
  });

  if (!guides.length) return null;

  return (
    <aside className="location-intro" aria-label="Related guides">
      <ul>
        {guides.map(guide => <li key={guide.slug}><Link href={guideHref(guide.slug)}>{guide.title}</Link></li>)}
      </ul>
    </aside>
  );
}

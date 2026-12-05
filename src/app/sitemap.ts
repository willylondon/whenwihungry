import { editorialGuides, guideHref } from "@/data/guides";
import { cravingHref, cravingSlugForCategory } from "@/lib/cravings";
import { writtenReviews } from "@/data/reviews";
import type { MetadataRoute } from "next";
import { getAllApprovedPlaces } from "@/lib/community";
import { categories, getFilteredPlaces } from "@/lib/places";
import { getAllParishNames, isPlaceSafeForParishPage } from "@/lib/location-validation";
import { isIndexablePlace } from "@/lib/place-status";
import { siteUrl } from "@/lib/site-url";

// Runtime generation avoids freezing an outage or a partial catalog into the build.
// Fetch failures intentionally propagate as 5xx rather than publishing an empty sitemap.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const places = await getAllApprovedPlaces();
  return [
    ...writtenReviews.map(review => ({ url: siteUrl(review.path), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...editorialGuides.map(guide => ({ url: siteUrl(guideHref(guide.slug)), changeFrequency: "monthly" as const })),
    { url: siteUrl(), changeFrequency: "weekly", priority: 1 },
    ...["/browse", "/reviews", "/about"].map(path => ({ url: siteUrl(path), changeFrequency: "weekly" as const, priority: 0.9 })),
    ...categories.flatMap(category => {
      const slug = cravingSlugForCategory(category);
      return slug && getFilteredPlaces({ category }, places).length > 0
        ? [{ url: siteUrl(cravingHref(slug)), changeFrequency: "weekly" as const, priority: 0.8 }]
        : [];
    }),
    ...getAllParishNames().filter(parish => places.some(place => isPlaceSafeForParishPage(place, parish))).map(parish => ({ url: siteUrl(`/restaurants/${parish.replace(/ /g, "-")}`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...places.filter(isIndexablePlace).map(place => ({ url: siteUrl(`/places/${place.slug}`), changeFrequency: "monthly" as const, priority: 0.8 }))
  ];
}

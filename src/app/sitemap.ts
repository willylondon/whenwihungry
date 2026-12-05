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
    { url: siteUrl(), changeFrequency: "weekly", priority: 1 },
    ...["/browse", "/reviews", "/about"].map(path => ({ url: siteUrl(path), changeFrequency: "weekly" as const, priority: 0.9 })),
    ...categories
      .filter(category => getFilteredPlaces({ category }, places).length > 0)
      .map(category => ({
        url: siteUrl(`/cravings/${category.trim().toLowerCase().replace(/\s+/g, "-")}`),
        changeFrequency: "weekly" as const,
        priority: 0.8
      })),
    ...getAllParishNames().filter(parish => places.some(place => isPlaceSafeForParishPage(place, parish))).map(parish => ({ url: siteUrl(`/restaurants/${parish.replace(/ /g, "-")}`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...places.filter(isIndexablePlace).map(place => ({ url: siteUrl(`/places/${place.slug}`), changeFrequency: "monthly" as const, priority: 0.8 }))
  ];
}

import { noaBakehouseReview } from "@/data/reviews/noa-bakehouse";
import { devonHouseReview } from "@/data/reviews/devon-house-brunch";
import { rokReview } from "@/data/reviews/rok-hotel";
import type { CravingSlug } from "@/lib/cravings";

export const breakfastGuide = {
  slug: "kingston-breakfast-vs-brunch",
  title: "NOA or Devon House? What J$3,850 more buys you",
  seoTitle: "Kingston breakfast vs brunch | NOA Bakehouse and Devon House",
  capsule: "J$4,900 for breakfast at NOA Bakehouse. J$8,750 per adult for Sunday brunch at Devon House. I gave them both 7/10. So when would I spend the difference?",
  parishSlug: "kingston",
  published: "2026-12-23",
  kind: "comparison",
  reviews: [noaBakehouseReview, devonHouseReview]
} as const;

export type EditorialGuide = typeof breakfastGuide | {
  kind?: "directory";
  slug: string;
  title: string;
  capsule: string;
  parishSlug: string;
  craving: CravingSlug;
  stops: readonly {
    placeSlug: string;
    name: string;
    note: string;
    reviewPath?: string;
  }[];
  sections: readonly { heading: string; paragraphs: readonly string[] }[];
};

export const editorialGuides: readonly EditorialGuide[] = [
  breakfastGuide,
  {
    slug: "special-occasion-dining-downtown-kingston",
    title: "Planning a special-occasion meal in Downtown Kingston",
    capsule: "For a special-occasion meal in Downtown Kingston, start with our first-hand look at ROK Hotel Kingston on King Street. Our review follows a birthday lunch and a complimentary return visit. Use the place profile for directions, then compare Kingston listings and date-night spots when you want more options.",
    parishSlug: rokReview.parishSlug,
    craving: rokReview.primaryCraving,
    stops: [
      {
        placeSlug: rokReview.placeSlug,
        name: rokReview.restaurant,
        note: "Our return meal included garlic cheese bread, pumpkin bisque, crab cakes and salmon with peri-peri sauce. The hotel invited us back after the first visit and covered the return meal.",
        reviewPath: rokReview.path
      }
    ],
    sections: [
      {
        heading: "Before you book",
        paragraphs: [
          "Ask the restaurant which menu is being served for your date and how it handles groups. Our birthday lunch and hosted return were two different visits. Read both parts of the review to see the differences in service and what we were offered on the return.",
          "For a celebration, confirm your table time and any dietary needs with the restaurant. Use the Kingston directory to compare locations if guests will be meeting you from different parts of the city."
        ]
      }
    ]
  }
];

export function guideHref(slug: string) {
  return `/guides/${slug}`;
}

export function getEditorialGuide(slug: string) {
  return editorialGuides.find(guide => guide.slug === slug);
}

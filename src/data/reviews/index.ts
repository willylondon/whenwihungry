import { noaBakehouseReview } from "./noa-bakehouse";
import { devonHouseReview } from "./devon-house-brunch";
import { dreamCatcherReview } from "./dream-catcher-falmouth";
import { rokReview } from "./rok-hotel";
import type { ReviewVerdict, WrittenReview } from "./types";

export type { ReviewBlock, ReviewPhoto, ReviewVerdict, WrittenReview } from "./types";

/**
 * Every published written review, newest first. Adding a review = add its data
 * file here plus its story page; the hub, homepage and sitemap pick it up.
 */
export const writtenReviews: readonly WrittenReview[] = [noaBakehouseReview, devonHouseReview, dreamCatcherReview, rokReview]
  .slice()
  .sort((a, b) => b.published.localeCompare(a.published));

export function getWrittenReview(slug: string): WrittenReview | undefined {
  return writtenReviews.find(review => review.slug === slug);
}

/** The written review for a directory listing, if we've published one. */
export function getWrittenReviewForPlace(slug: string | undefined): WrittenReview | undefined {
  return slug ? writtenReviews.find(review => review.placeSlug === slug) : undefined;
}

export const latestWrittenReview: WrittenReview | undefined = writtenReviews[0];

export const TIKTOK_PROFILE_URL = "https://www.tiktok.com/@whenwihungry";

export function formatReviewDate(value: string) {
  return new Intl.DateTimeFormat("en-JM", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

export const VERDICT_LABELS: Record<ReviewVerdict, { label: string }> = {
  RUN_GO_GET_IT: { label: "Run Go Get It" },
  WORTH_IT: { label: "Worth It" },
  MID: { label: "Mid" },
  SAVE_YOUR_MONEY: { label: "Save Your Money" }
};

/** Also find reviews for restaurants without a directory entry. */
export function searchWrittenReviews(query: string) {
  const words = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const terms = words(query);
  if (!terms.some(term => term.length >= 3)) return [];
  return writtenReviews.filter(review => {
    const name = words([review.restaurant, review.area, review.slug].join(" "));
    return terms.every(term => name.includes(term));
  });
}

import Image from "next/image";
import Link from "next/link";
import { breakfastGuide, guideHref } from "@/data/guides";
import { writtenReviews, type WrittenReview } from "@/data/reviews";
import { StoryLink } from "./article-tools";
import styles from "./food-story.module.css";

type Props = {
  heading?: string;
  parish?: string;
  exclude?: string;
  reviews?: readonly WrittenReview[];
  source?: "search" | "directory" | "read-next" | "comparison";
};

// Preserve publication order within the local and national groups.
export function ReviewLinks({ heading, parish, exclude, reviews, source = "directory" }: Props) {
  const local = parish === "st-andrew" ? "kingston" : parish;
  const other = writtenReviews.filter(item => item.slug !== exclude);
  const stories = reviews ?? other.sort((a, b) => Number(b.parishSlug === local) - Number(a.parishSlug === local)).slice(0, 2);
  if (!stories.length) return null;
  const label = heading ?? (parish && stories.some(item => item.parishSlug === local) ? "Related food reviews" : "Latest food reviews");
  return <section className={styles.links} aria-label={label}>
    <div className={styles.linksHead}>
      <h2>{label}</h2>
      <Link href="/reviews">All reviews <span aria-hidden="true">→</span></Link>
    </div>
    <div className={styles.stories}>
      {stories.map(item => <StoryLink key={item.slug} source={source} href={item.path} className={styles.storyLink}>
        <Image src={item.hero} alt="" width={124} height={124} sizes="112px" />
        <span><small>{item.restaurant}{item.hosted ? " · Hosted return" : ""}</small>
          <strong>{item.title}</strong></span>
      </StoryLink>)}
    </div>
  </section>;
}

export function LatestReviewLinks() {
  return <nav className={styles.topReviews} aria-label="Latest food reviews">
    <Link href="/reviews">Latest food reviews <span aria-hidden="true">→</span></Link>
    {writtenReviews.slice(0, 2).map(review =>
      <StoryLink key={review.slug} source="directory" href={review.path}>{review.restaurant}</StoryLink>
    )}
  </nav>;
}

export function CompareLink() {
  return <StoryLink href={guideHref(breakfastGuide.slug)} source="guide" className={styles.compareLink}>
    <span className={styles.thumbs}>{breakfastGuide.reviews.map(review =>
      <Image key={review.slug} src={review.hero} alt="" width={96} height={96} sizes="96px" />
    )}</span>
    <span><small>Compare the bills · Kingston</small><strong>{breakfastGuide.title}</strong></span>
    <span aria-hidden="true">→</span>
  </StoryLink>;
}

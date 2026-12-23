import Image from "next/image";
import { StoryLink } from "./article-tools";
import { formatReviewDate, type WrittenReview } from "@/data/reviews";
import { VerdictBadge } from "@/components/ui/verdict-badge";
import styles from "./food-story.module.css";

/** Large editorial feature for one written review. */
export function ReviewFeature({ review, kicker, headingLevel = 2, eager = false }: { review: WrittenReview; kicker: string; eager?: boolean; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  const titleId = `review-feature-${review.slug}`;
  return <section className={styles.feature} aria-labelledby={titleId}>
    <StoryLink source="feature" href={review.path} className={styles.featureImage} tabIndex={-1} aria-hidden="true">
      <Image src={review.hero} alt="" fill loading={eager ? "eager" : "lazy"} sizes="(max-width: 760px) 100vw, 690px" />
    </StoryLink>
    <div className={styles.featureCopy}>
      <p className={styles.kicker}>{kicker} · {review.restaurant}</p>
      <Heading id={titleId}><StoryLink source="feature" href={review.path} className={styles.featureTitleLink}>{review.title}</StoryLink></Heading>
      <p>{review.teaser}</p>
      <VerdictBadge verdict={review.verdict} />
      <ReviewScores review={review} />
      <p className={styles.featureDisclosure}>Visited {formatReviewDate(review.visited)}.{review.hosted && review.disclosureShort ? ` ${review.disclosureShort}.` : ""}</p>
      {review.shortReview && <details className={styles.details}>
        <summary>Read the short review</summary>
        {review.disclosure && <p><strong>{review.disclosure}</strong></p>}
        {review.shortReview.map(text => <p key={text}>{text}</p>)}
      </details>}
      <StoryLink source="feature" href={review.path} className={styles.readLink}>Read the full review</StoryLink>
    </div>
  </section>;
}

/** Compact card for review grids. */
export function ReviewCard({ review }: { review: WrittenReview }) {
  return <article className={styles.card}>
    <StoryLink source="reviews" href={review.path} className={styles.cardLink}>
      <div className={styles.cardImage}><Image src={review.hero} alt={review.heroAlt} fill sizes="(max-width: 760px) 100vw, 380px" /></div>
      <div className={styles.cardBody}>
        <p className={styles.kicker}>{review.restaurant}, {review.area}</p>
        <h3>{review.title}</h3>
        <VerdictBadge verdict={review.verdict} size="sm" />
        <p>Visited {formatReviewDate(review.visited)}{review.hosted ? ", hosted visit" : ""}</p>
      </div>
    </StoryLink>
  </article>;
}

function ReviewScores({ review }: { review: WrittenReview }) {
  if (!review.scores.length) return null;
  return <dl className={styles.featureScores}>
    {review.scores.map(score => <div key={score.label}><dt>{score.label}</dt><dd>{score.value}</dd></div>)}
  </dl>;
}

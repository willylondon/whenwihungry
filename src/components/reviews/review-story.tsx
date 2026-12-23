import { ArticleTools } from "./article-tools";
import { CompareLink, ReviewLinks } from "./review-links";
import { breakfastGuide } from "@/data/guides";
import Image from "next/image";
import Link from "next/link";
import { formatReviewDate, type ReviewBlock, type ReviewPhoto, type WrittenReview } from "@/data/reviews";
import { getParishDisplayName } from "@/lib/location-validation";
import { cravingHref, getCravingCategory } from "@/lib/cravings";
import { RelatedGuides } from "@/components/guides/related-guides";
import styles from "./food-story.module.css";
import { VerdictBadge } from "@/components/ui/verdict-badge";

/** The shared layout for every written review. */
export function ReviewStory({ review }: { review: WrittenReview }) {
  const craving = review.primaryCraving;
  const cravingName = craving && getCravingCategory(craving);

  return <article className={styles.story}>
    <div className={styles.shell}>
      <header className={styles.header}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/reviews">Reviews</Link><span aria-hidden="true">/</span><span>{review.restaurant}</span></nav>
        <p className={styles.kicker}>{review.restaurant} · {review.readingMinutes} minute read</p>
        <h1>{review.title}</h1>
        <p className={styles.dek}>{review.dek}</p>
        <p className={styles.byline}>Words &amp; photographs by WhenWiHungry<br />Visited <time dateTime={review.visited}>{formatReviewDate(review.visited)}</time> · Published <time dateTime={review.published}>{formatReviewDate(review.published)}</time></p>
      </header>
      <figure className={styles.hero}><Image src={review.hero} alt={review.heroAlt} fill preload sizes="(max-width: 1180px) 100vw, 1180px" /></figure>
      <p className={styles.caption}>{review.heroCaption}</p>
      <div className={styles.introGrid}>
        <div className={styles.prose}>
          {review.disclosure && <aside className={styles.note} aria-label="Review disclosure"><strong>Before we dig in.</strong> {review.disclosure}</aside>}
          {review.body.map((block, index) => <Block key={index} block={block} />)}
          <div className={styles.closing}>
            <p className={styles.kicker}>The WhenWiHungry verdict</p>
            <div className={styles.verdict}><VerdictBadge verdict={review.verdict} size="lg" /></div>
            <h2>{review.closing.heading}</h2>
            {review.closing.paragraphs.map((text, index) => <p key={index}>{index === 0 && review.closing.scoresLine && <><strong>{review.closing.scoresLine}</strong> </>}{text}</p>)}
          </div>
          <ArticleTools path={review.path} name={review.title} />
          {review.video && <section className={styles.film}>
            <h2>{review.video.title}</h2>
            <p>{review.video.caption}</p>
            <video controls playsInline preload="none" width={720} height={1280} aria-label={review.video.title} poster={review.video.poster} src={review.video.src}>
              <track kind="captions" src={review.video.captions} srcLang="en" label="English" />
              <a href={review.video.src}>Open the review video</a>
            </video>
          </section>}
          {review.sources && <details className={styles.details}>
            <summary>Sources and further reading</summary>
            <ul>{review.sources.map(source => <li key={source.href}><a href={source.href}>{source.label}</a></li>)}</ul>
          </details>}
        </div>
        <aside className={styles.scorecard} aria-labelledby="visit-details">
          <p className={styles.kicker}>The visit, at a glance</p>
          <h2 id="visit-details">{review.restaurant}</h2>
          <VerdictBadge verdict={review.verdict} />
          <dl>
            {review.scores.map(score => <div key={score.label}><dt>{score.label}</dt><dd>{score.value}</dd></div>)}
          </dl>
          <p>{review.glance.lines.map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</p>
          {review.glance.notes.slice(0, 1).map(note => <p key={note}>{note}</p>)}
          {review.glance.officialLink && <a href={review.glance.officialLink.href} target="_blank" rel="noopener noreferrer">{review.glance.officialLink.label}<span className="sr-only"> (opens in a new tab)</span></a>}
          {review.glance.notes.slice(1).map(note => <p key={note}>{note}</p>)}
          {review.placeSlug && <p><Link href={`/places/${review.placeSlug}`}>Directions and details for {review.restaurant}</Link></p>}
          {review.parishSlug && <p><Link href={`/restaurants/${review.parishSlug}`}>More food spots in {getParishDisplayName(review.parishSlug)}</Link></p>}
          {craving && cravingName && <p><Link href={cravingHref(craving)}>Explore more {cravingName.toLowerCase()} spots</Link></p>}
          {review.placeSlug && !breakfastGuide.reviews.some(item => item.slug === review.slug) && <RelatedGuides placeSlug={review.placeSlug} />}
        </aside>
      </div>
      {breakfastGuide.reviews.some(item => item.slug === review.slug) && <CompareLink />}
      <ReviewLinks heading="Read next" source="read-next" parish={review.parishSlug} exclude={review.slug} />
    </div>
  </article>;
}

function Block({ block }: { block: ReviewBlock }) {
  switch (block.type) {
    case "lead": return <p className={styles.lead}>{block.text}</p>;
    case "p": return <p>{block.text}</p>;
    case "h2": return <h2>{block.text}</h2>;
    case "quote": return <blockquote className={styles.quote}>{block.text}</blockquote>;
    case "photo": return <Photo photo={block.photo} wide={block.wide} />;
    case "pair": return <div className={styles.pair}>{block.photos.map(photo => <Photo key={photo.src} photo={photo} />)}</div>;
  }
}

function Photo({ photo, wide = false }: { photo: ReviewPhoto; wide?: boolean }) {
  return <figure className={`${styles.photo} ${wide ? styles.wide : ""}`}><Image src={photo.src} alt={photo.alt} width={900} height={1200} sizes="(max-width: 760px) 90vw, 740px" /><figcaption className={styles.caption}>{photo.caption}</figcaption></figure>;
}

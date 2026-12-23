import Image from "next/image";
import Link from "next/link";
import { breakfastGuide as guide, guideHref } from "@/data/guides";
import { formatReviewDate } from "@/data/reviews";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { siteUrl } from "@/lib/site-url";
import { ArticleTools, StoryLink } from "@/components/reviews/article-tools";
import { ReviewLinks } from "@/components/reviews/review-links";
import styles from "@/components/reviews/food-story.module.css";

export function BreakfastComparison() {
  const path = guideHref(guide.slug);
  const [noa, devon] = guide.reviews;
  const schema = {
    "@context": "https://schema.org", "@type": "Article", headline: guide.title,
    description: guide.capsule, datePublished: guide.published, mainEntityOfPage: siteUrl(path),
    inLanguage: "en-JM", author: { "@type": "Organization", name: "WhenWiHungry", url: siteUrl("/about") },
    image: guide.reviews.map(review => siteUrl(review.hero)),
    citation: guide.reviews.map(review => siteUrl(review.path))
  };
  return <article className={styles.story}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <div className={styles.shell}>
      <header className={styles.header}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link> / <Link href="/reviews">Reviews</Link> / Kingston
        </nav>
        <p className={styles.kicker}>Kingston · 2 minute read</p>
        <h1>{guide.title}</h1>
        <p className={styles.dek}>{guide.capsule}</p>
        <p className={styles.byline}>Words &amp; photographs by WhenWiHungry<br />Published <time dateTime={guide.published}>{formatReviewDate(guide.published)}</time></p>
      </header>
      <div className={styles.comparison}>
        {guide.reviews.map((review, index) => <figure key={review.slug}>
          <Image src={review.hero} alt={review.heroAlt} width={720} height={540} preload sizes="(max-width: 1180px) 48vw, 584px" />
          <figcaption><strong>{index === 0 ? "NOA Bakehouse" : "Devon House"}</strong>
            {index === 0 ? "J$4,900 for one" : "J$8,750 per adult"}</figcaption>
        </figure>)}
      </div>
      <div className={`${styles.introGrid} ${styles.comparisonBody}`}>
        <div className={styles.prose}>
          <p className={styles.lead}>How do you give an omelette and a whole Sunday buffet the same score? Well, one had me doing maths over an iced latte. The other had me wondering why I’d put so much food on my plate before I got to the pasta.</p>
          <p>Two mornings in Kingston. Two sevens. So if you have J$5,000 in your pocket, what exactly are you getting? And when would you find another J$3,850?</p>
          <h2>J$100 change from J$5,000 at NOA</h2>
          <p>At NOA Bakehouse on Lady Musgrave Road, The Classic came with my omelette, sausage, garlic callaloo, breakfast potatoes, toasted sourdough, butter and a little fruit. Five to ten minutes and breakfast was on the table.</p>
          <p>The Classic and my iced latte came to J$3,900 before service and GCT. By the time I got to the last line of that receipt, I was looking at J$4,900. And yes, I could have had the free water. I’m still defending that latte.</p>
          <p><StoryLink href={noa.path} source="comparison">See the NOA receipt and what came with The Classic</StoryLink></p>
          <h2>At Devon House, leave room for the pasta</h2>
          <p>At The Steak House on the Verandah, I already had yam, banana, fried ripe plantain, a waffle and hash browns on my plate. There was an omelette too. Then came the question of how much space I’d left for rice and peas, stewed chicken and curry goat.</p>
          <p>And after all that, the thing I’d go back for was the coconut Scotch bonnet pasta. Look how the sauce settles inside each little tube. That got a ten all by itself.</p>
          <figure className={`${styles.photo} ${styles.wide}`}>
            <Image src="/images/reviews/devon-house-brunch/coconut-cream.webp" alt="Coconut Scotch bonnet pasta at the Devon House buffet." width={900} height={1200} sizes="(max-width: 760px) 90vw, 700px" />
            <figcaption className={styles.caption}>The pasta I’d make space for on the first trip to the buffet.</figcaption>
          </figure>
          <p>Our bill came to J$17,500 for two adults. Divide that by two and Sunday brunch worked out to J$8,750 each.</p>
          <p><StoryLink href={devon.path} source="comparison">See both sides of the Devon House buffet and the full bill breakdown</StoryLink></p>
          <blockquote className={styles.quote}>The question is whether you’re going back for a second plate.</blockquote>
          <div className={styles.closing}>
            <p className={styles.kicker}>The WhenWiHungry verdict</p>
            <h2>One plate or the whole spread?</h2>
            <p>If I want my eggs, toast and a good coffee before I get on with my day, give me NOA. If we’re making a Sunday of it and everybody wants something different, that’s when I’d consider the extra J$3,850 at Devon House.</p>
            <p>Just tell me where the pasta is before I start sharing out the yam.</p>
          </div>
          <ArticleTools path={path} name={guide.title} />
        </div>
        <aside className={styles.scorecard} aria-label="Cost per person">
          <p className={styles.kicker}>Check the bill · JMD</p>
          <h2>NOA Bakehouse</h2>
          <p>22 December 2026 · One order</p>
          <dl>
            <div><dt>The Classic</dt><dd>$2,750</dd></div>
            <div><dt>Iced latte</dt><dd>$1,150</dd></div>
            <div><dt>Service</dt><dd>$390</dd></div>
            <div><dt>GCT</dt><dd>$585</dd></div>
            <div><dt>Rounding</dt><dd>$25</dd></div>
            <div><dt>For one</dt><dd>$4,900</dd></div>
          </dl>
          <h2>Devon House</h2>
          <p>20 December 2026 · Per adult</p>
          <dl>
            <div><dt>Buffet</dt><dd>$7,000</dd></div>
            <div><dt>Service</dt><dd>$700</dd></div>
            <div><dt>GCT</dt><dd>$1,050</dd></div>
            <div><dt>For one</dt><dd>$8,750</dd></div>
          </dl>
          <p>These were the prices on our visits. Check with each restaurant for current menus, prices and brunch dates.</p>
        </aside>
      </div>
      <ReviewLinks heading="Read the full reviews" source="comparison" reviews={guide.reviews} />
    </div>
  </article>;
}

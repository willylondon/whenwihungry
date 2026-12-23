import type { Metadata } from "next";
import Link from "next/link";
import { BreakfastComparison } from "@/components/guides/breakfast-comparison";
import { ArticleTools } from "@/components/reviews/article-tools";
import { ReviewLinks } from "@/components/reviews/review-links";
import { notFound } from "next/navigation";
import { editorialGuides, getEditorialGuide, guideHref } from "@/data/guides";
import { cravingHref, getCravingCategory } from "@/lib/cravings";
import { getParishDisplayName } from "@/lib/location-validation";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { siteUrl } from "@/lib/site-url";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return editorialGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getEditorialGuide((await params).slug);
  if (!guide) return {};
  const canonical = guideHref(guide.slug);
  if (guide.kind === "comparison") {
    const images = guide.reviews.map(review => ({ url: siteUrl(review.hero), alt: review.heroAlt }));
    return {
      title: guide.seoTitle,
      description: guide.capsule,
      alternates: { canonical },
      openGraph: { type: "article", title: guide.title, description: guide.capsule, url: siteUrl(canonical), publishedTime: guide.published, images },
      twitter: { card: "summary_large_image", title: guide.title, description: guide.capsule, images: images.slice(0, 1) }
    };
  }
  return {
    title: guide.title,
    description: guide.capsule,
    alternates: { canonical },
    openGraph: { type: "article", title: guide.title, description: guide.capsule, url: siteUrl(canonical) }
  };
}

export default async function GuidePage({ params }: Props) {
  const guide = getEditorialGuide((await params).slug);
  if (!guide) notFound();

  if (guide.kind === "comparison") return <BreakfastComparison />;
  const url = siteUrl(guideHref(guide.slug));
  const listId = url + "#places";
  const parishPath = `/restaurants/${guide.parishSlug}`;
  const parishName = getParishDisplayName(guide.parishSlug);
  const cravingName = getCravingCategory(guide.craving);
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.capsule,
      mainEntityOfPage: url,
      mainEntity: { "@id": listId },
      inLanguage: "en-JM",
      author: { "@type": "Organization", "@id": siteUrl("/#organization"), name: "WhenWiHungry", url: siteUrl("/about") },
      publisher: { "@id": siteUrl("/#organization") }
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": listId,
      name: guide.title,
      numberOfItems: guide.stops.length,
      itemListElement: guide.stops.map((stop, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: stop.name,
        url: siteUrl(`/places/${stop.placeSlug}`)
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
        { "@type": "ListItem", position: 2, name: parishName, item: siteUrl(parishPath) },
        { "@type": "ListItem", position: 3, name: guide.title, item: url }
      ]
    }
  ];

  return (
    <article className="directory-page section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schemas) }} />
      <div className="container">
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href={parishPath}>{parishName}</Link></nav>
        <header className="section-heading">
          <div>
            <h1>{guide.title}</h1>
            <p>{guide.capsule}</p>
          </div>
        </header>
        <section className="location-intro" aria-labelledby="places">
          <h2 id="places">Featured food spots</h2>
          <ol>
            {guide.stops.map(stop => (
              <li key={stop.placeSlug}>
                <h3><Link href={`/places/${stop.placeSlug}`}>{stop.name}</Link></h3>
                <p>{stop.note}</p>
                {stop.reviewPath && <Link href={stop.reviewPath}>Read our {stop.name} review</Link>}
              </li>
            ))}
          </ol>
        </section>
        {guide.sections.map(section => (
          <section className="location-intro" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        <nav className="location-intro" aria-label="More food spots">
          <ul>
            <li><Link href={parishPath}>More food spots in {parishName}</Link></li>
            <li><Link href={cravingHref(guide.craving)}>Browse {cravingName?.toLowerCase()} spots in Jamaica</Link></li>
          </ul>
        </nav>
        <ArticleTools path={guideHref(guide.slug)} name={guide.title} />
        <ReviewLinks heading="Read next" source="read-next" parish={guide.parishSlug} />
      </div>
    </article>
  );
}

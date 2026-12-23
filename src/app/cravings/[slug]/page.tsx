import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllApprovedPlaces, type PlaceV2 } from "@/lib/community";
import { getFilteredPlaces } from "@/lib/places";
import { PlaceListCard } from "@/components/browse/place-list-card";
import { Pagination } from "@/components/browse/pagination";
import { SectionHeader } from "@/components/ui/section-header";
import { paginate, normalizeBrowseParams, pageHref } from "@/lib/browse-pagination";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { siteUrl } from "@/lib/site-url";
import { CRAVING_COPY, cravingHref, cravingSlugForCategory, getCravingCategory } from "@/lib/cravings";
import { ReviewLinks } from "@/components/reviews/review-links";
import { RelatedGuides } from "@/components/guides/related-guides";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function loadCravingPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const category = getCravingCategory(slug);
  const key = category && cravingSlugForCategory(category);
  if (!key || !category) notFound();

  const query = normalizeBrowseParams(await searchParams);
  const results = getFilteredPlaces({ category }, await getAllApprovedPlaces()) as PlaceV2[];
  const pagination = paginate(results, query.page);
  const path = cravingHref(key);
  return {
    key,
    category,
    path,
    results,
    pagination,
    canonical: pageHref(path, {}, pagination.page),
    invalidPage: Boolean(query.page && Number(query.page) !== pagination.page),
  };
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { key, canonical, invalidPage, results } = await loadCravingPage({ params, searchParams });
  const { title, capsule: description } = CRAVING_COPY[key];

  return {
    title,
    description,
    alternates: { canonical },
    ...(invalidPage || results.length === 0 ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: `${title} | WhenWiHungry`,
      description,
      url: siteUrl(canonical),
      images: [siteUrl("/og/whenwihungry-og.png")]
    }
  };
}

export default async function CravingPage({ params, searchParams }: Props) {
  const { key, category, path, canonical, results, pagination } = await loadCravingPage({ params, searchParams });
  const { h1: heading, capsule } = CRAVING_COPY[key];
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: heading,
    url: siteUrl(canonical),
    numberOfItems: results.length,
    itemListElement: pagination.items.map((place, index) => ({
      "@type": "ListItem",
      position: pagination.offset + index + 1,
      url: siteUrl(`/places/${place.slug}`),
      name: place.name
    }))
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
      { "@type": "ListItem", position: 2, name: "Browse", item: siteUrl("/browse") },
      { "@type": "ListItem", position: 3, name: category, item: siteUrl(canonical) }
    ]
  };

  return (
    <section className="directory-page section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd([itemListSchema, breadcrumbSchema]) }}
      />
      <div className="container">
        <SectionHeader
          headingLevel={1}
          heading={heading}
        />
        <div className="location-intro">
          <p>
            <Link href={`/browse?category=${encodeURIComponent(category.toLowerCase())}`}>
              Filter {category.toLowerCase()} spots by parish or map view →
            </Link>
          </p>
        </div>
        <p className="result-summary">
          {results.length === 0
            ? `No ${category.toLowerCase()} spots listed yet.`
            : `Showing ${pagination.offset + 1}–${pagination.offset + pagination.items.length} of ${results.length} ${category.toLowerCase()} spots`}
        </p>
        <div className="location-results">
          {pagination.items.map((place) => (
            <PlaceListCard key={place.slug} place={place} />
          ))}
        </div>
        <Pagination
          path={path}
          params={{}}
          page={pagination.page}
          totalPages={pagination.totalPages}
        />
        <ReviewLinks />
        <div className="location-intro"><p>{capsule}</p></div>
        <RelatedGuides craving={key} />
      </div>
    </section>
  );
}

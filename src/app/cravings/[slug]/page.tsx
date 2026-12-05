import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllApprovedPlaces, type PlaceV2 } from "@/lib/community";
import { categories, getFilteredPlaces } from "@/lib/places";
import { PlaceListCard } from "@/components/browse/place-list-card";
import { Pagination } from "@/components/browse/pagination";
import { SectionHeader } from "@/components/ui/section-header";
import { paginate, normalizeBrowseParams } from "@/lib/browse-pagination";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { siteUrl } from "@/lib/site-url";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function cravingSlugForCategory(category: string): string {
  return category.trim().toLowerCase().replace(/\s+/g, "-");
}

function categoryForSlug(slug: string): string {
  const normalized = slug.trim().toLowerCase();
  const match = categories.find((cat) => cravingSlugForCategory(cat) === normalized);
  if (!match) notFound();
  return match;
}

const CRAVING_COPY: Record<string, { title: string; h1: string; capsule: string }> = {
  jerk: {
    title: "Best Jerk Spots & Jerk Restaurants in Jamaica",
    h1: "Jerk Restaurants & Food Spots in Jamaica",
    capsule:
      "Jamaica's best jerk chicken and jerk pork spots span roadside pimento-wood pans, heritage jerk centres in Boston Bay, and Kingston night grills. Compare verified listings across all 14 parishes with clearly separated WhenWiHungry critic verdicts."
  },
  seafood: {
    title: "Best Seafood Restaurants & Fish Spots in Jamaica",
    h1: "Seafood Restaurants & Fish Spots in Jamaica",
    capsule:
      "From Hellshire Beach fried fish and escoveitch to Portland lobster shacks and South Coast conch stops, explore Jamaican seafood restaurants by parish, price range, and independent WhenWiHungry verdicts."
  },
  "cook-shop": {
    title: "Best Cook Shops & Local Lunch Spots in Jamaica",
    h1: "Cook Shops & Local Lunch Spots in Jamaica",
    capsule:
      "Jamaican cook shops serve daily rotating plates of curry goat, oxtail, brown stew chicken, and rice and peas at everyday JMD prices. Browse parish-mapped cook shops with honest critic verdicts where reviewed."
  },
  "cheap-eats": {
    title: "Best Cheap Eats & Budget Food Spots in Jamaica",
    h1: "Cheap Eats & Budget Food Spots in Jamaica",
    capsule:
      "Find affordable Jamaican food spots delivering real flavour without fine-dining markups—from patty shops and box-food lunches to roadside soup and pan chicken across Jamaica."
  },
  "lunch-run": {
    title: "Best Lunch Run Spots in Jamaica",
    h1: "Lunch Run Food Spots in Jamaica",
    capsule:
      "Fast, dependable Jamaican lunch stops across Kingston, St. Andrew, Montego Bay, and major town centres—mapped by parish with critic verdicts where we've visited."
  },
  patties: {
    title: "Best Jamaican Patty Shops & Bakeries",
    h1: "Jamaican Patty Shops & Bakeries",
    capsule:
      "Explore Jamaican patty spots and local bakeries serving flaky beef, chicken, lobster, and veg patties across the island."
  },
  "date-night": {
    title: "Best Date Night Restaurants in Jamaica",
    h1: "Date Night Restaurants in Jamaica",
    capsule:
      "Sit-down dining, rooftop lounges, and special-occasion restaurants across Jamaica, with transparent WhenWiHungry verdicts separating real quality from hype."
  },
  "late-night": {
    title: "Best Late Night Food Spots in Jamaica",
    h1: "Late Night Food Spots in Jamaica",
    capsule:
      "Late-night pan chicken, soup spots, grills, and after-hours kitchens across Jamaica—mapped by parish so you know what's actually worth the drive."
  }
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryForSlug(slug);
  const key = cravingSlugForCategory(category);
  const copy = CRAVING_COPY[key];
  const query = normalizeBrowseParams(await searchParams);
  const results = getFilteredPlaces({ category }, await getAllApprovedPlaces()) as PlaceV2[];
  const pagination = paginate(results, query.page);
  const canonical = `/cravings/${key}${pagination.page > 1 ? `?page=${pagination.page}` : ""}`;
  const invalidPage = Boolean(query.page && Number(query.page) !== pagination.page);

  const title = copy?.title ?? `${category} Food Spots in Jamaica`;
  const description =
    copy?.capsule ??
    `Find ${category.toLowerCase()} food spots across Jamaica with parish details and honest WhenWiHungry verdicts.`;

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
  const { slug } = await params;
  const category = categoryForSlug(slug);
  const key = cravingSlugForCategory(category);
  const copy = CRAVING_COPY[key];
  const query = normalizeBrowseParams(await searchParams);
  const results = getFilteredPlaces({ category }, await getAllApprovedPlaces()) as PlaceV2[];
  const pagination = paginate(results, query.page);

  const heading = copy?.h1 ?? `${category} Food Spots in Jamaica`;
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: heading,
    url: siteUrl(`/cravings/${key}`),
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
      { "@type": "ListItem", position: 3, name: category, item: siteUrl(`/cravings/${key}`) }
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
          subtext="Directory listings across Jamaica, with WhenWiHungry critic verdicts marked wherever we've visited."
        />
        {copy?.capsule && (
          <div className="location-intro">
            <p>{copy.capsule}</p>
            <p>
              <Link href={`/browse?category=${encodeURIComponent(category.toLowerCase())}`}>
                Filter {category.toLowerCase()} spots by parish or map view →
              </Link>
            </p>
          </div>
        )}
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
          path={`/cravings/${key}`}
          params={query}
          page={pagination.page}
          totalPages={pagination.totalPages}
        />
      </div>
    </section>
  );
}

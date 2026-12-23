// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { siteUrl } from "@/lib/site-url";
import type { PlaceV2 } from "@/lib/community";

const api = vi.hoisted(() => ({ all: vi.fn(), search: vi.fn(), detail: vi.fn(), user: vi.fn() }));
vi.mock("@/lib/community", () => ({ getAllApprovedPlaces: api.all, searchRestaurants: api.search, getApprovedCommunityPlaceBySlug: api.detail, getCurrentUser: api.user, getApprovedPlaceReviews: async () => [], CatalogUnavailableError: class extends Error {} }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn(), push: vi.fn() }), useSearchParams: () => new URLSearchParams(), notFound: () => { throw new Error("NOT_FOUND"); } }));
vi.mock("next/image", () => ({ default: ({ alt, src }: { alt: string; src: string }) => <img alt={alt} src={src} /> }));
vi.mock("next/link", () => ({ default: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={href} {...props}>{children}</a> }));
vi.mock("@/components/browse/map-view-wrapper", () => ({ MapViewWrapper: ({ places }: { places: PlaceV2[] }) => <div data-map-count={places.length} /> }));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient: async () => ({ from: () => { const query = { select: () => query, eq: () => query, order: () => query, limit: async () => ({ data: [], error: null }), maybeSingle: async () => ({ data: null, error: null }) }; return query; } }) }));

import BrowsePage, { generateMetadata as browseMetadata } from "@/app/browse/page";
import PlacePage, { generateMetadata as placeMetadata } from "@/app/places/[slug]/page";
import { ParishLinks } from "@/components/browse/parish-links";
import LocationPage, { generateMetadata as locationMetadata } from "@/app/restaurants/[location]/page";
import sitemap from "@/app/sitemap";
import CravingPage, { generateMetadata as cravingMetadata } from "@/app/cravings/[slug]/page";
import GuidePage, { generateStaticParams as guideParams } from "@/app/guides/[slug]/page";
import ReviewPage from "@/app/reviews/[slug]/page";

const base: PlaceV2 = {
  id: "fixture-id", slug: "fixture-place", name: "Fixture Food Spot", area: "Montego Bay", parish: "St. James", status: "approved",
  category: "Jerk", type: "Restaurant", description: "Directory description", image: "/logo.png", priceRange: "$$$", rating: 4.6,
  reviewCount: 900, reviews: [], features: [], hours: [], address: "", phone: "", website: "", community_rating: null,
  community_review_count: 0, rating_source: "public", public_rating: 4.6, public_review_count: 900, public_rating_source: "Google"
};
function parse(html: string) { return new DOMParser().parseFromString(html, "text/html"); }
beforeEach(() => {
  vi.clearAllMocks();
  api.all.mockResolvedValue([base]); api.search.mockResolvedValue([base]); api.detail.mockResolvedValue(base); api.user.mockResolvedValue(null);
});

describe("public routes", () => {
  it("bounds server HTML and client map data to 24 cards while showing total inventory", async () => {
    api.all.mockResolvedValue(Array.from({ length: 461 }, (_, i) => ({ ...base, id: `${i}`, slug: `fixture-${i}`, name: `Fixture ${i}` })));
    const html = renderToStaticMarkup(await BrowsePage({ searchParams: Promise.resolve({ page: "2", view: "map", sort: "az" }) }));
    const doc = parse(html);
    expect(doc.querySelectorAll("a.browse-card-link")).toHaveLength(24);
    expect(doc.querySelector("[data-map-count]")?.getAttribute("data-map-count")).toBe("24");
    expect(doc.body.textContent).toContain("Showing 25–48 of 461");
    expect(doc.querySelector('a[rel="next"]')?.getAttribute("href")).toContain("page=3");
    expect(html.length).toBeLessThan(150_000);
  });
  it("normalizes repeated URL parameters to bounded strings for rendering and metadata", async () => {
    const searchParams = Promise.resolve({ category: ["jerk", "seafood"], q: ["jerk", "seafood"], view: ["map", "list"], page: ["2", "3"] });
    await expect(BrowsePage({ searchParams })).resolves.toBeTruthy();
    expect(api.search).toHaveBeenCalledWith("jerk");
    expect(await browseMetadata({ searchParams })).toMatchObject({ alternates: { canonical: "/cravings/jerk" }, robots: { index: false, follow: true } });
  });
  it("keeps legacy search values in the visible form", async () => {
    const doc = parse(renderToStaticMarkup(await BrowsePage({ searchParams: Promise.resolve({ query: "jerk", view: "list" }) })));
    expect(api.search).toHaveBeenCalledWith("jerk");
    expect(doc.querySelector('input[name="q"]')?.getAttribute("value")).toBe("jerk");
  });
  it.each(["constructor", "__proto__", "toString"])("treats unusual category input %s as a plain filter", async category => {
    await expect(BrowsePage({ searchParams: Promise.resolve({ category }) })).resolves.toBeTruthy();
  });
  it("preserves fetch failures instead of publishing a false zero-result page", async () => {
    api.all.mockRejectedValue(new Error("fixture outage"));
    await expect(BrowsePage({ searchParams: Promise.resolve({}) })).rejects.toThrow("fixture outage");
    await expect(sitemap()).rejects.toThrow("fixture outage");
  });
  it("uses self canonicals and keeps query variations out of the index", async () => {
    expect(await browseMetadata({ searchParams: Promise.resolve({}) })).toMatchObject({ alternates: { canonical: "/browse" } });
    expect(await browseMetadata({ searchParams: Promise.resolve({ category: "Jerk" }) })).toMatchObject({ alternates: { canonical: "/cravings/jerk" } });
    expect(await browseMetadata({ searchParams: Promise.resolve({ q: "jerk" }) })).toMatchObject({ robots: { index: false, follow: true } });
    expect(await placeMetadata({ params: Promise.resolve({ slug: base.slug }) })).toMatchObject({ alternates: { canonical: "/places/fixture-place" } });
  });
  it("indexes real collection pages with their own canonical and rejects out-of-range pages", async () => {
    api.all.mockResolvedValue(Array.from({ length: 50 }, (_, i) => ({ ...base, slug: `place-${i}` })));
    const browse = await browseMetadata({ searchParams: Promise.resolve({ category: "Jerk", page: "2" }) });
    expect(browse.alternates?.canonical).toBe("/cravings/jerk?page=2");
    expect(browse.robots).toBeUndefined();
    const local = await locationMetadata({ params: Promise.resolve({ location: "montego-bay" }), searchParams: Promise.resolve({ page: "2" }) });
    expect(local.alternates?.canonical).toBe("/restaurants/st-james?page=2");
    expect(local.robots).toBeUndefined();
    expect(await browseMetadata({ searchParams: Promise.resolve({ page: "999" }) })).toMatchObject({ robots: { index: false }, alternates: { canonical: "/browse?page=3" } });
    expect(await browseMetadata({ searchParams: Promise.resolve({ page: "2", sort: "az" }) })).toMatchObject({ robots: { index: false } });
  });
  it("links populated parish pages and excludes empty collections from the sitemap", async () => {
    const doc = parse(renderToStaticMarkup(<ParishLinks places={[base]} />));
    expect(doc.querySelector('a[href="/restaurants/st-james"]')).toBeTruthy();
    expect(doc.querySelector('a[href="/restaurants/portland"]')).toBeNull();
    const entries = await sitemap();
    expect(entries.some(entry => entry.url.endsWith("/restaurants/st-james"))).toBe(true);
    expect(entries.some(entry => entry.url.endsWith("/restaurants/portland"))).toBe(false);
    expect(entries.some(entry => entry.url.endsWith("/cravings/jerk"))).toBe(true);
    expect(entries.some(entry => entry.url.endsWith("/cravings/seafood"))).toBe(false);
    expect(await browseMetadata({ searchParams: Promise.resolve({ category: "Seafood" }) })).toMatchObject({ robots: { index: false } });
  });
  it("renders St. James route using normalized public catalog data", async () => {
    const doc = parse(renderToStaticMarkup(await LocationPage({ params: Promise.resolve({ location: "st-james" }), searchParams: Promise.resolve({}) })));
    expect(doc.querySelectorAll("h1")).toHaveLength(1);
    expect(doc.querySelector("h1")?.textContent).toContain("St. James");
    expect(doc.querySelectorAll("a.browse-card-link")).toHaveLength(1);
    expect(doc.body.textContent).toContain("Fixture Food Spot");
  });
  it("renders authored review fields, video and listing description separately with matching schema", async () => {
    api.detail.mockResolvedValue({ ...base, has_critic_review: true, verdict: "WORTH_IT", headline: "Authored headline", honest_take: "Actual critic body", reviewed_at: "2026-10-01T12:00:00Z", visited_at: "2026-10-01", review_video_url: "https://www.tiktok.com/@fixture/video/123", admin_score: 80 });
    const doc = parse(renderToStaticMarkup(await PlacePage({ params: Promise.resolve({ slug: base.slug }) })));
    expect(doc.querySelector("#critic-heading")?.textContent).toBe("Authored headline");
    expect(doc.querySelector(".critic-body")?.textContent).toBe("Actual critic body");
    expect(doc.querySelector("#listing-heading")?.parentElement?.textContent).toContain("Directory description");
    expect(doc.querySelector('#video a')?.getAttribute("href")).toContain("/video/123");
    expect(doc.querySelector('time[dateTime="2026-10-01"]')).toBeTruthy();
    expect(doc.querySelector('time[dateTime="2026-10-01"]')?.textContent).toContain("1 October 2026");
    // The shared page never embeds one visitor's account state; the browser asks for it.
    expect(doc.body.textContent).toContain("Checking your account");
    const schema = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(schema[1].reviewBody).toBe("Actual critic body");
    expect(doc.body.textContent).toContain("Google: 4.6/5 · 900 ratings");
    expect(doc.body.textContent).toContain("$$$");
  });
  it("gates thin unreviewed place stubs from indexation while including reviewed places in sitemap", async () => {
    expect(await placeMetadata({ params: Promise.resolve({ slug: base.slug }) })).toMatchObject({ robots: { index: false, follow: true } });
    const thinEntries = await sitemap();
    expect(thinEntries.some(entry => entry.url === siteUrl("/places/fixture-place"))).toBe(false);
    expect(thinEntries.every(entry => entry.lastModified === undefined)).toBe(true);

    const reviewed = { ...base, has_critic_review: true, verdict: "WORTH_IT", headline: "Worth it", honest_take: "Real visit notes", reviewed_at: "2026-10-01T12:00:00Z" };
    api.all.mockResolvedValue([reviewed]);
    api.detail.mockResolvedValue(reviewed);
    expect((await placeMetadata({ params: Promise.resolve({ slug: reviewed.slug }) })).robots).toBeUndefined();
    const reviewedEntries = await sitemap();
    expect(reviewedEntries).toContainEqual(expect.objectContaining({ url: siteUrl("/places/fixture-place") }));
    expect(reviewedEntries.every(entry => entry.lastModified === undefined)).toBe(true);
  });
});

describe("craving hubs", () => {
  function props(slug: string, searchParams: Record<string, string | string[]> = {}) {
    return { params: Promise.resolve({ slug }), searchParams: Promise.resolve(searchParams) };
  }

  it("links all four craving hubs from the interactive directory", async () => {
    const doc = parse(renderToStaticMarkup(await BrowsePage({ searchParams: Promise.resolve({}) })));
    const links = [...doc.querySelectorAll('nav[aria-label="Craving guides"] a')];
    expect(links.map(link => link.getAttribute("href"))).toEqual([
      "/cravings/jerk", "/cravings/seafood", "/cravings/cook-shop", "/cravings/cheap-eats"
    ]);
    expect(doc.querySelector('button[aria-pressed="true"]')?.textContent).toBe("All");
  });

  it("uses the clean canonical for the first page and a self canonical for a valid second page", async () => {
    api.all.mockResolvedValue(Array.from({ length: 26 }, (_, i) => ({ ...base, slug: `jerk-${i}` })));
    expect(await cravingMetadata(props("Jerk", { page: "1", sort: "az" }))).toMatchObject({
      title: "Best Jerk Spots & Jerk Restaurants in Jamaica",
      alternates: { canonical: "/cravings/jerk" },
      openGraph: { url: siteUrl("/cravings/jerk") }
    });
    const metadata = await cravingMetadata(props("jerk", { page: ["2", "3"] }));
    expect(metadata.alternates?.canonical).toBe("/cravings/jerk?page=2");
    expect(metadata.robots).toBeUndefined();
  });

  it.each(["0", "3", "a"])("sets noindex for an invalid page value of %s", async (page) => {
    expect(await cravingMetadata(props("jerk", { page }))).toMatchObject({
      alternates: { canonical: "/cravings/jerk" },
      robots: { index: false, follow: true }
    });
  });

  it("sets noindex for empty categories and rejects unknown slugs before querying the catalog", async () => {
    expect(await cravingMetadata(props("seafood"))).toMatchObject({ robots: { index: false, follow: true } });
    api.all.mockClear();
    await expect(cravingMetadata(props("constructor"))).rejects.toThrow("NOT_FOUND");
    expect(api.all).not.toHaveBeenCalled();
  });

  it("serializes the visible page's list and breadcrumbs without opening a second script", async () => {
    const name = "Example </script><div> text";
    api.all.mockResolvedValue(Array.from({ length: 26 }, (_, i) => ({ ...base, slug: `jerk-${i}`, name })));
    const doc = parse(renderToStaticMarkup(await CravingPage(props("jerk", { page: "2", parish: "Portland" }))));
    const scripts = doc.querySelectorAll("script");
    expect(scripts).toHaveLength(1);
    expect(scripts[0].type).toBe("application/ld+json");
    expect(scripts[0].textContent).not.toContain("<");
    const [list, breadcrumb] = JSON.parse(scripts[0].textContent!);
    expect(list).toMatchObject({ "@type": "ItemList", url: siteUrl("/cravings/jerk?page=2"), numberOfItems: 26 });
    expect(list.itemListElement.map((item: { position: number; name: string }) => [item.position, item.name])).toEqual([[25, name], [26, name]]);
    expect(breadcrumb).toMatchObject({ "@type": "BreadcrumbList", itemListElement: [
      { position: 1, item: siteUrl() },
      { position: 2, item: siteUrl("/browse") },
      { position: 3, item: siteUrl("/cravings/jerk?page=2") }
    ] });
    expect(doc.querySelector('a[rel="prev"]')?.getAttribute("href")).toBe("/cravings/jerk");
  });
});

describe("editorial guides", () => {
  const slug = "special-occasion-dining-downtown-kingston";
  const path = `/guides/${slug}`;

  it("prerenders the guide and publishes its article, place list and breadcrumb in one script", async () => {
    expect(guideParams()).toContainEqual({ slug });
    const doc = parse(renderToStaticMarkup(await GuidePage({ params: Promise.resolve({ slug }) })));
    const scripts = doc.querySelectorAll('script[type="application/ld+json"]');
    expect(scripts).toHaveLength(1);
    const [article, list, breadcrumb] = JSON.parse(scripts[0].textContent!);
    expect(article).toMatchObject({ "@type": "Article", mainEntityOfPage: siteUrl(path) });
    expect(list).toMatchObject({ "@type": "ItemList", itemListElement: [{ position: 1, url: siteUrl("/places/rok-hotel-kingston") }] });
    expect(breadcrumb).toMatchObject({ "@type": "BreadcrumbList" });
    for (const href of ["/places/rok-hotel-kingston", "/restaurants/kingston", "/cravings/date-night", "/reviews/rok-hotel-kingston-comeback"]) {
      expect(doc.querySelector(`a[href="${href}"]`)).toBeTruthy();
    }
  });

  it("links the guide back from its parish, craving, place and written review", async () => {
    api.detail.mockResolvedValue({ ...base, slug: "rok-hotel-kingston", parish: "Kingston" });
    const pages = await Promise.all([
      LocationPage({ params: Promise.resolve({ location: "kingston" }), searchParams: Promise.resolve({}) }),
      CravingPage({ params: Promise.resolve({ slug: "date-night" }), searchParams: Promise.resolve({}) }),
      PlacePage({ params: Promise.resolve({ slug: "rok-hotel-kingston" }) }),
      ReviewPage({ params: Promise.resolve({ slug: "rok-hotel-kingston-comeback" }) })
    ]);
    const docs = pages.map(page => parse(renderToStaticMarkup(page)));
    for (const doc of docs) expect(doc.querySelector(`a[href="${path}"]`)).toBeTruthy();
    expect(docs[3].querySelector('a[href="/cravings/date-night"]')).toBeTruthy();
    expect((await sitemap()).some(entry => entry.url === siteUrl(path))).toBe(true);
  });
});

describe("directory audit regressions", () => {
  it("does not label video reviews as unreviewed and shows available hours", async () => {
    api.detail.mockResolvedValue({ ...base, review_video_url: "https://www.tiktok.com/@wwh/video/123", hours: ["Monday: 9 AM to 5 PM"] });
    const doc = parse(renderToStaticMarkup(await PlacePage({ params: Promise.resolve({ slug: base.slug }) })));
    expect(doc.body.textContent).toContain("TikTok Reviewed");
    expect(doc.body.textContent).not.toContain("We haven’t reviewed");
    expect(doc.body.textContent).toContain("Monday: 9 AM to 5 PM");
  });

  it("renders map before collapsible listings and keeps the batch submit button", async () => {
    const doc = parse(renderToStaticMarkup(await BrowsePage({ searchParams: Promise.resolve({ view: "map" }) })));
    expect(doc.querySelector(".view-map > :first-child [data-map-count]")).toBeTruthy();
    expect(doc.querySelector("details.map-list .browse-card-link")).toBeTruthy();
    expect(doc.querySelector("form button[type=submit]")?.textContent).toBe("Show results");
  });

  it("normalizes parish aliases and uses the canonical page in structured data", async () => {
    api.all.mockResolvedValue(Array.from({ length: 26 }, (_, i) => ({ ...base, slug: "spot-" + i })));
    const searchParams = Promise.resolve({ page: "2" });
    const parish = await LocationPage({ params: Promise.resolve({ location: "montego-bay" }), searchParams });
    const browse = await BrowsePage({ searchParams });
    for (const [page, path] of [[parish, "/restaurants/st-james?page=2"], [browse, "/browse?page=2"]] as const) {
      const doc = parse(renderToStaticMarkup(page));
      const data = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!);
      expect([data].flat()[0].url).toBe(siteUrl(path));
    }
  });
});

describe("reading paths", () => {
  const path = "/guides/kingston-breakfast-vs-brunch";
  const noa = "/reviews/noa-bakehouse";
  const devon = "/reviews/devon-house-brunch";

  it("finds a story without manufacturing a directory listing", async () => {
    api.search.mockResolvedValue([]);
    for (const [q, link] of [["NOA", noa], ["dream catcher cafe", "/reviews/dream-catcher-cafe-falmouth"]]) {
      const doc = parse(renderToStaticMarkup(await BrowsePage({ searchParams: Promise.resolve({ q }) })));
      expect(doc.querySelector('[aria-label="Matching reviews"] a[href="' + link + '"]')).toBeTruthy();
      expect(doc.querySelector(".spot-preview")).toBeNull();
    }
  });

  it("links the Steak House to the right review and keeps generic listings distinct", async () => {
    for (const slug of ["the-steak-house-on-the-verandah", "devon-house-bakery"]) {
      api.detail.mockResolvedValue({ ...base, slug, parish: "St. Andrew" });
      const doc = parse(renderToStaticMarkup(await PlacePage({ params: Promise.resolve({ slug }) })));
      expect(!!doc.querySelector('.place-written-review a[href="' + devon + '"]')).toBe(slug === "the-steak-house-on-the-verandah");
      expect(doc.querySelector('[aria-label="Related food reviews"] a[href="' + noa + '"]')).toBeTruthy();
    }
  });

  it("links the comparison, both stories, sharing actions and sitemap in both directions", async () => {
    const slug = path.split("/").pop()!;
    expect(guideParams()).toContainEqual({ slug });
    const guide = parse(renderToStaticMarkup(await GuidePage({ params: Promise.resolve({ slug }) })));
    expect(guide.body.textContent).toContain("J$3,850");
    expect(guide.body.textContent).toContain("J$17,500 for two adults");
    expect((await sitemap()).some(item => item.url === siteUrl(path))).toBe(true);
    for (const story of [noa, devon]) {
      const review = parse(renderToStaticMarkup(await ReviewPage({ params: Promise.resolve({ slug: story.split("/").pop()! }) })));
      expect(review.querySelector('a[href="' + path + '"]')).toBeTruthy();
      expect(guide.querySelector('a[href="' + story + '"]')).toBeTruthy();
      expect(review.querySelector('[aria-label="Read next"] a[href="' + story + '"]')).toBeNull();
      const facebook = new URL(review.querySelector<HTMLAnchorElement>('a[href^="https://www.facebook.com/sharer/"]')!.href);
      expect(facebook.searchParams.get("u")).toBe(siteUrl(story) + "?via=facebook");
      const whatsapp = new URL(review.querySelector<HTMLAnchorElement>('a[href^="https://wa.me/"]')!.href);
      expect(whatsapp.searchParams.get("text")).toContain(siteUrl(story) + "?via=whatsapp");
    }
  });
});

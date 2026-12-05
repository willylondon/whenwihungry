import { categories } from "@/data/places";

export const CRAVING_COPY = {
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
} as const;

export type CravingSlug = keyof typeof CRAVING_COPY;

export const featuredCravings = [
  { slug: "jerk", label: "Jerk" },
  { slug: "seafood", label: "Seafood" },
  { slug: "cook-shop", label: "Cook Shop" },
  { slug: "cheap-eats", label: "Cheap Eats" }
] as const;

export function cravingSlugForCategory(category: string): CravingSlug | undefined {
  const slug = category.trim().toLowerCase().replace(/\s+/g, "-");
  return Object.hasOwn(CRAVING_COPY, slug) ? slug as CravingSlug : undefined;
}

export function getCravingCategory(slug: string) {
  return categories.find(category => cravingSlugForCategory(category) === slug.trim().toLowerCase());
}

export function cravingHref(slug: CravingSlug) {
  return `/cravings/${slug}` as const;
}

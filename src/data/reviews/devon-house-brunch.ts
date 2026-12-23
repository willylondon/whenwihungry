import type { WrittenReview } from "./types";

const photo = (file: string, alt: string, caption: string) => ({ src: `/images/reviews/devon-house-brunch/${file}`, alt, caption });

export const devonHouseReview = {
  number: 3,
  slug: "devon-house-brunch",
  path: "/reviews/devon-house-brunch",
  restaurant: "The Steak House on the Verandah",
  area: "Devon House, Kingston",
  title: "I gave the pasta at Devon House a 10. Then the bill came.",
  seoTitle: "Devon House Sunday Brunch Review | J$8,750 Per Person",
  dek: "Two adult brunches at The Steak House on the Verandah came to J$17,500. If you’re going, leave room for the coconut Scotch bonnet pasta.",
  teaser: "I was ready to give this Kingston buffet a nine. The pasta got a ten all by itself. So how did brunch end up with a seven?",
  description: "Sunday brunch at The Steak House on the Verandah at Devon House in Kingston cost J$8,750 per adult with tax and service. Here’s what earned a 10/10.",
  published: "2026-12-20",
  visited: "2026-12-20",
  readingMinutes: 2,
  hero: "/images/reviews/devon-house-brunch/scotch-bonnet-pasta.jpg",
  heroAlt: "Short tubes of pasta coated in a golden coconut cream sauce with flecks of Scotch bonnet and chopped herbs.",
  heroCaption: "Coconut Scotch bonnet pasta. I’d make room for this before filling up on the rest of the buffet.",
  scores: [{ label: "Pasta", value: "10/10" }, { label: "Overall", value: "7/10" }],
  hosted: false,
  shortReview: [
    "We got a warm welcome, quick seating and a complimentary sorrel-flavoured Aperol. The coconut Scotch bonnet pasta was the best thing I ate all day.",
    "Two adult brunches at J$7,000 each came to J$17,500 with GCT and service. That’s J$8,750 each. The pasta got a ten. The whole experience got a seven."
  ],
  body: [
    { type: "lead", text: "How much room would you leave for pasta if you’d already put yam, banana, fried ripe plantain, a waffle and hash browns on your plate?" },
    { type: "p", text: "Whatever your answer is, leave a little more." },
    { type: "p", text: "We went to The Steak House on the Verandah at Devon House for Sunday brunch. The welcome? Warm, warm, warm. They seated us quickly and brought out a complimentary sorrel-flavoured Aperol and a little rum punch." },
    { type: "pair", photos: [
      photo("verandah.jpg", "A cook working over a pan behind the white railing on the verandah.", "One of the live cooking stations at Devon House."),
      photo("sorrel.webp", "A glass of deep red sorrel-flavoured Aperol over ice, with a black straw.", "The complimentary sorrel-flavoured Aperol.")
    ] },
    { type: "h2", text: "Breakfast first. Then the dinner side." },
    { type: "p", text: "That first plate still had space for beans and saltfish and callaloo. I had fruit too, and an omelette with no pork." },
    { type: "p", text: "Now, a plate of rice and peas with stewed chicken, escovitch fish or curry goat could be Sunday dinner all by itself. All three were on the buffet. There was callaloo mackerel, bake and macaroni and cheese too." },
    { type: "pair", photos: [
      photo("breakfast.webp", "A waffle, a hash brown, fried ripe plantain, callaloo and beans and saltfish on a white plate.", "Breakfast, before the omelette."),
      photo("rice-and-peas.webp", "Rice and peas, meat, macaroni and greens piled on a plate beside an orange drink.", "The dinner side of Sunday brunch.")
    ] },
    { type: "h2", text: "The sauce is why I’m still talking about it" },
    { type: "p", text: "Look at the pasta. See how much sauce is sitting in the middle of each little tube? That’s coconut cream and Scotch bonnet in the same forkful. You get the heat of the pepper and all that rich coconut flavour together. Spicy, perfectly seasoned. Coconut cream heaven." },
    { type: "photo", wide: true, photo: photo("coconut-cream.webp", "A white bowl of pasta in coconut Scotch bonnet sauce with a red drink and a menu behind it.", "The best thing I ate all day.") },
    { type: "p", text: "We were comparing brunch at Devon House with AC Hotel, ROK and Regency. It held its own. The food was good, the service was top-notch and I was ready to give them a nine." },
    { type: "quote", text: "Then the bill came. J$17,500." },
    { type: "h2", text: "How did J$7,000 become J$8,750 each?" },
    { type: "p", text: "The receipt had two adult brunches at J$7,000 each. That’s J$14,000 for the food. Add J$2,100 in GCT and J$1,400 for service and our total came to J$17,500." },
    { type: "p", text: "That extra J$3,500 for the table is worth knowing about when you’re choosing where to go for brunch. Split the bill down the middle and you’re looking at J$8,750 a person." }
  ],
  closing: {
    heading: "10/10 for the pasta. 7/10 for brunch.",
    paragraphs: [
      "I’d tell you to try that pasta without thinking twice. Ask me to spend J$8,750 on brunch again and I have to think about it. That’s where the two points went.",
      "Would you pay J$17,500 for brunch for two? Tell me your favourite Kingston buffet and what I should put on my first plate."
    ]
  },
  video: {
    src: "/videos/reviews/devon-house-brunch.mp4",
    poster: "/images/reviews/devon-house-brunch/cover.jpg",
    captions: "/videos/reviews/devon-house-brunch.vtt",
    title: "Watch the Devon House brunch review",
    caption: "The pasta gets its close-up at 0:38. You can see the total on our receipt at 0:58."
  },
  glance: {
    lines: ["Devon House", "26 Hope Road, Kingston 10", "Jamaica"],
    notes: ["J$8,750 per adult including GCT and service on our visit.", "Check with the restaurant for the next brunch date and current price."],
    officialLink: { href: "https://www.devonhouseja.com/restaurantsandshops/the-steak-house-on-the-verandah", label: "Restaurant contact details at Devon House" }
  },
  address: { street: "Devon House, 26 Hope Road", locality: "Kingston", country: "JM" },
  placeSlug: "the-steak-house-on-the-verandah",
  parishSlug: "kingston"
} as const satisfies WrittenReview;

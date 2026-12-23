import type { WrittenReview } from "./types";

const photo = (file: string, alt: string, caption: string) => ({ src: `/images/reviews/noa-bakehouse/${file}`, alt, caption });

export const noaBakehouseReview = {
  number: 4,
  slug: "noa-bakehouse",
  path: "/reviews/noa-bakehouse",
  restaurant: "NOA Bakehouse",
  area: "The Courtyard 71, Kingston",
  title: "J$4,900 for breakfast. For one.",
  seoTitle: "NOA Bakehouse Review | J$4,900 for Breakfast in Kingston",
  dek: "NOA Bakehouse had a solid 9/10 from me until the bill arrived. Somehow, my total and theirs were a whole J$1,000 apart.",
  teaser: "The Classic and an iced latte came to J$3,900 in my head. So how did I end up looking at a bill for J$4,900?",
  description: "Breakfast at NOA Bakehouse on Lady Musgrave Road in Kingston. I had The Classic with an omelette and an iced latte. Here’s how my bill came to J$4,900.",
  published: "2026-12-23",
  visited: "2026-12-22",
  readingMinutes: 2,
  hero: "/images/reviews/noa-bakehouse/omelette.jpg",
  heroAlt: "A golden omelette folded in half and sprinkled with chopped herbs on a cream plate with a terracotta rim.",
  heroCaption: "The Classic comes with two eggs your way. I had mine as an omelette.",
  scores: [
    { label: "Presentation", value: "10/10" },
    { label: "Taste", value: "9/10" },
    { label: "Service", value: "Very good" },
    { label: "Wait", value: "5–10 min" },
    { label: "Ambience", value: "Excellent" },
    { label: "Overall", value: "7/10" }
  ],
  hosted: false,
  shortReview: [
    "Five to ten minutes and my omelette, sausage, garlic callaloo, breakfast potatoes, toasted sourdough and fruit were on the table. The iced latte was just as good as the food.",
    "The Classic and the latte came to J$3,900. Service, GCT and rounding brought my bill to J$4,900. That’s where NOA lost two points."
  ],
  body: [
    { type: "lead", text: "I have a little habit when I go out to eat. While I’m telling the server what I want, I’m adding up the prices in my head." },
    { type: "p", text: "The Classic, J$2,750. Iced latte, J$1,150. J$3,900. Easy." },
    { type: "p", text: "Remember that figure." },
    { type: "h2", text: "Breakfast on Lady Musgrave Road" },
    { type: "p", text: "We went to NOA Bakehouse at The Courtyard 71 in Kingston. They specialise in artisan sourdough, pastries and specialty coffee. With the wooden ceiling, the little plants on the shelves and that corner seat, I could see myself settling in for a long breakfast." },
    { type: "pair", photos: [
      photo("entrance.webp", "The black and gold NOA Bakehouse sign at the entrance under leafy trees.", "Look for the NOA sign at Shop 6."),
      photo("cafe.webp", "A corner table beneath a woven pendant light, wooden beams and shelves of plants.", "A little corner inside the bakehouse.")
    ] },
    { type: "p", text: "Well, I didn’t have long to wait. Within five to ten minutes, breakfast was on the table. The service was very good. They even offered us water." },
    { type: "p", text: "Free water, by the way." },
    { type: "h2", text: "What came with The Classic?" },
    { type: "p", text: "My omelette came on a plate of its own. You get a choice of bacon or sausage with The Classic. I went with the sausage. I also got garlic callaloo, golden brown breakfast potatoes, toasted sourdough with butter and a little serving of fresh fruit." },
    { type: "photo", photo: photo("classic-breakfast.webp", "Scrambled eggs, sausage, greens, breakfast potatoes, toasted sourdough, butter and fruit on a terracotta-rimmed plate.", "This plate shows The Classic with scrambled eggs. I had mine with the omelette pictured above.") },
    { type: "p", text: "Presentation? An easy 10/10. Even the iced latte, with the coffee sitting on top of the milk, was pretty enough to get its own picture." },
    { type: "pair", photos: [
      photo("breakfast.webp", "My herb-topped omelette in front of a plate of waffles with berries and syrup.", "Tek yuh eye off the waffles. Those weren’t on my bill."),
      photo("iced-latte.webp", "Coffee layered over milk and ice in a glass on a woven placemat.", "My J$1,150 iced latte.")
    ] },
    { type: "p", text: "Everything tasted as good as it looked. A solid 9/10 for taste, and that iced latte was right up there with the food." },
    { type: "h2", text: "Where did the extra J$1,000 come from?" },
    { type: "p", text: "Remember my J$3,900? I found it on the receipt. Right beside the word “Sub-Total”." },
    { type: "photo", wide: true, photo: photo("receipt.jpg", "Preliminary receipt for one iced latte and one Classic with J$390 for service and J$585 in GCT. The rounded total is J$4,900.", "One Classic. One iced latte. See the little line just below the total?") },
    { type: "p", text: "The menu does say prices are subject to GCT and service. The 10% service charge added J$390 and the 15% GCT added J$585. That brought me to J$4,875." },
    { type: "p", text: "And the last J$25? The little line under the total says they round to the nearest hundred dollars. So there it was on my preliminary receipt. J$4,900 for one." },
    { type: "quote", text: "The maths did add up, enuh. Mi just never like the answer." }
  ],
  closing: {
    heading: "7/10 for breakfast at NOA Bakehouse",
    paragraphs: [
      "I couldn’t fault the food, the service or the ambience. But when I realised I was J$100 away from spending J$5,000 on breakfast for myself, there went two points.",
      "And before unnu tell mi fi just drink the free water… unnu never taste the iced latte.",
      "Would you have left the score at nine?"
    ]
  },
  glance: {
    lines: ["Shop 6, The Courtyard 71", "71 Lady Musgrave Road", "Kingston, Jamaica"],
    notes: ["J$4,900 for The Classic and an iced latte on my visit, including service, GCT and rounding."]
  },
  address: { street: "Shop 6, The Courtyard 71, 71 Lady Musgrave Road", locality: "Kingston", country: "JM" },
  parishSlug: "kingston"
} as const satisfies WrittenReview;

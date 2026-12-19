import type { WrittenReview } from "./types";

const photo = (file: string, alt: string, caption: string) => ({ src: `/images/reviews/dream-catcher-falmouth/${file}`, alt, caption });

export const dreamCatcherReview = {
  number: 2,
  slug: "dream-catcher-cafe-falmouth",
  path: "/reviews/dream-catcher-cafe-falmouth",
  restaurant: "Dream Catcher Café and Lounge",
  area: "Falmouth, Trelawny",
  title: "The smallest cup at Dream Catcher Café got a 10/10",
  seoTitle: "Dream Catcher Café Falmouth Review",
  dek: "Two paninis, two coffees and a bill of about J$5,600 at Falmouth’s Artisan Village. Was it worth it?",
  teaser: "Two paninis and two coffees came to about J$5,600 in Falmouth’s Artisan Village. My advice? Ask for extra mango chutney.",
  description: "What did J$5,600 buy at Dream Catcher Café in Falmouth’s Artisan Village? We tried two paninis, a caramel latte and a cappuccino. One side earned 10/10.",
  published: "2026-12-19",
  visited: "2026-12-19",
  readingMinutes: 2,
  verdict: "WORTH_IT",
  hero: "/images/reviews/dream-catcher-falmouth/dream-catcher-panini-mango-chutney-coffee.jpg",
  heroAlt: "Panini on chequered paper beside a small black cup of mango chutney, with coffee behind it.",
  heroCaption: "Two cups in this shot. Only one got a 10/10.",
  scores: [{ label: "Paninis", value: "7.8/10" }, { label: "Mango chutney", value: "10/10" }, { label: "Service", value: "9/10" }],
  hosted: false,
  disclosure: "We paid the full bill and weren’t invited.",
  shortReview: [
    "At Dream Catcher Café in Falmouth’s Artisan Village, we ordered a jerk chicken panini, a smoked salmon panini, a caramel latte and a cappuccino. The whole spread came to about J$5,600.",
    "The paninis were solid. I gave the pair 7.8/10. Then there was that little black cup of mango chutney. Ten out of ten. If you remember one thing when you order, ask for extra.",
    "The coffee printer acted up, so my face never made it onto the foam. The staff remade the drink, and that’s where they earned their 9/10 for service.",
    "My verdict? Worth It. Falmouth, you good."
  ],
  body: [
    { type: "lead", text: "I spend a lot of time keeping my face off WhenWiHungry. Then I went to Falmouth and tried to put it on a cup of coffee." },
    { type: "p", text: "Turns out the printer takes my privacy more seriously than I do." },
    { type: "p", text: "We were at Dream Catcher Café and Lounge in the Artisan Village in Falmouth, Trelawny. Our order came to about J$5,600, and if you’re trying to guess which of the two coffees earned a perfect score, you’re looking at the wrong cup." },
    { type: "h2", text: "Jerk chicken or smoked salmon?" },
    { type: "p", text: "We ordered one of each. The jerk chicken panini came stacked two halves high, with chunks of chicken showing right across the cut edge. The smoked salmon panini had deep golden grill marks. Both came on black-and-white chequered paper." },
    { type: "p", text: "I gave the pair a solid 7.8/10. So what beat them both?" },
    { type: "quote", text: "The mango chutney." },
    { type: "p", text: "See that little black cup beside the jerk chicken? Straight 10/10. Ask for extra when you order. Why wait until you’re down to the last corner of bread to find out you need more?" },
    { type: "pair", photos: [photo("dream-catcher-chicken-panini-and-chutney.jpg", "Two stacked halves of the jerk chicken panini with a black cup of mango chutney on the left.", "Jerk chicken panini. Keep an eye on that little cup."), photo("dream-catcher-smoked-salmon-panini.jpg", "Grill marks across a smoked salmon panini on chequered paper at Dream Catcher Café.", "The smoked salmon panini on the other side of the table.")] },
    { type: "h2", text: "The coffee printer had one job" },
    { type: "p", text: "We ordered a caramel latte and a cappuccino. Dream Catcher offers edible printing, which means you can have a photo printed right on the foam. Imagine me, of all people, volunteering for that." },
    { type: "p", text: "“Hope it turns out good,” you can hear someone say as the cup goes into the machine." },
    { type: "quote", text: "Well, my face never print." },
    { type: "p", text: "The staff remade the drink. That’s what earned them 9/10 for service. A machine can give trouble anywhere. What I want to know is what happens to my order when it does." },
    { type: "pair", photos: [photo("dream-catcher-falmouth-cafe-interior.jpg", "A grilled panini on the table, with green chairs and colourful framed art inside Dream Catcher Café in Falmouth.", "The view from our table at Dream Catcher Café."), photo("coffee-printer.jpg", "A white cup being placed under the edible printer at Dream Catcher Café.", "A cup goes in for its close-up.")] },
    { type: "h2", text: "Where to find Dream Catcher Café in Falmouth" },
    { type: "p", text: "Head to Gate 5 at the Port of Falmouth. Once you’re inside the Artisan Village, look up. There’s a giant cup pouring coffee down a stone wall, right over the café’s name." },
    { type: "p", text: "The village sits on Hampden Wharf. In the early 1800s, ships left this port carrying sugar and rum from estates that depended on the labour of enslaved people. More than two centuries later, Jamaica’s first artisan village opened here in 2024." },
    { type: "pair", photos: [photo("dream-catcher-falmouth-entrance.jpg", "An oversized cup pours down the stone wall above the Dream Catcher Café and Lounge sign.", "Look up when you get to the Artisan Village."), photo("dream-catcher-bottle-display.jpg", "Bottles mounted at angles on a slab of wood beside the glass doors.", "By the doors, a slab of wood doubles as a bottle rack.")] }
  ],
  closing: {
    heading: "Was Dream Catcher Café worth J$5,600?",
    paragraphs: [
      "Yes. Next time I’ll keep my face off the coffee and ask for an extra cup of that mango chutney.",
      "Split our bill evenly and it works out to about J$2,800 each for a panini and a coffee. Check the café’s menu for today’s prices.",
      "Falmouth, you good.",
      "Now be honest. Would you pay J$5,600 for two paninis and two coffees?"
    ]
  },
  video: {
    src: "/videos/reviews/dream-catcher-falmouth.mp4",
    captions: "/videos/reviews/dream-catcher-falmouth.vtt",
    poster: "/images/reviews/dream-catcher-falmouth/dream-catcher-falmouth-cover.jpg",
    title: "Watch the Dream Catcher Café review",
    caption: "At 00:12, look for the chutney. At 00:28, listen to what happens when the coffee goes into the printer."
  },
  sources: [
    { label: "Dream Catcher Café and Lounge", href: "https://dreamcatchercafeja.com/" },
    { label: "The Gleaner on edible printing at the café", href: "https://jamaica-gleaner.com/article/food/20260924/dreams-coffee-and-taste-falmouth" },
    { label: "Jamaica National Heritage Trust on Falmouth’s wharves", href: "https://www.jnht.gov.jm/site_falmouth_wharves.php" },
    { label: "Tourism Enhancement Fund on Jamaica’s first artisan village", href: "https://tef.gov.jm/artisan-village-falmouth/artisan-villages-will-be-game-changer-for-tourism-minister-bartlett/" },
    { label: "Jamaica Information Service on the village opening", href: "https://jis.gov.jm/artisan-village-at-falmouth-hosts-love-and-craft-event-on-valentines-day/" }
  ],
  glance: {
    lines: ["Artisan Village, Gate 5", "Hampden Wharf, Falmouth", "Trelawny, Jamaica"],
    notes: ["Our bill came to about J$5,600 for two paninis, a caramel latte and a cappuccino."],
    officialLink: { href: "https://dreamcatchercafeja.com/shop/", label: "See the café’s menu" }
  },
  address: { street: "Artisan Village, Gate 5, Hampden Wharf", locality: "Falmouth", country: "JM" },
  parishSlug: "trelawny",
  primaryCraving: "lunch-run"
} as const satisfies WrittenReview;

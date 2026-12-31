export type CoffeeCategory =
  | "All"
  | "Espresso Bar"
  | "Milk & Latte"
  | "Cold & Iced"
  | "Signature & Tea";

export interface CoffeeProduct {
  id: string;
  name: string;
  shortDescription: string;
  price: number;
  category: Exclude<CoffeeCategory, "All">;
  image: string;
  featured?: boolean;
  popular?: boolean;
  badge?: string;
  size: string;
  notes: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  details: string;
  highlights: string[];
  image: string;
  icon: "coffee" | "flame" | "truck" | "sparkles" | "calendar" | "sliders";
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  favoriteDrink: string;
}

export const COFFEE_CATEGORIES: CoffeeCategory[] = [
  "All",
  "Espresso Bar",
  "Milk & Latte",
  "Cold & Iced",
  "Signature & Tea",
];

export const COFFEE_PRODUCTS: CoffeeProduct[] = [
  {
    id: "espresso",
    name: "Espresso",
    shortDescription:
      "Rich, velvety single-origin shot extracted at 9 bars with golden crema and bittersweet cocoa finish.",
    price: 3.75,
    category: "Espresso Bar",
    image: "/images/espresso.jpg",
    featured: true,
    popular: true,
    badge: "House Classic",
    size: "30 ml",
    notes: "Dark Cocoa · Toasted Hazelnut",
  },
  {
    id: "double-espresso",
    name: "Double Espresso",
    shortDescription:
      "A bold twin pull of our signature Arabica reserve delivering layered sweetness and lingering caramel.",
    price: 4.5,
    category: "Espresso Bar",
    image: "/images/double-espresso.jpg",
    popular: true,
    size: "60 ml",
    notes: "Roasted Almond · Caramelized Sugar",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    shortDescription:
      "Equal harmony of bold espresso, steamed organic milk, and luxuriously airy microfoam crowned with latte art.",
    price: 5.25,
    category: "Milk & Latte",
    image: "/images/cappuccino.jpg",
    featured: true,
    popular: true,
    badge: "Best Seller",
    size: "180 ml",
    notes: "Velvet Milk · Warm Spice",
  },
  {
    id: "caffe-latte",
    name: "Caffe Latte",
    shortDescription:
      "Smooth double ristretto folded into silky steamed milk for a comforting, balanced café staple.",
    price: 5.5,
    category: "Milk & Latte",
    image: "/images/caffe-latte.jpg",
    popular: true,
    size: "280 ml",
    notes: "Sweet Cream · Biscuit",
  },
  {
    id: "iced-latte",
    name: "Iced Latte",
    shortDescription:
      "Chilled single-origin espresso cascaded over crystal ice and creamy cold milk for effortless refreshment.",
    price: 5.75,
    category: "Cold & Iced",
    image: "/images/iced-latte.jpg",
    featured: true,
    popular: true,
    badge: "Guest Favorite",
    size: "350 ml",
    notes: "Silky Milk · Crisp Cocoa",
  },
  {
    id: "americano",
    name: "Americano",
    shortDescription:
      "Pure espresso lengthened with filtered hot water to reveal nuanced floral aromatics and a clean finish.",
    price: 4.25,
    category: "Espresso Bar",
    image: "/images/americano.jpg",
    size: "250 ml",
    notes: "Brown Sugar · Black Cherry",
  },
  {
    id: "mocha",
    name: "Mocha",
    shortDescription:
      "Single-origin dark chocolate melted directly into hot espresso and crowned with steamed silky milk.",
    price: 6.0,
    category: "Milk & Latte",
    image: "/images/mocha.jpg",
    popular: true,
    badge: "Indulgent",
    size: "280 ml",
    notes: "70% Cacao · Espresso Crema",
  },
  {
    id: "caramel-macchiato",
    name: "Caramel Macchiato",
    shortDescription:
      "Steamed vanilla-scented milk layered with bold espresso and finished with house-made salted caramel drizzle.",
    price: 6.25,
    category: "Milk & Latte",
    image: "/images/caramel-macchiato.jpg",
    featured: true,
    badge: "Signature",
    size: "300 ml",
    notes: "Burnt Caramel · Madagascar Vanilla",
  },
  {
    id: "flat-white",
    name: "Flat White",
    shortDescription:
      "Velvety microfoam poured over a concentrated double ristretto for a refined, espresso-forward cup.",
    price: 5.5,
    category: "Milk & Latte",
    image: "/images/flat-white.jpg",
    size: "170 ml",
    notes: "Toffee · Rich Espresso",
  },
  {
    id: "turkish-coffee",
    name: "Turkish Coffee",
    shortDescription:
      "Finely stone-ground Arabica slow-brewed in a traditional copper cezve with an optional kiss of cardamom.",
    price: 5.0,
    category: "Espresso Bar",
    image: "/images/turkish-coffee.jpg",
    featured: true,
    badge: "Heritage",
    size: "90 ml",
    notes: "Cardamom · Deep Velvet",
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    shortDescription:
      "Steeped slowly for 18 hours in cold filtered water for naturally sweet, low-acid clarity over hand-cut ice.",
    price: 5.5,
    category: "Cold & Iced",
    image: "/images/cold-brew.jpg",
    popular: true,
    size: "320 ml",
    notes: "Milk Chocolate · Molasses",
  },
  {
    id: "vanilla-latte",
    name: "Vanilla Latte",
    shortDescription:
      "Double espresso and steamed milk infused with real Madagascar vanilla bean syrup we craft in-house.",
    price: 5.95,
    category: "Milk & Latte",
    image: "/images/vanilla-latte.jpg",
    size: "280 ml",
    notes: "Vanilla Bean · Honeycomb",
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    shortDescription:
      "Ceremonial-grade Uji green matcha hand-whisked with silky warm milk for vibrant, calm energy.",
    price: 6.25,
    category: "Signature & Tea",
    image: "/images/matcha-latte.jpg",
    badge: "Ceremonial",
    size: "260 ml",
    notes: "Sweet Umami · Creamy Finish",
  },
  {
    id: "hot-chocolate",
    name: "Hot Chocolate",
    shortDescription:
      "Belgian couverture chocolate whisked into velvety hot milk and dusted lightly with artisan cocoa.",
    price: 5.25,
    category: "Signature & Tea",
    image: "/images/hot-chocolate.jpg",
    size: "260 ml",
    notes: "Belgian Dark Cocoa · Cream",
  },
  {
    id: "frappuccino",
    name: "Frappuccino",
    shortDescription:
      "Chilled espresso blended velvety-smooth with cold milk, dark caramel, ice, and whipped cream crown.",
    price: 6.75,
    category: "Cold & Iced",
    image: "/images/frappuccino.jpg",
    featured: true,
    badge: "Chilled Luxury",
    size: "380 ml",
    notes: "Frozen Espresso · Sweet Cream",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "coffee-shop-experience",
    title: "Coffee Shop Experience",
    shortDescription:
      "Step into an architectural sanctuary of warm walnut, travertine marble, curated playlists, and unhurried craft.",
    details:
      "Our flagship lounge is designed for quiet mornings, inspired meetings, and unhurried conversations. Enjoy table-side espresso flights, seasonal single-origin pour-overs, and artisanal pastries baked fresh daily in a refined minimalist setting.",
    highlights: [
      "Calm acoustic design & plush seating",
      "High-speed fiber Wi-Fi for remote work",
      "Seasonal single-origin tasting flights",
      "Warm artisan pastries & pairings",
    ],
    image: "/images/service-experience.jpg",
    icon: "coffee",
  },
  {
    id: "espresso-and-cappuccino",
    title: "Espresso & Cappuccino",
    shortDescription:
      "Precision-dialed Italian espresso and velvety microfoam cappuccinos crafted by our certified baristas.",
    details:
      "Every shot is weighed, timed, and pulled at exact temperature and bar pressure using our signature small-batch Arabica blend. From balanced double espressos to intricate rosetta cappuccinos, every cup reflects meticulous discipline.",
    highlights: [
      "9-bar temperature-stabilized extraction",
      "Organic dairy & barista oat/almond milk",
      "Roast dates always within 10 days",
      "Hand-poured signature latte art",
    ],
    image: "/images/service-espresso.jpg",
    icon: "flame",
  },
  {
    id: "fresh-coffee-delivery",
    title: "Fresh Coffee Delivery",
    shortDescription:
      "Barista-crafted drinks and freshly roasted whole beans delivered swiftly in insulated luxury packaging.",
    details:
      "Bring the IKRASHOP ritual straight to your studio, office, or living room. Our eco-conscious insulated carriers preserve optimal espresso temperature and aroma, while whole-bean bags arrive sealed with a one-way freshness valve.",
    highlights: [
      "Temperature-preserving luxury packaging",
      "Same-day local delivery across the city",
      "Whole bean & custom grind subscriptions",
      "Live order preparation updates",
    ],
    image: "/images/service-delivery.jpg",
    icon: "truck",
  },
  {
    id: "coffee-catering",
    title: "Coffee Catering",
    shortDescription:
      "Elevate weddings, corporate summits, and gallery openings with our bespoke mobile espresso bar.",
    details:
      "Our custom walnut-and-brass mobile coffee bar arrives fully staffed with master baristas, specialty espresso machines, porcelain or embossed takeaway cups, and a curated menu tailored to your event theme and guest count.",
    highlights: [
      "Turnkey mobile espresso bar setup",
      "Professional uniformed baristas",
      "Custom drink menus & branding options",
      "Serves 30 to 500+ guests effortlessly",
    ],
    image: "/images/service-catering.jpg",
    icon: "sparkles",
  },
  {
    id: "private-coffee-events",
    title: "Private Coffee Events",
    shortDescription:
      "Host intimate evening cupping sessions, latte art workshops, and guided origin tastings for your group.",
    details:
      "Gather your team, clients, or friends after hours for an unforgettable sensory journey. Led by our head roaster, guests explore roasting profiles, practice milk texturing, and taste rare micro-lot coffees paired with artisan sweets.",
    highlights: [
      "Exclusive after-hours lounge access",
      "Guided single-origin cupping flights",
      "Interactive latte art masterclasses",
      "Ideal for team offsites & celebrations",
    ],
    image: "/images/service-events.jpg",
    icon: "calendar",
  },
  {
    id: "custom-coffee-orders",
    title: "Custom Coffee Orders",
    shortDescription:
      "Bespoke house blends, private-label gift boxes, and customized brewing orders crafted to your palate.",
    details:
      "Whether you are sourcing signature beans for a boutique hotel, curating luxury corporate gifts, or requesting a tailored espresso blend, our roasting specialists work closely with you from green bean selection to final packaging.",
    highlights: [
      "Tailored roast level & flavor profiles",
      "Luxury corporate & wedding gift boxes",
      "Wholesale hospitality partnerships",
      "Custom grind profiles for any brewer",
    ],
    image: "/images/service-custom.jpg",
    icon: "sliders",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Nadia Rahman",
    role: "Creative Director",
    location: "London",
    quote:
      "IKRASHOP feels less like a coffee stop and more like an architectural sanctuary. Their Cappuccino has the silkiest microfoam I have tasted outside Milan.",
    rating: 5,
    favoriteDrink: "Cappuccino",
  },
  {
    id: "t2",
    name: "Marcus Lindholm",
    role: "Architect",
    location: "Copenhagen",
    quote:
      "The Caramel Macchiato and Cold Brew are extraordinary—never overly sweet, always deep and balanced. I bring every visiting client here without hesitation.",
    rating: 5,
    favoriteDrink: "Cold Brew",
  },
  {
    id: "t3",
    name: "Sophia Al-Mansoor",
    role: "Event Producer",
    location: "Dubai",
    quote:
      "We hired IKRASHOP Coffee Catering for our annual design gala. The mobile espresso bar looked stunning and our guests are still talking about the Turkish Coffee.",
    rating: 5,
    favoriteDrink: "Turkish Coffee",
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    title: "Single-Origin Direct Trade",
    description:
      "We partner directly with high-altitude family farms in Ethiopia, Colombia, and Guatemala to ensure ethical harvests and extraordinary cup clarity.",
    stat: "100%",
    statLabel: "Traceable Beans",
  },
  {
    title: "Small-Batch Precision Roasting",
    description:
      "Roasted in small drums every week to preserve delicate aromatics, natural caramelized sugars, and balanced chocolate undertones.",
    stat: "48h",
    statLabel: "Peak Freshness",
  },
  {
    title: "Master Barista Craft",
    description:
      "Every espresso pull, steam curve, and pour-over bloom is calibrated daily by SCA-trained artisans who treat coffee as fine hospitality.",
    stat: "9-Bar",
    statLabel: "Exact Extraction",
  },
  {
    title: "Luxury Atmosphere",
    description:
      "Warm walnut, soft travertine, brass detailing, and serene lighting create an inviting international lounge built to linger in.",
    stat: "4.9★",
    statLabel: "Guest Rating",
  },
];

export const BRAND_CONTACT = {
  email: "iqromaxamedcali72@.com",
  phone: "+252 613 496099",
  address: "warta nbda ,calkamiin",
  hours: [
    { days: "Monday – Friday", time: "7:00 AM – 8:30 PM" },
    { days: "Saturday", time: "8:00 AM – 9:30 PM" },
    { days: "Sunday", time: "8:00 AM – 7:00 PM" },
  ],
};

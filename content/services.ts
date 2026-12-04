// Source: docs/service-model.md (v3). Structured data so it can move to a CMS later.

export type ServiceSlug = "brand" | "digital" | "campaigns" | "events" | "merch" | "gifting";

export type Service = {
  slug: ServiceSlug;
  /** Pillars only (01–04). Focus pages are unnumbered and sit under their parent. */
  number?: string;
  /** Focus pages: the pillar they belong to */
  parent?: ServiceSlug;
  title: string;
  /** Short line used in lists and cards */
  short: string;
  /** Two-tone headline: lead + quieter follow-on */
  statement: { lead: string; follow: string };
  intro: string;
  image: { src: string; alt: string };
  occasions?: string[];
  steps: { title: string; text: string }[];
  packageSlug: string;
  packageIntro: { lead: string; follow: string; text: string };
  /** Optional pointer to a sibling service, shown under "What's included" */
  crossLink?: { text: string; label: string; slug: ServiceSlug };
  /** Pillars appear on the home index; focus pages sit under a pillar */
  kind: "pillar" | "focus";
} & (
  | { items: string[]; itemGroups?: never }
  | { items?: never; itemGroups: { title: string; items: string[] }[] }
);

export const services: Service[] = [
  {
    slug: "brand",
    number: "01",
    title: "Brand Strategy & Identity",
    short: "Positioning, naming, identity and guidelines.",
    statement: { lead: "Clarity first.", follow: "Then character." },
    intro:
      "Whether you are starting out or refreshing an established business, we define what you stand for, then build an identity that works on screen, in print and in person.",
    image: { src: "/images/hero/brand-loma-shopfront.webp", alt: "The LOMA wordmark on a shop window and two tea cartons with hibiscus illustrations" },
    itemGroups: [
      { title: "Strategy", items: ["Brand discovery & research", "Positioning & messaging", "Naming"] },
      { title: "Identity", items: ["Visual identity (logo, colour and type)", "Verbal identity & tone of voice", "Motion identity (logo animation and motion rules)", "Brand refresh"] },
      { title: "Application", items: ["Packaging design", "Art & photography direction", "Brand guidelines"] },
    ],
    steps: [
      { title: "Discover", text: "Workshops, research and an audit of where your brand stands today." },
      { title: "Define", text: "Positioning, personality and the messages that set you apart." },
      { title: "Design", text: "Identity, system and the key pieces you need to launch." },
      { title: "Deliver", text: "Your team gets the identity files, guidelines for using them in print and on screen, and support as you roll out the brand." },
    ],
    packageSlug: "brand-launch",
    packageIntro: {
      lead: "Launching", follow: "a new identity?",
      text: "Brand Launch pairs your positioning and visual identity with a website and a launch kit.",
    },
    kind: "pillar",
  },
  {
    slug: "digital",
    number: "02",
    title: "Digital",
    short: "Websites, online shops, digital products, UI design, decks and reports.",
    statement: { lead: "Your brand,", follow: "working online." },
    intro:
      "We design the screens, build the software and test the journeys people take through your website or digital product. We also design pitch decks, company profiles and reports.",
    image: { src: "/images/hero/digital-website-across-screens.jpg", alt: "A skincare website displayed on a desktop monitor and laptop beside printed layouts" },
    items: [
      "Websites and landing pages",
      "E-commerce website design and development",
      "Digital product design and development",
      "Content management systems",
      "Web and app interface design",
      "Pitch decks and presentations",
      "Company profiles and annual reports",
      "Website care and hosting support",
    ],
    steps: [
      { title: "Plan", text: "Agree who the site or product is for and what people need to do with it." },
      { title: "Design", text: "Work through those tasks in wireframes, then design the screens people will use." },
      { title: "Build", text: "Connect the screens and test each task from start to finish." },
      { title: "Launch & care", text: "Take the product live, walk your team through it and agree how updates will be handled." },
    ],
    packageSlug: "brand-launch",
    packageIntro: {
      lead: "Launching a website", follow: "with a new identity?",
      text: "Our Brand Launch package brings brand strategy, visual identity and a website together. You can also brief us on a website or digital product on its own.",
    },
    kind: "pillar",
  },
  {
    slug: "campaigns",
    number: "03",
    title: "Campaigns & Activations",
    short: "Social, motion, out-of-home and activations.",
    statement: { lead: "Seen, shared", follow: "and remembered." },
    intro:
      "One idea carried across your feed, your billboard, your vehicles and your stand — designed, produced and installed by one team.",
    image: { src: "/images/hero/campaigns-street-billboard.webp", alt: "Illuminated roadside billboard reflected on wet pavement at dusk" },
    items: [
      "Campaign concepts",
      "Social content planning & production",
      "Social media management & paid campaigns",
      "Motion & brand video",
      "Billboards & out-of-home advertising",
      "Vehicle & booth branding",
      "Print & installation",
      "Events & launches",
    ],
    steps: [
      { title: "Idea", text: "One clear campaign thought built from your goal." },
      { title: "Plan", text: "Channels, content calendar and budget." },
      { title: "Produce", text: "Design, motion, print and installation." },
      { title: "Run & report", text: "Publish, manage and measure what worked." },
    ],
    packageSlug: "brand-partner",
    packageIntro: {
      lead: "Need ongoing", follow: "campaign support?",
      text: "With Brand Partner, we can plan your social content, manage your channels and produce motion and print each month.",
    },
    kind: "pillar",
  },
  {
    slug: "merch",
    number: "04",
    title: "Branded Merchandise & Print",
    short: "Branded stationery, apparel and print, made to your standard.",
    statement: { lead: "Things people", follow: "actually keep." },
    intro:
      "We design, produce and deliver branded apparel, welcome kits and print for your team, your customers and your events.",
    image: { src: "/images/stock/corporate-stationery.jpg", alt: "Blank corporate stationery flat lay" },
    items: [
      "Business stationery",
      "Brochures & flyers",
      "Event stationery",
      "Branded apparel",
      "Bags, bottles & pens",
      "Notepads & calendars",
      "Signage & roll-ups",
      "Corporate gift kits",
    ],
    steps: [
      { title: "Brief", text: "Quantities, budget, timeline and who it is for." },
      { title: "Design & sample", text: "Artwork and samples for your approval." },
      { title: "Produce", text: "Quality-checked production." },
      { title: "Deliver", text: "In bulk, to your office or your event." },
    ],
    packageSlug: "brand-partner",
    packageIntro: {
      lead: "Ordering print", follow: "throughout the year?",
      text: "With Brand Partner, your team can request branded print and gifts as you need them, with design support each month.",
    },
    crossLink: {
      text: "Need it delivered to each person, on a schedule?",
      label: "See Corporate Gifting",
      slug: "gifting",
    },
    kind: "pillar",
  },
  {
    slug: "events",
    parent: "campaigns",
    title: "Events",
    short: "From concept to the last guest out.",
    statement: { lead: "From concept to", follow: "the last guest out." },
    intro:
      "We plan, brand, produce and run events people remember — launches, conferences, staff events, pop-ups and roadshows.",
    image: { src: "/images/hero/events-innovateai-original.webp", alt: "Rows of chairs facing the blue-lit stage at the InnovateAI Conference in Lagos" },
    items: [
      "Product launches",
      "Conferences & meetups",
      "Staff events",
      "Pop-ups & roadshows",
    ],
    steps: [
      { title: "Event strategy & planning", text: "We agree what the event should achieve, develop the concept and theme, then plan the budget, schedule and running order." },
      { title: "Design & production", text: "We carry your identity through the stage, booths, signs, printed materials and guest kits." },
      { title: "Venue & suppliers", text: "We coordinate the venue team, caterers, sound and lighting crews, ushers and media." },
      { title: "On the day", text: "We oversee setup, guide guests through the room and keep the programme on time through to pack-down." },
    ],
    packageSlug: "brand-partner",
    packageIntro: {
      lead: "Planning a", follow: "series of events?",
      text: "With Brand Partner, we can design invitations, prepare event print and create social content for each date in your calendar.",
    },
    kind: "focus",
  },
  {
    slug: "gifting",
    parent: "merch",
    title: "Corporate Gifting",
    short: "Gifting, handled end to end.",
    statement: { lead: "Gifting,", follow: "handled end to end." },
    intro:
      "Tell us who it is for and when. We design the kit, pack it, store your stock, send it on schedule and deliver to each recipient — then report back.",
    image: { src: "/images/merch-selection/packing.webp", alt: "Hands arranging branded items in an open gift box" },
    occasions: [
      "Staff onboarding kits",
      "Conference & delegate kits",
      "Festive & year-end client gifts",
    ],
    items: [
      "Kit design",
      "Assembly & personal notes",
      "Stock storage",
      "Scheduled sends",
      "Delivery to each recipient",
      "Tracking & reporting",
    ],
    steps: [
      { title: "Design the kit", text: "Items, packaging and messaging that fit your brand." },
      { title: "Pack & store", text: "Assembled, personalised and stored with us." },
      { title: "Send", text: "On schedule — new hires, birthdays, festive seasons." },
      { title: "Deliver & report", text: "To every door, with tracking and a report." },
    ],
    packageSlug: "gifting-partner",
    packageIntro: {
      lead: "Sending gifts", follow: "every month?",
      text: "With Gifting Partner, we store your kits, send them to each recipient on schedule and give you a monthly delivery report.",
    },
    kind: "focus",
  },
];

export const pillars = services.filter((s) => s.kind === "pillar");
export const getService = (slug: string) => services.find((s) => s.slug === slug);
/** Focus pages that sit under a pillar */
export const childrenOf = (slug: ServiceSlug) => services.filter((s) => s.parent === slug);

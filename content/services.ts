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
  items: string[];
  steps: { title: string; text: string }[];
  packageSlug: string;
  /** Optional pointer to a sibling service, shown under "What's included" */
  crossLink?: { text: string; label: string; slug: ServiceSlug };
  /** Pillars appear on the home index; focus pages sit under a pillar */
  kind: "pillar" | "focus";
};

export const services: Service[] = [
  {
    slug: "brand",
    number: "01",
    title: "Brand Strategy & Identity",
    short: "Positioning, naming, identity and guidelines.",
    statement: { lead: "Clarity first.", follow: "Then character." },
    intro:
      "Whether you are starting out or refreshing an established business, we define what you stand for, then build an identity that works on screen, in print and in person.",
    image: { src: "/images/stock/brand-stationery.jpg", alt: "Brand stationery flat lay with letterhead, cards and envelopes" },
    items: [
      "Brand discovery & research",
      "Positioning & messaging",
      "Naming",
      "Visual identity",
      "Brand guidelines",
      "Verbal identity & tone of voice",
      "Motion identity",
      "Packaging design",
      "Art & photography direction",
      "Brand refresh",
    ],
    steps: [
      { title: "Discover", text: "Workshops, research and an audit of where your brand stands today." },
      { title: "Define", text: "Positioning, personality and the messages that set you apart." },
      { title: "Design", text: "Identity, system and the key pieces you need to launch." },
      { title: "Deliver", text: "Guidelines, files and rollout support across every touchpoint." },
    ],
    packageSlug: "brand-launch",
    kind: "pillar",
  },
  {
    slug: "digital",
    number: "02",
    title: "Digital",
    short: "Websites, UI, pitch decks and reports.",
    statement: { lead: "Your brand,", follow: "working online." },
    intro:
      "From a fast landing page to a full company website, designed and built in-house and easy for you to update — plus the decks and reports that win the room.",
    image: { src: "/images/stock/digital-ui.jpg", alt: "Laptop showing a UI design file" },
    items: [
      "Website design & build",
      "Landing pages",
      "CMS setup",
      "UI design for web & apps",
      "Pitch decks & presentations",
      "Annual reports",
      "Company profiles",
      "Website care & hosting support",
    ],
    steps: [
      { title: "Plan", text: "Goals, audience, sitemap and content." },
      { title: "Design", text: "Wireframes, then high-fidelity pages in your brand." },
      { title: "Build", text: "Fast, responsive, search-friendly development." },
      { title: "Launch & care", text: "Go live, train your team, keep it fresh." },
    ],
    packageSlug: "brand-launch",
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
    image: { src: "/images/stock/lagos-billboard.jpg", alt: "Large billboards on office buildings in Lagos" },
    items: [
      "Campaign concepts",
      "Social media content",
      "Page management",
      "Paid social campaigns",
      "Content plans",
      "Motion & brand video",
      "Billboards & OOH",
      "Car & booth branding",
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
    image: { src: "/images/stock/event-speaker.jpg", alt: "Speaker addressing an event from a podium in Nigeria" },
    items: [
      "Event strategy & planning",
      "Concept & theme",
      "Event branding & production",
      "Stage, booth & signage",
      "Delegate & guest kits",
      "Vendor & venue coordination",
      "On-the-day management",
      "Product launches",
      "Pop-ups & roadshows",
    ],
    steps: [
      { title: "Strategy & planning", text: "Concept, theme, budget, timeline and run of show." },
      { title: "Branding & production", text: "Backdrops, stage, booths, signage, stationery and kits." },
      { title: "Vendors & venue", text: "Venue, catering, sound, lighting, ushers and media." },
      { title: "On the day", text: "Setup, guest flow, timings and breakdown, handled." },
    ],
    packageSlug: "brand-partner",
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
    items: [
      "Kit design",
      "Assembly & personal notes",
      "Stock storage",
      "Scheduled sends",
      "Delivery to each recipient",
      "Tracking & reporting",
      "Staff onboarding kits",
      "Conference & delegate kits",
      "Festive & year-end client gifts",
    ],
    steps: [
      { title: "Design the kit", text: "Items, packaging and messaging that fit your brand." },
      { title: "Pack & store", text: "Assembled, personalised and stored with us." },
      { title: "Send", text: "On schedule — new hires, birthdays, festive seasons." },
      { title: "Deliver & report", text: "To every door, with tracking and a report." },
    ],
    packageSlug: "gifting-partner",
    kind: "focus",
  },
];

export const pillars = services.filter((s) => s.kind === "pillar");
export const getService = (slug: string) => services.find((s) => s.slug === slug);
/** Focus pages that sit under a pillar */
export const childrenOf = (slug: ServiceSlug) => services.filter((s) => s.parent === slug);

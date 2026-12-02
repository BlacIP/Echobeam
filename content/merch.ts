// Branded Merchandise & Print landing page content. Structured so it can move to a CMS later.

export type RangeItem = {
  title: string;
  /** What sits in this category, shown under the title */
  examples: string;
  image: { src: string; alt: string };
};

const drinkwareImage = {
  src: "/images/merch-selection/drinkware.webp",
  alt: "Two white bottles with printed lettering and loop caps",
};

export const merchMosaic = [
  { title: "Bags", image: { src: "/images/merch-selection/hero-tote.webp", alt: "Cobalt canvas tote draped over a matching chair" } },
  { title: "Drinkware", image: drinkwareImage },
  { title: "Notebooks", image: { src: "/images/merch-selection/hero-notebooks-custom.webp", alt: "Overlapping white spiral notebooks with the Pearl Isle Capital logo on their covers" } },
  { title: "Welcome kits", image: { src: "/images/merch-selection/hero-kit.webp", alt: "Coordinated tote, bottle and accessories in navy and cream" } },
];

export const range: RangeItem[] = [
  {
    title: "Business stationery",
    examples: "Letterheads, business cards, envelopes, folders",
    image: { src: "/images/merch-selection/stationery-suite.webp", alt: "Navy presentation folders with matching letterhead and business card on a wooden desk" },
  },
  {
    title: "Brochures & flyers",
    examples: "Company brochures, promotional flyers and folded leaflets",
    image: { src: "/images/merch-selection/stationery.webp", alt: "Printed presentation folder with a colourful geometric border" },
  },
  {
    title: "Event stationery",
    examples: "Name badges, lanyards, wristbands, passes",
    image: { src: "/images/merch-selection/milaq-badges.webp", alt: "Green and lime Milaq ID badges clipped to a dark green lanyard" },
  },
  {
    title: "Branded apparel",
    examples: "Tees, polos, caps, hoodies, uniforms",
    image: { src: "/images/merch-selection/apparel.webp", alt: "Folded branded shirts in teal, purple and burgundy" },
  },
  {
    title: "Bags, bottles & pens",
    examples: "Tote bags, water bottles and branded pens",
    image: { src: "/images/merch-selection/bags.webp", alt: "Hand holding a printed tote with colourful geometric panels" },
  },
  {
    title: "Notepads & calendars",
    examples: "Notebooks, notepads, diaries, pens, calendars",
    image: { src: "/images/merch-selection/notebooks.webp", alt: "Spiral notebook and writing tools arranged with printed stationery" },
  },
  {
    title: "Signage & roll-ups",
    examples: "Roll-ups, backdrops, banners, table cloths",
    image: { src: "/images/merch-selection/signage.webp", alt: "Coordinated blue exhibition stand with printed panels and counter" },
  },
  {
    title: "Corporate gift kits",
    examples: "Welcome kits, boxes, sleeves, inserts",
    image: { src: "/images/merch-selection/packaging.webp", alt: "Rows of presentation boxes wrapped in navy printed sleeves" },
  },
];

/** Print work that sits alongside the merch range */
export const printList = [
  "Business cards",
  "Letterheads & envelopes",
  "Brochures & flyers",
  "Company profiles",
  "Event programmes",
  "Invitations",
  "Certificates",
  "Calendars & diaries",
  "Stickers & labels",
  "Posters",
];

export type UseCase = { title: string; text: string; kit: string[] };

export const useCases: UseCase[] = [
  {
    title: "Welcoming new staff",
    text: "First days feel better when the desk is ready. A kit that says they belong here.",
    kit: ["Notebook & pen", "Branded tee", "Bottle", "Welcome card"],
  },
  {
    title: "Launches & campaigns",
    text: "Put the campaign in people’s hands, not just on their screens.",
    kit: ["Campaign tees & caps", "Totes", "Flyers", "Stickers"],
  },
  {
    title: "Events & conferences",
    text: "Badges, bags and stage signage that all look like the same event.",
    kit: ["Badges & lanyards", "Delegate bags", "Roll-ups", "Programmes"],
  },
  {
    title: "Everyday brand presence",
    text: "The pieces your team uses every day, done to the same standard as your logo.",
    kit: ["Business cards", "Letterheads", "Uniforms", "Desk calendars"],
  },
  {
    title: "Thanking clients & partners",
    text: "Something useful and well made, so it stays on the desk long after the meeting.",
    kit: ["Premium notebook", "Flask", "Gift box", "Handwritten note"],
  },
];

/** Short promises shown under the hero */
export const promises = ["Samples before production", "Made to your brand guidelines", "Delivered to your office or event"];

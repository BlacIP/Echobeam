// Site-wide facts. Confirm before launch: founding year, email, handle, address (see docs/service-model.md).
export const site = {
  name: "Echobeam",
  url: "https://echobeamdigital.com",
  tagline: "We build brands and bring them to life.",
  description:
    "Echobeam is an independent brand studio in Lagos, Nigeria. Brand strategy and identity, websites, digital products, campaigns, events, branded merch and corporate gifting — designed, produced and delivered by one team.",
  founded: 2018,
  formerName: "Edge Media",
  contact: {
    phone: "+234 8140734966",
    phoneHref: "tel:+2348140734966",
    whatsappHref: "https://wa.me/2348140734966",
    email: "info@echobeamdigital.com",
    instagram: "@echobeamprint",
    instagramHref: "https://instagram.com/echobeamprint",
    address: ["103 Bajulaye Road", "Shomolu, Lagos", "Nigeria"],
  },
  nav: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Notes", href: "/notes" },
    { label: "Packages", href: "/packages" },
    { label: "Studio", href: "/studio" },
  ],
  sectors: [
    "Fintech & Payments",
    "Banking & Insurance",
    "Real Estate",
    "Beauty & Retail",
    "Food & Hospitality",
    "Education",
    "Healthcare",
    "Events & Weddings",
    "Non-profits",
  ],
  // Only list clients who are happy to be named publicly.
  clients: ["eTranzact", "Credo", "Beauty Hut", "Arlington Insurance Brokers", "Brisktrade", "Paylode"],
  values: [
    { title: "We bring energy", text: "Real enthusiasm for ideas, and we listen to every voice in the room." },
    { title: "We have talent", text: "A team that grows together and pushes further on every brief." },
    { title: "We are authentic", text: "Open, honest and down to earth. No pretending." },
    { title: "We build connections", text: "We become part of your team, and partnerships become friendships." },
  ],
} as const;

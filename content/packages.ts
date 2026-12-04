// Source: docs/service-model.md — "Ways to work with us"
export type Package = {
  slug: string;
  name: string;
  tag: string;
  engagement: "project" | "monthly";
  for: string;
  includes: string[];
  featured?: boolean;
};

export const packages: Package[] = [
  {
    slug: "brand-starter",
    name: "Brand Starter",
    tag: "3–4 weeks",
    engagement: "project",
    for: "New businesses and small teams",
    includes: ["Logo, colours & type", "Mini brand guidelines", "Stationery set", "Social media templates"],
  },
  {
    slug: "brand-launch",
    name: "Brand Launch",
    tag: "Most popular · 8–12 weeks",
    engagement: "project",
    for: "Growing companies and rebrands",
    includes: [
      "Discovery & positioning",
      "Full identity & guidelines",
      "Motion logo",
      "Website design & build",
      "Launch merch kit",
    ],
    featured: true,
  },
  {
    slug: "brand-partner",
    name: "Brand Partner",
    tag: "Monthly",
    engagement: "monthly",
    for: "Teams that need ongoing support",
    includes: ["Ongoing design support", "Social media management", "Motion content", "Print & gifting on demand"],
  },
  {
    slug: "gifting-partner",
    name: "Gifting Partner",
    tag: "Monthly",
    engagement: "monthly",
    for: "HR and marketing teams that gift often",
    includes: [
      "Stock stored with us",
      "Kits on demand",
      "Scheduled sends",
      "Delivery to each recipient",
      "Monthly report",
    ],
  },
];

export const getPackage = (slug: string) => packages.find((p) => p.slug === slug);

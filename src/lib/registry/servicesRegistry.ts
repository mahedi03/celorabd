export interface ServiceItemConfig {
  id: string;
  slug: string;
  title: string;
  category: string;
  route: string;
}

export const CELERO_SOLUTIONS_REGISTRY: ServiceItemConfig[] = [
  {
    id: "celero-lives",
    slug: "celero-lives",
    title: "Celero Lives Ltd. (DFS & Distribution)",
    category: "Strategic Business Units",
    route: "/celero-lives",
  },
  {
    id: "shetu-digital",
    slug: "shetu-digital",
    title: "Shetu Digital Ltd. (Micro-SME Ecosystem)",
    category: "Strategic Business Units",
    route: "/shetu-digital",
  },
  {
    id: "pure-lives",
    slug: "pure-lives",
    title: "Pure Lives Ltd. (B2C Health & Nutrition)",
    category: "Strategic Business Units",
    route: "/pure-lives",
  },
  {
    id: "sbus",
    slug: "sbus",
    title: "All Strategic Business Units",
    category: "Corporate",
    route: "/sbus",
  },
  {
    id: "founder-and-management",
    slug: "founder-and-management",
    title: "Founder & Management",
    category: "Corporate",
    route: "/founder-and-management",
  },
];

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface SBUItem {
  id: string;
  name: string;
  shortName: string;
  href: string;
  tagline: string;
  summary: string;
  activities: string[];
  cardImage: string;
  overviewImage: string;
  externalUrl?: string;
}

export interface WorkPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface ClientItem {
  name: string;
  logo: string;
  sector: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface PartnerActivity {
  number: string;
  title: string;
  description: string;
}

export interface MediaEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  category: "Retreats & Picnics" | "Business & Launches" | "Community & Sports";
  images: string[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

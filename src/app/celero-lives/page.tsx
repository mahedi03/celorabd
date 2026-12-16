import type { Metadata } from "next";
import {
  Hero,
  Overview,
  Achievements,
  PartnerActivities,
} from "@/components/pages/celero-lives";
import CTASection from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Celero Lives Ltd.",
  description:
    "Celero Lives Limited delivers Digital Financial Services (DFS), automotive and industrial lubricants, and nationwide distribution — serving 14,000 daily agents and over $2,587M in transactions.",
  alternates: {
    canonical: "/celero-lives",
  },
};

export default function CeleroLivesPage() {
  return (
    <>
      <Hero />
      <Overview />
      <Achievements />
      <PartnerActivities />
      <CTASection
        eyebrow="DISTRIBUTION PARTNERSHIPS"
        heading="Partner with Celero Lives."
        description="Leverage our nationwide field force, liquidity management, and compliance infrastructure."
        primaryLabel="Contact Our Team"
        primaryHref="/contact"
        secondaryLabel="Explore Shetu Digital"
        secondaryHref="/shetu-digital"
        theme="dark"
      />
    </>
  );
}

import type { Metadata } from "next";
import {
  Hero,
  Overview,
  StrategicPartnerships,
} from "@/components/pages/shetu-digital";
import CTASection from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Shetu Digital Ltd.",
  description:
    "Shetu Digital is an integrated B2B marketplace, commodity delivery, and fintech technology platform empowering Micro-SMEs and strategic regional partnerships.",
  alternates: {
    canonical: "/shetu-digital",
  },
};

export default function ShetuDigitalPage() {
  return (
    <>
      <Hero />
      <Overview />
      <StrategicPartnerships />
      <CTASection
        eyebrow="TECHNOLOGY COLLABORATION"
        heading="Build with Shetu Digital."
        description="Explore strategic partnerships in fintech, BNPL, SME commerce, and cross-border product development."
        primaryLabel="Discuss a Partnership"
        primaryHref="/contact"
        secondaryLabel="Explore Pure Lives"
        secondaryHref="/pure-lives"
        theme="light"
      />
    </>
  );
}

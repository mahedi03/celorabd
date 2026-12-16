import type { Metadata } from "next";
import { Hero, BusinessUnits, SynergySection } from "@/components/pages/sbus";
import CTASection from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Strategic Business Units (SBUs)",
  description:
    "Explore Celero Group's three strategic business units: Celero Lives Ltd., Shetu Digital Ltd., and Pure Lives Ltd.",
  alternates: {
    canonical: "/sbus",
  },
};

export default function SBUsPage() {
  return (
    <>
      <Hero />
      <BusinessUnits />
      <SynergySection />
      <CTASection
        eyebrow="PARTNERSHIP INQUIRIES"
        heading="Partner with Celero Group."
        description="Connect with our team to explore nationwide distribution, fintech solutions, or commercial partnerships."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        theme="light"
      />
    </>
  );
}

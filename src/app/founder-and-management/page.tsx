import type { Metadata } from "next";
import {
  Hero,
  FounderSection,
  BookHighlight,
  ManagementSection,
} from "@/components/pages/founder-management";
import CTASection from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Founder & Management",
  description:
    "Meet Rezaul Hossain, Founder, Managing Director & CEO of Celero Limited, and explore the Celero Group management team with 228+ years of collective leadership experience.",
  alternates: {
    canonical: "/founder-and-management",
  },
};

export default function FounderManagementPage() {
  return (
    <>
      <Hero />
      <FounderSection />
      <BookHighlight />
      <ManagementSection />
      <CTASection
        eyebrow="WORK WITH OUR LEADERSHIP"
        heading="Explore our strategic business units."
        description="Discover how Celero Group's leadership translates operational discipline into nationwide impact."
        primaryLabel="Contact Our Team"
        primaryHref="/contact"
        secondaryLabel="View SBUs"
        secondaryHref="/sbus"
        theme="dark"
      />
    </>
  );
}

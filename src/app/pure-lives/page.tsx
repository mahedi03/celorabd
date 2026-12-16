import type { Metadata } from "next";
import {
  Hero,
  Overview,
  Achievements,
  EcommerceSection,
} from "@/components/pages/pure-lives";
import CTASection from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Pure Lives Ltd.",
  description:
    "Pure Lives Limited is a reliable B2C provider of safe, authentic food and healthy diet solutions through e-commerce and physical retail, serving 20,000+ customers.",
  alternates: {
    canonical: "/pure-lives",
  },
};

export default function PureLivesPage() {
  return (
    <>
      <Hero />
      <Overview />
      <Achievements />
      <EcommerceSection />
      <CTASection
        eyebrow="CONNECT WITH PURE LIVES"
        heading="Interested in our B2C food and health solutions?"
        description="Reach out to our team for distribution, sourcing, or retail inquiries."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Explore Celero Lives"
        secondaryHref="/celero-lives"
        theme="dark"
      />
    </>
  );
}

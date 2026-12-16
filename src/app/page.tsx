import type { Metadata } from "next";
import {
  Hero,
  AboutSection,
  AssociatedCompanies,
  Strengths,
  WorkPrinciples,
  DistributionArea,
  ClientSection,
  CTASection,
} from "@/components/pages/home";

export const metadata: Metadata = {
  title: "Celero Group | Technology-Driven Distribution & Digital Platforms",
  description:
    "Celero Group is a technologically advanced distribution, delivery, online, and digital platform management company in Bangladesh — home to Celero Lives, Shetu Digital, and Pure Lives.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <AssociatedCompanies />
      <Strengths />
      <WorkPrinciples />
      <DistributionArea />
      <ClientSection />
      <CTASection />
    </>
  );
}

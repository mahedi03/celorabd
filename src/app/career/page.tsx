import type { Metadata } from "next";
import {
  Hero,
  CareerOpportunities,
  ApplicationForm,
} from "@/components/pages/career";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Explore career opportunities across Celero Group — Celero Lives, Shetu Digital, and Pure Lives — and submit your application.",
  alternates: {
    canonical: "/career",
  },
};

export default function CareerPage() {
  return (
    <>
      <Hero />
      <CareerOpportunities />
      <ApplicationForm />
    </>
  );
}

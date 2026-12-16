import SharedCTASection from "@/components/ui/CTASection";

export default function CTASection() {
  return (
    <SharedCTASection
      eyebrow="GET IN TOUCH"
      heading="Ready to get started?"
      description="Join Celero's journey towards technological advancement and nationwide distribution today."
      primaryLabel="Contact Now"
      primaryHref="/contact"
      secondaryLabel="Explore Career Opportunities"
      secondaryHref="/career"
      theme="dark"
    />
  );
}

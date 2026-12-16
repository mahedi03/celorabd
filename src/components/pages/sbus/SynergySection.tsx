import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const SYNERGY_PILLARS = [
  {
    code: "01 / DISTRIBUTION",
    title: "Celero Lives Ltd.",
    detail:
      "Nationwide field force executing digital financial services (DFS) rebalancing, merchant onboarding, and automotive & industrial lubricant distribution.",
  },
  {
    code: "02 / B2B PLATFORM",
    title: "Shetu Digital Ltd.",
    detail:
      "Micro-SME ecosystem integrating marketplace commerce, commodity delivery, and fintech software solutions to reduce middleman layers.",
  },
  {
    code: "03 / B2C COMMERCE",
    title: "Pure Lives Ltd.",
    detail:
      "Direct-to-consumer e-commerce and physical retail providing safe, unadulterated food and healthy diet products to households.",
  },
];

export default function SynergySection() {
  return (
    <section className="bg-canvas-dark py-[88px] text-canvas md:py-[120px]">
      <Container>
        <SectionHeading
          eyebrow="GROUP SYNERGY"
          heading="One integrated value chain."
          description="Each strategic business unit reinforces the others — combining physical field logistics, digital commerce, and customer-first execution."
          theme="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SYNERGY_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="rounded-[6px] border border-surface-3 bg-surface-1 p-6 md:p-8"
            >
              <p className="type-mono-eyebrow text-ink-tertiary">
                {pillar.code}
              </p>
              <h3 className="type-heading-md mt-3 text-canvas">
                {pillar.title}
              </h3>
              <p className="type-body-sm mt-3 text-ink-tertiary">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

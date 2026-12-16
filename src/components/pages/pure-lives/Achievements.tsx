import { PURE_LIVES_DATA } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Achievements() {
  return (
    <section className="bg-canvas-dark py-[88px] text-canvas md:py-[120px]">
      <Container>
        <SectionHeading
          eyebrow={`OUR ACHIEVEMENTS · ${PURE_LIVES_DATA.achievementPeriod}`}
          heading="Growing trust across Bangladeshi households."
          description="Verified B2C performance milestones delivered between September 2022 and July 2024."
          theme="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PURE_LIVES_DATA.achievements.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[6px] border border-surface-3 bg-surface-1 p-8 md:p-10"
            >
              <p className="type-display-lg text-canvas">{metric.value}</p>
              <p className="type-heading-md mt-3 text-ink-tertiary">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

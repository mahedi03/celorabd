import { CELERO_LIVES_DATA } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Achievements() {
  return (
    <section className="bg-canvas-dark py-[88px] text-canvas md:py-[120px]">
      <Container>
        <SectionHeading
          eyebrow={`OUR ACHIEVEMENTS · ${CELERO_LIVES_DATA.achievementPeriod}`}
          heading="Measured impact across digital financial services."
          description="Verified operational milestones achieved across our nationwide agent and merchant network from January 2019 to July 2024."
          theme="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CELERO_LIVES_DATA.achievements.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[6px] border border-surface-3 bg-surface-1 p-6 md:p-8"
            >
              <p className="type-display-md text-canvas">{metric.value}</p>
              <p className="type-body-sm mt-3 text-ink-tertiary">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

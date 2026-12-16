import { CELERO_LIVES_DATA } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function PartnerActivities() {
  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <SectionHeading
          eyebrow="KEY ACTIVITIES FOR PARTNERS"
          heading="End-to-end field execution and compliance."
          description="Structured daily operations supporting partner networks across acquisition, liquidity rebalancing, merchandising, and reconciliation."
          theme="light"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CELERO_LIVES_DATA.partnerActivities.map((activity) => (
            <article
              key={activity.number}
              className="rounded-[6px] border border-hairline bg-surface-light p-6 md:p-8"
            >
              <span className="type-mono-eyebrow text-ink-muted">
                ACTIVITY {activity.number}
              </span>
              <h3 className="type-heading-md mt-3 text-ink">
                {activity.title}
              </h3>
              <p className="type-body-sm mt-3 text-ink-soft">
                {activity.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

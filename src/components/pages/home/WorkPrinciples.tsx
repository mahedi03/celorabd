import { WORK_PRINCIPLES } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function WorkPrinciples() {
  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <SectionHeading
          eyebrow="WORK PRINCIPLES"
          heading="Principles that guide every operation."
          description="How Celero Group builds enduring value for customers, strategic partners, and employees."
          theme="light"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WORK_PRINCIPLES.map((principle) => (
            <article
              key={principle.number}
              className="flex flex-col justify-between rounded-[6px] border border-hairline bg-surface-light p-6 md:p-8"
            >
              <div>
                <span className="type-mono-eyebrow text-ink-muted">
                  PRINCIPLE {principle.number}
                </span>
                <h3 className="type-heading-md mt-4 text-ink">
                  {principle.title}
                </h3>
                <p className="type-body-sm mt-4 text-ink-soft">
                  {principle.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

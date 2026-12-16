import { SHETU_DIGITAL_DATA } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function StrategicPartnerships() {
  return (
    <section className="bg-canvas-dark py-[88px] text-canvas md:py-[120px]">
      <Container>
        <SectionHeading
          eyebrow="STRATEGIC PARTNERSHIPS"
          heading="Opportunities to work through strategic partnerships."
          description="Nine technology, fintech, and distribution solution domains where Shetu Digital collaborates with regional and international partners."
          theme="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SHETU_DIGITAL_DATA.partnerships.map((item) => (
            <article
              key={item.number}
              className="rounded-[6px] border border-surface-3 bg-surface-1 p-6 md:p-8"
            >
              <span className="type-mono-eyebrow text-ink-tertiary">
                SOLUTION {item.number}
              </span>
              <h3 className="type-heading-md mt-3 text-canvas">
                {item.title}
              </h3>
              <p className="type-body-sm mt-3 text-ink-tertiary">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

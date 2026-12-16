import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SBUS } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function AssociatedCompanies() {
  return (
    <section className="bg-canvas pb-[72px] md:pb-[112px]">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="STRATEGIC BUSINESS UNITS"
            heading="Celero Associated Companies."
            description="Three integrated business units operating across digital financial services, Micro-SME commerce, and direct-to-consumer health and food solutions."
            theme="light"
          />
          <Link
            href="/sbus"
            className="type-body-md inline-flex items-center gap-2 text-ink transition-colors hover:text-ink-soft"
          >
            <span className="mint-underline">View all business units</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SBUS.map((sbu, index) => {
            // Adyen spec: alternating surface-light (#f4f5f6) and surface-sand (#e6e4e2)
            const cardBg =
              index === 1 ? "bg-surface-sand" : "bg-surface-light";

            return (
              <article
                key={sbu.id}
                className={`group flex flex-col overflow-hidden rounded-[6px] border border-hairline ${cardBg}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas-dark">
                  <Image
                    src={sbu.cardImage}
                    alt={sbu.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="type-mono-eyebrow text-ink-muted">
                      SBU 0{index + 1}
                    </p>
                    <h3 className="type-display-md mt-2 !text-[24px] text-ink">
                      {sbu.name}
                    </h3>
                    <p className="type-body-sm mt-3 text-ink-soft">
                      {sbu.tagline}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-hairline pt-4">
                      {sbu.activities.map((activity) => (
                        <li
                          key={activity}
                          className="flex items-center gap-2.5 text-[15px] text-ink"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-none bg-ink"
                          />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href={sbu.href}
                      className="type-body-md inline-flex items-center gap-2 text-ink transition-colors hover:text-ink-soft"
                    >
                      <span>Explore {sbu.shortName}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

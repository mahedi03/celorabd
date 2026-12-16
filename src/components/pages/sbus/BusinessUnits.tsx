import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SBUS } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";
import Button from "@/components/ui/Button";

export default function BusinessUnits() {
  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <div className="space-y-12">
          {SBUS.map((sbu, index) => {
            const isReversed = index % 2 === 1;
            const bgClass =
              index === 1 ? "bg-surface-sand" : "bg-surface-light";

            return (
              <article
                key={sbu.id}
                className={`grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[6px] border border-hairline p-6 md:p-10 lg:grid-cols-12 lg:gap-12 ${bgClass}`}
              >
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <MonoEyebrow theme="light" className="mb-3">
                    {`BUSINESS UNIT 0${index + 1}`}
                  </MonoEyebrow>
                  <h2 className="type-display-md text-ink">{sbu.name}</h2>
                  <p className="type-body-md mt-2 text-ink-soft">
                    {sbu.tagline}
                  </p>
                  <p className="type-body-sm mt-4 text-ink-soft">
                    {sbu.summary}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-hairline pt-5 sm:grid-cols-2">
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

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Button href={sbu.href} variant="primary">
                      <span>Explore {sbu.shortName}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    {sbu.externalUrl ? (
                      <Button
                        href={sbu.externalUrl}
                        external
                        variant="ghost"
                      >
                        <span>Visit sabujuddyog.com</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    ) : null}
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-hairline bg-canvas-dark">
                    <Image
                      src={sbu.cardImage}
                      alt={sbu.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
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

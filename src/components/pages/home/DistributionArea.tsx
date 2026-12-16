import Image from "next/image";
import { MapPin } from "lucide-react";
import { DISTRIBUTION_AREAS } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function DistributionArea() {
  return (
    <section className="border-y border-hairline bg-surface-light py-[72px] md:py-[112px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="DISTRIBUTION AREA"
              heading="Master distribution across 8 key regions."
              description={DISTRIBUTION_AREAS.intro}
              theme="light"
            />

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-[6px] border border-hairline bg-canvas p-6">
                <p className="type-mono-eyebrow text-ink-muted">
                  INSIDE DHAKA
                </p>
                <ul className="mt-4 space-y-3">
                  {DISTRIBUTION_AREAS.insideDhaka.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2.5 type-body-md text-ink"
                    >
                      <MapPin
                        className="h-4 w-4 shrink-0 text-ink-muted"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[6px] border border-hairline bg-canvas p-6">
                <p className="type-mono-eyebrow text-ink-muted">
                  OUTSIDE DHAKA
                </p>
                <ul className="mt-4 space-y-3">
                  {DISTRIBUTION_AREAS.outsideDhaka.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2.5 type-body-md text-ink"
                    >
                      <MapPin
                        className="h-4 w-4 shrink-0 text-ink-muted"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-hairline bg-canvas p-4">
              <Image
                src={DISTRIBUTION_AREAS.image}
                alt="Celero Group nationwide technological distribution coverage"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

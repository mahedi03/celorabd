import Image from "next/image";
import { FOUNDER_DATA } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function FounderSection() {
  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Portrait & Positions */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[6px] border border-hairline bg-surface-light">
              <div className="relative aspect-[4/5] w-full bg-surface-sand">
                <Image
                  src={FOUNDER_DATA.image}
                  alt={FOUNDER_DATA.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6">
                <p className="type-mono-eyebrow text-ink-muted">
                  {FOUNDER_DATA.roleLabel}
                </p>
                <h2 className="type-display-md mt-2 text-ink">
                  {FOUNDER_DATA.name}
                </h2>
                <ul className="mt-4 space-y-2 border-t border-hairline pt-4">
                  {FOUNDER_DATA.positions.map((pos) => (
                    <li
                      key={pos}
                      className="flex items-start gap-2.5 text-[15px] text-ink-soft"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-none bg-ink"
                      />
                      <span>{pos}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Primary Biography */}
          <div className="lg:col-span-7 lg:pt-2">
            <MonoEyebrow theme="light" className="mb-4">
              THE FOUNDER
            </MonoEyebrow>
            <h2 className="type-display-md text-ink">
              Transforming Bangladesh from Wireless to Cashless.
            </h2>

            <div className="mt-6 space-y-5">
              {FOUNDER_DATA.bioPrimary.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="type-body-sm text-ink-soft">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Verified leadership milestones */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-hairline pt-8 sm:grid-cols-3">
              <div className="rounded-[6px] border border-hairline bg-surface-light p-5">
                <p className="type-display-md text-ink">29+ Years</p>
                <p className="type-body-sm mt-1 text-ink-muted">
                  Telecom, ICT &amp; DFS leadership
                </p>
              </div>
              <div className="rounded-[6px] border border-hairline bg-surface-light p-5">
                <p className="type-display-md text-ink">22M+</p>
                <p className="type-body-sm mt-1 text-ink-muted">
                  Customers scaled at bKash as CCO
                </p>
              </div>
              <div className="rounded-[6px] border border-hairline bg-surface-light p-5">
                <p className="type-display-md text-ink">500+</p>
                <p className="type-body-sm mt-1 text-ink-muted">
                  Multidisciplinary team members
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

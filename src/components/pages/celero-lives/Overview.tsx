import Image from "next/image";
import { CELERO_LIVES_DATA, SBUS } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function Overview() {
  const sbu = SBUS[0];

  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MonoEyebrow theme="light" className="mb-4">
              COMPANY OVERVIEW
            </MonoEyebrow>
            <h2 className="type-display-md text-ink">
              A non-traditional operating model built for scale.
            </h2>

            <div className="mt-6 space-y-4">
              {CELERO_LIVES_DATA.overview.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 30)}
                  className="type-body-sm text-ink-soft"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 border-t border-hairline pt-6">
              <p className="type-mono-eyebrow text-ink-muted">
                CORE BUSINESS AREAS
              </p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {sbu.activities.map((activity) => (
                  <li
                    key={activity}
                    className="rounded-[6px] border border-hairline bg-surface-light px-4 py-2 text-[15px] text-ink"
                  >
                    {activity}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-hairline bg-surface-light">
              <Image
                src={sbu.overviewImage}
                alt="Celero Lives field distribution and operations"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SBUS, SHETU_DIGITAL_DATA } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function Overview() {
  const sbu = SBUS[1];

  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MonoEyebrow theme="light" className="mb-4">
              MICRO-SME ECOSYSTEM
            </MonoEyebrow>
            <h2 className="type-display-md text-ink">
              Empowering Micro-SMEs through integrated commerce and fintech.
            </h2>

            <div className="mt-6 space-y-4">
              {SHETU_DIGITAL_DATA.overview.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 30)}
                  className="type-body-sm text-ink-soft"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-hairline pt-6 sm:grid-cols-2">
              <div className="rounded-[6px] border border-hairline bg-surface-light p-5">
                <p className="type-mono-eyebrow text-ink-muted">PART 01 · B2B</p>
                <h3 className="type-heading-md mt-2 text-ink">Shetu Digital</h3>
                <p className="type-body-sm mt-1 text-ink-soft">
                  B2B marketplace, commodity delivery, and digital financial
                  solutions for Micro-SMEs.
                </p>
              </div>
              <Link
                href="/pure-lives"
                className="group rounded-[6px] border border-hairline bg-surface-sand p-5 transition-colors hover:border-ink"
              >
                <p className="type-mono-eyebrow text-ink-muted">PART 02 · B2C</p>
                <h3 className="type-heading-md mt-2 flex items-center justify-between text-ink">
                  <span>Pure Lives Ltd.</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </h3>
                <p className="type-body-sm mt-1 text-ink-soft">
                  Direct-to-consumer e-commerce and physical retail for safe
                  food and health solutions.
                </p>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-hairline bg-surface-light">
              <Image
                src={sbu.overviewImage}
                alt="Shetu Digital platform and logistics operations"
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

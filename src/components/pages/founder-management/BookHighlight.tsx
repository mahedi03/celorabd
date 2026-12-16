import Image from "next/image";
import { FOUNDER_DATA } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function BookHighlight() {
  return (
    <section className="bg-canvas-dark py-[88px] text-canvas md:py-[120px]">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Book Cover */}
          <div className="lg:col-span-4">
            <div className="rounded-[6px] border border-surface-3 bg-surface-1 p-6">
              <MonoEyebrow theme="dark" className="mb-4">
                AUTHOR
              </MonoEyebrow>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[6px] bg-surface-2">
                <Image
                  src={FOUNDER_DATA.book.coverImage}
                  alt={`${FOUNDER_DATA.book.title} by ${FOUNDER_DATA.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <h3 className="type-heading-md mt-5 text-canvas">
                {FOUNDER_DATA.book.title}
              </h3>
              <p className="type-body-sm mt-2 text-ink-tertiary">
                {FOUNDER_DATA.book.summary}
              </p>
            </div>
          </div>

          {/* Extended Leadership Journey */}
          <div className="lg:col-span-8">
            <MonoEyebrow theme="dark" className="mb-4">
              INITIATIVES &amp; BOARD ROLES
            </MonoEyebrow>
            <h2 className="type-display-md text-canvas">
              Building inclusive fintech and Micro-SME ecosystems.
            </h2>
            <div className="mt-6 space-y-5">
              {FOUNDER_DATA.bioSecondary.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="type-body-sm text-ink-tertiary"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

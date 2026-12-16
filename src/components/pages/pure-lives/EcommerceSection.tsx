import Image from "next/image";
import { PURE_LIVES_DATA } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function EcommerceSection() {
  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <SectionHeading
          eyebrow="OMNICHANNEL RETAIL"
          heading="E-Commerce and Physical Shop."
          description="Reaching consumers both online and in person with transparent sourcing and quality assurance."
          theme="light"
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-6 lg:col-span-6">
            {PURE_LIVES_DATA.channels.map((channel, index) => (
              <article
                key={channel.title}
                className={`rounded-[6px] border border-hairline p-6 md:p-8 ${index === 0 ? "bg-surface-light" : "bg-surface-sand"
                  }`}
              >
                <p className="type-mono-eyebrow text-ink-muted">
                  CHANNEL 0{index + 1}
                </p>
                <h3 className="type-display-md mt-2 !text-[24px] text-ink">
                  {channel.title}
                </h3>
                <p className="type-body-sm mt-3 text-ink-soft">
                  {channel.description}
                </p>
              </article>
            ))}
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] w-full overflow-hidden rounded-[6px] border border-hairline bg-surface-light">
              <Image
                src="/assets/pure-lives/pure-lives-revamp.webp"
                alt="Pure Lives B2C Brand Revamp Inauguration in Adabor"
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

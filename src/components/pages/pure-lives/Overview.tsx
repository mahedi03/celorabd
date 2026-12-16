import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { PURE_LIVES_DATA, SBUS } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";
import Button from "@/components/ui/Button";

export default function Overview() {
  const sbu = SBUS[2];

  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MonoEyebrow theme="light" className="mb-4">
              SAFE &amp; AUTHENTIC NUTRITION
            </MonoEyebrow>
            <h2 className="type-display-md text-ink">
              Committed to a healthier community.
            </h2>
            <p className="type-heading-md mt-6 text-ink-muted">
              {PURE_LIVES_DATA.overview}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={PURE_LIVES_DATA.externalUrl} external variant="primary">
                <span>Visit Sabuj Uddyog</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
              <span className="type-mono-eyebrow text-ink-muted">
                sabujuddyog.com
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-hairline bg-surface-light">
              <Image
                src={sbu.overviewImage}
                alt="Pure Lives authentic food and health products"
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

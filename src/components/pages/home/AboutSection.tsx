import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ABOUT_CELERO } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";
import Button from "@/components/ui/Button";

export default function AboutSection() {
  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <MonoEyebrow theme="light" className="mb-4">
              {ABOUT_CELERO.eyebrow}
            </MonoEyebrow>
            <h2 className="type-display-md text-ink">
              About the Celero Group.
            </h2>
            <p className="type-heading-md mt-6 text-ink-muted">
              {ABOUT_CELERO.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/founder-and-management" variant="ghost">
                <span>Founder &amp; Management</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/sbus" variant="ghost">
                <span>Explore SBUs</span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-hairline bg-surface-light">
              <Image
                src={ABOUT_CELERO.image}
                alt="Celero Group leadership and team members"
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

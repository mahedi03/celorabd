import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-68px)] max-h-[860px] items-center overflow-hidden bg-canvas-dark text-canvas">
      {/* Full-bleed photographic backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/assets/hero/hero-banner.webp"
          alt="Celero Group nationwide technology and distribution operations"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        {/* Adyen spec: dark scrim + bottom fade into surface-1 (#0d1e2e) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-canvas-dark/70 via-canvas-dark/55 to-surface-1"
        />
      </div>

      {/* Centered content column (~720px max-width), zero decorative chrome */}
      <Container className="relative z-10 py-[120px] md:py-[160px]">
        <div className="mx-auto max-w-[760px] text-center animate-band">
          <MonoEyebrow theme="dark" className="mb-6 justify-center">
            NATIONWIDE TECHNOLOGY &amp; DISTRIBUTION
          </MonoEyebrow>
          <h1 className="type-display-lg text-canvas">
            Technology-driven distribution built around people.
          </h1>
          <p className="type-heading-md mx-auto mt-6 max-w-[640px] text-canvas/80">
            Successful transformation of technology depends on understanding
            customers&apos; behavior.
          </p>
          <div className="mt-10 flex justify-center">
            <Button href="/contact" variant="primary">
              <span>Talk to our team</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

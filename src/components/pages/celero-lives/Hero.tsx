import Image from "next/image";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-canvas-dark py-[88px] text-canvas md:py-[128px]">
      <div className="absolute inset-0">
        <Image
          src="/assets/celero-lives/celero-lives-card.webp"
          alt="Celero Lives Ltd. distribution operations"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-canvas-dark via-canvas-dark/90 to-canvas-dark/70"
        />
      </div>

      <Container className="relative z-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "SBUs", href: "/sbus" },
            { label: "Celero Lives" },
          ]}
          theme="dark"
        />
        <div className="max-w-[780px] animate-band">
          <MonoEyebrow theme="dark" className="mb-4">
            STRATEGIC BUSINESS UNIT 01
          </MonoEyebrow>
          <h1 className="type-display-lg text-canvas">Celero Lives Ltd.</h1>
          <p className="type-heading-md mt-6 text-canvas/80">
            Service product distribution, physical product distribution, and
            integrated business solutions serving more than one million people
            across Bangladesh.
          </p>
        </div>
      </Container>
    </section>
  );
}

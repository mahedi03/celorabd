import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function Hero() {
  return (
    <section className="bg-canvas-dark py-[88px] text-canvas md:py-[128px]">
      <Container>
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          theme="dark"
        />
        <div className="max-w-[780px] animate-band">
          <MonoEyebrow theme="dark" className="mb-4">
            CORPORATE OFFICE · DHAKA
          </MonoEyebrow>
          <h1 className="type-display-lg text-canvas">Let&apos;s Connect.</h1>
          <p className="type-heading-md mt-6 text-ink-tertiary">
            Reach out to Celero Group for distribution partnerships, strategic
            business unit inquiries, or corporate collaboration.
          </p>
        </div>
      </Container>
    </section>
  );
}

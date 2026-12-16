import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function Hero() {
  return (
    <section className="bg-canvas-dark py-[88px] text-canvas md:py-[128px]">
      <Container>
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Media & Gallery" }]}
          theme="dark"
        />
        <div className="max-w-[780px] animate-band">
          <MonoEyebrow theme="dark" className="mb-4">
            CORPORATE ARCHIVE
          </MonoEyebrow>
          <h1 className="type-display-lg text-canvas">Media &amp; Gallery.</h1>
          <p className="type-heading-md mt-6 text-ink-tertiary">
            Highlights from Celero Group&apos;s launches, business plan
            workshops, partner meets, annual retreats, and community moments
            across Bangladesh.
          </p>
        </div>
      </Container>
    </section>
  );
}

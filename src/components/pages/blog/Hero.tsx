import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function Hero() {
  return (
    <section className="bg-canvas-dark py-[88px] text-canvas md:py-[128px]">
      <Container>
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Blog" }]}
          theme="dark"
        />
        <div className="max-w-[780px] animate-band">
          <MonoEyebrow theme="dark" className="mb-4">
            INSIGHTS &amp; NEWSROOM
          </MonoEyebrow>
          <h1 className="type-display-lg text-canvas">Celero Blog.</h1>
          <p className="type-heading-md mt-6 text-ink-tertiary">
            Perspectives on digital financial services, nationwide distribution,
            Micro-SME ecosystems, and corporate milestones across Celero Group.
          </p>
        </div>
      </Container>
    </section>
  );
}

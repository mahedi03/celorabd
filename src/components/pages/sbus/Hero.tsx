import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function Hero() {
  return (
    <section className="bg-canvas-dark py-[88px] text-canvas md:py-[128px]">
      <Container>
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "SBUs" }]}
          theme="dark"
        />
        <div className="max-w-[780px] animate-band">
          <MonoEyebrow theme="dark" className="mb-4">
            CELERO ASSOCIATED COMPANIES
          </MonoEyebrow>
          <h1 className="type-display-lg text-canvas">
            Strategic Business Units.
          </h1>
          <p className="type-heading-md mt-6 text-ink-tertiary">
            Three specialized companies united under Celero Group — delivering
            digital financial services, Micro-SME commerce infrastructure, and
            authentic food and health products across Bangladesh.
          </p>
        </div>
      </Container>
    </section>
  );
}

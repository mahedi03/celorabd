import { FOUNDER_DATA } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function Hero() {
  return (
    <section className="bg-canvas-dark py-[88px] text-canvas md:py-[128px]">
      <Container>
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Founder & Management" }]}
          theme="dark"
        />
        <div className="max-w-[820px] animate-band">
          <MonoEyebrow theme="dark" className="mb-4">
            LEADERSHIP &amp; GOVERNANCE
          </MonoEyebrow>
          <h1 className="type-display-lg text-canvas">
            Founder &amp; Management.
          </h1>
          <blockquote className="type-heading-md mt-6 border-l-2 border-primary pl-5 text-canvas/85">
            &ldquo;{FOUNDER_DATA.quote}&rdquo;
          </blockquote>
        </div>
      </Container>
    </section>
  );
}

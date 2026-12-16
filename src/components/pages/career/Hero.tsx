import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function Hero() {
  return (
    <section className="bg-canvas-dark py-[88px] text-canvas md:py-[128px]">
      <Container>
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Career" }]}
          theme="dark"
        />
        <div className="max-w-[780px] animate-band">
          <MonoEyebrow theme="dark" className="mb-4">
            JOIN OUR TEAM
          </MonoEyebrow>
          <h1 className="type-display-lg text-canvas">Careers at Celero.</h1>
          <p className="type-heading-md mt-6 text-ink-tertiary">
            Celero Group prioritizes an employee-centric culture, recognizing
            our team of 500+ professionals as our greatest asset — fostering
            continuous learning, growth, and well-being.
          </p>
        </div>
      </Container>
    </section>
  );
}

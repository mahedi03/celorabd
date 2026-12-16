import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-canvas-dark py-[96px] text-canvas">
      <Container>
        <div className="max-w-[640px]">
          <MonoEyebrow theme="dark" className="mb-4">
            ERROR 404
          </MonoEyebrow>
          <h1 className="type-display-lg text-canvas">Page not found.</h1>
          <p className="type-heading-md mt-4 text-ink-tertiary">
            The page you are looking for may have moved or does not exist.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" variant="primary">
              Back to Home
            </Button>
            <Button href="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

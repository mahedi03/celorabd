import { ArrowRight } from "lucide-react";
import Container from "./Container";
import MonoEyebrow from "./MonoEyebrow";
import Button from "./Button";

interface CTASectionProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  theme?: "dark" | "light";
}

export default function CTASection({
  eyebrow = "PARTNER WITH CELERO",
  heading = "Ready to get started?",
  description = "Join Celero's journey towards technological advancement and nationwide distribution across Bangladesh.",
  primaryLabel = "Contact Now",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  theme = "dark",
}: CTASectionProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={`py-[72px] md:py-[96px] ${
        isDark
          ? "bg-canvas-dark text-canvas border-t border-surface-3"
          : "bg-surface-light text-ink border-t border-hairline"
      }`}
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[684px]">
            <MonoEyebrow theme={theme} className="mb-4">
              {eyebrow}
            </MonoEyebrow>
            <h2
              className={`type-display-md ${
                isDark ? "text-canvas" : "text-ink"
              }`}
            >
              {heading}
            </h2>
            <p
              className={`type-heading-md mt-4 ${
                isDark ? "text-ink-tertiary" : "text-ink-muted"
              }`}
            >
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button href={primaryHref} variant="primary">
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {secondaryLabel && secondaryHref ? (
              <Button
                href={secondaryHref}
                variant={isDark ? "secondary" : "ghost"}
              >
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

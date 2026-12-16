import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

const STRENGTH_HIGHLIGHTS = [
  {
    metric: "$2,587 M",
    label: "Total DFS transaction volume facilitated (Jan 2019 – Jul 2024)",
    href: "/celero-lives",
  },
  {
    metric: "14,000",
    label: "Daily active agents served across our field distribution network",
    href: "/celero-lives",
  },
  {
    metric: "228+ Years",
    label: "Collective leadership experience across fintech, telecom, and operations",
    href: "/founder-and-management",
  },
  {
    metric: "500+ Team",
    label: "Dedicated professionals driving nationwide distribution and digital platforms",
    href: "/founder-and-management",
  },
];

export default function Strengths() {
  return (
    <section className="bg-canvas-dark py-[96px] text-canvas md:py-[144px]">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5">
            <MonoEyebrow theme="dark" className="mb-4">
              OUR STRENGTHS
            </MonoEyebrow>
            <h2 className="type-display-lg text-canvas">
              Built for nationwide scale.
            </h2>
            <p className="type-heading-md mt-6 text-ink-tertiary">
              Celero&apos;s strength lies in its commitment to innovation,
              providing cutting-edge technological solutions for nationwide
              distribution and delivery.
            </p>
          </div>

          {/* Right Use-Case / Metric Rows (Adyen promo-band pattern with surface-3 1px rules) */}
          <div className="lg:col-span-7">
            <div className="border-t border-surface-3">
              {STRENGTH_HIGHLIGHTS.map((item) => (
                <Link
                  key={item.metric}
                  href={item.href}
                  className="group flex flex-col justify-between gap-4 border-b border-surface-3 py-6 transition-colors hover:bg-surface-1/60 sm:flex-row sm:items-center sm:px-4"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="type-display-md min-w-[175px] shrink-0 text-canvas">
                      {item.metric}
                    </span>
                    <span className="type-body-sm text-ink-tertiary group-hover:text-canvas/90">
                      {item.label}
                    </span>
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-ink-tertiary transition-transform duration-200 group-hover:translate-x-1 group-hover:text-canvas"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

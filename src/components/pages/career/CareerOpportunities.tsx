import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const CAREER_TRACKS = [
  {
    code: "TRACK 01",
    unit: "Celero Lives Ltd.",
    href: "/celero-lives",
    description:
      "Field distribution, Digital Financial Services (DFS) agent & merchant operations, cash management, merchandising, and compliance reporting.",
  },
  {
    code: "TRACK 02",
    unit: "Shetu Digital Ltd.",
    href: "/shetu-digital",
    description:
      "B2B marketplace operations, Micro-SME onboarding, commodity logistics, fintech product development, and strategic partnerships.",
  },
  {
    code: "TRACK 03",
    unit: "Pure Lives Ltd.",
    href: "/pure-lives",
    description:
      "B2C e-commerce operations, safe food sourcing, quality assurance, customer service, and physical retail management.",
  },
];

export default function CareerOpportunities() {
  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <SectionHeading
          eyebrow="OPEN POSITIONS & TRACKS"
          heading="Grow across our strategic business units."
          description="We welcome applications from driven professionals across sales, distribution, fintech, technology, logistics, finance, and operations."
          theme="light"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CAREER_TRACKS.map((track, idx) => (
            <article
              key={track.code}
              className={`flex flex-col justify-between rounded-[6px] border border-hairline p-6 md:p-8 ${
                idx === 1 ? "bg-surface-sand" : "bg-surface-light"
              }`}
            >
              <div>
                <p className="type-mono-eyebrow text-ink-muted">{track.code}</p>
                <h3 className="type-heading-md mt-3 text-ink">{track.unit}</h3>
                <p className="type-body-sm mt-3 text-ink-soft">
                  {track.description}
                </p>
              </div>

              <div className="mt-6 border-t border-hairline pt-4">
                <Link
                  href={track.href}
                  className="type-body-md inline-flex items-center gap-2 text-ink transition-colors hover:text-ink-soft"
                >
                  <span>About {track.unit}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

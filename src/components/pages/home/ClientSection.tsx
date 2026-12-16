import Image from "next/image";
import { CLIENTS } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ClientSection() {
  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <SectionHeading
          eyebrow="CLIENT LIST"
          heading="Trusted by leading enterprises."
          description="Strategic distribution and operational partnerships with industry leaders in digital financial services and energy."
          theme="light"
        />

        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {CLIENTS.map((client) => (
            <div
              key={client.name}
              className="flex flex-col items-center justify-between rounded-[6px] border border-hairline bg-surface-light p-6 text-center"
            >
              <div className="relative flex h-24 w-full items-center justify-center">
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  fill
                  sizes="(max-width: 768px) 45vw, 22vw"
                  className="object-contain p-2"
                />
              </div>
              <p className="type-mono-eyebrow mt-4 text-ink-muted">
                {client.sector}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

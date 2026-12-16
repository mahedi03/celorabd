import Image from "next/image";
import { FOUNDER_DATA } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ManagementSection() {
  const { managementTeam } = FOUNDER_DATA;

  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        <SectionHeading
          eyebrow={managementTeam.eyebrow}
          heading={managementTeam.heading}
          description={managementTeam.description}
          theme="light"
        />

        <div className="mt-10 rounded-[6px] border border-hairline bg-surface-light p-4 sm:p-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-canvas">
            <Image
              src={managementTeam.orgChartImage}
              alt="Celero Group Organizational Chart"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-contain p-2 sm:p-4"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

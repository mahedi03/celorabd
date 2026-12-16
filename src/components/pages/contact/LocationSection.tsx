import { SITE_INFO } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function LocationSection() {
  return (
    <section className="border-t border-hairline bg-surface-light py-[72px] md:py-[96px]">
      <Container>
        <SectionHeading
          eyebrow="LOCATION"
          heading="Visit our Banani headquarters."
          description={SITE_INFO.addressFormatted}
          theme="light"
        />

        <div className="mt-8 overflow-hidden rounded-[6px] border border-hairline bg-canvas">
          <iframe
            title="Celero Limited Headquarters Map — Banani, Dhaka"
            src={SITE_INFO.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[380px] w-full border-0 md:h-[460px]"
          />
        </div>
      </Container>
    </section>
  );
}

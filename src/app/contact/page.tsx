import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import {
  Hero,
  ContactInformation,
  ContactForm,
  LocationSection,
} from "@/components/pages/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Celero Group in Banani, Dhaka — phone +880 1844-495600, email info@celerobd.com, or send us a message directly.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Hero />
      <section className="bg-canvas py-[72px] md:py-[112px]">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ContactInformation />
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
      <LocationSection />
    </>
  );
}

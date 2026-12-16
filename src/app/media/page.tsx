import type { Metadata } from "next";
import { getMergedMediaEvents } from "@/lib/server/contentServer";
import { Hero, MediaGallery } from "@/components/pages/media";
import CTASection from "@/components/ui/CTASection";

// 1-hour ISR + instant on-demand revalidateTag("media-gallery") from /admin/media
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Media & Gallery",
  description:
    "Explore photo archives from Celero Group events, annual retreats, business plan workshops, partner meets, and brand launches across Bangladesh.",
  alternates: {
    canonical: "/media",
  },
};

export default async function MediaPage() {
  const events = await getMergedMediaEvents();

  return (
    <>
      <Hero />
      <MediaGallery events={events} />
      <CTASection
        eyebrow="MEDIA & PRESS INQUIRIES"
        heading="Looking for corporate updates or media assets?"
        description="Contact our corporate office in Banani, Dhaka for official inquiries."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        theme="dark"
      />
    </>
  );
}

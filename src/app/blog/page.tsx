import type { Metadata } from "next";
import { getPublicBlogPosts } from "@/lib/server/contentServer";
import { Hero, BlogGrid } from "@/components/pages/blog";
import CTASection from "@/components/ui/CTASection";

// 1-hour ISR + instant on-demand revalidateTag("blog-posts") from /admin/blog
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read the latest insights, announcements, and perspectives from Celero Group across digital financial services, nationwide distribution, and Micro-SME technology.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogPage() {
  const posts = await getPublicBlogPosts();

  return (
    <>
      <Hero />
      <BlogGrid posts={posts} />
      <CTASection
        eyebrow="STAY CONNECTED"
        heading="Want to collaborate with Celero Group?"
        description="Connect with our team in Banani, Dhaka for distribution, fintech, or commercial inquiries."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        theme="dark"
      />
    </>
  );
}

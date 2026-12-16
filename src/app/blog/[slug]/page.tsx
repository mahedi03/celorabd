import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPublicBlogPosts,
  getPublicBlogPostBySlug,
} from "@/lib/server/contentServer";
import { SITE_INFO } from "@/lib/site-data";
import { BlogArticle } from "@/components/pages/blog";
import CTASection from "@/components/ui/CTASection";

// 1-hour ISR + instant on-demand revalidateTag("blog-posts") from /admin/blog
export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.seoTitle || post.title,
    description: post.metaDescription || post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.seoTitle || post.title,
      description: post.metaDescription || post.excerpt,
      publishedTime: post.publishDate,
      authors: [post.author || "Celero Group"],
      images: post.featuredImage?.url ? [{ url: post.featuredImage.url }] : [],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPublicBlogPostBySlug(slug);
  if (!post) notFound();

  const allPosts = await getPublicBlogPosts();
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    datePublished: post.publishDate,
    author: {
      "@type": "Person",
      name: post.author || "Celero Editorial",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_INFO.legalName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_INFO.domain}${SITE_INFO.logo}`,
      },
    },
    image: post.featuredImage?.url || undefined,
    mainEntityOfPage: `${SITE_INFO.domain}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogArticle post={post} relatedPosts={related} />
      <CTASection
        eyebrow="PARTNER WITH CELERO"
        heading="Ready to explore opportunities with Celero Group?"
        description="Get in touch with our corporate team in Dhaka."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        theme="dark"
      />
    </>
  );
}

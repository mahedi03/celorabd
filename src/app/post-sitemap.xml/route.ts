import { NextResponse } from "next/server";
import { getPublicBlogPosts } from "@/lib/server/contentServer";
import { XML_HEADERS, buildUrlset } from "@/lib/seo/sitemapXml";

export const revalidate = 3600;

export async function GET() {
  const posts = await getPublicBlogPosts();
  const entries = posts
    .filter((p) => Boolean(p.slug))
    .map((post) => ({
      path: `/blog/${post.slug}`,
      lastModified: post.updatedAt || post.publishDate,
      changeFreq: "monthly" as const,
      priority: 0.75,
    }));

  const xml = buildUrlset(entries);
  return new NextResponse(xml, {
    status: 200,
    headers: XML_HEADERS,
  });
}

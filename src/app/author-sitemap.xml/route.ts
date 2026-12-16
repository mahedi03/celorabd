import { NextResponse } from "next/server";
import { getPublicAuthors } from "@/lib/server/contentServer";
import { XML_HEADERS, buildUrlset } from "@/lib/seo/sitemapXml";

export const revalidate = 3600;

export async function GET() {
  const authors = await getPublicAuthors();
  const entries = authors
    .filter((a) => Boolean(a.slug))
    .map((author) => ({
      path: `/authors/${author.slug}`,
      lastModified: author.updatedAt,
      changeFreq: "monthly" as const,
      priority: 0.65,
    }));

  const xml = buildUrlset(entries);
  return new NextResponse(xml, {
    status: 200,
    headers: XML_HEADERS,
  });
}

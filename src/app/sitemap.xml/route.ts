import { NextResponse } from "next/server";
import { BASE_URL, XML_HEADERS, xmlEscape } from "@/lib/seo/sitemapXml";

export const revalidate = 3600;

export function GET() {
  const lastmod = new Date().toISOString();
  const children = [
    "page-sitemap.xml",
    "post-sitemap.xml",
    "author-sitemap.xml",
  ]
    .map(
      (name) =>
        `  <sitemap>\n    <loc>${xmlEscape(`${BASE_URL}/${name}`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${children}\n</sitemapindex>`;

  return new NextResponse(xml, {
    status: 200,
    headers: XML_HEADERS,
  });
}

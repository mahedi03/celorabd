import { NextResponse } from "next/server";
import { CORE_PAGES, XML_HEADERS, buildUrlset } from "@/lib/seo/sitemapXml";

export const revalidate = 3600;

export function GET() {
  const xml = buildUrlset(CORE_PAGES);
  return new NextResponse(xml, {
    status: 200,
    headers: XML_HEADERS,
  });
}

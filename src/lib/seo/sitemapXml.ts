import { SITE_INFO } from "@/lib/site-data";

export const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  SITE_INFO.domain ||
  "https://celerobd.com"
).replace(/\/$/, "");

export interface SitemapEntry {
  path: string;
  lastModified?: string;
  changeFreq?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: number;
}

export function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function toIsoDate(value?: string): string {
  if (!value) return new Date().toISOString();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? new Date().toISOString()
    : parsed.toISOString();
}

export function buildUrlset(entries: SitemapEntry[]): string {
  const urls = entries
    .map((entry) => {
      const loc = `${BASE_URL}${entry.path === "/" ? "" : entry.path}`;
      const lastmod = toIsoDate(entry.lastModified);
      const changefreq = entry.changeFreq
        ? `\n    <changefreq>${entry.changeFreq}</changefreq>`
        : "";
      const priority =
        typeof entry.priority === "number"
          ? `\n    <priority>${entry.priority.toFixed(1)}</priority>`
          : "";
      return `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>${changefreq}${priority}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}

export const CORE_PAGES: SitemapEntry[] = [
  { path: "/", changeFreq: "weekly", priority: 1.0 },
  { path: "/founder-and-management", changeFreq: "monthly", priority: 0.8 },
  { path: "/sbus", changeFreq: "monthly", priority: 0.9 },
  { path: "/celero-lives", changeFreq: "monthly", priority: 0.85 },
  { path: "/shetu-digital", changeFreq: "monthly", priority: 0.85 },
  { path: "/pure-lives", changeFreq: "monthly", priority: 0.85 },
  { path: "/media", changeFreq: "weekly", priority: 0.75 },
  { path: "/blog", changeFreq: "daily", priority: 0.85 },
  { path: "/career", changeFreq: "monthly", priority: 0.7 },
  { path: "/contact", changeFreq: "monthly", priority: 0.8 },
];

export const XML_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
} as const;

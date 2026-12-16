import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/lib/site-data";

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  SITE_INFO.domain ||
  "https://celerobd.com"
).replace(/\/$/, "");

const disallowedPaths = [
  "/admin",
  "/admin/",
  "/api",
  "/api/",
  "/*?*preview=",
  "/*?*preview_",
  "/*?*sort=",
  "/*?*sort_by=",
  "/*?*filter=",
  "/*?*variant=",
];

const publicCrawlerRules = [
  "*",
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "OAI-SearchBot",
  "OAI-AdsBot",
  "GPTBot",
  "ChatGPT-User",
  "Google-Extended",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "anthropic-ai",
  "Applebot",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
  "FacebookBot",
  "Amazonbot",
].map((userAgent) => ({
  userAgent,
  allow: "/",
  disallow: disallowedPaths,
}));

export default function robots(): MetadataRoute.Robots {
  return {
    rules: publicCrawlerRules,
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}

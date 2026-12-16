import { unstable_cache } from "next/cache";
import { collection, getDocs, query, where } from "firebase/firestore/lite";
import { publicFirestore } from "./publicFirestore";
import { MEDIA_EVENTS } from "@/lib/site-data";
import type { MediaEvent } from "@/types";
import type { AuthorProfile, BlogPostItem, MediaLibraryItem } from "@/types/blog";

export const CACHE_TAGS = {
  BLOG: "blog-posts",
  MEDIA: "media-gallery",
  AUTHORS: "author-profiles",
} as const;

// 1-hour Data Cache TTL; admin mutations immediately bust via revalidateTag().
// Protects Firebase Spark Free Plan (50,000 reads/day) even under heavy traffic.
const CACHE_TTL_SECONDS = 3600;

export const DEFAULT_CELERO_AUTHOR: AuthorProfile = {
  id: "celero-group",
  name: "Celero Group",
  slug: "celero-group",
  role: "Official Editorial",
  organization: "Celero Group",
  credentials: "",
  image: "/assets/logo/celero-logo.webp",
  imageAlt: "Celero Group",
  shortBio:
    "Official corporate communications and editorial desk of Celero Group, Dhaka, Bangladesh.",
  description:
    "Celero Group is a technologically advanced distribution, delivery, online, and digital platform management conglomerate in Bangladesh.",
  email: "info@celerobd.com",
  website: "https://celerobd.com",
  expertise: [
    "Digital Financial Services",
    "Nationwide Distribution",
    "Micro-SME Ecosystem",
  ],
  socialLinks: {
    linkedin: "https://linkedin.com/company/celero-limited",
  },
  seoTitle: "Celero Group — Official Author Profile",
  metaDescription:
    "Official articles and corporate insights published by Celero Group.",
  canonicalUrl: "https://celerobd.com/authors/celero-group",
  status: "published",
};

// Last-known-good in-memory snapshots so transient network/quota issues never break pages
let lastKnownBlogPosts: BlogPostItem[] = [];
let lastKnownMediaItems: MediaLibraryItem[] = [];
let lastKnownAuthors: AuthorProfile[] = [DEFAULT_CELERO_AUTHOR];

async function fetchPublicBlogPostsFromFirestore(): Promise<BlogPostItem[]> {
  if (!publicFirestore) return lastKnownBlogPosts;
  try {
    const q = query(
      collection(publicFirestore, "blog_posts"),
      where("status", "==", "published"),
      where("visibility", "==", "public")
    );
    const snap = await getDocs(q);
    const posts = snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<BlogPostItem, "id">) }))
      .sort((a, b) => (b.publishDate || "").localeCompare(a.publishDate || ""));
    lastKnownBlogPosts = posts;
    return posts;
  } catch {
    return lastKnownBlogPosts;
  }
}

export const getPublicBlogPosts = unstable_cache(
  fetchPublicBlogPostsFromFirestore,
  ["celero-public-blog-posts"],
  { revalidate: CACHE_TTL_SECONDS, tags: [CACHE_TAGS.BLOG] }
);

export async function getPublicBlogPostBySlug(
  slug: string
): Promise<BlogPostItem | null> {
  const posts = await getPublicBlogPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

async function fetchUploadedMediaFromFirestore(): Promise<MediaLibraryItem[]> {
  if (!publicFirestore) return lastKnownMediaItems;
  try {
    const snap = await getDocs(collection(publicFirestore, "media_gallery"));
    const items = snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<MediaLibraryItem, "id">),
      }))
      .sort((a, b) => (b.uploadedAt || "").localeCompare(a.uploadedAt || ""));
    lastKnownMediaItems = items;
    return items;
  } catch {
    return lastKnownMediaItems;
  }
}

export const getUploadedMediaItems = unstable_cache(
  fetchUploadedMediaFromFirestore,
  ["celero-public-media-gallery"],
  { revalidate: CACHE_TTL_SECONDS, tags: [CACHE_TAGS.MEDIA] }
);

export async function getMergedMediaEvents(): Promise<MediaEvent[]> {
  const managed = await getUploadedMediaItems();
  const galleryItems = managed.filter(
    (item) =>
      item.eventTitle !== "Blog Media" && item.eventTitle !== "Author Media"
  );
  if (galleryItems.length === 0) return MEDIA_EVENTS;

  const grouped = new Map<string, MediaEvent>();
  for (const item of galleryItems) {
    const key = `${item.eventTitle}__${item.eventDate}`.toLowerCase();
    const existing = grouped.get(key);
    if (existing) {
      if (!existing.images.includes(item.url)) {
        existing.images.push(item.url);
      }
    } else {
      grouped.set(key, {
        id: `event-${item.id}`,
        title: item.eventTitle || item.title,
        date: item.eventDate || "Recent",
        location: item.location || "Dhaka, Bangladesh",
        category: item.category || "Business & Launches",
        images: [item.url],
      });
    }
  }

  return Array.from(grouped.values());
}

async function fetchPublicAuthorsFromFirestore(): Promise<AuthorProfile[]> {
  if (!publicFirestore) return lastKnownAuthors;
  try {
    const q = query(
      collection(publicFirestore, "author_profiles"),
      where("status", "==", "published")
    );
    const snap = await getDocs(q);
    if (snap.empty) return [DEFAULT_CELERO_AUTHOR];
    const list = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AuthorProfile, "id">),
    }));
    const hasDefault = list.some((a) => a.slug === "celero-group");
    const merged = hasDefault ? list : [DEFAULT_CELERO_AUTHOR, ...list];
    lastKnownAuthors = merged;
    return merged;
  } catch {
    return lastKnownAuthors;
  }
}

export const getPublicAuthors = unstable_cache(
  fetchPublicAuthorsFromFirestore,
  ["celero-public-authors"],
  { revalidate: CACHE_TTL_SECONDS, tags: [CACHE_TAGS.AUTHORS] }
);

export async function getPublicAuthorBySlug(
  slug: string
): Promise<AuthorProfile | null> {
  const authors = await getPublicAuthors();
  return authors.find((a) => a.slug === slug) ?? null;
}

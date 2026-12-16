export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  categories?: string[];
  status: "published" | "draft" | "scheduled";
  visibility: "public" | "password" | "private";
  postPassword?: string;
  author: string;
  authorImage?: string;
  authorRole?: string;
  authorDegree?: string;
  isFeatured?: boolean;
  publishDate: string;
  views?: number;
  wordCount: number;
  seoScore?: number | null;
  featuredImage: {
    url: string;
    alt: string;
    hasAlt?: boolean;
    caption?: string;
    description?: string;
  };
  focusKeyword?: string;
  canonicalUrl?: string;
  relatedToolSlugs?: string[];
  schemaType?: "TechArticle" | "BlogPosting";
  faqs?: FAQItem[];
  excerpt: string;
  metaDescription?: string;
  seoTitle?: string;
  tags: string[];
  blocks?: unknown[];
  content: string;
  allowComments?: boolean;
  allowPingbacks?: boolean;
  updatedAt?: string;
}

export type MediaCategory =
  | "Business & Launches"
  | "Retreats & Picnics"
  | "Community & Sports";

export interface AuthorProfile {
  id: string;
  name: string;
  slug: string;
  role: string;
  organization: string;
  credentials?: string;
  image: string;
  imageAlt?: string;
  shortBio: string;
  description: string;
  email?: string;
  website?: string;
  expertise: string[];
  socialLinks: {
    linkedin?: string;
    facebook?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
  };
  seoTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  status: "published" | "draft";
  updatedAt?: string;
}

export type InquiryStatus = "unread" | "reviewed" | "resolved";

export interface ContactSubmission {
  id: string;
  kind: "contact";
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: InquiryStatus;
  createdAt?: string;
}

export interface CareerSubmission {
  id: string;
  kind: "career";
  name: string;
  email: string;
  position: string;
  cvFileName: string;
  cvFileSize: string;
  cvMimeType: string;
  cvDataUrl?: string;
  status: InquiryStatus;
  createdAt?: string;
}

export type AdminInboxItem = ContactSubmission | CareerSubmission;

export interface MediaLibraryItem {
  id: string;
  title: string;
  eventTitle: string;
  eventDate: string;
  location: string;
  category: MediaCategory;
  filename: string;
  url: string;
  storagePath: string;
  alt: string;
  caption?: string;
  description?: string;
  dimensions?: string;
  fileSize: string;
  type: string;
  uploadedAt: string;
}

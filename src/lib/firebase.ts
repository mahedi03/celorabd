import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import {
  getAnalytics,
  isSupported,
  type Analytics,
} from "firebase/analytics";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type Auth,
  type User,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  addDoc,
  getDocs,
  deleteDoc,
  writeBatch,
  query,
  where,
  serverTimestamp,
  type Firestore,
} from "firebase/firestore";
import type {
  AdminInboxItem,
  AuthorProfile,
  BlogPostItem,
  CareerSubmission,
  ContactSubmission,
  InquiryStatus,
  MediaCategory,
  MediaLibraryItem,
} from "@/types/blog";

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "",
};

const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

export const firebaseApp: FirebaseApp | null = isFirebaseConfigured
  ? getApps().find((a) => a.name === "[DEFAULT]") ||
    initializeApp(firebaseConfig)
  : null;

export const auth: Auth | null = firebaseApp ? getAuth(firebaseApp) : null;
export const db: Firestore | null = firebaseApp
  ? getFirestore(firebaseApp)
  : null;

let analyticsPromise: Promise<Analytics | null> | null = null;

export function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === "undefined" || !firebaseApp) {
    return Promise.resolve(null);
  }
  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((supported) =>
        supported && firebaseApp ? getAnalytics(firebaseApp) : null
      )
      .catch(() => null);
  }
  return analyticsPromise;
}

export function sanitizeForFirestore<T>(value: T): T {
  if (value === undefined || value === null) return value;
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined && item !== null)
      .map((item) => sanitizeForFirestore(item)) as unknown as T;
  }
  if (typeof value === "object") {
    const clean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        clean[k] = sanitizeForFirestore(v);
      }
    }
    return clean as T;
  }
  return value;
}

// ============================================================================
// AUTHENTICATION HELPERS (ported from Frame-Cipher architecture)
// ============================================================================

export async function loginAdminWithEmail(
  email: string,
  password: string
): Promise<{ success: boolean; user?: User; error?: string }> {
  if (!auth) {
    return { success: false, error: "Firebase environment variables are not configured." };
  }
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    const idToken = await credential.user.getIdToken();
    const res = await fetch("/api/auth/admin-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
    });
    const data = (await res.json()) as { success?: boolean; error?: string };
    if (!res.ok || !data.success) {
      await signOut(auth);
      return {
        success: false,
        error: data.error || "Not authorized as administrator.",
      };
    }
    return { success: true, user: credential.user };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Authentication failed.",
    };
  }
}

export async function logoutAdmin(): Promise<void> {
  try {
    await fetch("/api/auth/admin-session", { method: "DELETE" });
  } catch {}
  try {
    if (auth) await signOut(auth);
  } catch {}
}

export function subscribeToAuth(callback: (user: User | null) => void) {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function adminFetch(
  input: string,
  init: RequestInit = {}
): Promise<Response> {
  const user = auth?.currentUser;
  const headers = new Headers(init.headers);
  if (user) {
    headers.set("Authorization", `Bearer ${await user.getIdToken()}`);
  }
  return fetch(input, { ...init, headers, cache: "no-store" });
}

// ============================================================================
// BLOG POSTS CRUD (Firestore)
// ============================================================================

export async function getAdminBlogPosts(): Promise<BlogPostItem[]> {
  if (!db) return [];
  const snapshot = await getDocs(collection(db, "blog_posts"));
  return snapshot.docs
    .map((d) => ({ id: d.id, ...(d.data() as Omit<BlogPostItem, "id">) }))
    .sort((a, b) => (b.publishDate || "").localeCompare(a.publishDate || ""));
}

export async function saveBlogPost(
  post: BlogPostItem
): Promise<{ success: boolean; error?: string }> {
  if (!db) return { success: false, error: "Firebase is not configured." };
  try {
    const docId = post.id || post.slug;
    await setDoc(
      doc(db, "blog_posts", docId),
      {
        ...sanitizeForFirestore(post),
        id: docId,
        status: post.status || "draft",
        visibility: post.visibility || "public",
        updatedAt: new Date().toISOString(),
        serverUpdatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    // Trigger Next.js ISR cache revalidation
    await adminFetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "revalidate", slug: post.slug }),
    }).catch(() => {});
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to save blog post.",
    };
  }
}

export async function deleteBlogPost(
  id: string,
  slug?: string
): Promise<{ success: boolean; error?: string }> {
  if (!db) return { success: false, error: "Firebase is not configured." };
  try {
    await deleteDoc(doc(db, "blog_posts", id));
    await adminFetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "revalidate", slug }),
    }).catch(() => {});
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to delete blog post.",
    };
  }
}

// ============================================================================
// MEDIA GALLERY UPLOAD & CRUD (Firebase Storage + Firestore)
// ============================================================================

export const MAX_UPLOAD_BYTES = 100 * 1024; // 100 KB strict limit
const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

export async function uploadImageToStorage(
  file: File,
  folder: "media" | "covers" | "blog" | "authors" = "media"
): Promise<{
  success: boolean;
  url?: string;
  storagePath?: string;
  error?: string;
}> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return {
      success: false,
      error: "Use a PNG, JPEG, WebP, GIF, or AVIF image.",
    };
  }
  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    return { success: false, error: "Image must be 100 KB or smaller." };
  }

  try {
    const form = new FormData();
    form.set("file", file);
    form.set("folder", folder);

    const response = await adminFetch("/api/media", {
      method: "POST",
      body: form,
    });
    const result = (await response.json()) as {
      success?: boolean;
      url?: string;
      storagePath?: string;
      error?: string;
    };

    if (!response.ok || !result.success || !result.url || !result.storagePath) {
      return {
        success: false,
        error: result.error || "ImageKit upload failed.",
      };
    }

    return {
      success: true,
      url: result.url,
      storagePath: result.storagePath,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "ImageKit upload failed.",
    };
  }
}

export async function uploadMediaGalleryItem(params: {
  file: File;
  title: string;
  eventTitle: string;
  eventDate: string;
  location: string;
  category: MediaCategory;
  folder?: "media" | "covers" | "blog" | "authors";
  alt?: string;
  caption?: string;
  description?: string;
}): Promise<{ success: boolean; item?: MediaLibraryItem; error?: string }> {
  const uploaded = await uploadImageToStorage(
    params.file,
    params.folder ?? "media"
  );
  if (!uploaded.success || !uploaded.url || !uploaded.storagePath) {
    return { success: false, error: uploaded.error };
  }

  const item: MediaLibraryItem = {
    id: `media-${crypto.randomUUID()}`,
    title:
      params.title.trim() ||
      params.file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
    eventTitle: params.eventTitle.trim() || "Celero Group Gallery",
    eventDate:
      params.eventDate.trim() ||
      new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
    location: params.location.trim() || "Dhaka, Bangladesh",
    category: params.category,
    filename: params.file.name,
    url: uploaded.url,
    storagePath: uploaded.storagePath,
    alt: params.alt?.trim() || params.title.trim() || params.eventTitle.trim(),
    caption: params.caption?.trim() || "",
    description: params.description?.trim() || "",
    fileSize: `${(params.file.size / 1024).toFixed(1)} KB`,
    type: params.file.type,
    uploadedAt: new Date().toISOString(),
  };

  if (!db) {
    return { success: false, error: "Firebase is not configured." };
  }
  try {
    await setDoc(doc(db, "media_gallery", item.id), {
      ...sanitizeForFirestore(item),
      createdAt: serverTimestamp(),
    });
    await adminFetch("/api/media", { method: "POST" }).catch(() => {});
    return { success: true, item };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Uploaded image but failed to save Firestore metadata.",
    };
  }
}

export async function listMediaGalleryItems(): Promise<MediaLibraryItem[]> {
  if (!db) return [];
  const snapshot = await getDocs(collection(db, "media_gallery"));
  return snapshot.docs
    .map((d) => ({ id: d.id, ...(d.data() as Omit<MediaLibraryItem, "id">) }))
    .sort((a, b) => (b.uploadedAt || "").localeCompare(a.uploadedAt || ""));
}

export async function updateMediaGalleryItem(
  item: MediaLibraryItem
): Promise<{ success: boolean; error?: string }> {
  if (!db) return { success: false, error: "Firebase is not configured." };
  try {
    await setDoc(
      doc(db, "media_gallery", item.id),
      sanitizeForFirestore(item),
      { merge: true }
    );
    await adminFetch("/api/media", { method: "POST" }).catch(() => {});
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to update media item.",
    };
  }
}

export async function deleteMediaGalleryItem(
  item: MediaLibraryItem
): Promise<{ success: boolean; error?: string }> {
  if (!db) return { success: false, error: "Firebase is not configured." };
  try {
    await deleteDoc(doc(db, "media_gallery", item.id));
    const fileIdParam = item.storagePath
      ? `?fileId=${encodeURIComponent(item.storagePath)}`
      : "";
    await adminFetch(`/api/media${fileIdParam}`, { method: "DELETE" }).catch(
      () => {}
    );
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to delete media item.",
    };
  }
}

export async function addMediaGalleryItemByUrl(params: {
  url: string;
  title: string;
  eventTitle: string;
  eventDate: string;
  location: string;
  category: MediaCategory;
  alt?: string;
  caption?: string;
  description?: string;
}): Promise<{ success: boolean; item?: MediaLibraryItem; error?: string }> {
  if (!db) return { success: false, error: "Firebase is not configured." };
  const trimmedUrl = params.url.trim();
  if (!trimmedUrl) {
    return { success: false, error: "Please provide a valid image URL." };
  }

  const item: MediaLibraryItem = {
    id: `media-${crypto.randomUUID()}`,
    title: params.title.trim() || params.eventTitle.trim() || "Gallery Photo",
    eventTitle: params.eventTitle.trim() || "Celero Group Gallery",
    eventDate:
      params.eventDate.trim() ||
      new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
    location: params.location.trim() || "Dhaka, Bangladesh",
    category: params.category,
    filename: trimmedUrl.split("/").pop() || "image",
    url: trimmedUrl,
    storagePath: "",
    alt: params.alt?.trim() || params.title.trim() || params.eventTitle.trim(),
    caption: params.caption?.trim() || "",
    description: params.description?.trim() || "",
    fileSize: "Linked",
    type: "image/external",
    uploadedAt: new Date().toISOString(),
  };

  try {
    await setDoc(doc(db, "media_gallery", item.id), {
      ...sanitizeForFirestore(item),
      createdAt: serverTimestamp(),
    });
    await adminFetch("/api/media", { method: "POST" }).catch(() => {});
    return { success: true, item };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to save image URL.",
    };
  }
}

export async function importArchiveEventsToFirestore(
  events: Array<{
    id: string;
    title: string;
    date: string;
    location: string;
    category: MediaCategory;
    images: string[];
  }>,
  onProgress?: (done: number, total: number) => void
): Promise<{
  success: boolean;
  importedCount: number;
  items: MediaLibraryItem[];
  error?: string;
}> {
  if (!db) {
    return {
      success: false,
      importedCount: 0,
      items: [],
      error: "Firebase is not configured.",
    };
  }

  const total = events.reduce((acc, ev) => acc + ev.images.length, 0);
  const imported: MediaLibraryItem[] = [];
  const baseTime = Date.now();

  try {
    const batch = writeBatch(db);
    for (let eIdx = 0; eIdx < events.length; eIdx += 1) {
      const ev = events[eIdx];
      for (let iIdx = 0; iIdx < ev.images.length; iIdx += 1) {
        const src = ev.images[iIdx];
        const docId = `archive-${ev.id}-${iIdx + 1}`;
        // Descending timestamp preserves original archive event order
        const uploadedAt = new Date(
          baseTime - (eIdx * 1000 + iIdx * 100)
        ).toISOString();

        const item: MediaLibraryItem = {
          id: docId,
          title: `${ev.title} — Photo ${iIdx + 1}`,
          eventTitle: ev.title,
          eventDate: ev.date,
          location: ev.location,
          category: ev.category,
          filename: src.split("/").pop() || `photo-${iIdx + 1}.jpg`,
          url: src,
          storagePath: "",
          alt: `${ev.title} — photo ${iIdx + 1}`,
          fileSize: "Archive (<100 KB)",
          type: "image/webp",
          uploadedAt,
        };

        batch.set(
          doc(db, "media_gallery", docId),
          {
            ...sanitizeForFirestore(item),
            createdAt: serverTimestamp(),
          },
          { merge: true }
        );
        imported.push(item);
      }
    }

    // Single atomic Firestore batch commit (all 36 docs in 1 network round-trip)
    await Promise.race([
      batch.commit(),
      new Promise<never>((_, reject) =>
        setTimeout(
          () =>
            reject(
              new Error(
                "Firestore request timed out. Check that Firestore Database is created and firestore.rules are published in Firebase Console."
              )
            ),
          15000
        )
      ),
    ]);

    onProgress?.(total, total);
    await adminFetch("/api/media", { method: "POST" }).catch(() => {});
    return { success: true, importedCount: imported.length, items: imported };
  } catch (error) {
    return {
      success: false,
      importedCount: 0,
      items: [],
      error:
        error instanceof Error
          ? error.message
          : "Failed to import archive photos into Firestore.",
    };
  }
}

// ============================================================================
// CONTACT MESSAGES (Firestore)
// ============================================================================

export async function saveContactMessage(payload: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): Promise<{ success: boolean; id?: string; error?: string }> {
  if (!db) return { success: false, error: "Firebase is not configured." };
  try {
    const refDoc = await addDoc(collection(db, "contact_messages"), {
      ...payload,
      status: "unread",
      submittedAt: new Date().toISOString(),
      createdAt: serverTimestamp(),
    });
    return { success: true, id: refDoc.id };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Could not save message.",
    };
  }
}

export const MAX_CV_INLINE_BYTES = 500 * 1024; // 500 KB (fits safely inside Firestore free tier)

export async function saveCareerApplication(payload: {
  name: string;
  email: string;
  position: string;
  cvFileName: string;
  cvFileSize: string;
  cvMimeType: string;
  cvDataUrl?: string;
}): Promise<{ success: boolean; id?: string; error?: string }> {
  if (!db) return { success: false, error: "Firebase is not configured." };
  try {
    const refDoc = await addDoc(collection(db, "career_applications"), {
      ...sanitizeForFirestore(payload),
      status: "unread",
      submittedAt: new Date().toISOString(),
      createdAt: serverTimestamp(),
    });
    return { success: true, id: refDoc.id };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Could not submit career application.",
    };
  }
}

function normalizeTimestamp(data: Record<string, unknown>): string {
  if (typeof data.submittedAt === "string" && data.submittedAt) {
    return data.submittedAt;
  }
  const ts = data.createdAt as { toDate?: () => Date } | undefined;
  if (ts && typeof ts.toDate === "function") {
    return ts.toDate().toISOString();
  }
  return "";
}

export async function getAdminInboxItems(): Promise<AdminInboxItem[]> {
  if (!db) return [];
  const [contactSnap, careerSnap] = await Promise.all([
    getDocs(collection(db, "contact_messages")).catch(() => null),
    getDocs(collection(db, "career_applications")).catch(() => null),
  ]);

  const items: AdminInboxItem[] = [];

  if (contactSnap) {
    contactSnap.docs.forEach((d) => {
      const data = d.data() as Record<string, unknown>;
      items.push({
        id: d.id,
        kind: "contact",
        name: String(data.name || ""),
        email: String(data.email || ""),
        phone: String(data.phone || ""),
        subject: String(data.subject || ""),
        message: String(data.message || ""),
        status: (data.status as InquiryStatus) || "unread",
        createdAt: normalizeTimestamp(data),
      } satisfies ContactSubmission);
    });
  }

  if (careerSnap) {
    careerSnap.docs.forEach((d) => {
      const data = d.data() as Record<string, unknown>;
      items.push({
        id: d.id,
        kind: "career",
        name: String(data.name || ""),
        email: String(data.email || ""),
        position: String(data.position || ""),
        cvFileName: String(data.cvFileName || ""),
        cvFileSize: String(data.cvFileSize || ""),
        cvMimeType: String(data.cvMimeType || ""),
        cvDataUrl: typeof data.cvDataUrl === "string" ? data.cvDataUrl : undefined,
        status: (data.status as InquiryStatus) || "unread",
        createdAt: normalizeTimestamp(data),
      } satisfies CareerSubmission);
    });
  }

  return items.sort((a, b) =>
    (b.createdAt || "").localeCompare(a.createdAt || "")
  );
}

export async function updateInboxItemStatus(
  item: AdminInboxItem,
  status: InquiryStatus
): Promise<{ success: boolean; error?: string }> {
  if (!db) return { success: false, error: "Firebase is not configured." };
  const col =
    item.kind === "career" ? "career_applications" : "contact_messages";
  try {
    await setDoc(
      doc(db, col, item.id),
      { status, updatedAt: serverTimestamp() },
      { merge: true }
    );
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Could not update status.",
    };
  }
}

export async function deleteInboxItem(
  item: AdminInboxItem
): Promise<{ success: boolean; error?: string }> {
  if (!db) return { success: false, error: "Firebase is not configured." };
  const col =
    item.kind === "career" ? "career_applications" : "contact_messages";
  try {
    await deleteDoc(doc(db, col, item.id));
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Could not delete item.",
    };
  }
}

export async function getPublishedBlogPostsClient(): Promise<BlogPostItem[]> {
  if (!db) return [];
  try {
    const q = query(
      collection(db, "blog_posts"),
      where("status", "==", "published"),
      where("visibility", "==", "public")
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<BlogPostItem, "id">) }))
      .sort((a, b) => (b.publishDate || "").localeCompare(a.publishDate || ""));
  } catch {
    return [];
  }
}

// ============================================================================
// BLOG CATEGORIES & COMPATIBILITY HELPERS FOR WORDPRESS VISUAL EDITOR
// ============================================================================

export const DEFAULT_CELERO_CATEGORIES: string[] = [];

export async function getAdminCategoriesFromFirestore(): Promise<string[]> {
  const merged = new Set<string>(DEFAULT_CELERO_CATEGORIES);
  if (db) {
    try {
      const snap = await getDocs(collection(db, "categories"));
      snap.forEach((docSnap) => {
        const name = docSnap.data()?.name;
        if (typeof name === "string" && name.trim()) {
          merged.add(name.trim());
        }
      });
    } catch {}
  }
  return Array.from(merged);
}

export async function saveCategoryToFirestore(
  name: string
): Promise<{ success: boolean; error?: string }> {
  const trimmed = name.trim();
  if (!trimmed) return { success: false, error: "Category name is required." };
  if (!db) return { success: false, error: "Firebase is not configured." };
  try {
    const slug = trimmed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    await setDoc(
      doc(db, "categories", slug),
      {
        name: trimmed,
        slug,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Could not save category.",
    };
  }
}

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

export async function getAdminAuthorsFromFirestore(): Promise<AuthorProfile[]> {
  if (!db) return [DEFAULT_CELERO_AUTHOR];
  try {
    const snap = await getDocs(collection(db, "author_profiles"));
    if (snap.empty) {
      return [DEFAULT_CELERO_AUTHOR];
    }
    const list = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AuthorProfile, "id">),
    }));
    const hasDefault = list.some(
      (a) => a.id === DEFAULT_CELERO_AUTHOR.id || a.slug === "celero-group"
    );
    return hasDefault ? list : [DEFAULT_CELERO_AUTHOR, ...list];
  } catch {
    return [DEFAULT_CELERO_AUTHOR];
  }
}

export async function saveAuthorProfileToFirestore(
  author: AuthorProfile
): Promise<{ success: boolean; error?: string }> {
  if (!db) return { success: false, error: "Firebase is not configured." };
  try {
    const docId = author.id || author.slug;
    await setDoc(
      doc(db, "author_profiles", docId),
      {
        ...sanitizeForFirestore(author),
        id: docId,
        status: author.status || "published",
        updatedAt: new Date().toISOString(),
        serverUpdatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    await adminFetch("/api/authors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: author.slug }),
    }).catch(() => {});
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to save author profile.",
    };
  }
}

export async function deleteAuthorProfileFromFirestore(
  id: string
): Promise<{ success: boolean; error?: string }> {
  if (!db) return { success: false, error: "Firebase is not configured." };
  try {
    await deleteDoc(doc(db, "author_profiles", id));
    await adminFetch("/api/authors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: id }),
    }).catch(() => {});
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to delete author profile.",
    };
  }
}

export const getAdminBlogPostsFromFirestore = getAdminBlogPosts;
export const listMediaFromFirestore = listMediaGalleryItems;
export const MAX_MEDIA_IMAGE_BYTES = MAX_UPLOAD_BYTES;

export async function uploadMediaImage(
  file: File | null,
  rawTitle: string,
  meta?: { alt?: string; caption?: string; description?: string }
): Promise<{ success: boolean; item?: MediaLibraryItem; error?: string }> {
  if (!file) return { success: false, error: "Choose an image to upload." };
  const fallbackTitle = rawTitle.trim() || file.name.replace(/\.[^.]+$/, "");
  return uploadMediaGalleryItem({
    file,
    title: fallbackTitle,
    eventTitle: "Blog Media",
    eventDate: new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }),
    location: "Dhaka, Bangladesh",
    category: "Business & Launches",
    folder: "blog",
    alt: meta?.alt?.trim() || fallbackTitle,
    caption: meta?.caption?.trim() || "",
    description: meta?.description?.trim() || "",
  });
}

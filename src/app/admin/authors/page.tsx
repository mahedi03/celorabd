"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Check,
  Code,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import Button from "@/components/ui/Button";
import {
  MediaLibraryModal,
  type MediaItem,
} from "@/components/admin/cms/MediaLibraryModal";
import {
  DEFAULT_CELERO_AUTHOR,
  getAdminAuthorsFromFirestore,
  saveAuthorProfileToFirestore,
  deleteAuthorProfileFromFirestore,
} from "@/lib/firebase";
import { slugify } from "@/lib/seo/slugify";
import type { AuthorProfile } from "@/types/blog";

function createBlankAuthor(): AuthorProfile {
  return {
    id: `author-${crypto.randomUUID()}`,
    name: "",
    slug: "",
    role: "",
    organization: "Celero Group",
    credentials: "",
    image: "",
    imageAlt: "",
    shortBio: "",
    description: "",
    email: "",
    website: "",
    expertise: [],
    socialLinks: {
      linkedin: "",
      facebook: "",
      twitter: "",
      instagram: "",
      youtube: "",
    },
    seoTitle: "",
    metaDescription: "",
    canonicalUrl: "",
    status: "published",
  };
}

export default function AdminAuthorsPage() {
  const [authors, setAuthors] = useState<AuthorProfile[]>([
    DEFAULT_CELERO_AUTHOR,
  ]);
  const [selected, setSelected] = useState<AuthorProfile>(
    DEFAULT_CELERO_AUTHOR
  );
  const [expertiseInput, setExpertiseInput] = useState(
    DEFAULT_CELERO_AUTHOR.expertise.join(", ")
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await getAdminAuthorsFromFirestore();
        if (cancelled) return;
        setAuthors(list);
        if (list[0]) {
          setSelected(list[0]);
          setExpertiseInput((list[0].expertise || []).join(", "));
        }
      } catch (err) {
        if (!cancelled) {
          setStatusMessage(
            err instanceof Error ? err.message : "Could not load authors."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function selectAuthor(author: AuthorProfile) {
    setSelected({
      ...author,
      socialLinks: author.socialLinks || {},
    });
    setExpertiseInput((author.expertise || []).join(", "));
    setStatusMessage(null);
  }

  function handleNewAuthor() {
    const fresh = createBlankAuthor();
    setSelected(fresh);
    setExpertiseInput("");
    setStatusMessage(null);
  }

  function handleSelectMedia(item: MediaItem) {
    setSelected((prev) => ({
      ...prev,
      image: item.url,
      imageAlt: prev.imageAlt || item.alt || prev.name || item.title,
    }));
  }

  // Live Schema.org Person JSON-LD preview
  const personSchema = useMemo(() => {
    const slug = slugify(selected.slug || selected.name || "author");
    const sameAs = Object.values(selected.socialLinks || {})
      .map((u) => (u || "").trim())
      .filter(Boolean);
    const knowsAbout = expertiseInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const schema: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: selected.name || "Author Name",
      url: selected.canonicalUrl || `https://celerobd.com/authors/${slug}`,
    };
    if (selected.role) schema.jobTitle = selected.role;
    if (selected.organization) {
      schema.worksFor = {
        "@type": "Organization",
        name: selected.organization,
        url: "https://celerobd.com",
      };
    }
    if (selected.image) {
      schema.image = selected.image.startsWith("http")
        ? selected.image
        : `https://celerobd.com${selected.image}`;
    }
    if (selected.shortBio || selected.description) {
      schema.description = selected.shortBio || selected.description;
    }
    if (selected.email) schema.email = `mailto:${selected.email}`;
    if (knowsAbout.length > 0) schema.knowsAbout = knowsAbout;
    if (sameAs.length > 0) schema.sameAs = sameAs;
    return JSON.stringify(schema, null, 2);
  }, [selected, expertiseInput]);

  async function handleSave() {
    const name = selected.name.trim();
    const slug = slugify(selected.slug || name);
    if (!name || !slug) {
      setStatusMessage("Author Name and URL Slug are required.");
      return;
    }

    const expertise = expertiseInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: AuthorProfile = {
      ...selected,
      id: selected.id === DEFAULT_CELERO_AUTHOR.id ? DEFAULT_CELERO_AUTHOR.id : slug,
      name,
      slug,
      expertise,
      canonicalUrl:
        selected.canonicalUrl?.trim() || `https://celerobd.com/authors/${slug}`,
      seoTitle: selected.seoTitle?.trim() || `${name} — Celero Group`,
      metaDescription:
        selected.metaDescription?.trim() || selected.shortBio.trim(),
    };

    setSaving(true);
    setStatusMessage(null);
    const res = await saveAuthorProfileToFirestore(payload);
    setSaving(false);

    if (!res.success) {
      setStatusMessage(res.error || "Could not save author profile.");
      return;
    }

    setSelected(payload);
    setAuthors((prev) => {
      const exists = prev.some((a) => a.id === payload.id);
      return exists
        ? prev.map((a) => (a.id === payload.id ? payload : a))
        : [...prev, payload];
    });
    setStatusMessage(`Saved author profile "${payload.name}".`);
  }

  async function handleDelete() {
    if (selected.id === DEFAULT_CELERO_AUTHOR.id) {
      setStatusMessage("Default Celero Group author cannot be deleted.");
      return;
    }
    if (!confirm(`Delete author "${selected.name || "this profile"}"?`)) return;
    const res = await deleteAuthorProfileFromFirestore(selected.id);
    if (!res.success) {
      setStatusMessage(res.error || "Delete failed.");
      return;
    }
    const remaining = authors.filter((a) => a.id !== selected.id);
    setAuthors(remaining.length > 0 ? remaining : [DEFAULT_CELERO_AUTHOR]);
    selectAuthor(remaining[0] || DEFAULT_CELERO_AUTHOR);
    setStatusMessage("Author deleted.");
  }

  return (
    <AdminShell
      title="Author Profiles."
      subtitle="Manage blog authors, bios, social links, SEO metadata, and Person Schema."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Authors List */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <p className="type-mono-eyebrow text-ink-muted">
              AUTHORS ({authors.length})
            </p>
            <Button
              type="button"
              variant="primary"
              onClick={handleNewAuthor}
              className="!h-10 !px-3.5 !text-sm"
            >
              <Plus className="h-4 w-4" />
              <span>New Author</span>
            </Button>
          </div>

          <div className="space-y-2">
            {loading ? (
              <div className="rounded-[6px] border border-hairline bg-canvas p-4 text-xs text-ink-muted">
                Loading authors...
              </div>
            ) : (
              authors.map((author) => {
                const isSelected = author.id === selected.id;
                return (
                  <button
                    key={author.id}
                    type="button"
                    onClick={() => selectAuthor(author)}
                    className={`flex w-full items-center gap-3 rounded-[6px] border p-3.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "border-ink bg-canvas"
                        : "border-hairline bg-canvas/70 hover:border-ink-muted"
                    }`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-hairline bg-surface-light">
                      {author.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={author.image}
                          alt={author.name}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span className="text-xs font-medium text-ink">
                          {(author.name || "A").slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">
                        {author.name || "Untitled Author"}
                      </p>
                      <p className="truncate text-xs text-ink-muted">
                        {author.role || "Author"}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Author Editor */}
        <div className="lg:col-span-8 space-y-6 rounded-[6px] border border-hairline bg-canvas p-6">
          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
            <div className="flex items-center gap-2">
              {selected.slug ? (
                <Link
                  href={`/authors/${selected.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-hairline px-3 py-2 text-xs font-medium text-ink hover:border-ink"
                >
                  <span>View Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              {selected.id !== DEFAULT_CELERO_AUTHOR.id &&
              authors.some((a) => a.id === selected.id) ? (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-hairline px-3 py-2 text-xs font-medium text-red-700 hover:border-red-700 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete</span>
                </button>
              ) : null}
              <Button
                type="button"
                variant="primary"
                disabled={saving}
                onClick={handleSave}
                className="!h-10 !px-4 !text-sm"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? "Saving..." : "Save Author"}</span>
              </Button>
            </div>
          </div>

          {statusMessage ? (
            <div
              role="status"
              className="rounded-[6px] border border-hairline bg-surface-light px-4 py-3 text-sm text-ink"
            >
              {statusMessage}
            </div>
          ) : null}

          {/* 1. Basic Identity & Image */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="type-mono-eyebrow block text-ink">
                Author Name *
              </label>
              <input
                type="text"
                value={selected.name}
                onChange={(e) => {
                  const name = e.target.value;
                  setSelected((prev) => ({
                    ...prev,
                    name,
                    slug:
                      prev.id === DEFAULT_CELERO_AUTHOR.id
                        ? "celero-group"
                        : prev.slug || slugify(name),
                  }));
                }}
                placeholder="Full name"
                className="mt-1.5 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
            </div>

            <div>
              <label className="type-mono-eyebrow block text-ink">
                URL Slug *
              </label>
              <input
                type="text"
                value={selected.slug}
                disabled={selected.id === DEFAULT_CELERO_AUTHOR.id}
                onChange={(e) =>
                  setSelected((prev) => ({
                    ...prev,
                    slug: slugify(e.target.value),
                  }))
                }
                placeholder="author-slug"
                className="mt-1.5 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink disabled:opacity-60 focus:border-ink focus:bg-canvas focus:outline-none"
              />
            </div>

            <div>
              <label className="type-mono-eyebrow block text-ink">
                Role / Job Title
              </label>
              <input
                type="text"
                value={selected.role}
                onChange={(e) =>
                  setSelected((prev) => ({ ...prev, role: e.target.value }))
                }
                placeholder="e.g. Managing Director, Editor"
                className="mt-1.5 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
            </div>

            <div>
              <label className="type-mono-eyebrow block text-ink">
                Organization
              </label>
              <input
                type="text"
                value={selected.organization}
                onChange={(e) =>
                  setSelected((prev) => ({
                    ...prev,
                    organization: e.target.value,
                  }))
                }
                placeholder="Celero Group"
                className="mt-1.5 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
            </div>

            <div>
              <label className="type-mono-eyebrow block text-ink">
                Credentials / Degree
              </label>
              <input
                type="text"
                value={selected.credentials || ""}
                onChange={(e) =>
                  setSelected((prev) => ({
                    ...prev,
                    credentials: e.target.value,
                  }))
                }
                placeholder="e.g. MBA, Fintech Specialist"
                className="mt-1.5 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
            </div>

            <div>
              <label className="type-mono-eyebrow block text-ink">Status</label>
              <select
                value={selected.status}
                onChange={(e) =>
                  setSelected((prev) => ({
                    ...prev,
                    status: e.target.value as "published" | "draft",
                  }))
                }
                className="mt-1.5 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          {/* 2. Author Photo */}
          <div className="rounded-[6px] border border-hairline bg-surface-light p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="type-mono-eyebrow text-ink">Author Image</span>
              <button
                type="button"
                onClick={() => setIsMediaOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink hover:border-ink cursor-pointer"
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>Upload / Select Image</span>
              </button>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-hairline bg-canvas">
                {selected.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selected.image}
                    alt={selected.imageAlt || selected.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImageIcon className="h-5 w-5 text-ink-muted" />
                )}
              </div>
              <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={selected.image}
                  onChange={(e) =>
                    setSelected((prev) => ({ ...prev, image: e.target.value }))
                  }
                  placeholder="Image URL"
                  className="h-10 rounded-[6px] border border-hairline bg-canvas px-3 text-xs text-ink focus:border-ink focus:outline-none"
                />
                <input
                  type="text"
                  value={selected.imageAlt || ""}
                  onChange={(e) =>
                    setSelected((prev) => ({
                      ...prev,
                      imageAlt: e.target.value,
                    }))
                  }
                  placeholder="Image Alt Text"
                  className="h-10 rounded-[6px] border border-hairline bg-canvas px-3 text-xs text-ink focus:border-ink focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 3. Bio, Full Description & Expertise */}
          <div className="space-y-4">
            <div>
              <label className="type-mono-eyebrow block text-ink">
                Author Bio (Short)
              </label>
              <textarea
                rows={2}
                value={selected.shortBio}
                onChange={(e) =>
                  setSelected((prev) => ({ ...prev, shortBio: e.target.value }))
                }
                placeholder="1–2 sentence author summary"
                className="mt-1.5 w-full rounded-[6px] border border-hairline bg-surface-light p-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
            </div>

            <div>
              <label className="type-mono-eyebrow block text-ink">
                Author Description (Full Biography)
              </label>
              <textarea
                rows={4}
                value={selected.description}
                onChange={(e) =>
                  setSelected((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                placeholder="Detailed author biography shown on the author profile page"
                className="mt-1.5 w-full rounded-[6px] border border-hairline bg-surface-light p-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
            </div>

            <div>
              <label className="type-mono-eyebrow block text-ink">
                Expertise / KnowsAbout (comma-separated, for Person Schema)
              </label>
              <input
                type="text"
                value={expertiseInput}
                onChange={(e) => setExpertiseInput(e.target.value)}
                placeholder="Digital Financial Services, Nationwide Distribution, Micro-SME"
                className="mt-1.5 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
            </div>
          </div>

          {/* 4. Social & Contact Links */}
          <div className="space-y-3 border-t border-hairline pt-5">
            <p className="type-mono-eyebrow text-ink">
              Social &amp; Contact Links (Person Schema sameAs)
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="email"
                value={selected.email || ""}
                onChange={(e) =>
                  setSelected((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="Email (e.g. author@celerobd.com)"
                className="h-10 rounded-[6px] border border-hairline bg-surface-light px-3 text-xs text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
              <input
                type="url"
                value={selected.website || ""}
                onChange={(e) =>
                  setSelected((prev) => ({ ...prev, website: e.target.value }))
                }
                placeholder="Website URL"
                className="h-10 rounded-[6px] border border-hairline bg-surface-light px-3 text-xs text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
              <input
                type="url"
                value={selected.socialLinks?.linkedin || ""}
                onChange={(e) =>
                  setSelected((prev) => ({
                    ...prev,
                    socialLinks: {
                      ...prev.socialLinks,
                      linkedin: e.target.value,
                    },
                  }))
                }
                placeholder="LinkedIn URL"
                className="h-10 rounded-[6px] border border-hairline bg-surface-light px-3 text-xs text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
              <input
                type="url"
                value={selected.socialLinks?.facebook || ""}
                onChange={(e) =>
                  setSelected((prev) => ({
                    ...prev,
                    socialLinks: {
                      ...prev.socialLinks,
                      facebook: e.target.value,
                    },
                  }))
                }
                placeholder="Facebook URL"
                className="h-10 rounded-[6px] border border-hairline bg-surface-light px-3 text-xs text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
              <input
                type="url"
                value={selected.socialLinks?.twitter || ""}
                onChange={(e) =>
                  setSelected((prev) => ({
                    ...prev,
                    socialLinks: {
                      ...prev.socialLinks,
                      twitter: e.target.value,
                    },
                  }))
                }
                placeholder="X / Twitter URL"
                className="h-10 rounded-[6px] border border-hairline bg-surface-light px-3 text-xs text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
              <input
                type="url"
                value={selected.socialLinks?.youtube || ""}
                onChange={(e) =>
                  setSelected((prev) => ({
                    ...prev,
                    socialLinks: {
                      ...prev.socialLinks,
                      youtube: e.target.value,
                    },
                  }))
                }
                placeholder="YouTube URL"
                className="h-10 rounded-[6px] border border-hairline bg-surface-light px-3 text-xs text-ink focus:border-ink focus:bg-canvas focus:outline-none"
              />
            </div>
          </div>

          {/* 5. Author SEO Settings & Live Person Schema */}
          <div className="space-y-4 border-t border-hairline pt-5">
            <p className="type-mono-eyebrow text-ink">
              SEO Settings &amp; Person Schema (JSON-LD)
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-ink">
                  SEO Title
                </label>
                <input
                  type="text"
                  value={selected.seoTitle || ""}
                  onChange={(e) =>
                    setSelected((prev) => ({
                      ...prev,
                      seoTitle: e.target.value,
                    }))
                  }
                  placeholder="Custom SEO title"
                  className="mt-1 h-10 w-full rounded-[6px] border border-hairline bg-surface-light px-3 text-xs text-ink focus:border-ink focus:bg-canvas focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">
                  Canonical URL
                </label>
                <input
                  type="url"
                  value={selected.canonicalUrl || ""}
                  onChange={(e) =>
                    setSelected((prev) => ({
                      ...prev,
                      canonicalUrl: e.target.value,
                    }))
                  }
                  placeholder="https://celerobd.com/authors/..."
                  className="mt-1 h-10 w-full rounded-[6px] border border-hairline bg-surface-light px-3 text-xs text-ink focus:border-ink focus:bg-canvas focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-ink">
                  Meta Description
                </label>
                <textarea
                  rows={2}
                  value={selected.metaDescription || ""}
                  onChange={(e) =>
                    setSelected((prev) => ({
                      ...prev,
                      metaDescription: e.target.value,
                    }))
                  }
                  placeholder="Search engine meta description"
                  className="mt-1 w-full rounded-[6px] border border-hairline bg-surface-light p-2.5 text-xs text-ink focus:border-ink focus:bg-canvas focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-[6px] border border-surface-3 bg-canvas-dark p-4 text-canvas">
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                  <Code className="h-3.5 w-3.5 text-primary" />
                  <span>Generated Person Schema (JSON-LD)</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(personSchema);
                    setCopiedSchema(true);
                    setTimeout(() => setCopiedSchema(false), 2000);
                  }}
                  className="inline-flex items-center gap-1 rounded-[6px] border border-surface-3 px-2.5 py-1 text-[11px] text-canvas hover:bg-surface-1 cursor-pointer"
                >
                  {copiedSchema ? (
                    <>
                      <Check className="h-3 w-3 text-primary" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-52 overflow-auto text-[11px] leading-relaxed text-canvas/85">
                {personSchema}
              </pre>
            </div>
          </div>
        </div>
      </div>

      <MediaLibraryModal
        isOpen={isMediaOpen}
        onClose={() => setIsMediaOpen(false)}
        onSelectMedia={handleSelectMedia}
        title="Author Image"
        buttonLabel="Set author image"
      />
    </AdminShell>
  );
}

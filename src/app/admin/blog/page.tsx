"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  ExternalLink,
  Calendar,
  User,
  CheckSquare,
  Square,
  Star,
  AlertTriangle,
  Sparkles,
  FileText,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import Button from "@/components/ui/Button";
import { WordPressEditor } from "@/components/admin/cms/WordPressEditor";
import {
  getAdminBlogPosts,
  saveBlogPost,
  deleteBlogPost,
} from "@/lib/firebase";
import type { BlogPostItem } from "@/types/blog";

export default function AdminBlogCmsPage() {
  const [posts, setPosts] = useState<BlogPostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | "published" | "draft">(
    "all"
  );
  const [search, setSearch] = useState("");
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Partial<BlogPostItem> | null>(
    null
  );
  const [selectedPostIds, setSelectedPostIds] = useState<Set<string>>(
    new Set()
  );
  const [saveError, setSaveError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const remote = await getAdminBlogPosts();
        if (!cancelled) {
          setPosts(remote);
          setSaveError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setSaveError(
            err instanceof Error
              ? err.message
              : "Could not load blog posts from Firestore."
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

  const handleOpenNew = () => {
    setSaveError(null);
    setStatusMessage(null);
    setEditingPost({
      title: "",
      slug: "",
      category: "",
      categories: [],
      status: "draft",
      visibility: "public",
      author: "Celero Group",
      publishDate: new Date().toISOString().slice(0, 10),
      wordCount: 0,
      seoScore: null,
      featuredImage: { url: "", alt: "", hasAlt: false },
      focusKeyword: "",
      canonicalUrl: "",
      relatedToolSlugs: [],
      schemaType: "BlogPosting",
      faqs: [],
      excerpt: "",
      metaDescription: "",
      seoTitle: "",
      tags: [],
      content: "",
    });
    setIsEditorOpen(true);
  };

  const handleEdit = (post: BlogPostItem) => {
    setSaveError(null);
    setStatusMessage(null);
    setEditingPost(post);
    setIsEditorOpen(true);
  };

  const handleSavePost = async (saved: BlogPostItem): Promise<boolean> => {
    setSaveError(null);
    const res = await saveBlogPost(saved);
    if (!res.success) {
      const msg = res.error || "Failed to save article to Firestore.";
      setSaveError(msg);
      return false;
    }

    setPosts((prev) => {
      const exists = prev.some((p) => p.id === saved.id);
      const next = exists
        ? prev.map((p) => (p.id === saved.id ? saved : p))
        : [saved, ...prev];
      return next.sort((a, b) =>
        (b.publishDate || "").localeCompare(a.publishDate || "")
      );
    });
    setEditingPost(saved);
    setStatusMessage(
      saved.status === "published"
        ? `"${saved.title}" published to Firestore.`
        : `"${saved.title}" saved as ${saved.status}.`
    );
    return true;
  };

  const handleDeleteOne = async (post: BlogPostItem) => {
    if (!confirm(`Delete "${post.title || "this article"}" permanently?`)) {
      return;
    }
    const res = await deleteBlogPost(post.id, post.slug);
    if (!res.success) {
      setSaveError(res.error || "Could not delete article.");
      return;
    }
    setPosts((prev) => prev.filter((p) => p.id !== post.id));
    setSelectedPostIds((prev) => {
      const next = new Set(prev);
      next.delete(post.id);
      return next;
    });
    setStatusMessage(`Deleted "${post.title}".`);
  };

  const handleToggleFeatured = async (post: BlogPostItem) => {
    const updated: BlogPostItem = { ...post, isFeatured: !post.isFeatured };
    const res = await saveBlogPost(updated);
    if (!res.success) {
      setSaveError(res.error || "Could not update featured status.");
      return;
    }
    setPosts((prev) => prev.map((p) => (p.id === post.id ? updated : p)));
  };

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      const tabMatch =
        activeTab === "all"
          ? true
          : activeTab === "published"
            ? post.status === "published"
            : post.status !== "published";
      const searchMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q) ||
        (post.category || "").toLowerCase().includes(q) ||
        (post.author || "").toLowerCase().includes(q);
      return tabMatch && searchMatch;
    });
  }, [posts, activeTab, search]);

  const toggleSelectOne = (id: string) => {
    setSelectedPostIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isAllSelected =
    filteredPosts.length > 0 &&
    filteredPosts.every((p) => selectedPostIds.has(p.id));

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedPostIds(new Set());
    } else {
      setSelectedPostIds(new Set(filteredPosts.map((p) => p.id)));
    }
  };

  const handleBulkDelete = async () => {
    const targets = posts.filter((p) => selectedPostIds.has(p.id));
    if (targets.length === 0) return;
    if (
      !confirm(
        `Delete ${targets.length} selected article(s) permanently from Firestore?`
      )
    ) {
      return;
    }
    const results = await Promise.all(
      targets.map((p) => deleteBlogPost(p.id, p.slug))
    );
    const deletedIds = new Set(
      targets.filter((_, idx) => results[idx].success).map((p) => p.id)
    );
    setPosts((prev) => prev.filter((p) => !deletedIds.has(p.id)));
    setSelectedPostIds(new Set());
    setStatusMessage(`Deleted ${deletedIds.size} article(s).`);
  };

  const kpis = useMemo(() => {
    const published = posts.filter((p) => p.status === "published").length;
    const drafts = posts.filter((p) => p.status !== "published").length;
    const scored = posts.filter((p) => typeof p.seoScore === "number");
    const avgSeo = scored.length
      ? Math.round(
        scored.reduce((acc, p) => acc + (p.seoScore || 0), 0) / scored.length
      )
      : null;
    const altCompliant = posts.filter(
      (p) => !p.featuredImage?.url || Boolean(p.featuredImage?.alt?.trim())
    ).length;
    return { published, drafts, avgSeo, altCompliant };
  }, [posts]);

  // Full-screen WordPress-style Visual Editor when creating/editing a post
  if (isEditorOpen && editingPost) {
    return (
      <WordPressEditor
        post={editingPost}
        saveError={saveError}
        onSave={handleSavePost}
        onClose={() => {
          setIsEditorOpen(false);
          setEditingPost(null);
        }}
      />
    );
  }

  return (
    <AdminShell
      title="Blog"

    >
      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">TOTAL ARTICLES</p>
          <p className="type-display-md mt-2 text-ink">{posts.length}</p>
          <p className="mt-1 text-xs text-ink-muted">
            {kpis.published} published · {kpis.drafts} drafts
          </p>
        </div>

        <div className="rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">PUBLISHED LIVE</p>
          <p className="type-display-md mt-2 text-ink">{kpis.published}</p>
          <p className="mt-1 text-xs text-ink-muted">Visible on /blog</p>
        </div>

        <div className="rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">AVG SEO SCORE</p>
          <p className="type-display-md mt-2 text-ink">
            {kpis.avgSeo !== null ? `${kpis.avgSeo}/100` : "—"}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Live focus keyword &amp; readability
          </p>
        </div>

        <div className="rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">IMAGE ALT SEO</p>
          <p className="type-display-md mt-2 text-ink">
            {kpis.altCompliant}/{posts.length}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Articles with compliant cover alt
          </p>
        </div>
      </div>

      {/* Alerts */}
      {saveError ? (
        <div
          role="alert"
          className="mt-6 flex items-center gap-2 rounded-[6px] border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{saveError}</span>
        </div>
      ) : null}

      {statusMessage ? (
        <div
          role="status"
          className="mt-6 rounded-[6px] border border-hairline bg-canvas px-4 py-3 text-sm text-ink"
        >
          {statusMessage}
        </div>
      ) : null}

      {/* Toolbar: Tabs + Search + Bulk Actions + New Post */}
      <div className="mt-6 flex flex-col gap-4 rounded-[6px] border border-hairline bg-canvas p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: `All (${posts.length})` },
              { id: "published", label: `Published (${kpis.published})` },
              { id: "draft", label: `Drafts (${kpis.drafts})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-[6px] px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${activeTab === tab.id
                ? "bg-canvas-dark text-canvas"
                : "border border-hairline bg-surface-light text-ink hover:border-ink"
                }`}
            >
              {tab.label}
            </button>
          ))}

          {selectedPostIds.size > 0 ? (
            <button
              type="button"
              onClick={handleBulkDelete}
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-red-300 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700 hover:bg-red-100 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete Selected ({selectedPostIds.size})</span>
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="h-10 w-full rounded-[6px] border border-hairline bg-surface-light pl-9 pr-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
            />
          </div>

          <Button
            type="button"
            variant="primary"
            onClick={handleOpenNew}
            className="!h-10 !px-4 !text-sm"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Article</span>
          </Button>
        </div>
      </div>

      {/* Articles Table */}
      <div className="mt-4 overflow-hidden rounded-[6px] border border-hairline bg-canvas">
        {loading ? (
          <div className="p-10 text-center text-sm text-ink-muted">
            Loading articles from Firestore...
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="mx-auto h-8 w-8 text-ink-muted" />
            <h2 className="type-heading-md mt-3 text-ink">
              {posts.length === 0
                ? "No articles created yet."
                : "No matching articles."}
            </h2>

            <div className="mt-5">
              <Button type="button" variant="primary" onClick={handleOpenNew}>
                <Plus className="h-4 w-4" />
                <span>Create First Article</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-surface-light text-xs text-ink-muted">
                  <th className="w-10 px-4 py-3">
                    <button
                      type="button"
                      onClick={toggleSelectAll}
                      aria-label="Select all articles"
                      className="text-ink cursor-pointer"
                    >
                      {isAllSelected ? (
                        <CheckSquare className="h-4 w-4" />
                      ) : (
                        <Square className="h-4 w-4" />
                      )}
                    </button>
                  </th>
                  <th className="px-4 py-3 font-medium">Article</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">SEO</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filteredPosts.map((post) => {
                  const isChecked = selectedPostIds.has(post.id);
                  return (
                    <tr
                      key={post.id}
                      className="transition-colors hover:bg-surface-light/60"
                    >
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => toggleSelectOne(post.id)}
                          aria-label={`Select ${post.title}`}
                          className="text-ink cursor-pointer"
                        >
                          {isChecked ? (
                            <CheckSquare className="h-4 w-4" />
                          ) : (
                            <Square className="h-4 w-4 text-ink-muted" />
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-start gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleFeatured(post)}
                            title={
                              post.isFeatured
                                ? "Unpin featured post"
                                : "Pin as featured post"
                            }
                            className={`mt-0.5 cursor-pointer ${post.isFeatured
                              ? "text-amber-500"
                              : "text-ink-tertiary hover:text-ink"
                              }`}
                          >
                            <Star
                              className="h-4 w-4"
                              fill={post.isFeatured ? "currentColor" : "none"}
                            />
                          </button>
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => handleEdit(post)}
                              className="text-left font-medium text-ink hover:underline cursor-pointer"
                            >
                              {post.title || "Untitled Article"}
                            </button>
                            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                              <span>/{post.slug}</span>
                              <span className="inline-flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {post.author || "Celero Editorial"}
                              </span>
                              <span>{post.wordCount || 0} words</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-ink-soft">
                        {(post.categories && post.categories.length > 0
                          ? post.categories
                          : [post.category || "Corporate News"]
                        ).join(", ")}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-block rounded-[6px] px-2.5 py-1 text-[11px] font-medium uppercase ${post.status === "published"
                            ? "bg-primary/20 text-ink"
                            : "bg-surface-sand text-ink-soft"
                            }`}
                        >
                          {post.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        {typeof post.seoScore === "number" ? (
                          <span className="inline-flex items-center gap-1 rounded-[6px] border border-hairline bg-surface-light px-2 py-0.5 text-xs font-medium text-ink">
                            <Sparkles className="h-3 w-3" />
                            {post.seoScore}
                          </span>
                        ) : (
                          <span className="text-xs text-ink-tertiary">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-ink-muted whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {post.publishDate || "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          {post.status === "published" && post.slug ? (
                            <Link
                              href={`/blog/${post.slug}`}
                              target="_blank"
                              aria-label={`View ${post.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-hairline text-ink hover:border-ink"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </Link>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => handleEdit(post)}
                            aria-label={`Edit ${post.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-hairline text-ink hover:border-ink cursor-pointer"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteOne(post)}
                            aria-label={`Delete ${post.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-hairline text-red-700 hover:border-red-700 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

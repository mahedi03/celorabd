"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Image as ImageIcon,
  Inbox,
  Users,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import {
  getAdminBlogPosts,
  getAdminInboxItems,
  listMediaGalleryItems,
} from "@/lib/firebase";
import Button from "@/components/ui/Button";

export default function AdminOverviewPage() {
  const [stats, setStats] = useState({
    publishedPosts: 0,
    draftPosts: 0,
    mediaItems: 0,
    unreadInbox: 0,
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [posts, media, inbox] = await Promise.all([
          getAdminBlogPosts().catch(() => []),
          listMediaGalleryItems().catch(() => []),
          getAdminInboxItems().catch(() => []),
        ]);
        if (cancelled) return;
        setStats({
          publishedPosts: posts.filter((p) => p.status === "published").length,
          draftPosts: posts.filter((p) => p.status !== "published").length,
          mediaItems: media.length,
          unreadInbox: inbox.filter((i) => i.status === "unread").length,
          loading: false,
        });
      } catch {
        if (!cancelled) setStats((s) => ({ ...s, loading: false }));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AdminShell
      title="Admin Overview."
      subtitle="Manage Celero Group blog articles and Media & Gallery image uploads."
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[6px] border border-hairline bg-canvas p-6">
          <p className="type-mono-eyebrow text-ink-muted">PUBLISHED ARTICLES</p>
          <p className="type-display-md mt-3 text-ink">
            {stats.loading ? "—" : stats.publishedPosts}
          </p>
        </div>
        <div className="rounded-[6px] border border-hairline bg-canvas p-6">
          <p className="type-mono-eyebrow text-ink-muted">DRAFT ARTICLES</p>
          <p className="type-display-md mt-3 text-ink">
            {stats.loading ? "—" : stats.draftPosts}
          </p>
        </div>
        <div className="rounded-[6px] border border-hairline bg-canvas p-6">
          <p className="type-mono-eyebrow text-ink-muted">MEDIA ASSETS</p>
          <p className="type-display-md mt-3 text-ink">
            {stats.loading ? "—" : stats.mediaItems}
          </p>
        </div>
        <div className="rounded-[6px] border border-hairline bg-canvas p-6">
          <p className="type-mono-eyebrow text-ink-muted">UNREAD INBOX</p>
          <p className="type-display-md mt-3 text-ink">
            {stats.loading ? "—" : stats.unreadInbox}
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col justify-between rounded-[6px] border border-hairline bg-canvas p-6 md:p-8">
          <div>
            <FileText className="h-6 w-6 text-ink" aria-hidden="true" />
            <h2 className="type-heading-md mt-4 text-ink">Blog CMS</h2>
            <p className="type-body-sm mt-2 text-ink-soft">
              Create, edit, publish, and manage corporate newsroom articles.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <Button href="/admin/blog" variant="primary">
              <span>Manage Blog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Link
              href="/blog"
              className="type-body-sm text-ink-muted hover:text-ink"
            >
              View Blog
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[6px] border border-hairline bg-canvas p-6 md:p-8">
          <div>
            <Users className="h-6 w-6 text-ink" aria-hidden="true" />
            <h2 className="type-heading-md mt-4 text-ink">Author Profiles</h2>
            <p className="type-body-sm mt-2 text-ink-soft">
              Create and edit author bios, photos, social links, SEO, and Person
              Schema.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <Button href="/admin/authors" variant="primary">
              <span>Manage Authors</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[6px] border border-hairline bg-canvas p-6 md:p-8">
          <div>
            <ImageIcon className="h-6 w-6 text-ink" aria-hidden="true" />
            <h2 className="type-heading-md mt-4 text-ink">Media Gallery</h2>
            <p className="type-body-sm mt-2 text-ink-soft">
              Upload, organize, and manage /media event photos (max 100 KB).
            </p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <Button href="/admin/media" variant="primary">
              <span>Manage Media</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Link
              href="/media"
              className="type-body-sm text-ink-muted hover:text-ink"
            >
              View Gallery
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[6px] border border-hairline bg-canvas p-6 md:p-8">
          <div>
            <Inbox className="h-6 w-6 text-ink" aria-hidden="true" />
            <h2 className="type-heading-md mt-4 text-ink">
              Contact &amp; Career
            </h2>
            <p className="type-body-sm mt-2 text-ink-soft">
              Review contact messages, career applications, and download CVs.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <Button href="/admin/inbox" variant="primary">
              <span>Open Inbox</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

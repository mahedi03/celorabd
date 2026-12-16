"use client";

import { useEffect, useState, useMemo, type FormEvent, type ChangeEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  CheckSquare,
  Copy,
  Database,
  ExternalLink,
  Link2,
  Search,
  Square,
  Trash2,
  Upload,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import Button from "@/components/ui/Button";
import { MEDIA_EVENTS } from "@/lib/site-data";
import {
  listMediaGalleryItems,
  uploadMediaGalleryItem,
  addMediaGalleryItemByUrl,
  updateMediaGalleryItem,
  deleteMediaGalleryItem,
  importArchiveEventsToFirestore,
} from "@/lib/firebase";
import type { MediaCategory, MediaLibraryItem } from "@/types/blog";

const MEDIA_CATEGORIES: MediaCategory[] = [
  "Business & Launches",
  "Retreats & Picnics",
  "Community & Sports",
];

type CategoryFilter = "All" | MediaCategory;

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaLibraryItem[]>([]);
  const [selected, setSelected] = useState<MediaLibraryItem | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);
  const [savingMeta, setSavingMeta] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Upload Mode & Form State
  const [uploadMode, setUploadMode] = useState<"file" | "url">("file");
  const [files, setFiles] = useState<File[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [existingEventKey, setExistingEventKey] = useState<string>("__new__");
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState<MediaCategory>("Business & Launches");
  const [altText, setAltText] = useState("");
  const [caption, setCaption] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await listMediaGalleryItems();
        if (cancelled) return;
        setItems(list);
        setSelected(list[0] || null);
      } catch (err) {
        if (!cancelled) {
          setStatusMessage(
            err instanceof Error ? err.message : "Could not load media items."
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

  // Unique existing events so admin can easily add more photos to an existing event
  const existingEvents = useMemo(() => {
    const map = new Map<
      string,
      {
        key: string;
        eventTitle: string;
        eventDate: string;
        location: string;
        category: MediaCategory;
      }
    >();
    for (const item of items) {
      const key = `${item.eventTitle}__${item.eventDate}`;
      if (!map.has(key)) {
        map.set(key, {
          key,
          eventTitle: item.eventTitle,
          eventDate: item.eventDate,
          location: item.location,
          category: item.category,
        });
      }
    }
    return Array.from(map.values());
  }, [items]);

  const archiveTotalPhotos = useMemo(
    () => MEDIA_EVENTS.reduce((acc, ev) => acc + ev.images.length, 0),
    []
  );

  const importedArchiveCount = useMemo(
    () => items.filter((it) => it.id.startsWith("archive-")).length,
    [items]
  );

  function handleSelectExistingEvent(key: string) {
    setExistingEventKey(key);
    if (key === "__new__") {
      setEventTitle("");
      setEventDate("");
      setLocation("");
      return;
    }
    const found = existingEvents.find((ev) => ev.key === key);
    if (found) {
      setEventTitle(found.eventTitle);
      setEventDate(found.eventDate);
      setLocation(found.location);
      setCategory(found.category);
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files || []);
    setFiles(picked);
  }

  async function handleImportArchive() {
    setImporting(true);
    setStatusMessage(null);
    setImportProgress({ done: 0, total: archiveTotalPhotos });

    const res = await importArchiveEventsToFirestore(
      MEDIA_EVENTS,
      (done, total) => setImportProgress({ done, total })
    );

    setImporting(false);
    setImportProgress(null);

    if (!res.success) {
      setStatusMessage(res.error || "Could not import archive photos.");
      return;
    }

    // Refresh full list from Firestore
    const fresh = await listMediaGalleryItems();
    setItems(fresh);
    if (!selected && fresh[0]) setSelected(fresh[0]);
    setStatusMessage(
      `Imported ${res.importedCount} existing Celero archive photos (${MEDIA_EVENTS.length} events) into Admin Panel — now fully manageable!`
    );
  }

  async function handleUpload(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!eventTitle.trim()) {
      setStatusMessage("Please enter an Event Title for the gallery section.");
      return;
    }

    if (uploadMode === "url") {
      if (!imageUrlInput.trim()) {
        setStatusMessage("Please paste an image URL.");
        return;
      }
      setUploading(true);
      setStatusMessage(null);
      const res = await addMediaGalleryItemByUrl({
        url: imageUrlInput,
        title: altText || eventTitle,
        eventTitle,
        eventDate,
        location,
        category,
        alt: altText || eventTitle,
        caption,
        description,
      });
      setUploading(false);
      if (!res.success || !res.item) {
        setStatusMessage(res.error || "Could not add image URL.");
        return;
      }
      setItems((prev) => [res.item!, ...prev]);
      setSelected(res.item);
      setImageUrlInput("");
      setAltText("");
      setCaption("");
      setDescription("");
      setStatusMessage("Image added to gallery — now live on /media!");
      return;
    }

    if (files.length === 0) {
      setStatusMessage("Please choose at least one image file to upload.");
      return;
    }

    setUploading(true);
    setStatusMessage(null);

    const uploadedItems: MediaLibraryItem[] = [];
    const errors: string[] = [];

    for (const file of files) {
      const res = await uploadMediaGalleryItem({
        file,
        title: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
        eventTitle,
        eventDate,
        location,
        category,
        alt: altText || eventTitle,
        caption,
        description,
      });
      if (res.success && res.item) {
        uploadedItems.push(res.item);
      } else {
        errors.push(`${file.name}: ${res.error || "Upload failed"}`);
      }
    }

    setUploading(false);

    if (uploadedItems.length > 0) {
      setItems((prev) => [...uploadedItems, ...prev]);
      setSelected(uploadedItems[0]);
      setFiles([]);
      setAltText("");
      setCaption("");
      setDescription("");
    }

    if (errors.length > 0) {
      setStatusMessage(
        `Uploaded ${uploadedItems.length} image(s). Errors: ${errors.join("; ")}`
      );
    } else {
      setStatusMessage(
        `Uploaded ${uploadedItems.length} image(s) — now live on /media!`
      );
    }
  }

  async function handleSaveMetadata() {
    if (!selected) return;
    setSavingMeta(true);
    const res = await updateMediaGalleryItem(selected);
    setSavingMeta(false);
    if (!res.success) {
      setStatusMessage(res.error || "Could not update metadata.");
      return;
    }
    setItems((prev) =>
      prev.map((it) => (it.id === selected.id ? selected : it))
    );
    setStatusMessage("Media metadata updated on /media.");
  }

  async function handleDelete(item: MediaLibraryItem) {
    if (!confirm(`Delete "${item.title}" from Media & Gallery?`)) return;
    const res = await deleteMediaGalleryItem(item);
    if (!res.success) {
      setStatusMessage(res.error || "Delete failed.");
      return;
    }
    const remaining = items.filter((it) => it.id !== item.id);
    setItems(remaining);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(item.id);
      return next;
    });
    if (selected?.id === item.id) {
      setSelected(remaining[0] || null);
    }
    setStatusMessage("Image removed from /media.");
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((it) => {
      const catOk =
        categoryFilter === "All" || it.category === categoryFilter;
      const searchOk =
        !q ||
        it.title.toLowerCase().includes(q) ||
        it.eventTitle.toLowerCase().includes(q) ||
        it.location.toLowerCase().includes(q) ||
        it.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [items, categoryFilter, search]);

  const toggleSelectOne = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isAllSelected =
    filtered.length > 0 && filtered.every((it) => selectedIds.has(it.id));

  const toggleSelectAll = () => {
    if (isAllSelected) setSelectedIds(new Set());
    else setSelectedIds(new Set(filtered.map((it) => it.id)));
  };

  async function handleBulkDelete() {
    const targets = items.filter((it) => selectedIds.has(it.id));
    if (targets.length === 0) return;
    if (
      !confirm(
        `Delete ${targets.length} selected photo(s) from Media & Gallery?`
      )
    ) {
      return;
    }
    const results = await Promise.all(
      targets.map((it) => deleteMediaGalleryItem(it))
    );
    const deletedIds = new Set(
      targets.filter((_, idx) => results[idx].success).map((it) => it.id)
    );
    const remaining = items.filter((it) => !deletedIds.has(it.id));
    setItems(remaining);
    setSelectedIds(new Set());
    if (selected && deletedIds.has(selected.id)) {
      setSelected(remaining[0] || null);
    }
    setStatusMessage(`Deleted ${deletedIds.size} photo(s) from /media.`);
  }

  function handleCopyUrl(url: string, id: string) {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  return (
    <AdminShell
      title="Media Gallery Manager."
      subtitle="Upload, edit, and organize /media gallery photos."
    >
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">TOTAL PHOTOS</p>
          <p className="type-display-md mt-2 text-ink">{items.length}</p>
          <p className="mt-1 text-xs text-ink-muted">Managed in Firestore</p>
        </div>
        <div className="rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">GALLERY EVENTS</p>
          <p className="type-display-md mt-2 text-ink">
            {existingEvents.length}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Grouped automatically on /media
          </p>
        </div>
        <div className="rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">EXISTING ARCHIVE</p>
          <p className="type-display-md mt-2 text-ink">
            {importedArchiveCount}/{archiveTotalPhotos}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Original 12 Celero events synced
          </p>
        </div>
        <div className="flex flex-col justify-between rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">PUBLIC GALLERY</p>
          <Link
            href="/media"
            target="_blank"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline hover:text-ink-soft"
          >
            <span>Open Live /media</span>
            <ExternalLink className="h-4 w-4" />
          </Link>
          <p className="mt-1 text-xs text-ink-muted">
            Updates reflect immediately
          </p>
        </div>
      </div>

      {/* One-Click Import Existing Celero Archive Banner */}
      {importedArchiveCount < archiveTotalPhotos ? (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[6px] border border-ink bg-canvas-dark p-5 text-canvas sm:flex-row sm:items-center">
          <div>
            <p className="type-mono-eyebrow text-primary">
              SYNC EXISTING MEDIA ARCHIVE
            </p>
            <p className="mt-1 text-sm text-canvas/90">
              Import all {archiveTotalPhotos} existing Celero Group gallery
              photos ({MEDIA_EVENTS.length} events) into your Admin Panel so you
              can edit titles, dates, categories, or delete any photo directly.
            </p>
          </div>
          <Button
            type="button"
            variant="primary"
            disabled={importing}
            onClick={handleImportArchive}
            className="shrink-0 !h-11"
          >
            <Database className="h-4 w-4" aria-hidden="true" />
            <span>
              {importing && importProgress
                ? `Importing ${importProgress.done}/${importProgress.total}...`
                : `Import ${archiveTotalPhotos} Existing Photos`}
            </span>
          </Button>
        </div>
      ) : null}

      {/* Upload / Add Card */}
      <form
        onSubmit={handleUpload}
        className="mt-6 rounded-[6px] border border-hairline bg-canvas p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="type-heading-md text-ink">
              Add New Photos to /media
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Max 100 KB per image (WebP recommended).
            </p>
          </div>

          <div className="inline-flex rounded-[6px] border border-hairline bg-surface-light p-1">
            <button
              type="button"
              onClick={() => setUploadMode("file")}
              className={`inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-xs font-medium cursor-pointer ${
                uploadMode === "file"
                  ? "bg-canvas-dark text-canvas"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Upload Files</span>
            </button>
            <button
              type="button"
              onClick={() => setUploadMode("url")}
              className={`inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-xs font-medium cursor-pointer ${
                uploadMode === "url"
                  ? "bg-canvas-dark text-canvas"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              <Link2 className="h-3.5 w-3.5" />
              <span>Image URL</span>
            </button>
          </div>
        </div>

        {/* Target Event Selector */}
        {existingEvents.length > 0 ? (
          <div>
            <label className="type-mono-eyebrow block text-ink">
              Target Event
            </label>
            <select
              value={existingEventKey}
              onChange={(e) => handleSelectExistingEvent(e.target.value)}
              className="mt-2 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
            >
              <option value="__new__">+ Create a new gallery event</option>
              {existingEvents.map((ev) => (
                <option key={ev.key} value={ev.key}>
                  Add to: {ev.eventTitle} ({ev.eventDate})
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="type-mono-eyebrow block text-ink">
              Event Title *
            </label>
            <input
              type="text"
              required
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
              placeholder="e.g. Celero Annual Retreat 2026"
              className="mt-2 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
            />
          </div>

          <div>
            <label className="type-mono-eyebrow block text-ink">
              Event Date
            </label>
            <input
              type="text"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              placeholder="e.g. 15 December 2026"
              className="mt-2 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
            />
          </div>

          <div>
            <label className="type-mono-eyebrow block text-ink">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Banani, Dhaka"
              className="mt-2 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
            />
          </div>

          <div>
            <label className="type-mono-eyebrow block text-ink">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as MediaCategory)}
              className="mt-2 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
            >
              {MEDIA_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-12">
          <div className="sm:col-span-6">
            {uploadMode === "file" ? (
              <>
                <label className="type-mono-eyebrow block text-ink">
                  Select Images (Single or Multiple) *
                </label>
                <label className="mt-2 flex h-11 cursor-pointer items-center justify-between rounded-[6px] border border-dashed border-hairline bg-surface-light px-4 text-sm text-ink-soft hover:border-ink">
                  <span className="truncate">
                    {files.length > 0
                      ? `${files.length} image(s) selected`
                      : "Choose image file(s)..."}
                  </span>
                  <span className="type-mono-eyebrow text-ink">BROWSE</span>
                  <input
                    type="file"
                    multiple
                    accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </>
            ) : (
              <>
                <label className="type-mono-eyebrow block text-ink">
                  Image URL *
                </label>
                <input
                  type="url"
                  required
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  placeholder="https://ik.imagekit.io/..."
                  className="mt-2 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
                />
              </>
            )}
          </div>

          <div className="sm:col-span-4">
            <label className="type-mono-eyebrow block text-ink">
              Alt Text
            </label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="SEO alt text"
              className="mt-2 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <Button
              type="submit"
              variant="primary"
              disabled={uploading}
              className="w-full !h-11"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>
                {uploading
                  ? "Saving..."
                  : uploadMode === "file"
                    ? "Upload"
                    : "Add Photo"}
              </span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="type-mono-eyebrow block text-ink">Caption</label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Visible image caption"
              className="mt-2 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
            />
          </div>
          <div>
            <label className="type-mono-eyebrow block text-ink">
              Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Image description"
              className="mt-2 h-11 w-full rounded-[6px] border border-hairline bg-surface-light px-3.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
            />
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
      </form>

      {/* Library Grid + Inspector */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(["All", ...MEDIA_CATEGORIES] as CategoryFilter[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-[6px] px-3 py-1.5 text-xs font-medium cursor-pointer ${
                    categoryFilter === cat
                      ? "bg-canvas-dark text-canvas"
                      : "border border-hairline bg-canvas text-ink hover:border-ink"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {filtered.length > 0 ? (
                <button
                  type="button"
                  onClick={toggleSelectAll}
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink hover:border-ink cursor-pointer"
                >
                  {isAllSelected ? (
                    <CheckSquare className="h-3.5 w-3.5" />
                  ) : (
                    <Square className="h-3.5 w-3.5" />
                  )}
                  <span>Select All</span>
                </button>
              ) : null}

              {selectedIds.size > 0 ? (
                <button
                  type="button"
                  onClick={handleBulkDelete}
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete ({selectedIds.size})</span>
                </button>
              ) : null}

              <div className="relative w-48">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search..."
                  className="h-9 w-full rounded-[6px] border border-hairline bg-canvas pl-9 pr-3 text-xs text-ink focus:border-ink focus:outline-none"
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="rounded-[6px] border border-hairline bg-canvas p-8 text-center text-sm text-ink-muted">
              Loading media gallery...
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-[6px] border border-hairline bg-canvas p-8 text-center text-sm text-ink-muted">
              No gallery photos in Firestore yet. Click &ldquo;Import{" "}
              {archiveTotalPhotos} Existing Photos&rdquo; above or upload new
              images.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {filtered.map((item) => {
                const isSelected = selected?.id === item.id;
                const isChecked = selectedIds.has(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelected(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setSelected(item);
                    }}
                    className={`group relative overflow-hidden rounded-[6px] border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "border-ink ring-1 ring-ink bg-canvas"
                        : "border-hairline bg-canvas hover:border-ink-muted"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={(e) => toggleSelectOne(item.id, e)}
                      aria-label={`Select ${item.title}`}
                      className="absolute left-2 top-2 z-10 inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-canvas/90 text-ink shadow-xs cursor-pointer"
                    >
                      {isChecked ? (
                        <CheckSquare className="h-4 w-4" />
                      ) : (
                        <Square className="h-4 w-4 text-ink-muted" />
                      )}
                    </button>

                    <div className="relative aspect-[16/10] w-full bg-surface-light">
                      <Image
                        src={item.url}
                        alt={item.alt || item.title}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <p className="truncate text-xs font-medium text-ink">
                        {item.eventTitle}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-ink-muted">
                        {item.eventDate} · {item.fileSize}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Metadata Inspector */}
        <aside className="lg:col-span-4">
          {selected ? (
            <div className="sticky top-24 rounded-[6px] border border-hairline bg-canvas p-5 space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-hairline bg-surface-light">
                <Image
                  src={selected.url}
                  alt={selected.alt || selected.title}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyUrl(selected.url, selected.id)}
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-hairline px-3 py-1.5 text-xs font-medium text-ink hover:border-ink cursor-pointer"
                >
                  {copiedId === selected.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied URL</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy URL</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(selected)}
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-hairline px-3 py-1.5 text-xs font-medium text-red-700 hover:border-red-700 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </div>

              <div className="space-y-3 border-t border-hairline pt-4">
                <div>
                  <label className="type-mono-eyebrow block text-ink-muted">
                    Event Title
                  </label>
                  <input
                    type="text"
                    value={selected.eventTitle}
                    onChange={(e) =>
                      setSelected({ ...selected, eventTitle: e.target.value })
                    }
                    className="mt-1 h-10 w-full rounded-[6px] border border-hairline bg-surface-light px-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
                  />
                </div>
                <div>
                  <label className="type-mono-eyebrow block text-ink-muted">
                    Event Date
                  </label>
                  <input
                    type="text"
                    value={selected.eventDate}
                    onChange={(e) =>
                      setSelected({ ...selected, eventDate: e.target.value })
                    }
                    className="mt-1 h-10 w-full rounded-[6px] border border-hairline bg-surface-light px-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
                  />
                </div>
                <div>
                  <label className="type-mono-eyebrow block text-ink-muted">
                    Location
                  </label>
                  <input
                    type="text"
                    value={selected.location}
                    onChange={(e) =>
                      setSelected({ ...selected, location: e.target.value })
                    }
                    className="mt-1 h-10 w-full rounded-[6px] border border-hairline bg-surface-light px-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
                  />
                </div>
                <div>
                  <label className="type-mono-eyebrow block text-ink-muted">
                    Category
                  </label>
                  <select
                    value={selected.category}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        category: e.target.value as MediaCategory,
                      })
                    }
                    className="mt-1 h-10 w-full rounded-[6px] border border-hairline bg-surface-light px-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
                  >
                    {MEDIA_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="type-mono-eyebrow block text-ink-muted">
                    Alt Text
                  </label>
                  <input
                    type="text"
                    value={selected.alt}
                    onChange={(e) =>
                      setSelected({ ...selected, alt: e.target.value })
                    }
                    className="mt-1 h-10 w-full rounded-[6px] border border-hairline bg-surface-light px-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
                  />
                </div>
                <div>
                  <label className="type-mono-eyebrow block text-ink-muted">
                    Caption
                  </label>
                  <input
                    type="text"
                    value={selected.caption || ""}
                    onChange={(e) =>
                      setSelected({ ...selected, caption: e.target.value })
                    }
                    placeholder="Visible caption"
                    className="mt-1 h-10 w-full rounded-[6px] border border-hairline bg-surface-light px-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
                  />
                </div>
                <div>
                  <label className="type-mono-eyebrow block text-ink-muted">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={selected.description || ""}
                    onChange={(e) =>
                      setSelected({ ...selected, description: e.target.value })
                    }
                    placeholder="Image description"
                    className="mt-1 w-full rounded-[6px] border border-hairline bg-surface-light p-2.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
                  />
                </div>

                <Button
                  type="button"
                  variant="primary"
                  disabled={savingMeta}
                  onClick={handleSaveMetadata}
                  className="w-full !h-10 !text-sm"
                >
                  {savingMeta ? "Saving..." : "Save Metadata"}
                </Button>
              </div>
            </div>
          ) : (
            <div className="rounded-[6px] border border-hairline bg-canvas p-6 text-center text-sm text-ink-muted">
              Select a photo to inspect or edit its details.
            </div>
          )}
        </aside>
      </div>
    </AdminShell>
  );
}

"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  ChevronDown,
  Loader2,
  Search,
  UploadCloud,
  X,
} from "lucide-react";
import {
  MAX_MEDIA_IMAGE_BYTES,
  listMediaFromFirestore,
  uploadMediaImage,
} from "@/lib/firebase";
import type { MediaLibraryItem } from "@/types/blog";

export type MediaItem = MediaLibraryItem;

const ALLOWED_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
]);

interface MediaLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMedia: (item: MediaItem) => void;
  title?: string;
  buttonLabel?: string;
}

export function MediaLibraryModal({
  isOpen,
  onClose,
  onSelectMedia,
  title = "Media Library",
  buttonLabel = "Insert image",
}: MediaLibraryModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [altText, setAltText] = useState("");
  const [caption, setCaption] = useState("");
  const [description, setDescription] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [libraryError, setLibraryError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showExisting, setShowExisting] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState("");

  const loadLibrary = useCallback(async () => {
    setIsLoading(true);
    setLibraryError(null);
    try {
      setMediaList(await listMediaFromFirestore());
    } catch {
      setLibraryError("Could not load media library.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen && showExisting) void loadLibrary();
  }, [isOpen, showExisting, loadLibrary]);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const close = () => {
    if (isUploading) return;
    setFile(null);
    setAltText("");
    setCaption("");
    setDescription("");
    setSearch("");
    setSelectedId("");
    setShowExisting(false);
    setError(null);
    onClose();
  };

  const chooseFile = (nextFile: File | null) => {
    setFile(nextFile);
    setSelectedId("");
    setError(
      nextFile &&
        (nextFile.size === 0 || nextFile.size > MAX_MEDIA_IMAGE_BYTES)
        ? "Image must be 100 KB or smaller."
        : nextFile && nextFile.type && !ALLOWED_IMAGE_TYPES.has(nextFile.type)
          ? "Use PNG, JPEG, WebP, GIF, or AVIF."
          : null
    );
  };

  const uploadAndInsert = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!file || file.size === 0 || file.size > MAX_MEDIA_IMAGE_BYTES) return;
    setError(null);
    setIsUploading(true);
    const result = await uploadMediaImage(file, altText, {
      alt: altText,
      caption,
      description,
    });
    setIsUploading(false);
    if (!result.success || !result.item) {
      setError(result.error || "Upload failed.");
      return;
    }
    onSelectMedia(result.item);
    close();
  };

  const selectedItem = mediaList.find((item) => item.id === selectedId);
  const visibleItems = search.trim()
    ? mediaList.filter((item) =>
        `${item.title} ${item.filename} ${item.alt}`
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      )
    : mediaList.slice(0, 12);

  const validFile = Boolean(
    file &&
      file.size > 0 &&
      file.size <= MAX_MEDIA_IMAGE_BYTES &&
      (!file.type || ALLOWED_IMAGE_TYPES.has(file.type))
  );

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="media-dialog-title"
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[6px] border border-hairline bg-canvas text-ink shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-hairline bg-canvas-dark px-5 py-4 text-canvas sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-none bg-primary" />
            <h2 id="media-dialog-title" className="text-sm font-medium uppercase tracking-wider">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            disabled={isUploading}
            aria-label="Close"
            className="rounded-[6px] p-1.5 text-canvas/80 hover:bg-surface-1 hover:text-canvas disabled:opacity-50 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto bg-surface-light px-5 py-5 sm:px-6">
          <form
            onSubmit={uploadAndInsert}
            className="rounded-[6px] border border-hairline bg-canvas p-4 sm:p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-ink">Upload Image</h3>
              <span className="text-xs text-ink-muted">WebP / PNG / JPG · Max 100 KB</span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
              className="sr-only"
              onChange={(event) => {
                chooseFile(event.target.files?.[0] || null);
                event.currentTarget.value = "";
              }}
            />

            <div
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={(event) => {
                event.preventDefault();
                setIsDragging(false);
              }}
              onDrop={(event) => {
                event.preventDefault();
                setIsDragging(false);
                chooseFile(event.dataTransfer.files?.[0] || null);
              }}
              className={`rounded-[6px] border-2 border-dashed p-5 transition-colors ${
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-hairline bg-surface-light"
              }`}
            >
              {file ? (
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-hairline bg-canvas">
                    {previewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="h-full w-full object-contain"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink" title={file.name}>
                      {file.name}
                    </p>
                    <p className={`mt-1 text-xs ${validFile ? "text-ink-muted" : "font-medium text-red-700"}`}>
                      {(file.size / 1024).toFixed(1)} KB / 100 KB
                    </p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="mt-2 text-xs font-medium text-ink underline cursor-pointer"
                    >
                      Replace file
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center py-2 text-center">
                  <UploadCloud className="h-8 w-8 text-ink" />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-3 rounded-[6px] border border-hairline bg-canvas px-4 py-2 text-xs font-medium text-ink hover:border-ink cursor-pointer"
                  >
                    Choose Image
                  </button>
                </div>
              )}
            </div>

            {file ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-ink">
                    Alt Text
                  </label>
                  <input
                    type="text"
                    value={altText}
                    onChange={(e) => setAltText(e.target.value)}
                    placeholder="SEO alt text"
                    className="mt-1 h-10 w-full rounded-[6px] border border-hairline bg-canvas px-3 text-xs text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink">
                    Caption
                  </label>
                  <input
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Visible caption under image"
                    className="mt-1 h-10 w-full rounded-[6px] border border-hairline bg-canvas px-3 text-xs text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-ink">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Image description"
                    className="mt-1 w-full rounded-[6px] border border-hairline bg-canvas p-2.5 text-xs text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>
            ) : null}

            {error ? (
              <p
                role="alert"
                className="flex items-center gap-2 rounded-[6px] bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0" /> {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={!validFile || isUploading}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-[6px] bg-primary px-4 text-sm font-medium text-ink transition-colors hover:bg-[#00b85d] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {isUploading ? "Uploading..." : buttonLabel}
            </button>
          </form>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setShowExisting((current) => !current)}
              aria-expanded={showExisting}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:underline cursor-pointer"
            >
              Select from Media Library
              <ChevronDown className={`h-4 w-4 transition-transform ${showExisting ? "rotate-180" : ""}`} />
            </button>
          </div>

          {showExisting ? (
            <section className="rounded-[6px] border border-hairline bg-canvas p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-medium text-ink">Media Library</h3>
                {mediaList.length > 0 ? (
                  <div className="relative w-full sm:w-48">
                    <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search library..."
                      className="w-full rounded-[6px] border border-hairline py-2 pl-8 pr-3 text-xs focus:border-ink focus:outline-none"
                    />
                  </div>
                ) : null}
              </div>

              {libraryError ? (
                <p className="text-xs text-red-700">{libraryError}</p>
              ) : isLoading ? (
                <p className="text-xs text-ink-muted">Loading...</p>
              ) : visibleItems.length === 0 ? (
                <p className="text-xs text-ink-muted">No images found.</p>
              ) : (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {visibleItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setFile(null);
                        setError(null);
                      }}
                      className={`relative overflow-hidden rounded-[6px] border-2 text-left cursor-pointer ${
                        selectedId === item.id
                          ? "border-ink ring-1 ring-ink"
                          : "border-hairline hover:border-ink-muted"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.url}
                        alt={item.alt || item.title}
                        className="aspect-square w-full bg-surface-light object-cover"
                      />
                      <span className="block truncate px-2 py-1 text-[11px] font-medium text-ink">
                        {item.title}
                      </span>
                      {selectedId === item.id ? (
                        <span className="absolute right-1.5 top-1.5 rounded-[6px] bg-primary p-1 text-ink">
                          <Check className="h-3 w-3" />
                        </span>
                      ) : null}
                    </button>
                  ))}
                </div>
              )}

              {selectedItem ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectMedia(selectedItem);
                    close();
                  }}
                  className="h-11 w-full rounded-[6px] bg-primary px-4 text-sm font-medium text-ink hover:bg-[#00b85d] cursor-pointer"
                >
                  {buttonLabel}
                </button>
              ) : null}
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}

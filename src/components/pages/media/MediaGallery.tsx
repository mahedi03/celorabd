"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Calendar, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { MEDIA_EVENTS } from "@/lib/site-data";
import type { MediaEvent } from "@/types";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

type FilterCategory = "All" | MediaEvent["category"];

const CATEGORIES: FilterCategory[] = [
  "All",
  "Business & Launches",
  "Retreats & Picnics",
  "Community & Sports",
];

interface LightboxState {
  eventTitle: string;
  eventMeta: string;
  images: string[];
  index: number;
}

interface MediaGalleryProps {
  events?: MediaEvent[];
}

export default function MediaGallery({
  events = MEDIA_EVENTS,
}: MediaGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const filteredEvents =
    activeCategory === "All"
      ? events
      : events.filter((ev) => ev.category === activeCategory);

  const stepLightbox = useCallback((dir: 1 | -1) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIndex =
        (prev.index + dir + prev.images.length) % prev.images.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox, stepLightbox]);

  const currentLightboxSrc = lightbox
    ? lightbox.images[lightbox.index]
    : null;

  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        {/* Category Filters */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-center">
          <MonoEyebrow theme="light">
            {`${filteredEvents.length} FEATURED EVENTS`}
          </MonoEyebrow>
          <div
            role="tablist"
            aria-label="Filter media gallery by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-[6px] px-4 py-2 text-sm transition-colors cursor-pointer ${isSelected
                    ? "bg-canvas-dark text-canvas"
                    : "border border-hairline bg-surface-light text-ink hover:border-ink"
                    }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Event Rows */}
        <div className="mt-12 space-y-16">
          {filteredEvents.map((event) => (
            <article key={event.id} className="space-y-6">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <p className="type-mono-eyebrow text-ink-muted">
                    {event.category}
                  </p>
                  <h2 className="type-display-md mt-2 !text-[24px] text-ink">
                    {event.title}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>{event.date}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>{event.location}</span>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {event.images.map((src, imgIndex) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() =>
                      setLightbox({
                        eventTitle: event.title,
                        eventMeta: `${event.date} · ${event.location}`,
                        images: event.images,
                        index: imgIndex,
                      })
                    }
                    aria-label={`View photo ${imgIndex + 1} from ${event.title}`}
                    className="group relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-hairline bg-surface-light text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Image
                      src={src}
                      alt={`${event.title} — photo ${imgIndex + 1}`}
                      fill
                      unoptimized={src.startsWith("http")}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>

      {/* Accessible Viewport-Bounded Lightbox Modal */}
      {lightbox && currentLightboxSrc ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.eventTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-[2px] sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[6px] border border-surface-3 bg-canvas-dark"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-surface-3 px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="min-w-0">
                <p className="type-mono-eyebrow truncate text-ink-tertiary">
                  {lightbox.eventMeta}
                </p>
                <p className="type-body-md mt-1 truncate text-canvas">
                  {lightbox.eventTitle}{" "}
                  <span className="text-ink-tertiary">
                    ({lightbox.index + 1} / {lightbox.images.length})
                  </span>
                </p>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightbox(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-surface-3 text-canvas transition-colors hover:bg-surface-1 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Responsive Image Stage — fits portrait, landscape & square cleanly inside viewport */}
            <div className="relative flex h-[56vh] min-h-[260px] max-h-[640px] w-full items-center justify-center bg-surface-1 p-3 sm:h-[64vh] sm:p-6">
              <Image
                key={currentLightboxSrc}
                src={currentLightboxSrc}
                alt={`${lightbox.eventTitle} — photo ${lightbox.index + 1}`}
                fill
                unoptimized
                priority
                sizes="100vw"
                className="object-contain p-3 sm:p-6"
              />

              {/* Overlay Prev/Next Controls */}
              {lightbox.images.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => stepLightbox(-1)}
                    className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-[6px] border border-surface-3 bg-canvas-dark/85 text-canvas transition-colors hover:bg-canvas-dark cursor-pointer sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => stepLightbox(1)}
                    className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-[6px] border border-surface-3 bg-canvas-dark/85 text-canvas transition-colors hover:bg-canvas-dark cursor-pointer sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            {/* Footer with Thumbnails & Prev/Next */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-surface-3 px-4 py-3 sm:px-5">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-surface-3 px-3 py-2 text-sm text-canvas transition-colors hover:bg-surface-1 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-2">
                {lightbox.images.map((thumbSrc, idx) => {
                  const isActive = idx === lightbox.index;
                  return (
                    <button
                      key={thumbSrc}
                      type="button"
                      aria-label={`Select photo ${idx + 1}`}
                      onClick={() =>
                        setLightbox((prev) =>
                          prev ? { ...prev, index: idx } : null
                        )
                      }
                      className={`relative h-10 w-14 overflow-hidden rounded-[6px] border transition-colors cursor-pointer ${isActive
                        ? "border-primary ring-1 ring-primary"
                        : "border-surface-3 opacity-60 hover:opacity-100"
                        }`}
                    >
                      <Image
                        src={thumbSrc}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => stepLightbox(1)}
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-surface-3 px-3 py-2 text-sm text-canvas transition-colors hover:bg-surface-1 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

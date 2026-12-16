"use client";

import { useState } from "react";

export function slugify(value: string, fallback = ""): string {
  const slug = (value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || fallback;
}

export function sanitizeSlugInput(value: string): string {
  return (value || "").toLowerCase().replace(/[^a-z0-9-]/g, "-");
}

interface UseAutoSlugOptions {
  source: string;
  initialSlug?: string;
  fallback?: string;
}

export function useAutoSlug({
  source,
  initialSlug = "",
  fallback = "",
}: UseAutoSlugOptions) {
  const [manualSlug, setManualSlug] = useState<string | null>(
    initialSlug.trim() || null
  );
  const [isEditing, setIsEditing] = useState(false);

  const autoSlug = slugify(source);
  const slug = manualSlug === null ? autoSlug : manualSlug;
  const finalSlug = slug || fallback;

  const startEditing = () => {
    if (manualSlug === null) setManualSlug(autoSlug);
    setIsEditing(true);
  };

  const setSlug = (value: string) => {
    setManualSlug(sanitizeSlugInput(value));
  };

  const stopEditing = () => {
    setManualSlug((current) => slugify(current || "") || null);
    setIsEditing(false);
  };

  const resetToAuto = () => {
    setManualSlug(null);
  };

  return {
    slug,
    finalSlug,
    autoSlug,
    isEditing,
    isOverridden: manualSlug !== null,
    setSlug,
    startEditing,
    stopEditing,
    resetToAuto,
  };
}

"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import type { BlogPostItem } from "@/types/blog";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

interface BlogGridProps {
  posts: BlogPostItem[];
}

export default function BlogGrid({ posts }: BlogGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    posts.forEach((p) => {
      if (p.category?.trim()) set.add(p.category.trim());
    });
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch =
        selectedCategory === "All" || post.category === selectedCategory;
      const textMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [posts, selectedCategory, searchQuery]);

  return (
    <section className="bg-canvas py-[72px] md:py-[112px]">
      <Container>
        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-5 border-b border-hairline pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-[6px] px-4 py-2 text-sm transition-colors cursor-pointer ${active
                    ? "bg-canvas-dark text-canvas"
                    : "border border-hairline bg-surface-light text-ink hover:border-ink"
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="h-11 w-full rounded-[6px] border border-hairline bg-surface-light pl-10 pr-4 text-sm text-ink placeholder:text-ink-tertiary focus:border-ink focus:bg-canvas focus:outline-none"
            />
          </div>
        </div>

        {/* Posts Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-[6px] border border-hairline bg-surface-light p-10 text-center">
            <MonoEyebrow theme="light" className="justify-center">
              NEWSROOM
            </MonoEyebrow>
            <h2 className="type-display-md mt-4 text-ink">
              {posts.length === 0
                ? "No articles published yet."
                : "No matching articles found."}
            </h2>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post, idx) => {
              const readMins = Math.max(
                1,
                Math.ceil((post.wordCount || 200) / 200)
              );
              const surface =
                idx % 3 === 1 ? "bg-surface-sand" : "bg-surface-light";

              return (
                <article
                  key={post.id}
                  className={`group flex flex-col overflow-hidden rounded-[6px] border border-hairline ${surface}`}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-canvas-dark"
                  >
                    {post.featuredImage?.url ? (
                      <Image
                        src={post.featuredImage.url}
                        alt={post.featuredImage.alt || post.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-canvas-dark text-ink-tertiary type-mono-eyebrow">
                        CELERO GROUP
                      </div>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                        <span className="type-mono-eyebrow text-ink">
                          {post.category || "Corporate"}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {post.publishDate}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {readMins} min read
                        </span>
                      </div>

                      <h2 className="type-heading-md mt-3 text-ink">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="transition-colors hover:text-ink-soft"
                        >
                          {post.title}
                        </Link>
                      </h2>

                      <p className="type-body-sm mt-3 line-clamp-3 text-ink-soft">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
                      <span className="text-xs text-ink-muted">
                        By {post.author || "Celero Editorial"}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="type-body-md inline-flex items-center gap-1.5 text-sm text-ink"
                      >
                        <span>Read</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}

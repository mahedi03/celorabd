import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, Mail } from "lucide-react";
import {
  getPublicAuthorBySlug,
  getPublicBlogPosts,
} from "@/lib/server/contentServer";
import { SITE_INFO } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

// 1-hour ISR + instant on-demand revalidateTag("author-profiles") from /admin/authors
export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = await getPublicAuthorBySlug(slug);
  if (!author) return { title: "Author Not Found" };

  return {
    title: author.seoTitle || author.name,
    description: author.metaDescription || author.shortBio,
    alternates: {
      canonical: author.canonicalUrl || `/authors/${author.slug}`,
    },
    openGraph: {
      type: "profile",
      title: author.seoTitle || author.name,
      description: author.metaDescription || author.shortBio,
      images: author.image ? [{ url: author.image }] : [],
    },
  };
}

export default async function AuthorProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const author = await getPublicAuthorBySlug(slug);
  if (!author) notFound();

  const allPosts = await getPublicBlogPosts();
  const authoredPosts = allPosts.filter(
    (p) => (p.author || "").toLowerCase() === author.name.toLowerCase()
  );

  const sameAs = Object.values(author.socialLinks || {}).filter(Boolean);
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: author.role || undefined,
    worksFor: {
      "@type": "Organization",
      name: author.organization || SITE_INFO.name,
      url: SITE_INFO.domain,
    },
    url: author.canonicalUrl || `${SITE_INFO.domain}/authors/${author.slug}`,
    image: author.image
      ? author.image.startsWith("http")
        ? author.image
        : `${SITE_INFO.domain}${author.image}`
      : undefined,
    description: author.shortBio || author.description,
    knowsAbout: author.expertise?.length ? author.expertise : undefined,
    sameAs: sameAs.length ? sameAs : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <section className="bg-canvas-dark py-[88px] text-canvas md:py-[120px]">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: author.name },
            ]}
            theme="dark"
          />

          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
            {author.image ? (
              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-[6px] border border-surface-3 bg-canvas p-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={author.image}
                  alt={author.imageAlt || author.name}
                  className="h-full w-full object-contain"
                />
              </div>
            ) : null}

            <div className="max-w-2xl">
              <MonoEyebrow theme="dark" className="mb-3">
                {author.role || "AUTHOR"}
              </MonoEyebrow>
              <h1 className="type-display-lg text-canvas">{author.name}</h1>
              {author.credentials ? (
                <p className="mt-2 text-sm text-primary">
                  {author.credentials}
                </p>
              ) : null}
              {author.shortBio ? (
                <p className="type-heading-md mt-4 text-ink-tertiary">
                  {author.shortBio}
                </p>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {author.email ? (
                  <a
                    href={`mailto:${author.email}`}
                    className="inline-flex items-center gap-1.5 rounded-[6px] border border-surface-3 px-3 py-1.5 text-xs text-canvas hover:border-canvas"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{author.email}</span>
                  </a>
                ) : null}
                {Object.entries(author.socialLinks || {}).map(([key, url]) =>
                  url ? (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[6px] border border-surface-3 px-3 py-1.5 text-xs capitalize text-canvas hover:border-canvas"
                    >
                      <span>{key}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-canvas py-[72px] md:py-[96px]">
        <Container>
          {author.description ? (
            <div className="max-w-3xl">
              <MonoEyebrow theme="light" className="mb-3">
                ABOUT THE AUTHOR
              </MonoEyebrow>
              <p className="type-body-sm whitespace-pre-line text-ink-soft">
                {author.description}
              </p>
            </div>
          ) : null}

          {author.expertise && author.expertise.length > 0 ? (
            <div className="mt-8 flex flex-wrap gap-2">
              {author.expertise.map((topic) => (
                <span
                  key={topic}
                  className="rounded-[6px] border border-hairline bg-surface-light px-3 py-1 text-xs text-ink"
                >
                  {topic}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-14 border-t border-hairline pt-10">
            <MonoEyebrow theme="light" className="mb-6">
              {`ARTICLES BY ${author.name.toUpperCase()} (${authoredPosts.length})`}
            </MonoEyebrow>

            {authoredPosts.length === 0 ? (
              <p className="type-body-sm text-ink-muted">
                No published articles by this author yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {authoredPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group rounded-[6px] border border-hairline bg-surface-light p-6 transition-colors hover:border-ink"
                  >
                    <p className="type-mono-eyebrow text-ink-muted">
                      {post.publishDate}
                    </p>
                    <h2 className="type-heading-md mt-2 text-ink">
                      {post.title}
                    </h2>
                    <p className="type-body-sm mt-2 line-clamp-2 text-ink-soft">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-ink">
                      <span>Read article</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}

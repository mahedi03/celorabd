import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import type { BlogPostItem } from "@/types/blog";
import { sanitizeBlogHtml, slugifyText } from "@/lib/blog/sanitizeHtml";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

interface BlogArticleProps {
  post: BlogPostItem;
  relatedPosts: BlogPostItem[];
}

export default function BlogArticle({ post, relatedPosts }: BlogArticleProps) {
  const safeHtml = sanitizeBlogHtml(post.content || "");
  const readMins = Math.max(1, Math.ceil((post.wordCount || 200) / 200));

  return (
    <>
      <section className="bg-canvas-dark py-[80px] text-canvas md:py-[112px]">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
            theme="dark"
          />

          <div className="max-w-[820px]">
            <MonoEyebrow theme="dark" className="mb-4">
              {post.category || "CORPORATE INSIGHTS"}
            </MonoEyebrow>
            <h1 className="type-display-lg text-canvas">{post.title}</h1>
            {post.excerpt ? (
              <p className="type-heading-md mt-5 text-ink-tertiary">
                {post.excerpt}
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-surface-3 pt-6 text-sm text-ink-tertiary">
              <Link
                href={`/authors/${slugifyText(post.author || "celero-group")}`}
                className="inline-flex items-center gap-2 text-canvas hover:underline"
              >
                <User className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{post.author || "Celero Group"}</span>
              </Link>
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>{post.publishDate}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{readMins} min read</span>
              </span>
            </div>
          </div>
        </Container>
      </section>

      <article className="bg-canvas py-[64px] md:py-[96px]">
        <Container>
          <div className="mx-auto max-w-[820px]">
            {post.featuredImage?.url ? (
              <figure className="mb-10">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] border border-hairline bg-surface-light">
                  <Image
                    src={post.featuredImage.url}
                    alt={post.featuredImage.alt || post.title}
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 820px) 100vw, 820px"
                    className="object-cover"
                  />
                </div>
                {post.featuredImage.caption ? (
                  <figcaption className="mt-2.5 text-center text-xs text-ink-muted">
                    {post.featuredImage.caption}
                  </figcaption>
                ) : null}
              </figure>
            ) : null}

            <div
              className="space-y-5 text-[16px] leading-relaxed text-ink-soft [&_a]:text-ink [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-5 [&_blockquote]:italic [&_h2]:mt-10 [&_h2]:text-[26px] [&_h2]:font-medium [&_h2]:text-ink [&_h3]:mt-8 [&_h3]:text-[20px] [&_h3]:font-medium [&_h3]:text-ink [&_img]:my-6 [&_img]:rounded-[6px] [&_img]:border [&_img]:border-hairline [&_ol]:list-decimal [&_ol]:pl-6 [&_strong]:font-medium [&_strong]:text-ink [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-hairline [&_td]:p-3 [&_th]:border [&_th]:border-hairline [&_th]:bg-surface-light [&_th]:p-3 [&_th]:text-left [&_th]:text-ink [&_ul]:list-disc [&_ul]:pl-6"
              dangerouslySetInnerHTML={{ __html: safeHtml }}
            />

            {post.faqs && post.faqs.length > 0 ? (
              <section className="mt-12 border-t border-hairline pt-10">
                <MonoEyebrow theme="light" className="mb-4">
                  FREQUENTLY ASKED QUESTIONS
                </MonoEyebrow>
                <div className="space-y-4">
                  {post.faqs.map((faq) => (
                    <details
                      key={faq.id}
                      className="rounded-[6px] border border-hairline bg-surface-light p-5"
                    >
                      <summary className="cursor-pointer font-medium text-ink">
                        {faq.question}
                      </summary>
                      <p className="type-body-sm mt-3 text-ink-soft">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {post.tags && post.tags.length > 0 ? (
              <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-hairline pt-6">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[6px] border border-hairline bg-surface-light px-3 py-1 text-xs text-ink-soft"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-10 border-t border-hairline pt-8">
              <Link
                href="/blog"
                className="type-body-md inline-flex items-center gap-2 text-ink hover:text-ink-soft"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to all articles</span>
              </Link>
            </div>
          </div>

          {relatedPosts.length > 0 ? (
            <div className="mt-16 border-t border-hairline pt-12">
              <MonoEyebrow theme="light" className="mb-4">
                MORE FROM CELERO
              </MonoEyebrow>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    className="rounded-[6px] border border-hairline bg-surface-light p-6 transition-colors hover:border-ink"
                  >
                    <p className="type-mono-eyebrow text-ink-muted">
                      {rel.category}
                    </p>
                    <h3 className="type-heading-md mt-2 text-ink">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs text-ink-muted">
                      {rel.publishDate}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </article>
    </>
  );
}

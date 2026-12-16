import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/requireAdmin";
import {
  CACHE_TAGS,
  getPublicBlogPosts,
  getPublicBlogPostBySlug,
} from "@/lib/server/contentServer";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug")?.trim();

  if (slug) {
    const post = await getPublicBlogPostBySlug(slug);
    if (!post) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }
    return NextResponse.json(post, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  }

  const posts = await getPublicBlogPosts();
  return NextResponse.json(posts, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

export async function POST(req: Request) {
  const guard = await requireAdmin(req);
  if (!guard.ok) return guard.response!;

  try {
    const body = (await req.json().catch(() => ({}))) as { slug?: string };
    revalidateTag(CACHE_TAGS.BLOG);
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/sitemap.xml");
    revalidatePath("/post-sitemap.xml");
    if (body.slug) {
      revalidatePath(`/blog/${body.slug}`);
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Revalidation failed.",
      },
      { status: 500 }
    );
  }
}

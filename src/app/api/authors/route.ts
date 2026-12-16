import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/requireAdmin";
import { CACHE_TAGS, getPublicAuthors } from "@/lib/server/contentServer";

export const dynamic = "force-dynamic";

export async function GET() {
  const authors = await getPublicAuthors();
  return NextResponse.json(authors, {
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
    revalidateTag(CACHE_TAGS.AUTHORS);
    revalidatePath("/authors/[slug]", "page");
    revalidatePath("/sitemap.xml");
    revalidatePath("/author-sitemap.xml");
    if (body.slug) {
      revalidatePath(`/authors/${body.slug}`);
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

import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/requireAdmin";
import { CACHE_TAGS, getUploadedMediaItems } from "@/lib/server/contentServer";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const MAX_IMAGE_BYTES = 100 * 1024; // 100 KB strict limit

function detectImageMime(bytes: Uint8Array): string | null {
  if (
    bytes.length >= 8 &&
    [137, 80, 78, 71, 13, 10, 26, 10].every((b, i) => bytes[i] === b)
  ) {
    return "image/png";
  }
  if (
    bytes.length >= 3 &&
    bytes[0] === 255 &&
    bytes[1] === 216 &&
    bytes[2] === 255
  ) {
    return "image/jpeg";
  }
  const ascii = (start: number, end: number) =>
    String.fromCharCode(...bytes.subarray(start, end));
  if (
    bytes.length >= 12 &&
    ascii(0, 4) === "RIFF" &&
    ascii(8, 12) === "WEBP"
  ) {
    return "image/webp";
  }
  if (
    bytes.length >= 6 &&
    (ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a")
  ) {
    return "image/gif";
  }
  if (
    bytes.length >= 12 &&
    ascii(4, 8) === "ftyp" &&
    ["avif", "avis"].includes(ascii(8, 12))
  ) {
    return "image/avif";
  }
  return null;
}

export async function GET() {
  const items = await getUploadedMediaItems();
  return NextResponse.json(items, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

export async function POST(req: Request) {
  const guard = await requireAdmin(req);
  if (!guard.ok) return guard.response!;

  const contentType = req.headers.get("content-type") || "";

  // Revalidation-only JSON ping (after metadata update or delete)
  if (!contentType.startsWith("multipart/form-data")) {
    revalidateTag(CACHE_TAGS.MEDIA);
    revalidatePath("/media");
    return NextResponse.json({ success: true });
  }

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim();
  const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT?.trim();

  if (!privateKey || !urlEndpoint) {
    return NextResponse.json(
      {
        success: false,
        error:
          "ImageKit is not configured yet. Add IMAGEKIT_PRIVATE_KEY and IMAGEKIT_URL_ENDPOINT in .env.local and restart the server.",
      },
      { status: 503 }
    );
  }

  try {
    const form = await req.formData();
    const file = form.get("file");
    const folderRaw = form.get("folder");
    const folder =
      folderRaw === "covers"
        ? "/celerobd/covers"
        : folderRaw === "blog"
          ? "/celerobd/blog"
          : folderRaw === "authors"
            ? "/celerobd/authors"
            : "/celerobd/media";

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { success: false, error: "Choose an image file to upload." },
        { status: 400 }
      );
    }

    if (file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { success: false, error: "Image must be 100 KB or smaller." },
        { status: 413 }
      );
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const mime = detectImageMime(bytes);
    if (!mime) {
      return NextResponse.json(
        {
          success: false,
          error: "Use a PNG, JPEG, WebP, GIF, or AVIF image.",
        },
        { status: 400 }
      );
    }

    const safeName =
      file.name.replace(/[^A-Za-z0-9._-]/g, "_").slice(-100) || "image";

    const upload = new FormData();
    upload.set("file", new Blob([bytes], { type: mime }), safeName);
    upload.set("fileName", safeName);
    upload.set("folder", folder);
    upload.set("useUniqueFileName", "true");
    upload.set(
      "checks",
      '"file.size" <= 102400 AND "file.mime" IN ["image/png","image/jpeg","image/webp","image/gif","image/avif"]'
    );

    const ikRes = await fetch(
      "https://upload.imagekit.io/api/v1/files/upload",
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`,
        },
        body: upload,
        cache: "no-store",
      }
    );

    if (!ikRes.ok) {
      const errText = await ikRes.text().catch(() => "");
      return NextResponse.json(
        {
          success: false,
          error: `ImageKit upload failed (${ikRes.status}). ${errText.slice(0, 140)}`,
        },
        { status: 502 }
      );
    }

    const uploaded = (await ikRes.json()) as {
      url?: string;
      fileId?: string;
      name?: string;
      width?: number;
      height?: number;
    };

    if (!uploaded.url || !uploaded.fileId) {
      return NextResponse.json(
        { success: false, error: "ImageKit returned an invalid response." },
        { status: 502 }
      );
    }

    revalidateTag(CACHE_TAGS.MEDIA);
    revalidatePath("/media");

    return NextResponse.json(
      {
        success: true,
        url: uploaded.url,
        storagePath: uploaded.fileId,
        filename: uploaded.name || safeName,
        dimensions:
          uploaded.width && uploaded.height
            ? `${uploaded.width} × ${uploaded.height}`
            : undefined,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Could not upload image.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const guard = await requireAdmin(req);
  if (!guard.ok) return guard.response!;

  const { searchParams } = new URL(req.url);
  const fileId = searchParams.get("fileId")?.trim() || "";
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim();

  if (
    fileId &&
    privateKey &&
    fileId !== "external-url" &&
    fileId !== "local-archive" &&
    /^[A-Za-z0-9_-]{8,64}$/.test(fileId)
  ) {
    await fetch(
      `https://api.imagekit.io/v1/files/${encodeURIComponent(fileId)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`,
        },
        cache: "no-store",
      }
    ).catch(() => {});
  }

  revalidateTag(CACHE_TAGS.MEDIA);
  revalidatePath("/media");
  return NextResponse.json({ success: true });
}

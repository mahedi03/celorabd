import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  readSessionValue,
  verifyFirebaseIdToken,
  type AdminIdentity,
} from "@/lib/admin/token";

export interface AdminGuardResult {
  ok: boolean;
  identity?: AdminIdentity;
  response?: NextResponse;
}

export async function requireAdmin(request: Request): Promise<AdminGuardResult> {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`));

  let identity = await readSessionValue(
    match ? match.slice(SESSION_COOKIE.length + 1) : null
  );

  if (!identity) {
    const authHeader = request.headers.get("authorization") || "";
    if (authHeader.startsWith("Bearer ")) {
      const token = authHeader.slice(7).trim();
      const verified = await verifyFirebaseIdToken(token);
      if (verified.success && verified.identity) {
        identity = verified.identity;
      }
    }
  }

  if (!identity) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, error: "Administrator authentication required." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      ),
    };
  }

  return { ok: true, identity };
}

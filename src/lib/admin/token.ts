export const SESSION_COOKIE = "celero_admin_session";
export const SESSION_TTL_SECONDS = 60 * 60;

const CERTS_URL =
  "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";

export interface AdminIdentity {
  uid: string;
  email: string;
  name: string;
  role: string;
  exp: number;
}

export interface IdTokenResult {
  success: boolean;
  identity?: AdminIdentity;
  error?: string;
}

export function getFirebaseProjectId(): string {
  return (
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
    process.env.FIREBASE_PROJECT_ID ||
    "celorabd-66567"
  );
}

export function getAllowedAdminUid(): string | null {
  const uid = process.env.NEXT_PUBLIC_ADMIN_FIREBASE_UID?.trim();
  return uid || null;
}

export function getAllowedAdminEmail(): string | null {
  const email = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase();
  return email || null;
}

function base64UrlDecode(value: string): Uint8Array {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const withPadding = padded + "=".repeat((4 - (padded.length % 4)) % 4);
  const binary = atob(withPadding);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function decodeSegment(segment: string): Record<string, unknown> {
  return JSON.parse(new TextDecoder().decode(base64UrlDecode(segment)));
}

function pemToBytes(pem: string): Uint8Array {
  const body = pem
    .replace(/-----BEGIN [^-]+-----/g, "")
    .replace(/-----END [^-]+-----/g, "")
    .replace(/\s+/g, "");
  const binary = atob(body);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function readTlv(bytes: Uint8Array, offset: number) {
  if (offset + 2 > bytes.length) return null;
  const tag = bytes[offset];
  let cursor = offset + 1;
  let length = bytes[cursor];
  cursor += 1;

  if (length & 0x80) {
    const lengthByteCount = length & 0x7f;
    if (lengthByteCount === 0 || lengthByteCount > 4) return null;
    if (cursor + lengthByteCount > bytes.length) return null;
    length = 0;
    for (let i = 0; i < lengthByteCount; i += 1) {
      length = (length << 8) | bytes[cursor + i];
    }
    cursor += lengthByteCount;
  }

  const contentStart = cursor;
  const contentEnd = contentStart + length;
  if (contentEnd > bytes.length) return null;

  return { start: offset, tag, contentStart, contentEnd, next: contentEnd };
}

function extractSubjectPublicKeyInfo(
  certificateDer: Uint8Array
): Uint8Array<ArrayBuffer> | null {
  const certificate = readTlv(certificateDer, 0);
  if (!certificate || certificate.tag !== 0x30) return null;

  const tbs = readTlv(certificateDer, certificate.contentStart);
  if (!tbs || tbs.tag !== 0x30) return null;

  let cursor = tbs.contentStart;
  const version = readTlv(certificateDer, cursor);
  if (!version) return null;
  if (version.tag === 0xa0) cursor = version.next;

  for (let field = 0; field < 5; field += 1) {
    const tlv = readTlv(certificateDer, cursor);
    if (!tlv) return null;
    cursor = tlv.next;
  }

  const spki = readTlv(certificateDer, cursor);
  if (!spki || spki.tag !== 0x30) return null;

  return certificateDer.slice(spki.start, spki.contentEnd);
}

let certCache: { fetchedAt: number; certs: Record<string, string> } | null = null;

async function getGoogleCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (certCache && now - certCache.fetchedAt < 60 * 60 * 1000) {
    return certCache.certs;
  }

  const res = await fetch(CERTS_URL, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Could not retrieve Google signing certs.");
  }
  const certs = (await res.json()) as Record<string, string>;
  certCache = { fetchedAt: now, certs };
  return certs;
}

export async function verifyFirebaseIdToken(
  idToken: string
): Promise<IdTokenResult> {
  try {
    const parts = idToken.split(".");
    if (parts.length !== 3) {
      return { success: false, error: "Malformed ID token." };
    }

    const [headerSeg, payloadSeg, sigSeg] = parts;
    const header = decodeSegment(headerSeg);
    const payload = decodeSegment(payloadSeg);

    if (header.alg !== "RS256" || typeof header.kid !== "string") {
      return { success: false, error: "Unsupported token algorithm." };
    }

    const projectId = getFirebaseProjectId();
    const now = Math.floor(Date.now() / 1000);
    const exp = Number(payload.exp || 0);
    const iat = Number(payload.iat || 0);
    const sub = typeof payload.sub === "string" ? payload.sub : "";
    const email = typeof payload.email === "string" ? payload.email : "";
    const firebaseClaim = payload.firebase as
      | { sign_in_provider?: string }
      | undefined;

    if (payload.aud !== projectId) {
      return { success: false, error: "Token audience mismatch." };
    }
    if (payload.iss !== `https://securetoken.google.com/${projectId}`) {
      return { success: false, error: "Token issuer mismatch." };
    }
    if (!sub || exp <= now || iat > now + 300) {
      return { success: false, error: "Token expired or invalid." };
    }
    if (firebaseClaim?.sign_in_provider !== "password") {
      return {
        success: false,
        error: "Email/password authentication is required.",
      };
    }

    const allowedUid = getAllowedAdminUid();
    if (allowedUid && sub !== allowedUid) {
      return { success: false, error: "Account is not authorized as admin." };
    }

    const allowedEmail = getAllowedAdminEmail();
    if (allowedEmail && email.toLowerCase() !== allowedEmail) {
      return { success: false, error: "Account is not authorized as admin." };
    }

    const certs = await getGoogleCerts();
    const pem = certs[header.kid];
    if (!pem) {
      return { success: false, error: "Signing key not found." };
    }

    const spki = extractSubjectPublicKeyInfo(pemToBytes(pem));
    if (!spki) {
      return { success: false, error: "Invalid signing certificate." };
    }

    const key = await crypto.subtle.importKey(
      "spki",
      spki,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"]
    );

    const data = new TextEncoder().encode(`${headerSeg}.${payloadSeg}`);
    const sigBytes = base64UrlDecode(sigSeg);
    const sigBuf = sigBytes.slice().buffer;
    const valid = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      key,
      sigBuf,
      data
    );
    if (!valid) {
      return { success: false, error: "Invalid token signature." };
    }

    return {
      success: true,
      identity: {
        uid: sub,
        email,
        name:
          typeof payload.name === "string" && payload.name
            ? payload.name
            : email.split("@")[0] || "Admin",
        role: "Administrator",
        exp,
      },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Token verification failed.",
    };
  }
}

export async function readSessionValue(
  value: string | null | undefined
): Promise<AdminIdentity | null> {
  if (!value) return null;
  const trimmed = decodeURIComponent(value.trim());
  if (!trimmed || trimmed.split(".").length !== 3) return null;
  const result = await verifyFirebaseIdToken(trimmed);
  return result.success && result.identity ? result.identity : null;
}

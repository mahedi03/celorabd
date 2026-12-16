export function extractYouTubeVideoId(input: string): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  const iframeMatch = trimmed.match(/<iframe\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/i);
  const targetUrl = iframeMatch ? iframeMatch[1] : trimmed;

  try {
    const parsed = new URL(
      targetUrl.startsWith("http") ? targetUrl : `https://${targetUrl}`
    );
    const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
    if (
      ![
        "youtube.com",
        "youtu.be",
        "youtube-nocookie.com",
        "m.youtube.com",
      ].includes(host)
    ) {
      return null;
    }

    if (parsed.searchParams.has("v")) {
      const v = parsed.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
    }

    if (host === "youtu.be") {
      const pathId = parsed.pathname.slice(1).split("/")[0];
      if (pathId && /^[a-zA-Z0-9_-]{11}$/.test(pathId)) return pathId;
    }

    const pathParts = parsed.pathname.split("/").filter(Boolean);
    if (
      pathParts.length >= 2 &&
      ["embed", "shorts", "v"].includes(pathParts[0])
    ) {
      const id = pathParts[1];
      if (id && /^[a-zA-Z0-9_-]{11}$/.test(id)) return id;
    }
  } catch {
    const match = trimmed.match(
      /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/i
    );
    if (match && match[1]) return match[1];
  }

  return null;
}

export function isValidFontSize(value: string): boolean {
  if (!value) return false;
  const clean = value.trim().toLowerCase();
  return /^(?:(?:[8-9]|[1-9][0-9]|1[0-1][0-9]|120)(?:\.[0-9]+)?(?:px|pt|%)?|(?:0?\.[5-9]|[1-9](?:\.[0-9]+)?|10)(?:rem|em))$/i.test(
    clean
  );
}

export function normalizeFontSize(value: string | number): string {
  const str = String(value).trim().toLowerCase();
  if (!str) return "";
  if (/^\d+(?:\.\d+)?$/.test(str)) {
    return `${str}px`;
  }
  return str;
}

export function isValidLinkUrl(url: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (/^(?:javascript|data|vbscript):/i.test(trimmed)) return false;
  if (/^(\/|#|\?|mailto:|tel:|https?:\/\/)/i.test(trimmed)) return true;
  return !/^[a-z0-9+.-]+:/i.test(trimmed) || /^https?:\/\//i.test(trimmed);
}

const ALLOWED_TAGS =
  /<(?!\/?(?:p|div|span|br|strong|b|em|i|u|s|sub|sup|h1|h2|h3|h4|h5|h6|ul|ol|li|blockquote|pre|code|figure|figcaption|img|a|hr|table|caption|colgroup|col|thead|tbody|tfoot|tr|th|td|iframe)\b)[^>]*>/gi;

export function mergePastedParagraphBreaks(html: string): string {
  const adjacentParagraphs =
    /(<p\b[^>]*>[\s\S]*?)(<\/p>)(\s*)(<p\b[^>]*>)([\s\S]*?<\/p>)/gi;
  let result = html;
  let previous: string;

  do {
    previous = result;
    result = result.replace(
      adjacentParagraphs,
      (match, first, _closing, _space, _opening, second) => {
        const before = first
          .replace(/<[^>]+>/g, "")
          .replace(/&nbsp;/gi, " ")
          .trimEnd();
        const after = second
          .replace(/<[^>]+>/g, "")
          .replace(/&nbsp;/gi, " ");
        if (
          !before ||
          /[.!?;:।॥…][\s"'”’)]*$/.test(before) ||
          !/^[\s\u00a0]+[a-z]/i.test(after)
        ) {
          return match;
        }
        return `${first}${second}`;
      }
    );
  } while (result !== previous);

  return result;
}

export function wrapTablesWithResponsiveContainer(html: string): string {
  if (!html || !html.includes("<table")) return html;

  const unwrapped = html.replace(
    /<div[^>]*class=["'][^"']*blog-table-wrapper[^"']*["'][^>]*>\s*<div[^>]*class=["'][^"']*blog-table-scroll[^"']*["'][^>]*>([\s\S]*?<\/table>)\s*<\/div>(?:\s*<div[^>]*class=["'][^"']*blog-table-hint[^"']*["'][\s\S]*?<\/div>)?\s*<\/div>/gi,
    "$1"
  );

  return unwrapped.replace(
    /(<table\b[\s\S]*?<\/table>)/gi,
    '<div class="blog-table-wrapper overflow-x-auto my-6"><div class="blog-table-scroll">$1</div></div>'
  );
}

export function sanitizeBlogHtml(html: string): string {
  if (!html) return "";

  let processed = html.replace(
    /<iframe\b([^>]*)>(?:<\/iframe>)?/gi,
    (_match, attrs) => {
      const srcMatch = attrs.match(/\bsrc=["']([^"']+)["']/i);
      if (!srcMatch) return "";
      const videoId = extractYouTubeVideoId(srcMatch[1]);
      if (!videoId) return "";
      return `<iframe src="https://www.youtube-nocookie.com/embed/${videoId}" title="YouTube video player" frameborder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy" class="w-full aspect-video rounded-[6px] my-6"></iframe>`;
    }
  );

  const cleaned = mergePastedParagraphBreaks(
    processed
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
      .replace(/\s(?:href|src)\s*=\s*(["'])\s*javascript:[\s\S]*?\1/gi, "")
      .replace(/\sstyle\s*=\s*(["'])([\s\S]*?)\1/gi, (_m, _q, styleContent) => {
        if (
          /(?:expression|javascript|behavior|@import|url\s*\()/i.test(
            styleContent
          )
        ) {
          return "";
        }
        return ` style="${styleContent.trim()}"`;
      })
      .replace(ALLOWED_TAGS, "")
      .replace(/javascript:/gi, "")
  );

  return wrapTablesWithResponsiveContainer(cleaned);
}

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function countWordsFromHtml(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!text) return 0;
  return text.split(" ").length;
}

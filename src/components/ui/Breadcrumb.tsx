import Link from "next/link";
import type { BreadcrumbItem } from "@/types";

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  theme?: "dark" | "light";
}

export default function Breadcrumb({ items, theme = "dark" }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 type-mono-eyebrow">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-2">
              {idx > 0 ? (
                <span
                  aria-hidden="true"
                  className={
                    theme === "dark" ? "text-ink-tertiary" : "text-ink-muted"
                  }
                >
                  /
                </span>
              ) : null}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors duration-200 ${
                    theme === "dark"
                      ? "text-ink-tertiary hover:text-canvas"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={theme === "dark" ? "text-canvas" : "text-ink"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

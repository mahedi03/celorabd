"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { MAIN_NAV, SITE_INFO } from "@/lib/site-data";
import Button from "@/components/ui/Button";

export default function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sbuExpanded, setSbuExpanded] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-surface-3 text-canvas transition-colors hover:bg-surface-1 cursor-pointer"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open && mounted
        ? createPortal(
            <div className="fixed inset-x-0 top-[68px] bottom-0 z-50 flex lg:hidden">
              <div
                aria-hidden="true"
                onClick={() => setOpen(false)}
                className="fixed inset-x-0 top-[68px] bottom-0 bg-black/60"
              />
              <nav
                aria-label="Mobile navigation"
                className="relative z-10 flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto border-r border-surface-3 bg-canvas-dark p-6 shadow-2xl"
              >
                <div className="space-y-1">
                  {MAIN_NAV.filter((i) => i.href !== "/contact").map((item) => {
                    const hasChildren = Boolean(item.children?.length);
                    const isActive = pathname === item.href;

                    if (!hasChildren) {
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className={`block rounded-[6px] px-3 py-3 text-[17px] transition-colors ${
                            isActive
                              ? "bg-surface-2 text-canvas"
                              : "text-canvas/85 hover:bg-surface-1 hover:text-canvas"
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    }

                    return (
                      <div key={item.href} className="space-y-1">
                        <button
                          type="button"
                          aria-expanded={sbuExpanded}
                          onClick={() => setSbuExpanded((v) => !v)}
                          className="flex w-full items-center justify-between rounded-[6px] px-3 py-3 text-[17px] text-canvas/85 transition-colors hover:bg-surface-1 hover:text-canvas cursor-pointer"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              sbuExpanded ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {sbuExpanded ? (
                          <div className="ml-3 space-y-1 border-l border-surface-3 pl-3">
                            {item.children?.map((child) => {
                              const childActive = pathname === child.href;
                              return (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => setOpen(false)}
                                  className={`block rounded-[6px] px-3 py-2.5 text-[15px] transition-colors ${
                                    childActive
                                      ? "bg-surface-2 text-canvas"
                                      : "text-ink-tertiary hover:bg-surface-1 hover:text-canvas"
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              );
                            })}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 space-y-4 border-t border-surface-3 pt-6">
                  <Button
                    href="/contact"
                    variant="primary"
                    className="w-full"
                  >
                    Contact us
                  </Button>
                  <div className="space-y-1 text-sm text-ink-tertiary">
                    <p>{SITE_INFO.phone}</p>
                    <p>{SITE_INFO.email}</p>
                  </div>
                </div>
              </nav>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}

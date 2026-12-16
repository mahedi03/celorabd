"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FileText,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  ExternalLink,
  Menu,
  Users,
  X,
} from "lucide-react";
import { logoutAdmin, subscribeToAuth } from "@/lib/firebase";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

interface AdminShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

const ADMIN_NAV = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Blog CMS", href: "/admin/blog", icon: FileText },
  { label: "Authors", href: "/admin/authors", icon: Users },
  { label: "Media Gallery", href: "/admin/media", icon: ImageIcon },
  { label: "Inbox", href: "/admin/inbox", icon: Inbox },
];

export default function AdminShell({
  title,
  subtitle,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [authReady, setAuthReady] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string>("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sidebarOpen]);

  useEffect(() => {
    let active = true;
    const unsub = subscribeToAuth(async (user) => {
      if (!active) return;
      if (!user) {
        router.replace("/admin/login");
        return;
      }
      try {
        const res = await fetch("/api/auth/admin-session", {
          cache: "no-store",
        });
        if (!res.ok) {
          const idToken = await user.getIdToken();
          const postRes = await fetch("/api/auth/admin-session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idToken }),
          });
          if (!postRes.ok) {
            await logoutAdmin();
            router.replace("/admin/login");
            return;
          }
        }
        if (active) {
          setAdminEmail(user.email || "Admin");
          setAuthReady(true);
        }
      } catch {
        if (active) router.replace("/admin/login");
      }
    });

    return () => {
      active = false;
      unsub();
    };
  }, [router]);

  async function handleLogout() {
    setSidebarOpen(false);
    await logoutAdmin();
    router.replace("/admin/login");
  }

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-light">
        <div className="rounded-[6px] border border-hairline bg-canvas px-8 py-6 text-center">
          <MonoEyebrow theme="light" className="justify-center">
            VERIFYING SESSION
          </MonoEyebrow>
          <p className="type-body-sm mt-2 text-ink-muted">
            Checking administrator credentials...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-light text-ink">
      {/* Admin Top Bar */}
      <div className="sticky top-0 z-30 border-b border-surface-3 bg-canvas-dark text-canvas">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3 lg:gap-6">
            {/* Mobile Sidebar Trigger */}
            <button
              type="button"
              aria-label="Open admin menu"
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-surface-3 text-canvas transition-colors hover:bg-surface-1 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <Link
              href="/admin"
              className="type-mono-eyebrow inline-flex items-center gap-2 text-canvas"
            >
              <span className="h-2 w-2 rounded-none bg-primary" />
              <span>CELERO ADMIN</span>
            </Link>

            {/* Desktop Nav */}
            <nav
              aria-label="Admin navigation"
              className="hidden items-center gap-1 lg:flex"
            >
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center gap-2 rounded-[6px] px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? "bg-surface-2 text-canvas"
                        : "text-ink-tertiary hover:bg-surface-1 hover:text-canvas"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="hidden text-xs text-ink-tertiary xl:inline">
              {adminEmail}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-surface-3 px-3 py-1.5 text-xs text-canvas transition-colors hover:bg-surface-1"
            >
              <span>Site</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="hidden items-center gap-1.5 rounded-[6px] border border-surface-3 px-3 py-1.5 text-xs text-canvas transition-colors hover:bg-surface-1 lg:inline-flex cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Out Sidebar Drawer */}
      {sidebarOpen ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin sidebar navigation"
        >
          <div
            aria-hidden="true"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
          />

          <aside className="relative z-10 flex h-full w-72 max-w-[82vw] flex-col justify-between border-r border-surface-3 bg-canvas-dark text-canvas">
            <div>
              <div className="flex h-16 items-center justify-between border-b border-surface-3 px-5">
                <span className="type-mono-eyebrow inline-flex items-center gap-2 text-canvas">
                  <span className="h-2 w-2 rounded-none bg-primary" />
                  <span>CELERO ADMIN</span>
                </span>
                <button
                  type="button"
                  aria-label="Close admin menu"
                  onClick={() => setSidebarOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-surface-3 text-canvas hover:bg-surface-1 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile admin navigation" className="space-y-1 p-4">
                {ADMIN_NAV.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between rounded-[6px] px-3.5 py-3 text-sm transition-colors ${
                        isActive
                          ? "bg-surface-2 text-canvas font-medium"
                          : "text-ink-tertiary hover:bg-surface-1 hover:text-canvas"
                      }`}
                    >
                      <span className="inline-flex items-center gap-3">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-none bg-primary"
                        />
                      ) : null}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3 border-t border-surface-3 p-4">
              <p className="truncate text-xs text-ink-tertiary">{adminEmail}</p>
              <div className="flex flex-col gap-2">
                <Link
                  href="/"
                  onClick={() => setSidebarOpen(false)}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-[6px] border border-surface-3 px-3 text-xs text-canvas hover:bg-surface-1"
                >
                  <span>View Live Site</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-[6px] bg-primary px-3 text-xs font-medium text-ink hover:bg-[#00b85d] cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      ) : null}

      {/* Page Header */}
      <div className="border-b border-hairline bg-canvas">
        <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8">
          <h1 className="type-display-md text-ink">{title}</h1>
          {subtitle ? (
            <p className="type-body-sm mt-1.5 text-ink-muted">{subtitle}</p>
          ) : null}
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </div>
    </div>
  );
}

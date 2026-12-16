"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { MAIN_NAV } from "@/lib/site-data";

export default function DesktopNav() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const navItems = MAIN_NAV.filter((item) => item.href !== "/contact");

  return (
    <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
      {navItems.map((item) => {
        const hasChildren = Boolean(item.children?.length);
        const isActive =
          pathname === item.href ||
          (hasChildren &&
            item.children?.some((child) => pathname === child.href));

        if (!hasChildren) {
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`type-nav-link rounded-[6px] px-3 py-1.5 transition-colors duration-200 ${
                isActive
                  ? "text-canvas mint-underline"
                  : "text-canvas/85 hover:text-canvas hover:bg-surface-1"
              }`}
            >
              {item.label}
            </Link>
          );
        }

        const isOpen = openDropdown === item.label;
        return (
          <div
            key={item.href}
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setOpenDropdown(item.label)}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-haspopup="menu"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === item.label ? null : item.label
                )
              }
              className={`type-nav-link inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 transition-colors duration-200 cursor-pointer ${
                isActive
                  ? "text-canvas mint-underline"
                  : "text-canvas/85 hover:text-canvas hover:bg-surface-1"
              }`}
            >
              <span>{item.label}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen ? (
              <div
                role="menu"
                className="absolute left-0 top-full z-50 pt-2"
              >
                <div className="w-56 rounded-[6px] border border-surface-3 bg-canvas-dark p-2">
                  {item.children?.map((child) => {
                    const childActive = pathname === child.href;
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className={`block rounded-[6px] px-3 py-2.5 text-[15px] transition-colors duration-150 ${
                          childActive
                            ? "bg-surface-2 text-canvas"
                            : "text-canvas/80 hover:bg-surface-1 hover:text-canvas"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {childActive ? (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-none bg-primary"
                            />
                          ) : null}
                          <span>{child.label}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}

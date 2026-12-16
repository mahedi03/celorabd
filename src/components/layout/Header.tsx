"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_INFO } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-surface-3 bg-canvas-dark/95 backdrop-blur-sm"
          : "bg-canvas-dark/80 backdrop-blur-[2px]"
      }`}
    >
      <Container>
        <div className="flex h-[68px] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Celero Group — Home"
            className="inline-flex items-center gap-3 rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="inline-flex items-center rounded-[6px] bg-canvas px-2.5 py-1">
              <Image
                src={SITE_INFO.logo}
                alt="Celero Group"
                width={108}
                height={32}
                priority
                className="h-7 w-auto object-contain"
              />
            </span>
          </Link>

          <DesktopNav />

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Button href="/contact" variant="primary" className="!h-10 !px-4">
                Contact us
              </Button>
            </div>
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  );
}

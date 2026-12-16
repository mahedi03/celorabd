import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_LINKS, SBUS, SITE_INFO } from "@/lib/site-data";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-canvas-dark text-ink-tertiary border-t border-surface-3">
      <Container className="py-[72px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              aria-label="Celero Group — Home"
              className="inline-flex items-center rounded-[6px] bg-canvas px-3 py-1.5"
            >
              <Image
                src={SITE_INFO.logo}
                alt="Celero Group"
                width={116}
                height={34}
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="type-body-sm max-w-sm text-ink-tertiary">
              {SITE_INFO.tagline}
            </p>
            <div>
              <a
                href={SITE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-surface-3 px-3 py-2 text-sm text-canvas transition-colors hover:border-canvas"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Important Links */}
          <div className="lg:col-span-3 space-y-4">
            <MonoEyebrow theme="dark">IMPORTANT LINKS</MonoEyebrow>
            <ul className="space-y-2.5 pt-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="type-body-sm text-ink-tertiary transition-colors hover:text-canvas"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Units */}
          <div className="lg:col-span-2 space-y-4">
            <MonoEyebrow theme="dark">BUSINESS UNITS</MonoEyebrow>
            <ul className="space-y-2.5 pt-1">
              {SBUS.map((sbu) => (
                <li key={sbu.id}>
                  <Link
                    href={sbu.href}
                    className="type-body-sm text-ink-tertiary transition-colors hover:text-canvas"
                  >
                    {sbu.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <MonoEyebrow theme="dark">CONTACT</MonoEyebrow>
            <ul className="space-y-3.5 pt-1">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-start gap-3 type-body-sm text-ink-tertiary transition-colors hover:text-canvas"
                >
                  <Phone
                    className="mt-1 h-4 w-4 shrink-0 text-canvas/70"
                    aria-hidden="true"
                  />
                  <span>{SITE_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-start gap-3 type-body-sm text-ink-tertiary transition-colors hover:text-canvas"
                >
                  <Mail
                    className="mt-1 h-4 w-4 shrink-0 text-canvas/70"
                    aria-hidden="true"
                  />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 type-body-sm text-ink-tertiary">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-canvas/70"
                  aria-hidden="true"
                />
                <span>{SITE_INFO.addressFormatted}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-surface-3 pt-8 text-sm text-ink-tertiary sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_INFO.legalName}. All rights reserved.
          </p>
          <p className="text-sm text-ink-tertiary">
            Design and Developed by{" "}
            <a
              href="https://framecipher.info"
              target="_blank"
              rel="noopener"
              className="font-medium text-canvas underline-offset-4 transition-colors hover:text-mint hover:underline"
            >
              Frame Cipher
            </a>
          </p>
          <p className="type-mono-eyebrow text-ink-tertiary">
            DHAKA, BANGLADESH
          </p>
        </div>
      </Container>
    </footer>
  );
}

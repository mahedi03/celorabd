import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SITE_INFO } from "@/lib/site-data";
import MonoEyebrow from "@/components/ui/MonoEyebrow";

export default function ContactInformation() {
  return (
    <div className="space-y-6">
      <div>
        <MonoEyebrow theme="light" className="mb-4">
          DIRECT CHANNELS
        </MonoEyebrow>
        <h2 className="type-display-md text-ink">Contact Information.</h2>
        <p className="type-body-sm mt-3 text-ink-soft">
          Connect directly with our headquarters in Banani, Dhaka.
        </p>
      </div>

      <div className="space-y-4">
        <a
          href={SITE_INFO.emailHref}
          className="flex items-start gap-4 rounded-[6px] border border-hairline bg-surface-light p-5 transition-colors hover:border-ink"
        >
          <Mail className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
          <div>
            <p className="type-mono-eyebrow text-ink-muted">EMAIL</p>
            <p className="type-body-md mt-1 text-ink">{SITE_INFO.email}</p>
          </div>
        </a>

        <a
          href={SITE_INFO.phoneHref}
          className="flex items-start gap-4 rounded-[6px] border border-hairline bg-surface-light p-5 transition-colors hover:border-ink"
        >
          <Phone className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
          <div>
            <p className="type-mono-eyebrow text-ink-muted">PHONE</p>
            <p className="type-body-md mt-1 text-ink">{SITE_INFO.phone}</p>
          </div>
        </a>

        <div className="flex items-start gap-4 rounded-[6px] border border-hairline bg-surface-light p-5">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
          <div>
            <p className="type-mono-eyebrow text-ink-muted">HEADQUARTERS</p>
            <p className="type-body-md mt-1 text-ink">
              {SITE_INFO.addressFormatted}
            </p>
          </div>
        </div>

        <a
          href={SITE_INFO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-[6px] border border-hairline bg-surface-sand p-5 transition-colors hover:border-ink"
        >
          <div>
            <p className="type-mono-eyebrow text-ink-muted">SOCIAL</p>
            <p className="type-body-md mt-1 text-ink">
              Celero Limited on LinkedIn
            </p>
          </div>
          <ArrowUpRight className="h-5 w-5 text-ink" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

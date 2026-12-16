"use client";

import { useEffect, useState } from "react";
import { Cookie, Settings2, X } from "lucide-react";

export const CONSENT_COOKIE_NAME = "celero_cookie_consent";
export const CONSENT_EVENT = "celero-cookie-consent-updated";

export type ConsentValue = "all" | "essential";

export function readConsentCookie(): ConsentValue | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${CONSENT_COOKIE_NAME}=`));
  if (!match) return null;
  const val = match.slice(CONSENT_COOKIE_NAME.length + 1);
  return val === "all" || val === "essential" ? val : null;
}

function writeConsentCookie(value: ConsentValue) {
  const maxAge = 60 * 60 * 24 * 180; // 180 days
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  document.cookie = `${CONSENT_COOKIE_NAME}=${value}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    const existing = readConsentCookie();
    if (!existing) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  function acceptAll() {
    writeConsentCookie("all");
    setVisible(false);
  }

  function essentialOnly() {
    writeConsentCookie("essential");
    setVisible(false);
  }

  function savePreferences() {
    writeConsentCookie(analyticsEnabled ? "all" : "essential");
    setVisible(false);
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-[780px] rounded-[6px] border border-surface-3 bg-canvas-dark p-5 text-canvas sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-none bg-primary"
            />
            <span className="type-mono-eyebrow text-canvas">
              COOKIE PREFERENCES
            </span>
          </div>
          <p className="text-sm leading-relaxed text-ink-tertiary">
            Celero Group uses essential cookies for core site functionality and
            optional analytics cookies to improve your browsing experience.
          </p>
        </div>

        <button
          type="button"
          aria-label="Dismiss with essential cookies only"
          onClick={essentialOnly}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-surface-3 text-ink-tertiary transition-colors hover:border-canvas hover:text-canvas cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {showPreferences ? (
        <div className="mt-4 space-y-3 border-t border-surface-3 pt-4 text-xs">
          <div className="flex items-center justify-between gap-4 rounded-[6px] border border-surface-3 bg-surface-1 p-3.5">
            <div>
              <p className="font-medium text-canvas">
                Strictly Necessary Cookies
              </p>
              <p className="mt-0.5 text-ink-tertiary">
                Required for security, navigation, and session handling.
              </p>
            </div>
            <span className="type-mono-eyebrow shrink-0 text-primary">
              ALWAYS ON
            </span>
          </div>

          <label className="flex cursor-pointer items-center justify-between gap-4 rounded-[6px] border border-surface-3 bg-surface-1 p-3.5">
            <div>
              <p className="font-medium text-canvas">
                Analytics &amp; Performance Cookies
              </p>
              <p className="mt-0.5 text-ink-tertiary">
                Helps us understand traffic and improve website performance.
              </p>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="h-4 w-4 accent-[#00d16a] cursor-pointer"
            />
          </label>
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setShowPreferences((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-tertiary transition-colors hover:text-canvas cursor-pointer"
        >
          <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showPreferences ? "Hide Settings" : "Customize"}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={essentialOnly}
            className="h-10 rounded-[6px] border border-surface-3 bg-transparent px-4 text-xs font-medium text-canvas transition-colors hover:border-canvas cursor-pointer"
          >
            Essential Only
          </button>

          {showPreferences ? (
            <button
              type="button"
              onClick={savePreferences}
              className="inline-flex h-10 items-center gap-1.5 rounded-[6px] bg-primary px-4 text-xs font-medium text-ink transition-colors hover:bg-[#00b85d] cursor-pointer"
            >
              <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save Preferences</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={acceptAll}
              className="inline-flex h-10 items-center gap-1.5 rounded-[6px] bg-primary px-4 text-xs font-medium text-ink transition-colors hover:bg-[#00b85d] cursor-pointer"
            >
              <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Accept All</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { getFirebaseAnalytics } from "@/lib/firebase";
import {
  CONSENT_EVENT,
  readConsentCookie,
} from "@/components/shared/CookieConsent";

export default function FirebaseAnalytics() {
  useEffect(() => {
    const maybeInit = () => {
      if (readConsentCookie() === "all") {
        void getFirebaseAnalytics();
      }
    };

    maybeInit();
    window.addEventListener(CONSENT_EVENT, maybeInit);
    return () => window.removeEventListener(CONSENT_EVENT, maybeInit);
  }, []);

  return null;
}

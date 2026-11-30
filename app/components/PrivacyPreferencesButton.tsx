"use client";

import { useCookiePreferences } from "./CookieConsent";

export default function PrivacyPreferencesButton() {
  const open = useCookiePreferences();
  return <button type="button" onClick={open} className="mt-5 cursor-pointer rounded-full border border-[#002d4d]/25 px-6 py-3 text-sm font-medium transition-colors hover:border-[#ff5500] hover:text-[#ff5500] dark:border-white/30">Gerenciar preferências de cookies</button>;
}

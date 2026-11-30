const STORAGE_KEY = "insul-cookie-consent-v1";
const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
export type CookieChoice = { version: 1; analytics: boolean; savedAt: number };

export function readConsent(): CookieChoice | null {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (value?.version !== 1 || typeof value.analytics !== "boolean" || typeof value.savedAt !== "number" || !Number.isFinite(value.savedAt) || value.savedAt > Date.now() || Date.now() - value.savedAt >= MAX_AGE) return null;
    return value;
  } catch { return null; }
}

export function persistConsent(analytics: boolean): void {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, analytics, savedAt: Date.now() })); } catch { /* Choice still applies for the current page when storage is unavailable. */ }
}

export function applyAnalyticsChoice(measurementId: string | undefined, allowed: boolean): void {
  if (measurementId) (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = !allowed;
  if (allowed) return;
  // Remove only Analytics cookies, including domain cookies inherited from a parent domain.
  const labels = window.location.hostname.split(".");
  const domains = ["", ...labels.map((_, index) => labels.slice(index).join(".")).filter(value => value.includes("."))];
  for (const item of document.cookie.split(";")) {
    const name = item.trim().split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_") && name !== "_gid" && name !== "_gat" && !name.startsWith("_gat_")) continue;
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ""}; SameSite=Lax`;
  }
}

import type { Mode } from "@/content/site-content";

// The listings page remembers its last URL (filters included) so a property page's
// "Back to results" returns to the same search, even after a page reload.
const key = (mode: Mode) => `lv:last-results:${mode}`;

export function rememberResults(mode: Mode, search: string) {
  try {
    sessionStorage.setItem(key(mode), `/${mode}${search}`);
  } catch {
    // Storage unavailable (private mode): the back link falls back to the plain page.
  }
}

export function lastResults(mode: Mode) {
  try {
    return sessionStorage.getItem(key(mode)) ?? `/${mode}`;
  } catch {
    return `/${mode}`;
  }
}

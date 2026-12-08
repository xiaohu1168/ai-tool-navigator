/**
 * Device-local "recently viewed" history.
 *
 * No account, no server storage. Stores only tool slugs plus timestamps,
 * capped at 12 entries with a 30-day TTL. All access is wrapped in try/catch
 * because localStorage throws in private mode and during SSR.
 */

const RECENT_KEY = "heyaihub_recent";
const MAX_ENTRIES = 12;
const TTL_MS = 30 * 24 * 60 * 60 * 1000;

interface RecentEntry {
  slug: string;
  ts: number;
}

function readEntries(): RecentEntry[] {
  try {
    if (typeof window === "undefined") return [];
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.flatMap((item): RecentEntry[] => {
      // Backwards compatibility with a plain string[] if one ever existed.
      if (typeof item === "string") return [{ slug: item, ts: Date.now() }];
      if (item && typeof item === "object") {
        const entry = item as { slug?: unknown; ts?: unknown };
        if (typeof entry.slug === "string") {
          return [{
            slug: entry.slug,
            ts: typeof entry.ts === "number" ? entry.ts : Date.now(),
          }];
        }
      }
      return [];
    });
  } catch {
    return [];
  }
}

export function recordToolView(slug: string): void {
  if (!slug) return;
  try {
    const now = Date.now();
    const entries = readEntries().filter(
      (entry) => entry.slug !== slug && now - entry.ts < TTL_MS
    );
    entries.unshift({ slug, ts: now });
    localStorage.setItem(RECENT_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
  } catch {
    // localStorage unavailable — browsing still works.
  }
}

export function getRecentTools(limit = 6): string[] {
  const now = Date.now();
  return readEntries()
    .filter((entry) => now - entry.ts < TTL_MS)
    .map((entry) => entry.slug)
    .slice(0, limit);
}

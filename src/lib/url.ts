/**
 * URL normalization helpers used for duplicate detection.
 *
 * Two URLs that point at the same site should compare equal even when the
 * submitter includes "www.", a trailing slash, a fragment, or campaign
 * tracking parameters. We deliberately keep the path and query (minus common
 * tracking keys) because different paths can be different products.
 */

const TRACKING_PARAMS = new Set([
  "fbclid",
  "gclid",
  "dclid",
  "msclkid",
  "mc_cid",
  "mc_eid",
]);

export function normalizeUrl(raw: string): string {
  const value = (raw || "").trim();
  if (!value) return "";

  try {
    const url = new URL(value);
    url.hash = "";
    url.hostname = url.hostname.toLowerCase().replace(/^www\./, "");

    for (const key of Array.from(url.searchParams.keys())) {
      if (key.toLowerCase().startsWith("utm_") || TRACKING_PARAMS.has(key.toLowerCase())) {
        url.searchParams.delete(key);
      }
    }

    // Collapse a trailing slash ("/path/" -> "/path"), but keep the root "/".
    url.pathname = url.pathname.replace(/\/+$/, "") || "/";

    return url.toString();
  } catch {
    return value.toLowerCase();
  }
}

/** Extract a displayable hostname from a referrer URL; returns null if invalid. */
export function referrerHostname(referrer?: string | null): string | null {
  if (!referrer) return null;
  try {
    return new URL(referrer).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

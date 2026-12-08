/**
 * Blog dates are stored as free-form strings: some ISO ("2026-06-20"),
 * some already formatted ("June 12, 2026"). Parse what we can, and fall
 * back to the original string so we never hide a date.
 */
export function formatPostDate(
  value: string | null | undefined,
  isZh: boolean
): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(isZh ? "zh-CN" : "en-US", {
    year: "numeric",
    month: isZh ? "long" : "short",
    day: "numeric",
  });
}

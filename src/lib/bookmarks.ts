export function getBookmarkedTools(): string[] {
  try {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem("heyaihub_bookmarks") || "[]");
  } catch {
    return [];
  }
}

export function toggleBookmark(slug: string): string[] {
  const bookmarks = getBookmarkedTools();
  const idx = bookmarks.indexOf(slug);
  if (idx >= 0) bookmarks.splice(idx, 1);
  else bookmarks.push(slug);
  try {
    localStorage.setItem("heyaihub_bookmarks", JSON.stringify(bookmarks));
  } catch {}
  return bookmarks;
}

export function isBookmarked(slug: string): boolean {
  return getBookmarkedTools().includes(slug);
}

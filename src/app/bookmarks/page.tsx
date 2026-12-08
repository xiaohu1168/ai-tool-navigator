import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Bookmarks — Hey AI Hub",
  description: "Your saved AI tools, stored in your browser.",
};

import BookmarksContent from "./BookmarksContent";

export default function BookmarksPage() {
  return <BookmarksContent />;
}

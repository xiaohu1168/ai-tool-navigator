"use client";

import { useEffect } from "react";

/**
 * Records a search query and its result count for the admin analytics.
 * `/api/track/search` existed but was never called before this component.
 */
export default function SearchTracker({
  query,
  results,
}: {
  query: string;
  results: number;
}) {
  useEffect(() => {
    if (!query) return;
    fetch("/api/track/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, results }),
      keepalive: true,
    }).catch(() => {
      // Analytics must never break search.
    });
  }, [query, results]);

  return null;
}

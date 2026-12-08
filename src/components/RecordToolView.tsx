"use client";

import { useEffect } from "react";
import { recordToolView } from "@/lib/recent";

/** Invisible component that records a tool detail view in localStorage. */
export default function RecordToolView({ slug }: { slug: string }) {
  useEffect(() => {
    recordToolView(slug);
  }, [slug]);

  return null;
}

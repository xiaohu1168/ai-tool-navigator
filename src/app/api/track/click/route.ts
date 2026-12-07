import { NextResponse } from "next/server";
import { getToolBySlug, incrementToolClick } from "@/lib/db";

/**
 * Outbound tool click tracking.
 *
 * GET /api/track/click?slug=xxx
 * Increments Tool.click_count, then redirects to the tool's website.
 * The redirect target is looked up from the database by slug, so this
 * endpoint cannot be abused as an open redirect.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const home = new URL("/", request.url);

  if (!slug) return NextResponse.redirect(home);

  try {
    const tool = await getToolBySlug(slug);
    if (!tool) return NextResponse.redirect(home);

    // Await the increment: Netlify Serverless may freeze the instance
    // immediately after the response is returned.
    await incrementToolClick(slug);

    try {
      const target = new URL(tool.url);
      if (target.protocol === "http:" || target.protocol === "https:") {
        return NextResponse.redirect(target);
      }
    } catch {
      // Invalid tool.url — fall through to home
    }
    return NextResponse.redirect(home);
  } catch (err) {
    console.error("[track/click] failed:", err);
    return NextResponse.redirect(home);
  }
}

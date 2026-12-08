import { NextResponse } from "next/server";
import { addSubmission, ensureSubmissionColumns, prisma } from "@/lib/db";
import { createSubmissionSchema } from "@/lib/validation";
import { normalizeUrl } from "@/lib/url";

// Fast in-memory fallback for requests without a usable IP. The real limit is
// enforced against the database below, because Netlify runs many isolated
// serverless instances and an in-memory map does not survive cold starts.
const submissionAttempts = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5; // max 5 submissions
const RATE_WINDOW = 15 * 60 * 1000; // 15 minutes

function checkSubmissionRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = submissionAttempts.get(key);

  if (!entry || now > entry.resetAt) {
    submissionAttempts.set(key, { count: 1, resetAt: now + RATE_WINDOW });
    return true;
  }

  if (entry.count >= RATE_LIMIT) {
    return false;
  }

  entry.count++;
  return true;
}

function getClientIp(request: Request): string | null {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || null;
}

type ExistingEntry =
  | { type: "tool"; name: string; slug: string }
  | { type: "submission"; name: string; status: string };

/**
 * Reject tools that already exist in the catalog or are already awaiting
 * review. URLs are normalized first so "www.", trailing slashes, fragments
 * and utm_* parameters do not slip through as "new" tools.
 */
async function findExisting(url: string): Promise<ExistingEntry | null> {
  const target = normalizeUrl(url);
  if (!target) return null;

  const [tools, submissions] = await Promise.all([
    prisma.tool.findMany({ select: { slug: true, name: true, url: true } }),
    prisma.submission.findMany({
      where: { status: { in: ["pending", "approved"] } },
      select: { id: true, name: true, url: true, status: true },
    }),
  ]);

  const tool = tools.find((t) => normalizeUrl(t.url) === target);
  if (tool) return { type: "tool", name: tool.name, slug: tool.slug };

  const submission = submissions.find((s) => normalizeUrl(s.url) === target);
  if (submission) {
    return { type: "submission", name: submission.name, status: submission.status };
  }

  return null;
}

function duplicateMessage(existing: ExistingEntry): string {
  if (existing.type === "tool") {
    return `"${existing.name}" is already listed in our directory.`;
  }
  return existing.status === "approved"
    ? `"${existing.name}" has already been approved.`
    : `"${existing.name}" has already been submitted and is awaiting review.`;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);

  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid request body" },
        { status: 400 }
      );
    }

    // Honeypot: the "website" field is hidden from real users. Bots fill every
    // input, so a non-empty value means automated traffic. Pretend success so
    // the bot does not learn anything, but never write to the database.
    const honeypot = (body as { website?: unknown } | null)?.website;
    if (typeof honeypot === "string" && honeypot.trim() !== "") {
      console.warn("[submit] honeypot triggered", { ip });
      return NextResponse.json({ success: true });
    }

    const validated = createSubmissionSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: validated.error.issues.map((e) => `${e.path.join(".")} ${e.message}`),
        },
        { status: 400 }
      );
    }

    const { name, url, description, category_id, price, tags, email } = validated.data;

    // Make sure the metadata columns exist before counting / inserting.
    await ensureSubmissionColumns();

    // Database-backed rate limit (shared across serverless instances).
    if (ip) {
      try {
        const recent = await prisma.submission.count({
          where: {
            ip,
            created_at: { gte: new Date(Date.now() - RATE_WINDOW) },
          },
        });
        if (recent >= RATE_LIMIT) {
          return NextResponse.json(
            {
              success: false,
              error: "Too many submissions. Please try again in 15 minutes.",
            },
            { status: 429 }
          );
        }
      } catch (err) {
        // Fail open: a broken limiter should not block legitimate submissions.
        console.warn("[submit] rate-limit check failed:", err);
      }
    } else if (!checkSubmissionRateLimit("unknown")) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many submissions. Please try again in 15 minutes.",
        },
        { status: 429 }
      );
    }

    const existing = await findExisting(url);
    if (existing) {
      return NextResponse.json(
        { success: false, error: duplicateMessage(existing) },
        { status: 409 }
      );
    }

    await addSubmission({
      name,
      url,
      description,
      category_id,
      price: price || undefined,
      tags: tags || undefined,
      email: email || undefined,
      ip: ip || undefined,
      user_agent: request.headers.get("user-agent")?.slice(0, 500) || undefined,
      referrer: request.headers.get("referer")?.slice(0, 500) || undefined,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Submit error:", err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

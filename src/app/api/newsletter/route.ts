/**
 * Newsletter subscription API route.
 * Stores subscriber email in database for future email campaigns.
 *
 * Usage: POST /api/newsletter with { email: "user@example.com" }
 *
 * Returns:
 *   200 - new subscription (or a no-op re-subscribe)
 *   409 - already subscribed
 *   400 - invalid email
 *   503 - database table unavailable
 */
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { sendWelcomeEmail } from "@/lib/email";
import { z } from "zod";

const subscribeSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

let tableEnsure: Promise<void> | null = null;

/**
 * Self-heal the NewsletterSubscriber table.
 *
 * On Netlify, `prisma db push` at build time can be skipped when
 * DATABASE_URL isn't available in the build environment, so the table
 * may never be created. We lazily create it on demand via raw SQL.
 *
 * A cached Promise ensures CREATE TABLE runs at most once per process.
 * If the CREATE fails we clear the cache so the next call retries.
 */
async function ensureNewsletterTable() {
  if (!tableEnsure) {
    tableEnsure = (async () => {
      try {
        await prisma.$executeRawUnsafe(
          `CREATE TABLE IF NOT EXISTS "NewsletterSubscriber" (
             id TEXT PRIMARY KEY,
             email TEXT NOT NULL UNIQUE,
             created_at TIMESTAMPTZ NOT NULL DEFAULT now()
           );`
        );
      } catch (err) {
        tableEnsure = null;
        console.error("[newsletter] failed to ensure table:", err);
        throw err;
      }
    })();
  }
  return tableEnsure;
}

/** Reset the cached table promise so the next call retries the CREATE TABLE. */
function resetTableEnsure() {
  tableEnsure = null;
}

async function subscribe(email: string): Promise<NextResponse> {
  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { email },
  });

  if (existing) {
    return NextResponse.json(
      { message: "Already subscribed!", email },
      { status: 409 }
    );
  }

  await prisma.newsletterSubscriber.create({
    data: { email },
  });

  // 必须 await：Netlify Serverless 在响应返回后可能立刻冻结实例，
  // fire-and-forget 的异步任务会被中断，导致欢迎邮件偶发丢失。
  // sendWelcomeEmail 内部已捕获异常，不会影响订阅结果。
  await sendWelcomeEmail(email);

  return NextResponse.json(
    { message: "Subscribed successfully!", email },
    { status: 200 }
  );
}

function respondError(error: unknown): NextResponse {
  if (error instanceof z.ZodError) {
    return NextResponse.json(
      { error: error.issues[0].message },
      { status: 400 }
    );
  }
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2021"
  ) {
    console.error("[newsletter] table unavailable:", error.message);
    return NextResponse.json(
      { error: "Newsletter is temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }
  console.error("[newsletter] subscribe failed:", error);
  return NextResponse.json(
    { error: "Failed to subscribe" },
    { status: 500 }
  );
}

export async function POST(request: Request) {
  let email: string;
  try {
    const body = await request.json();
    email = subscribeSchema.parse(body).email.toLowerCase();
  } catch (error) {
    return respondError(error);
  }

  // Make sure the table exists, then subscribe.
  try {
    await ensureNewsletterTable();
    return await subscribe(email);
  } catch (error) {
    // If the table was just dropped (or the CREATE raced), reset the cache,
    // recreate it, and retry once.
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2021"
    ) {
      console.warn("[newsletter] P2021 caught, recreating table and retrying");
      resetTableEnsure();
      try {
        await ensureNewsletterTable();
        return await subscribe(email);
      } catch (retryErr) {
        return respondError(retryErr);
      }
    }
    return respondError(error);
  }
}

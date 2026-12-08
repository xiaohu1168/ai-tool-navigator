import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

/**
 * Lightweight tool lookup for the "saved & recently viewed" strip.
 * Returns only the fields the cards need, in caller-supplied order.
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slugs = (searchParams.get("slugs") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 20);

    if (slugs.length === 0) return NextResponse.json([]);

    const tools = await prisma.tool.findMany({
      where: { slug: { in: slugs } },
      select: {
        slug: true,
        name: true,
        description: true,
        description_zh: true,
        price: true,
        rating: true,
        category_id: true,
      },
    });

    return NextResponse.json(tools);
  } catch (err) {
    console.error("[api/tools/mini] failed:", err);
    // Graceful: the homepage strip simply stays hidden.
    return NextResponse.json([]);
  }
}

import { NextResponse } from "next/server";
import { ensureSubmissionColumns, getSubmissions, updateSubmissionStatus } from "@/lib/db";
import { prisma } from "@/lib/db";
import { verifyToken } from '@/lib/auth';
import { normalizeUrl } from "@/lib/url";

export async function GET(request: Request) {
  try {
    const headerToken = request.headers.get('x-admin-token');
    const cookieHeader = request.headers.get('cookie') || '';
    const cookieMatch = cookieHeader.match(/(?:^|; )admin_token=([^;]+)/);
    const cookieToken = cookieMatch ? cookieMatch[1] : null;
    const token = headerToken || cookieToken;

    if (!(await verifyToken(token ?? ""))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const subs = await getSubmissions();
    return NextResponse.json(subs);
  } catch (err) {
    console.error("Admin submissions error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const headerToken = request.headers.get('x-admin-token');
    const cookieHeader = request.headers.get('cookie') || '';
    const cookieMatch = cookieHeader.match(/(?:^|; )admin_token=([^;]+)/);
    const cookieToken = cookieMatch ? cookieMatch[1] : null;
    const token = headerToken || cookieToken;

    if (!(await verifyToken(token ?? ""))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  } catch (e) {
    console.error('Auth check failed for POST admin-submissions', e);
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { id, status } = body;
    if (!id || !status) {
      return NextResponse.json({ error: "Missing id or status" }, { status: 400 });
    }
    if (status !== "approved" && status !== "rejected") {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    // Make sure the metadata columns exist before reading the submission.
    await ensureSubmissionColumns();
    await updateSubmissionStatus(id, status as "approved" | "rejected");

    let warning: string | undefined;

    // Auto-create tool when approved, but never create a duplicate of a tool
    // that is already in the catalog.
    if (status === "approved") {
      try {
        const sub = await prisma.submission.findUnique({ where: { id } });
        if (sub && sub.status === "approved") {
          const existingTools = await prisma.tool.findMany({
            select: { slug: true, name: true, url: true },
          });
          const target = normalizeUrl(sub.url);
          const duplicate = target
            ? existingTools.find((t) => normalizeUrl(t.url) === target)
            : undefined;

          if (duplicate) {
            warning = `A tool with this URL already exists ("${duplicate.name}"). Skipped creating a duplicate.`;
          } else {
            const baseSlug =
              sub.name
                .toLowerCase()
                .replace(/\s+/g, "-")
                .replace(/[^a-z0-9-]/g, "")
                .replace(/^-+|-+$/g, "") || `tool-${Date.now()}`;
            let slug = baseSlug;
            if (existingTools.some((t) => t.slug === slug)) {
              slug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
            }

            let tags: string[] = [];
            try {
              if (sub.tags) {
                const t = JSON.parse(sub.tags as string);
                if (Array.isArray(t)) tags = t.map(String);
                else if (typeof t === 'string') tags = [t];
              }
            } catch {
              // fallback: try comma split
              if (typeof sub.tags === 'string' && sub.tags.length) tags = sub.tags.split(',').map(s => s.trim()).filter(Boolean);
            }
            if (tags.length === 0) tags = [sub.category_id || "other"];

            await prisma.tool.create({
              data: {
                slug,
                name: sub.name,
                description: sub.description || "",
                url: sub.url || "",
                price: sub.price || "Free",
                price_type: "Free",
                rating: 4.0,
                featured: false,
                tags: Array.isArray(tags) ? tags : [tags],
                for_whom: "General users",
                not_for: "Enterprise teams",
                alternatives: "",
                category_id: sub.category_id || "other",
                click_count: 0
              }
            });
          }
        }
      } catch (err) {
        console.error("Auto-create tool from submission error:", err);
        warning = "The submission was approved, but creating the tool failed. Please add it manually.";
      }
    }

    return NextResponse.json({ success: true, ...(warning ? { warning } : {}) });
  } catch (err) {
    console.error("Update submission error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

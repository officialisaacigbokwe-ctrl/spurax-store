import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/admin";

export const runtime = "nodejs";

function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function GET() {
  if (!(await requireAdmin())) return fail("Not allowed.", 403);

  const { data, error } = await createAdminClient()
    .from("partners")
    .select("*")
    .order("sort_order")
    .order("created_at");

  if (error) return fail("Could not load partners.", 500);

  return NextResponse.json({ partners: data });
}

export async function POST(request: Request) {
  if (!(await requireAdmin())) return fail("Not allowed.", 403);

  const body = await request.json().catch(() => null);
  const name = text(body?.name, 80);

  if (!name) return fail("Write the partner's name.");

  const row = {
    name,
    role: text(body.role, 80),
    summary: text(body.summary, 200),
    story: text(body.story, 4000),
    website_url: text(body.website_url, 300),
    logo_url: text(body.logo_url, 500),
    show_on_main: body.show_on_main === true,
    show_on_marketplace: body.show_on_marketplace === true,
    is_published: body.is_published === true,
    sort_order: Math.trunc(Number(body.sort_order) || 0),
  };

  for (const url of [row.website_url, row.logo_url]) {
    if (url && !url.startsWith("https://")) {
      return fail("Web addresses must start with https://");
    }
  }

  const table = createAdminClient().from("partners");
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const { error } = body.id
    ? await table.update(row).eq("id", body.id)
    : await table.insert({ ...row, slug: slug || `partner-${Date.now()}` });

  if (error) {
    return fail(
      error.code === "23505"
        ? "A partner with that name already exists."
        : "Could not save."
    );
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!(await requireAdmin())) return fail("Not allowed.", 403);

  const id = new URL(request.url).searchParams.get("id");

  if (!id) return fail("Nothing to delete.");

  const { error } = await createAdminClient()
    .from("partners")
    .delete()
    .eq("id", id);

  if (error) return fail("Could not delete.", 500);

  return NextResponse.json({ ok: true });
}
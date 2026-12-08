import { NextResponse } from "next/server";
import { statusSchema } from "@/lib/validation";
import { createServiceClient } from "@/lib/supabase/server";
import { invalid, notConfigured, rateLimited, rejected, tooMany } from "@/lib/api";

export async function POST(req: Request) {
  if (rateLimited(req, "status", 10)) return tooMany();
  let body: unknown;
  try { body = await req.json(); } catch { return rejected(); }
  const parsed = statusSchema.safeParse(body);
  if (!parsed.success) return invalid(parsed.error);
  const sb = createServiceClient();
  if (!sb) return notConfigured();

  const { data, error } = await sb
    .from("applications")
    .select("reference, status, grade, created_at, updated_at")
    .eq("reference", parsed.data.reference.toUpperCase())
    .eq("email", parsed.data.email.toLowerCase())
    .maybeSingle();
  if (error) return NextResponse.json({ ok: false, code: "server", message: "We could not check the status right now. Please try again later." }, { status: 500 });
  // Same message whether the reference or the email is wrong — no information leakage.
  if (!data) return NextResponse.json({ ok: false, code: "not_found", message: "We could not find an application matching that reference number and email address." }, { status: 404 });
  return NextResponse.json({ ok: true, application: { reference: data.reference, status: data.status, grade: data.grade, submittedAt: data.created_at, updatedAt: data.updated_at } });
}

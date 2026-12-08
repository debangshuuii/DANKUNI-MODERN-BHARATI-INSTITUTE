import { ALLOWED_TYPES, DOC_FIELDS, MAX_FILE_BYTES, applicationSchema } from "@/lib/validation";
import { createServiceClient } from "@/lib/supabase/server";
import { invalid, notConfigured, ok, rateLimited, reference, rejected, serverError, tooMany } from "@/lib/api";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
const BUCKET = "application-documents";

/** Checks the file's magic bytes so a renamed executable cannot pass as a PDF or image. */
async function sniff(file: File): Promise<string | null> {
  const b = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return "application/pdf";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  return null;
}
const ext: Record<string, string> = { "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png" };

export async function POST(req: Request) {
  if (rateLimited(req, "application", 3)) return tooMany();
  let form: FormData;
  try { form = await req.formData(); } catch { return rejected(); }
  if (form.get("website")) return rejected();

  let raw: unknown;
  try { raw = JSON.parse(String(form.get("data") ?? "")); } catch { return rejected(); }
  const parsed = applicationSchema.safeParse(raw);
  if (!parsed.success) return invalid(parsed.error);

  // Validate files server-side (never trust the browser).
  const files: { key: string; file: File; type: string }[] = [];
  for (const d of DOC_FIELDS) {
    const f = form.get(d.key);
    if (!(f instanceof File) || f.size === 0) {
      if (d.required) return NextResponse.json({ ok: false, code: "validation", message: `Missing required document: ${d.label}.` }, { status: 422 });
      continue;
    }
    if (f.size > MAX_FILE_BYTES) return NextResponse.json({ ok: false, code: "validation", message: `${d.label} is larger than 5 MB.` }, { status: 422 });
    const type = await sniff(f);
    if (!type || !ALLOWED_TYPES.includes(type)) return NextResponse.json({ ok: false, code: "validation", message: `${d.label} must be a PDF, JPG or PNG file.` }, { status: 422 });
    files.push({ key: d.key, file: f, type });
  }

  const sb = createServiceClient();
  if (!sb) return notConfigured();

  const ref = reference("APP");
  const uploaded: string[] = [];
  const documents: Record<string, { path: string; name: string; type: string; size: number }> = {};
  try {
    for (const { key, file, type } of files) {
      const path = `${ref}/${key}.${ext[type]}`;
      const { error } = await sb.storage.from(BUCKET).upload(path, file, { contentType: type, upsert: false });
      if (error) throw error;
      uploaded.push(path);
      documents[key] = { path, name: file.name.slice(0, 120), type, size: file.size };
    }
    const d = parsed.data;
    const { error } = await sb.from("applications").insert({
      reference: ref,
      status: "submitted",
      email: d.contact.email.toLowerCase(),
      grade: d.student.grade,
      student_name: `${d.student.firstName} ${d.student.lastName}`,
      student: d.student,
      parent: d.parent,
      academic: d.academic,
      contact: d.contact,
      documents,
    });
    if (error) throw error;
  } catch (err) {
    console.error("[applications] failed", err);
    if (uploaded.length) await sb.storage.from(BUCKET).remove(uploaded).catch(() => {});
    return serverError("Your application could not be saved, so it has not been submitted. Please try again, or contact the admissions office.");
  }
  return ok("Your application has been submitted successfully and is now with the admissions team. A confirmation will be sent to the email address provided.", ref);
}

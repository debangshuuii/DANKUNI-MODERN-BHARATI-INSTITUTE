import { enquirySchema } from "@/lib/validation";
import { createServiceClient } from "@/lib/supabase/server";
import { invalid, notConfigured, ok, rateLimited, reference, rejected, serverError, tooMany } from "@/lib/api";

export async function POST(req: Request) {
  if (rateLimited(req, "enquiry")) return tooMany();
  let body: any;
  try { body = await req.json(); } catch { return rejected(); }
  if (body?.website) return rejected();
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) return invalid(parsed.error);

  const sb = createServiceClient();
  if (!sb) return notConfigured();

  const ref = reference("ENQ");
  const d = parsed.data;
  const { error } = await sb.from("admission_enquiries").insert({
    reference: ref,
    parent_name: d.parentName,
    email: d.email.toLowerCase(),
    phone: d.phone,
    child_name: d.childName,
    grade: d.grade,
    source: d.source || null,
    message: d.message || null,
    status: "new",
  });
  if (error) {
    console.error("[enquiries] insert failed", error);
    return serverError();
  }
  return ok("Thank you. Your enquiry has been recorded and our admissions team will contact you shortly.", ref);
}

import { messageSchema } from "@/lib/validation";
import { createServiceClient } from "@/lib/supabase/server";
import { invalid, notConfigured, ok, rateLimited, reference, rejected, serverError, tooMany } from "@/lib/api";

const thanks = {
  contact: "Thank you for writing to us. The relevant office will respond as soon as possible.",
  alumni: "Welcome back! Your details have been added to the alumni records and the alumni coordinator will be in touch.",
  careers: "Thank you for your interest. Your details have been recorded; please remember to email your CV to the HR office.",
};

export async function POST(req: Request) {
  if (rateLimited(req, "message")) return tooMany();
  let body: any;
  try { body = await req.json(); } catch { return rejected(); }
  if (body?.website) return rejected();
  const parsed = messageSchema.safeParse(body);
  if (!parsed.success) return invalid(parsed.error);

  const sb = createServiceClient();
  if (!sb) return notConfigured();

  const d = parsed.data;
  const ref = reference("MSG");
  const { error } = await sb.from("contact_messages").insert({
    reference: ref,
    kind: d.kind,
    name: d.name,
    email: d.email.toLowerCase(),
    phone: d.phone || null,
    department: d.department || null,
    subject: d.subject,
    message: d.message,
    status: "new",
  });
  if (error) {
    console.error("[messages] insert failed", error);
    return serverError();
  }
  return ok(thanks[d.kind], ref);
}

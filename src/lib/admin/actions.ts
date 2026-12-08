"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getResource, type FieldDef } from "./resources";
import { logActivity, requireRole } from "./auth";
import { SETTINGS, USERS, CONTENT, type Role } from "./roles";
import { createServiceClient } from "@/lib/supabase/server";

const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 80);
const back = (path: string, msg: string, kind: "error" | "saved" = "error") => redirect(`${path}?${kind}=${encodeURIComponent(msg)}`);

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

async function uploadTo(sb: any, bucket: "media" | "documents", file: File) {
  const okTypes = bucket === "media" ? IMAGE_TYPES : ["application/pdf"];
  if (!okTypes.includes(file.type)) throw new Error(bucket === "media" ? "Images must be JPG, PNG, WebP or AVIF." : "Documents must be PDF files.");
  const max = bucket === "media" ? 10 : 20;
  if (file.size > max * 1024 * 1024) throw new Error(`Files must be under ${max} MB.`);
  const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  const path = `${new Date().getFullYear()}/${randomUUID()}.${ext}`;
  const { error } = await sb.storage.from(bucket).upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(`Upload failed: ${error.message}`);
  return sb.storage.from(bucket).getPublicUrl(path).data.publicUrl as string;
}

async function valueFor(sb: any, f: FieldDef, form: FormData, row: Record<string, any>) {
  const raw = form.get(f.name);
  switch (f.type) {
    case "checkbox":
      return form.get(f.name) === "on";
    case "number":
      return raw === null || raw === "" ? 0 : Number(raw);
    case "datetime":
      return raw ? new Date(String(raw) + ":00+05:30").toISOString() : null;
    case "date":
      return raw ? String(raw) : null;
    case "slug": {
      const v = slugify(String(raw ?? "")) || slugify(String(row.title ?? row.name ?? ""));
      return v || null;
    }
    case "image":
    case "file": {
      const file = form.get(`${f.name}__file`);
      if (file instanceof File && file.size > 0) return uploadTo(sb, f.bucket!, file);
      if (form.get(`${f.name}__remove`) === "on") return null;
      return (form.get(`${f.name}__current`) as string) || null;
    }
    default: {
      const v = raw === null ? null : String(raw).trim();
      return v === "" ? null : v;
    }
  }
}

export async function saveRecord(key: string, id: string | null, form: FormData) {
  const r = getResource(key);
  if (!r) throw new Error("Unknown resource");
  const staff = await requireRole(r.roles);
  if (r.submission && !id) back(`/admin/${key}`, "Submissions can only be created from the public website.");

  const editable = r.fields.filter((f) => !f.readOnly && f.type !== "readonly" && f.type !== "json");
  const row: Record<string, any> = {};
  try {
    // Text fields first so slugs can derive from title/name.
    for (const f of editable.filter((f) => !["image", "file", "slug"].includes(f.type))) row[f.name] = await valueFor(staff.sb, f, form, row);
    for (const f of editable.filter((f) => ["image", "file", "slug"].includes(f.type))) row[f.name] = await valueFor(staff.sb, f, form, row);
  } catch (e) {
    back(id ? `/admin/${key}/${id}` : `/admin/${key}/new`, (e as Error).message);
  }
  const missing = editable.filter((f) => f.required && f.type !== "checkbox" && (row[f.name] === null || row[f.name] === ""));
  if (missing.length) back(id ? `/admin/${key}/${id}` : `/admin/${key}/new`, `Please complete: ${missing.map((m) => m.label).join(", ")}`);

  const q = id ? staff.sb.from(r.table).update(row).eq("id", id).select("id").single() : staff.sb.from(r.table).insert(row).select("id").single();
  const { data, error } = await q;
  if (error) back(id ? `/admin/${key}/${id}` : `/admin/${key}/new`, error.code === "23505" ? "That URL slug or value is already in use." : error.message);

  await logActivity(staff, id ? "updated" : "created", r.singular, data!.id);
  revalidatePath("/", "layout");
  back(`/admin/${key}/${data!.id}`, `${r.singular} saved.`, "saved");
}

export async function deleteRecord(key: string, id: string) {
  const r = getResource(key);
  if (!r) throw new Error("Unknown resource");
  const staff = await requireRole(r.restrictDelete ? (["super_admin"] as Role[]) : r.roles);
  if (r.table === "applications") {
    const { data } = await staff.sb.from("applications").select("documents").eq("id", id).maybeSingle();
    const paths = Object.values((data?.documents ?? {}) as Record<string, { path: string }>).map((d) => d.path);
    const svc = createServiceClient();
    if (svc && paths.length) await svc.storage.from("application-documents").remove(paths);
  }
  const { error } = await staff.sb.from(r.table).delete().eq("id", id);
  if (error) back(`/admin/${key}/${id}`, error.message);
  await logActivity(staff, "deleted", r.singular, id);
  revalidatePath("/", "layout");
  back(`/admin/${key}`, `${r.singular} deleted.`, "saved");
}

export async function uploadGalleryImages(albumId: string, form: FormData) {
  const staff = await requireRole(CONTENT);
  const files = form.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);
  const aspect = String(form.get("aspect") || "landscape");
  if (!files.length) back(`/admin/gallery/${albumId}`, "Choose at least one image.");
  const { count } = await staff.sb.from("gallery_images").select("id", { count: "exact", head: true }).eq("album_id", albumId);
  try {
    let i = count ?? 0;
    for (const file of files) {
      const src = await uploadTo(staff.sb, "media", file);
      const caption = String(form.get("caption") || "") || file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      const { error } = await staff.sb.from("gallery_images").insert({ album_id: albumId, src, caption, aspect, sort: i++ });
      if (error) throw error;
    }
  } catch (e) {
    back(`/admin/gallery/${albumId}`, (e as Error).message);
  }
  await logActivity(staff, `uploaded ${files.length} image(s) to`, "Album", albumId);
  revalidatePath("/", "layout");
  back(`/admin/gallery/${albumId}`, `${files.length} image(s) uploaded.`, "saved");
}

export async function deleteGalleryImage(albumId: string, imageId: string) {
  const staff = await requireRole(CONTENT);
  await staff.sb.from("gallery_images").delete().eq("id", imageId).eq("album_id", albumId);
  revalidatePath("/", "layout");
  back(`/admin/gallery/${albumId}`, "Image removed.", "saved");
}

export async function saveContactSettings(form: FormData) {
  const staff = await requireRole(SETTINGS);
  const keys = ["email", "phone", "admissions_email", "admissions_phone", "address", "office_hours"];
  const value = Object.fromEntries(keys.map((k) => [k, String(form.get(k) ?? "").trim()]).filter(([, v]) => v));
  const { error } = await staff.sb.from("site_settings").upsert({ key: "contact", value, updated_at: new Date().toISOString() });
  if (error) back("/admin/settings", error.message);
  await logActivity(staff, "updated", "Contact settings");
  revalidatePath("/", "layout");
  back("/admin/settings", "Contact information updated.", "saved");
}

export async function updateUserRole(userId: string, form: FormData) {
  const staff = await requireRole(USERS);
  const role = String(form.get("role") || "");
  if (userId === staff.user.id && role !== "super_admin") back("/admin/users", "You cannot remove your own Super Admin role.");
  const { error } = await staff.sb.from("profiles").update({ role: role || null }).eq("id", userId);
  if (error) back("/admin/users", error.message);
  await logActivity(staff, `set role ${role || "none"} for`, "User", userId);
  back("/admin/users", "Role updated.", "saved");
}

export async function inviteUser(form: FormData) {
  const staff = await requireRole(USERS);
  const email = String(form.get("email") || "").trim().toLowerCase();
  const role = String(form.get("role") || "");
  const fullName = String(form.get("full_name") || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) back("/admin/users", "Enter a valid email address.");
  const svc = createServiceClient();
  if (!svc) back("/admin/users", "Inviting users requires SUPABASE_SERVICE_ROLE_KEY on the server.");
  const { data, error } = await svc!.auth.admin.inviteUserByEmail(email, { data: { full_name: fullName } });
  if (error) back("/admin/users", error.message);
  await svc!.from("profiles").upsert({ id: data!.user!.id, email, full_name: fullName, role: role || null });
  await logActivity(staff, "invited", "User", email);
  back("/admin/users", `Invitation sent to ${email}.`, "saved");
}

export async function signOut() {
  const { createSessionClient } = await import("@/lib/supabase/server");
  await createSessionClient()?.auth.signOut();
  redirect("/admin/login");
}

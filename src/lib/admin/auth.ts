import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/supabase/server";
import type { Role } from "./roles";

export type Staff = {
  sb: NonNullable<ReturnType<typeof createSessionClient>>;
  user: { id: string; email: string };
  role: Role | null;
  name: string;
};

/** Returns the signed-in staff member, verified server-side with Supabase Auth (getUser, not getSession). */
export const getStaff = cache(async (): Promise<Staff | null> => {
  const sb = createSessionClient();
  if (!sb) return null;
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return null;
  const { data: profile } = await sb.from("profiles").select("role, full_name").eq("id", user.id).maybeSingle();
  return { sb, user: { id: user.id, email: user.email ?? "" }, role: (profile?.role as Role) ?? null, name: profile?.full_name || user.email || "" };
});

/** Server-side authorisation gate for pages and actions. */
export async function requireRole(roles: Role[]): Promise<Staff & { role: Role }> {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  if (!staff.role || !roles.includes(staff.role)) redirect("/admin?denied=1");
  return staff as Staff & { role: Role };
}

export async function logActivity(staff: Staff, action: string, entity: string, entityId?: string) {
  await staff.sb.from("activity_log").insert({ actor_id: staff.user.id, actor_email: staff.user.email, action, entity, entity_id: entityId ?? null });
}

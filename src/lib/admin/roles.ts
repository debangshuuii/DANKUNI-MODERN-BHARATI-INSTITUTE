export type Role = "super_admin" | "administrator" | "editor" | "admissions";
export const ROLE_LABELS: Record<Role, string> = {
  super_admin: "Super Admin",
  administrator: "Administrator",
  editor: "Editor",
  admissions: "Admissions Staff",
};
export const CONTENT: Role[] = ["super_admin", "administrator", "editor"];
export const ADMISSIONS: Role[] = ["super_admin", "administrator", "admissions"];
export const SETTINGS: Role[] = ["super_admin", "administrator"];
export const USERS: Role[] = ["super_admin"];

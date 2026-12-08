import { requireRole } from "@/lib/admin/auth";
import { ROLE_LABELS, USERS, type Role } from "@/lib/admin/roles";
import { inviteUser, updateUserRole } from "@/lib/admin/actions";
import { SubmitButton } from "@/components/admin/ConfirmButton";
import { Flash } from "@/components/admin/Flash";

export const metadata = { title: "Users & roles" };
const roles = Object.keys(ROLE_LABELS) as Role[];

export default async function UsersPage({ searchParams }: { searchParams: Record<string, string> }) {
  const staff = await requireRole(USERS);
  const { data: users } = await staff.sb.from("profiles").select("*").order("created_at");
  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-3xl">Users & roles</h1>
      <p className="mb-6 mt-1 text-sm text-ink-mute">Super Admin: everything · Administrator: content, admissions & settings · Editor: website content · Admissions Staff: enquiries, applications & messages.</p>
      <Flash searchParams={searchParams} />
      <form action={inviteUser} className="mb-8 grid gap-4 border border-line bg-white p-6 md:grid-cols-[1fr_1fr_200px_auto] md:items-end">
        <div><label htmlFor="inv-name" className="field-label">Full name</label><input id="inv-name" name="full_name" className="field !py-2" /></div>
        <div><label htmlFor="inv-email" className="field-label">Email</label><input id="inv-email" name="email" type="email" required className="field !py-2" /></div>
        <div><label htmlFor="inv-role" className="field-label">Role</label><select id="inv-role" name="role" className="field !py-2">{roles.map((r) => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}</select></div>
        <SubmitButton>Send invite</SubmitButton>
      </form>
      <div className="overflow-x-auto border border-line bg-white">
        <table className="table-school min-w-[640px]">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
          <tbody>
            {(users ?? []).map((u: any) => (
              <tr key={u.id}>
                <td className="font-medium !text-brand-deep">{u.full_name || "—"}</td>
                <td>{u.email}</td>
                <td>
                  <form action={updateUserRole.bind(null, u.id)} className="flex items-center gap-2">
                    <select name="role" defaultValue={u.role ?? ""} className="field !w-auto !py-1.5 text-sm" aria-label={`Role for ${u.email}`}>
                      <option value="">No access</option>
                      {roles.map((r) => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
                    </select>
                    <button className="text-sm font-semibold text-brand hover:underline">Update</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

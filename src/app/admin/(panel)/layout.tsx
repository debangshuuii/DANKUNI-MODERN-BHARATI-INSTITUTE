import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink, LayoutDashboard, LogOut, Settings, ShieldAlert, Users } from "lucide-react";
import { school } from "@/config/school";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getStaff } from "@/lib/admin/auth";
import { resources } from "@/lib/admin/resources";
import { ROLE_LABELS, SETTINGS, USERS } from "@/lib/admin/roles";
import { signOut } from "@/lib/admin/actions";
import { Crest } from "@/components/ui/Crest";
import { T } from "@/components/ui/Text";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured()) redirect("/admin/login");
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");

  if (!staff.role) {
    return (
      <div className="grid min-h-screen place-items-center px-5">
        <div className="max-w-md border border-line bg-white p-8 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-accent" />
          <h1 className="mt-4 font-display text-2xl">Access pending</h1>
          <p className="mt-2 text-sm text-ink-soft">You are signed in as {staff.user.email}, but no role has been assigned yet. Please ask a Super Admin to grant access.</p>
          <form action={signOut} className="mt-6"><button className="btn btn-ghost">Sign out</button></form>
        </div>
      </div>
    );
  }

  const groups = ["Content", "Media", "Admissions"] as const;
  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b border-line bg-brand-deep text-ivory/80 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-b-0">
        <div className="flex items-center gap-3 border-b border-ivory/10 px-5 py-5">
          <Crest className="h-9 w-9" light />
          <div className="min-w-0">
            <p className="truncate font-display text-ivory"><T>{school.shortName}</T> Admin</p>
            <p className="truncate text-xs text-ivory/50">{staff.name} · {ROLE_LABELS[staff.role]}</p>
          </div>
        </div>
        <nav aria-label="Admin" className="space-y-6 px-3 py-5 text-sm">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2 hover:bg-ivory/10 hover:text-ivory"><LayoutDashboard className="h-4 w-4 text-accent" /> Dashboard</Link>
          {groups.map((g) => {
            const items = resources.filter((r) => r.group === g && r.roles.includes(staff.role!));
            if (!items.length) return null;
            return (
              <div key={g}>
                <p className="px-3 pb-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ivory/40">{g}</p>
                {items.map((r) => (
                  <Link key={r.key} href={`/admin/${r.key}`} className="block px-3 py-1.5 hover:bg-ivory/10 hover:text-ivory">{r.label}</Link>
                ))}
              </div>
            );
          })}
          <div>
            <p className="px-3 pb-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ivory/40">System</p>
            {SETTINGS.includes(staff.role) && <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-1.5 hover:bg-ivory/10 hover:text-ivory"><Settings className="h-4 w-4" /> Contact settings</Link>}
            {USERS.includes(staff.role) && <Link href="/admin/users" className="flex items-center gap-3 px-3 py-1.5 hover:bg-ivory/10 hover:text-ivory"><Users className="h-4 w-4" /> Users & roles</Link>}
            <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-3 py-1.5 hover:bg-ivory/10 hover:text-ivory"><ExternalLink className="h-4 w-4" /> View website</a>
            <form action={signOut}><button className="flex w-full items-center gap-3 px-3 py-1.5 text-left hover:bg-ivory/10 hover:text-ivory"><LogOut className="h-4 w-4" /> Sign out</button></form>
          </div>
        </nav>
      </aside>
      <main className="min-w-0 px-5 py-8 md:px-10 md:py-10">{children}</main>
    </div>
  );
}

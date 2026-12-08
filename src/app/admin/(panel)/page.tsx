import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { requireRole } from "@/lib/admin/auth";
import { ADMISSIONS, CONTENT, ROLE_LABELS } from "@/lib/admin/roles";
import { fmtDate } from "@/lib/format";

export const metadata = { title: "Dashboard" };

export default async function Dashboard({ searchParams }: { searchParams: Record<string, string> }) {
  const staff = await requireRole(["super_admin", "administrator", "editor", "admissions"]);
  const sb = staff.sb;
  const canContent = CONTENT.includes(staff.role);
  const canAdmissions = ADMISSIONS.includes(staff.role);
  const count = async (table: string, filter?: (q: any) => any) => {
    let q = sb.from(table).select("id", { count: "exact", head: true });
    if (filter) q = filter(q);
    const { count } = await q;
    return count ?? 0;
  };
  const nowIso = new Date().toISOString();
  const [articles, upcoming, newEnquiries, pending, activity, recentEnquiries] = await Promise.all([
    canContent ? count("news_articles", (q) => q.eq("status", "published")) : Promise.resolve(null),
    canContent ? count("events", (q) => q.gte("starts_at", nowIso)) : Promise.resolve(null),
    canAdmissions ? count("admission_enquiries", (q) => q.eq("status", "new")) : Promise.resolve(null),
    canAdmissions ? count("applications", (q) => q.in("status", ["submitted", "under_review", "interaction_scheduled"])) : Promise.resolve(null),
    sb.from("activity_log").select("*").order("created_at", { ascending: false }).limit(10).then((r: any) => r.data ?? []),
    canAdmissions ? sb.from("admission_enquiries").select("id, reference, parent_name, grade, created_at, status").order("created_at", { ascending: false }).limit(5).then((r: any) => r.data ?? []) : Promise.resolve([]),
  ]);
  const cards = [
    { label: "Published articles", value: articles, href: "/admin/news" },
    { label: "Upcoming events", value: upcoming, href: "/admin/events" },
    { label: "New enquiries", value: newEnquiries, href: "/admin/enquiries" },
    { label: "Pending applications", value: pending, href: "/admin/applications" },
  ].filter((c) => c.value !== null);

  return (
    <div className="max-w-6xl">
      {searchParams.denied && <div role="alert" className="mb-6 border border-amber-700/40 bg-amber-50 p-4 text-sm text-amber-950">Your role ({ROLE_LABELS[staff.role]}) does not have access to that area.</div>}
      <h1 className="font-display text-3xl">Welcome, {staff.name.split(" ")[0]}</h1>
      <p className="mt-1 text-sm text-ink-mute">{ROLE_LABELS[staff.role]}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="group border border-line bg-white p-6 hover:border-brand">
            <p className="font-display text-4xl text-brand-deep">{c.value}</p>
            <p className="mt-2 flex items-center justify-between text-sm text-ink-soft">{c.label} <ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" /></p>
          </Link>
        ))}
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {canAdmissions && (
          <section className="border border-line bg-white p-6">
            <h2 className="font-display text-xl">Recent enquiries</h2>
            {recentEnquiries.length ? (
              <ul className="mt-4 divide-y divide-line text-sm">
                {recentEnquiries.map((e: any) => (
                  <li key={e.id}><Link href={`/admin/enquiries/${e.id}`} className="flex justify-between gap-4 py-3 hover:text-brand"><span>{e.parent_name} · {e.grade}</span><span className="text-ink-mute">{fmtDate(e.created_at, { day: "numeric", month: "short" })} · {e.status}</span></Link></li>
                ))}
              </ul>
            ) : <p className="mt-4 text-sm text-ink-mute">No enquiries yet.</p>}
          </section>
        )}
        <section className="border border-line bg-white p-6">
          <h2 className="font-display text-xl">Recent activity</h2>
          {activity.length ? (
            <ul className="mt-4 divide-y divide-line text-sm">
              {activity.map((a: any) => (
                <li key={a.id} className="flex justify-between gap-4 py-3"><span>{a.actor_email} {a.action} {a.entity}</span><span className="shrink-0 text-ink-mute">{fmtDate(a.created_at, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span></li>
              ))}
            </ul>
          ) : <p className="mt-4 text-sm text-ink-mute">No activity recorded yet.</p>}
        </section>
      </div>
    </div>
  );
}

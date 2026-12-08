import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus } from "lucide-react";
import { getResource } from "@/lib/admin/resources";
import { requireRole } from "@/lib/admin/auth";
import { Flash } from "@/components/admin/Flash";
import { fmtDate } from "@/lib/format";

const PAGE = 25;

function cell(v: any) {
  if (v === true) return <span className="text-emerald-800">Yes</span>;
  if (v === false) return <span className="text-ink-mute">No</span>;
  if (v === null || v === undefined || v === "") return <span className="text-ink-mute">—</span>;
  if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v)) return fmtDate(v, { day: "numeric", month: "short", year: "numeric" });
  return String(v);
}

export async function generateMetadata({ params }: { params: { resource: string } }) {
  return { title: getResource(params.resource)?.label ?? "Admin" };
}

export default async function ResourceList({ params, searchParams }: { params: { resource: string }; searchParams: Record<string, string> }) {
  const r = getResource(params.resource);
  if (!r) notFound();
  const staff = await requireRole(r.roles);
  const page = Math.max(1, Number(searchParams.page) || 1);
  const q = (searchParams.q ?? "").trim();
  const searchCol = r.fields.find((f) => ["title", "name", "parent_name", "student_name", "text", "path"].includes(f.name))?.name;

  let query = staff.sb.from(r.table).select("*", { count: "exact" }).order(r.order.column, { ascending: r.order.ascending, nullsFirst: false }).range((page - 1) * PAGE, page * PAGE - 1);
  if (q && searchCol) query = query.ilike(searchCol, `%${q.replace(/[%_]/g, "")}%`);
  if (searchParams.status && r.fields.some((f) => f.name === "status")) query = query.eq("status", searchParams.status);
  const { data, count, error } = await query;
  const pages = Math.max(1, Math.ceil((count ?? 0) / PAGE));
  const label = (k: string) => r.fields.find((f) => f.name === k)?.label ?? (k === "updated_at" ? "Updated" : k === "created_at" ? "Created" : k);
  const statusField = r.fields.find((f) => f.name === "status" && f.options);

  return (
    <div className="max-w-6xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">{r.label}</h1>
          <p className="text-sm text-ink-mute">{count ?? 0} record{count === 1 ? "" : "s"}</p>
        </div>
        {!r.submission && <Link href={`/admin/${r.key}/new`} className="btn btn-primary"><Plus className="h-4 w-4" /> New {r.singular.toLowerCase()}</Link>}
      </div>
      <Flash searchParams={searchParams} />
      <form className="mb-5 flex flex-wrap gap-3" role="search">
        {searchCol && <input name="q" defaultValue={q} placeholder={`Search ${label(searchCol).toLowerCase()}…`} className="field max-w-xs !py-2" aria-label="Search" />}
        {statusField && (
          <select name="status" defaultValue={searchParams.status ?? ""} className="field max-w-[220px] !py-2" aria-label="Filter by status">
            <option value="">All statuses</option>
            {statusField.options!.map((o) => <option key={o} value={o}>{o.replace(/_/g, " ")}</option>)}
          </select>
        )}
        {(searchCol || statusField) && <button className="btn btn-ghost !min-h-[42px]">Filter</button>}
      </form>
      {error ? (
        <p role="alert" className="border border-red-800/30 bg-red-50 p-4 text-sm text-red-900">Could not load records: {error.message}</p>
      ) : !data?.length ? (
        <div className="border border-dashed border-line bg-white p-12 text-center text-sm text-ink-mute">No records yet.</div>
      ) : (
        <div className="overflow-x-auto border border-line bg-white">
          <table className="table-school min-w-[640px]">
            <thead><tr>{r.list.map((k) => <th key={k} scope="col">{label(k)}</th>)}<th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {data.map((row: any) => (
                <tr key={row.id}>
                  {r.list.map((k, i) => (
                    <td key={k} className={i === 0 ? "max-w-sm truncate font-medium !text-brand-deep" : ""}>
                      {i === 0 ? <Link href={`/admin/${r.key}/${row.id}`} className="hover:underline">{cell(row[k])}</Link> : cell(row[k])}
                    </td>
                  ))}
                  <td className="text-right"><Link href={`/admin/${r.key}/${row.id}`} className="text-sm font-semibold text-brand hover:underline">{r.submission ? "View" : "Edit"}</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center gap-3 text-sm">
          {page > 1 && <Link href={`?${new URLSearchParams({ ...searchParams, page: String(page - 1) })}`} className="btn btn-ghost !min-h-[38px] !px-3">Previous</Link>}
          <span className="text-ink-mute">Page {page} of {pages}</span>
          {page < pages && <Link href={`?${new URLSearchParams({ ...searchParams, page: String(page + 1) })}`} className="btn btn-ghost !min-h-[38px] !px-3">Next</Link>}
        </nav>
      )}
    </div>
  );
}

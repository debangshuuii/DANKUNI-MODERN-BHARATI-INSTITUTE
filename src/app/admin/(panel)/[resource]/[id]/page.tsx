import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FileText, Upload, X } from "lucide-react";
import { getResource } from "@/lib/admin/resources";
import { requireRole } from "@/lib/admin/auth";
import { deleteGalleryImage, deleteRecord, saveRecord, uploadGalleryImages } from "@/lib/admin/actions";
import { createServiceClient } from "@/lib/supabase/server";
import { FieldInput } from "@/components/admin/RecordForm";
import { ConfirmButton, SubmitButton } from "@/components/admin/ConfirmButton";
import { Flash } from "@/components/admin/Flash";

export async function generateMetadata({ params }: { params: { resource: string; id: string } }) {
  const r = getResource(params.resource);
  return { title: r ? `${params.id === "new" ? "New" : "Edit"} ${r.singular.toLowerCase()}` : "Admin" };
}

export default async function RecordPage({ params, searchParams }: { params: { resource: string; id: string }; searchParams: Record<string, string> }) {
  const r = getResource(params.resource);
  if (!r) notFound();
  const staff = await requireRole(r.roles);
  const isNew = params.id === "new";
  if (isNew && r.submission) notFound();

  let row: Record<string, any> = {};
  if (!isNew) {
    const { data } = await staff.sb.from(r.table).select("*").eq("id", params.id).maybeSingle();
    if (!data) notFound();
    row = data;
  } else {
    // Sensible defaults for new records
    for (const f of r.fields) {
      if (f.type === "checkbox") row[f.name] = f.name === "active" || f.name === "published";
      if (f.name === "published_at" || f.name === "starts_at") row[f.name] = new Date().toISOString();
      if (f.name === "status") row[f.name] = "draft";
      if (f.name === "priority" || f.name === "sort") row[f.name] = 10;
    }
  }

  // Application documents: generate short-lived signed URLs for authorised staff.
  let docLinks: { label: string; url: string | null; name: string }[] = [];
  if (r.table === "applications" && row.documents) {
    const svc = createServiceClient();
    docLinks = await Promise.all(
      Object.entries(row.documents as Record<string, { path: string; name: string }>).map(async ([k, d]) => {
        const signed = svc ? await svc.storage.from("application-documents").createSignedUrl(d.path, 300) : null;
        return { label: k.replace(/([A-Z])/g, " $1"), url: signed?.data?.signedUrl ?? null, name: d.name };
      }),
    );
  }

  let images: any[] = [];
  if (r.key === "gallery" && !isNew) {
    const { data } = await staff.sb.from("gallery_images").select("*").eq("album_id", params.id).order("sort");
    images = data ?? [];
  }

  const publicPath = !isNew && r.publicPath ? r.publicPath(row) : null;
  const canDelete = !isNew && (!r.restrictDelete || staff.role === "super_admin");

  return (
    <div className="max-w-4xl">
      <Link href={`/admin/${r.key}`} className="inline-flex items-center gap-2 text-sm text-ink-mute hover:text-brand"><ArrowLeft className="h-4 w-4" /> {r.label}</Link>
      <div className="mb-6 mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-3xl">{isNew ? `New ${r.singular.toLowerCase()}` : row.title ?? row.name ?? row.reference ?? row.path ?? r.singular}</h1>
        {publicPath && <a href={publicPath} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">View on website <ExternalLink className="h-4 w-4" /></a>}
      </div>
      <Flash searchParams={searchParams} />

      <form action={saveRecord.bind(null, r.key, isNew ? null : params.id)} className="border border-line bg-white p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-2">
          {r.fields.map((f) => <FieldInput key={f.name} f={f} value={row[f.name]} />)}
        </div>
        {docLinks.length > 0 && (
          <div className="mt-8 border-t border-line pt-6">
            <p className="field-label">Uploaded documents <span className="font-normal text-ink-mute">(links expire after 5 minutes)</span></p>
            <ul className="mt-2 space-y-2 text-sm">
              {docLinks.map((d) => (
                <li key={d.label} className="flex items-center gap-3"><FileText className="h-4 w-4 text-accent" />
                  <span className="w-48 capitalize text-ink-soft">{d.label}</span>
                  {d.url ? <a href={d.url} target="_blank" rel="noopener noreferrer" className="truncate text-brand underline">{d.name}</a> : <span className="text-ink-mute">Unavailable (service key not configured)</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
          <SubmitButton>{isNew ? "Create" : "Save changes"}</SubmitButton>
          {!isNew && row.updated_at && <p className="text-xs text-ink-mute">Last updated {new Date(row.updated_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>}
        </div>
      </form>

      {r.key === "gallery" && !isNew && (
        <section className="mt-10 border border-line bg-white p-6 md:p-8">
          <h2 className="font-display text-2xl">Photographs ({images.length})</h2>
          <form action={uploadGalleryImages.bind(null, params.id)} className="mt-5 grid gap-4 border border-dashed border-line p-5 md:grid-cols-[1fr_180px_auto] md:items-end">
            <div>
              <label htmlFor="images" className="field-label">Add images (JPG, PNG, WebP · max 10 MB each)</label>
              <input id="images" name="images" type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" className="block w-full text-sm file:mr-4 file:border-0 file:bg-brand file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ivory" />
              <input name="caption" placeholder="Caption (optional — defaults to file name)" className="field mt-3 !py-2" />
            </div>
            <div>
              <label htmlFor="aspect" className="field-label">Orientation</label>
              <select id="aspect" name="aspect" className="field !py-2"><option value="landscape">Landscape</option><option value="portrait">Portrait</option><option value="square">Square</option></select>
            </div>
            <SubmitButton><Upload className="h-4 w-4" /> Upload</SubmitButton>
          </form>
          {images.length > 0 && (
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {images.map((img) => (
                <li key={img.id} className="group relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.caption ?? ""} className="aspect-[4/3] w-full object-cover" />
                  <p className="mt-1 truncate text-xs text-ink-mute">{img.caption}</p>
                  <form action={deleteGalleryImage.bind(null, params.id, img.id)} className="absolute right-2 top-2">
                    <button className="grid h-8 w-8 place-items-center bg-white/90 text-red-800 opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100" aria-label={`Remove ${img.caption ?? "image"}`}><X className="h-4 w-4" /></button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {canDelete && (
        <form action={deleteRecord.bind(null, r.key, params.id)} className="mt-10 flex items-center justify-between gap-4 border border-red-800/20 bg-white p-6">
          <p className="text-sm text-ink-soft">Permanently delete this {r.singular.toLowerCase()}{r.table === "applications" ? " and its uploaded documents" : ""}.</p>
          <ConfirmButton />
        </form>
      )}
    </div>
  );
}

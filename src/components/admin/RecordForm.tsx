import type { FieldDef } from "@/lib/admin/resources";

const toLocalInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(new Date(iso).getTime() + 5.5 * 3600 * 1000); // display in IST
  return d.toISOString().slice(0, 16);
};

export function FieldInput({ f, value }: { f: FieldDef; value: any }) {
  const id = `fld-${f.name}`;
  const label = (
    <label htmlFor={id} className="field-label">
      {f.label} {f.required && <span className="text-red-800" aria-hidden="true">*</span>}
    </label>
  );
  const help = f.help && <p className="mt-1.5 text-xs text-ink-mute">{f.help}</p>;

  if (f.type === "readonly") {
    const v = f.name.endsWith("_at") && value ? new Date(value).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) : value;
    return (
      <div>
        <p className="field-label">{f.label}</p>
        <p className="whitespace-pre-wrap break-words border border-line bg-ivory/60 px-4 py-2.5 text-sm">{v || "—"}</p>
      </div>
    );
  }
  if (f.type === "json") {
    const obj = (value ?? {}) as Record<string, string>;
    return (
      <div className="md:col-span-2">
        <p className="field-label">{f.label}</p>
        <dl className="grid gap-x-6 gap-y-2 border border-line bg-ivory/60 p-4 text-sm sm:grid-cols-2">
          {Object.entries(obj).filter(([, v]) => v).map(([k, v]) => (
            <div key={k}><dt className="text-xs text-ink-mute">{k.replace(/([A-Z])/g, " $1").toLowerCase()}</dt><dd className="break-words">{String(v)}</dd></div>
          ))}
        </dl>
      </div>
    );
  }
  if (f.type === "checkbox") {
    return (
      <div className="md:col-span-2">
        <label htmlFor={id} className="flex items-center gap-3 text-sm font-semibold text-brand-deep">
          <input id={id} name={f.name} type="checkbox" defaultChecked={!!value} className="h-4 w-4 accent-[rgb(var(--brand))]" /> {f.label}
        </label>
        {help}
      </div>
    );
  }
  if (f.type === "image" || f.type === "file") {
    return (
      <div className="md:col-span-2">
        {label}
        <input type="hidden" name={`${f.name}__current`} value={value ?? ""} />
        {value && (
          <div className="mb-3 flex items-center gap-4 border border-line bg-ivory/60 p-3 text-sm">
            {f.type === "image" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={value} alt="" className="h-16 w-24 object-cover" />
            ) : null}
            <a href={value} target="_blank" rel="noopener noreferrer" className="truncate text-brand underline">{value.split("/").pop()}</a>
            <label className="ml-auto flex shrink-0 items-center gap-2 text-xs text-red-800"><input type="checkbox" name={`${f.name}__remove`} /> Remove</label>
          </div>
        )}
        <input id={id} name={`${f.name}__file`} type="file" accept={f.type === "image" ? "image/jpeg,image/png,image/webp,image/avif" : "application/pdf"} className="block w-full text-sm file:mr-4 file:border-0 file:bg-brand file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ivory" />
        {help}
      </div>
    );
  }
  const wide = f.type === "textarea";
  return (
    <div className={wide ? "md:col-span-2" : ""}>
      {label}
      {f.type === "textarea" ? (
        <textarea id={id} name={f.name} defaultValue={value ?? ""} rows={f.name === "body" ? 14 : 4} className="field" required={f.required} />
      ) : f.type === "select" ? (
        <select id={id} name={f.name} defaultValue={value ?? ""} className="field" required={f.required}>
          <option value="">Select…</option>
          {f.options!.map((o) => <option key={o} value={o}>{o.replace(/_/g, " ")}</option>)}
        </select>
      ) : (
        <input
          id={id}
          name={f.name}
          type={f.type === "number" ? "number" : f.type === "date" ? "date" : f.type === "datetime" ? "datetime-local" : "text"}
          defaultValue={f.type === "datetime" ? toLocalInput(value) : f.type === "date" ? (value ?? "").slice(0, 10) : value ?? ""}
          className="field"
          required={f.required && f.type !== "slug"}
          pattern={f.type === "slug" ? "[a-z0-9-]*" : undefined}
        />
      )}
      {help}
    </div>
  );
}

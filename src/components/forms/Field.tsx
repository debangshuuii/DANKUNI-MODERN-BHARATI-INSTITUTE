"use client";

import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";
import { school } from "@/config/school";
import { T } from "@/components/ui/Text";

type Base = { name: string; label: string; error?: string; hint?: string; required?: boolean; className?: string };

export function Field({
  name, label, error, hint, required, className = "", as = "input", options, ...rest
}: Base & { as?: "input" | "textarea" | "select"; options?: readonly string[] } & React.InputHTMLAttributes<HTMLInputElement> & React.TextareaHTMLAttributes<HTMLTextAreaElement> & React.SelectHTMLAttributes<HTMLSelectElement>) {
  const id = `f-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  const common = { id, name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, "aria-required": required || undefined, className: "field" };
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label} {required ? <span className="text-red-800" aria-hidden="true">*</span> : <span className="font-normal text-ink-mute">(optional)</span>}
      </label>
      {as === "textarea" ? (
        <textarea {...common} rows={5} {...(rest as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : as === "select" ? (
        <select {...common} {...(rest as React.SelectHTMLAttributes<HTMLSelectElement>)}>
          <option value="">Select…</option>
          {options?.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input {...common} {...(rest as React.InputHTMLAttributes<HTMLInputElement>)} />
      )}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-mute">{hint}</p>}
      {error && <p id={`${id}-err`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

export function Checkbox({ name, label, checked, onChange, error }: { name: string; label: ReactNode; checked: boolean; onChange: (v: boolean) => void; error?: string }) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
        <input id={id} name={name} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} className="mt-0.5 h-4 w-4 shrink-0 accent-[rgb(var(--brand))]" />
        <span>{label}</span>
      </label>
      {error && <p id={`${id}-err`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

/** Honeypot field: hidden from people, often filled by bots. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>Website<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} name="website" /></label>
    </div>
  );
}

export type Outcome =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; reference?: string; message: string }
  | { state: "not_configured"; message: string }
  | { state: "error"; message: string };

export function OutcomeNotice({ outcome }: { outcome: Outcome }) {
  if (outcome.state === "idle" || outcome.state === "submitting") return null;
  if (outcome.state === "success") {
    return (
      <div role="status" className="border border-emerald-800/30 bg-emerald-50 p-6 text-emerald-950">
        <p className="flex items-center gap-2 font-semibold"><CheckCircle2 className="h-5 w-5" /> Received</p>
        <p className="mt-2 text-sm">{outcome.message}</p>
        {outcome.reference && (
          <p className="mt-4 text-sm">Your reference number: <strong className="font-mono text-base tracking-wider">{outcome.reference}</strong><br /><span className="text-xs">Please keep it for future correspondence.</span></p>
        )}
      </div>
    );
  }
  if (outcome.state === "not_configured") {
    return (
      <div role="alert" className="border border-amber-700/40 bg-amber-50 p-6 text-amber-950">
        <p className="flex items-center gap-2 font-semibold"><Info className="h-5 w-5" /> Not submitted — online submissions are not yet enabled</p>
        <p className="mt-2 text-sm">{outcome.message}</p>
        <p className="mt-3 text-sm">Please contact the school office on <strong><T>{school.contact.phone}</T></strong> or <strong><T>{school.contact.email}</T></strong>.</p>
      </div>
    );
  }
  return (
    <div role="alert" className="border border-red-800/30 bg-red-50 p-6 text-red-950">
      <p className="flex items-center gap-2 font-semibold"><AlertTriangle className="h-5 w-5" /> Not submitted</p>
      <p className="mt-2 text-sm">{outcome.message}</p>
    </div>
  );
}

export async function postJson(url: string, body: unknown): Promise<Outcome> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return toOutcome(res);
  } catch {
    return { state: "error", message: "We could not reach the server. Please check your connection and try again." };
  }
}

export async function toOutcome(res: Response): Promise<Outcome> {
  let data: any = null;
  try { data = await res.json(); } catch { /* non-JSON */ }
  if (res.ok && data?.ok) return { state: "success", reference: data.reference, message: data.message };
  if (data?.code === "not_configured") return { state: "not_configured", message: data.message };
  return { state: "error", message: data?.message ?? "Something went wrong on our side. Your details were not saved — please try again shortly." };
}

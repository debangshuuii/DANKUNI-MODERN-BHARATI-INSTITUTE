"use client";

import { useState } from "react";
import { Loader2, Search } from "lucide-react";
import { statusSchema } from "@/lib/validation";
import { Field, OutcomeNotice, type Outcome } from "./Field";
import { useForm } from "./useForm";

type Status = { reference: string; status: string; submittedAt: string; updatedAt: string; grade: string };
const steps = ["submitted", "under_review", "interaction_scheduled", "decision"];
const labels: Record<string, string> = {
  submitted: "Application received",
  under_review: "Under review",
  interaction_scheduled: "Interaction scheduled",
  offered: "Admission offered",
  waitlisted: "Waitlisted",
  not_offered: "Not offered",
  enrolled: "Enrolled",
  withdrawn: "Withdrawn",
};

export function StatusChecker() {
  const f = useForm({ reference: "", email: "" }, statusSchema);
  const [result, setResult] = useState<Status | null>(null);
  const [outcome, setOutcome] = useState<Outcome>({ state: "idle" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = f.validate();
    if (!data) return;
    setOutcome({ state: "submitting" });
    setResult(null);
    try {
      const res = await fetch("/api/applications/status", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (res.ok && json.ok) { setResult(json.application); setOutcome({ state: "idle" }); }
      else if (json.code === "not_configured") setOutcome({ state: "not_configured", message: json.message });
      else setOutcome({ state: "error", message: json.message ?? "We could not find an application with those details." });
    } catch {
      setOutcome({ state: "error", message: "We could not reach the server. Please try again." });
    }
  };

  const stage = result ? (["offered", "waitlisted", "not_offered", "enrolled", "withdrawn"].includes(result.status) ? 3 : Math.max(0, steps.indexOf(result.status))) : 0;

  return (
    <div className="space-y-8">
      <form onSubmit={submit} noValidate className="grid gap-6 border border-line bg-white/70 p-6 md:grid-cols-[1fr_1fr_auto] md:items-end md:p-8">
        <Field label="Application reference" required placeholder="APP-2027-AB12CD" autoCapitalize="characters" {...f.bind("reference")} />
        <Field label="Email used on the application" required type="email" autoComplete="email" {...f.bind("email")} />
        <button type="submit" disabled={outcome.state === "submitting"} className="btn btn-primary disabled:opacity-60">
          {outcome.state === "submitting" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Check status
        </button>
      </form>
      <OutcomeNotice outcome={outcome} />
      {result && (
        <div className="border border-line bg-white p-6 md:p-10" role="status">
          <p className="text-xs uppercase tracking-[0.14em] text-ink-mute">Reference <span className="font-mono text-brand-deep">{result.reference}</span> · {result.grade}</p>
          <p className="mt-3 font-display text-3xl text-brand-deep">{labels[result.status] ?? result.status}</p>
          <ol className="mt-8 grid grid-cols-4 gap-2 text-xs">
            {["Received", "Under review", "Interaction", "Decision"].map((s, i) => (
              <li key={s} className={`border-t-2 pt-2 ${i <= stage ? "border-accent text-brand-deep" : "border-line text-ink-mute"}`}>{s}</li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-mute">Last updated {new Date(result.updatedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</p>
        </div>
      )}
    </div>
  );
}

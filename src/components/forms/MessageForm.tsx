"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { messageSchema } from "@/lib/validation";
import { Checkbox, Field, Honeypot, OutcomeNotice, postJson, type Outcome } from "./Field";
import { useForm } from "./useForm";

const config = {
  contact: { departments: ["General enquiry", "Admissions", "Accounts & Fees", "Transport", "Examinations", "Principal’s Office"], subject: "Subject", message: "Your message", cta: "Send message" },
  alumni: { departments: [] as string[], subject: "Graduating year and class / section", message: "Your news, current work or how you would like to be involved", cta: "Join the network" },
  careers: { departments: ["Teaching — Pre-Primary", "Teaching — Primary", "Teaching — Middle / Secondary", "Teaching — Senior Secondary", "Administration", "Other"], subject: "Position applied for", message: "Brief summary of qualifications and experience. Please also email your CV to the HR address listed on this page.", cta: "Submit expression of interest" },
};

export function MessageForm({ kind }: { kind: "contact" | "alumni" | "careers" }) {
  const c = config[kind];
  const f = useForm({ kind, name: "", email: "", phone: "", department: "", subject: "", message: "", consent: false as boolean }, messageSchema);
  const [hp, setHp] = useState("");
  const [outcome, setOutcome] = useState<Outcome>({ state: "idle" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = f.validate();
    if (!data) return;
    setOutcome({ state: "submitting" });
    const r = await postJson("/api/messages", { ...data, website: hp });
    setOutcome(r);
    if (r.state === "success") f.reset();
  };

  if (outcome.state === "success") return <OutcomeNotice outcome={outcome} />;

  return (
    <form onSubmit={submit} noValidate className="relative space-y-6 border border-line bg-white/70 p-6 md:p-10">
      <Honeypot value={hp} onChange={setHp} />
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Full name" required autoComplete="name" {...f.bind("name")} />
        <Field label="Email address" required type="email" autoComplete="email" {...f.bind("email")} />
        <Field label="Phone number" type="tel" autoComplete="tel" inputMode="tel" {...f.bind("phone")} />
        {c.departments.length > 0 && <Field as="select" label={kind === "careers" ? "Area" : "Department"} options={c.departments} {...f.bind("department")} />}
      </div>
      <Field label={c.subject} required {...f.bind("subject")} />
      <Field as="textarea" label={c.message} required {...f.bind("message")} />
      <Checkbox name="consent" checked={f.values.consent} onChange={(v) => f.set("consent", v)} error={f.errors.consent} label="I agree that the school may store these details and contact me in response, as described in the Privacy Policy." />
      <OutcomeNotice outcome={outcome} />
      <button type="submit" disabled={outcome.state === "submitting"} className="btn btn-primary w-full disabled:opacity-60 md:w-auto">
        {outcome.state === "submitting" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>{c.cta} <ArrowRight className="arrow h-4 w-4" /></>}
      </button>
    </form>
  );
}

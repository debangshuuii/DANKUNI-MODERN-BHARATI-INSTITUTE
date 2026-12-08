"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { CLASSES, enquirySchema } from "@/lib/validation";
import { Checkbox, Field, Honeypot, OutcomeNotice, postJson, type Outcome } from "./Field";
import { useForm } from "./useForm";

export function EnquiryForm() {
  const f = useForm({ parentName: "", email: "", phone: "", childName: "", grade: "", source: "", message: "", consent: false as boolean }, enquirySchema);
  const [hp, setHp] = useState("");
  const [outcome, setOutcome] = useState<Outcome>({ state: "idle" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = f.validate();
    if (!data) return;
    setOutcome({ state: "submitting" });
    const r = await postJson("/api/enquiries", { ...data, website: hp });
    setOutcome(r);
    if (r.state === "success") f.reset();
  };

  if (outcome.state === "success") return <OutcomeNotice outcome={outcome} />;

  return (
    <form onSubmit={submit} noValidate className="relative space-y-6 border border-line bg-white/70 p-6 md:p-10">
      <Honeypot value={hp} onChange={setHp} />
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Parent / guardian name" required autoComplete="name" {...f.bind("parentName")} />
        <Field label="Email address" required type="email" autoComplete="email" {...f.bind("email")} />
        <Field label="Phone number" required type="tel" autoComplete="tel" inputMode="tel" {...f.bind("phone")} />
        <Field label="Child’s name" required {...f.bind("childName")} />
        <Field as="select" label="Class seeking admission" required options={CLASSES} {...f.bind("grade")} />
        <Field as="select" label="How did you hear about us?" options={["Friends or family", "Current parent", "Website or search", "Social media", "Newspaper", "Other"]} {...f.bind("source")} />
      </div>
      <Field as="textarea" label="Your questions" hint="Tell us anything that would help us prepare for our conversation." {...f.bind("message")} />
      <Checkbox name="consent" checked={f.values.consent} onChange={(v) => f.set("consent", v)} error={f.errors.consent} label="I agree to be contacted by the school’s admissions team about this enquiry. My details will be used only for this purpose, as described in the Privacy Policy." />
      <OutcomeNotice outcome={outcome} />
      <button type="submit" disabled={outcome.state === "submitting"} className="btn btn-primary w-full disabled:opacity-60 md:w-auto">
        {outcome.state === "submitting" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Send enquiry <ArrowRight className="arrow h-4 w-4" /></>}
      </button>
    </form>
  );
}

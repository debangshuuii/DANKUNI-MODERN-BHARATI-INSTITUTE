"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, FileUp, Loader2, Lock, Pencil, X } from "lucide-react";
import { ALLOWED_TYPES, CLASSES, DOC_FIELDS, MAX_FILE_BYTES, applicationSteps, fieldErrors } from "@/lib/validation";
import { Checkbox, Field, Honeypot, OutcomeNotice, toOutcome, type Outcome } from "./Field";

const STEPS = [
  { key: "student", title: "Student", long: "Student information" },
  { key: "parent", title: "Parents", long: "Parent / guardian information" },
  { key: "academic", title: "Academics", long: "Academic background" },
  { key: "contact", title: "Contact", long: "Contact information" },
  { key: "documents", title: "Documents", long: "Document submission" },
  { key: "review", title: "Review", long: "Review and submit" },
] as const;

type Data = {
  student: Record<string, string>;
  parent: Record<string, string>;
  academic: Record<string, string>;
  contact: Record<string, string>;
};
const empty: Data = {
  student: { firstName: "", lastName: "", dob: "", gender: "", grade: "", nationality: "Indian", aadhaar: "" },
  parent: { fatherName: "", fatherOccupation: "", motherName: "", motherOccupation: "", guardianName: "", guardianRelation: "" },
  academic: { previousSchool: "", previousBoard: "", lastClass: "", lastResult: "", reasonForChange: "", specialNeeds: "" },
  contact: { email: "", phone: "", altPhone: "", address: "", city: "", pincode: "" },
};
const DRAFT_KEY = "application-draft-v1";

const labels: Record<string, string> = {
  firstName: "First name", lastName: "Last name", dob: "Date of birth", gender: "Gender", grade: "Class applied for", nationality: "Nationality", aadhaar: "Aadhaar number",
  fatherName: "Father’s name", fatherOccupation: "Father’s occupation", motherName: "Mother’s name", motherOccupation: "Mother’s occupation", guardianName: "Guardian’s name", guardianRelation: "Relationship to student",
  previousSchool: "Previous school", previousBoard: "Board", lastClass: "Last class attended", lastResult: "Result / grade", reasonForChange: "Reason for change of school", specialNeeds: "Learning or medical needs we should know about",
  email: "Email address", phone: "Mobile number", altPhone: "Alternate number", address: "Residential address", city: "City", pincode: "PIN code",
};

export function ApplicationForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(empty);
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [declaration, setDeclaration] = useState(false);
  const [hp, setHp] = useState("");
  const [outcome, setOutcome] = useState<Outcome>({ state: "idle" });
  const headingRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  // Restore / persist the draft (text fields only — never files) for this browser.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) setData({ ...empty, ...JSON.parse(raw) });
    } catch { /* storage unavailable */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(data)); } catch { /* ignore */ }
  }, [data]);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    headingRef.current?.focus();
  }, [step]);

  const current = STEPS[step].key;

  const bind = (group: keyof Data, k: string) => ({
    name: k,
    label: labels[k],
    value: data[group][k] ?? "",
    error: errors[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const v = e.target.value;
      setData((d) => ({ ...d, [group]: { ...d[group], [k]: v } }));
      if (errors[k]) setErrors((er) => { const n = { ...er }; delete n[k]; return n; });
    },
  });

  const validateStep = (i: number): boolean => {
    const key = STEPS[i].key;
    let errs: Record<string, string> = {};
    if (key === "documents") {
      for (const d of DOC_FIELDS) {
        const f = files[d.key];
        if (d.required && !f) errs[d.key] = `Please upload the ${d.label.toLowerCase()}`;
        if (f && !ALLOWED_TYPES.includes(f.type)) errs[d.key] = "Only PDF, JPG or PNG files are accepted";
        if (f && f.size > MAX_FILE_BYTES) errs[d.key] = "Files must be 5 MB or smaller";
      }
    } else if (key === "review") {
      if (!declaration) errs.declaration = "Please confirm the declaration to submit";
    } else {
      const r = applicationSteps[key].safeParse(data[key]);
      if (!r.success) errs = Object.fromEntries(Object.entries(fieldErrors(r.error)).map(([k, v]) => [k.split(".").pop()!, v]));
    }
    setErrors(errs);
    const firstErr = Object.keys(errs)[0];
    if (firstErr) setTimeout(() => document.getElementById(`f-${firstErr}`)?.focus(), 0);
    return !firstErr;
  };

  const next = () => { if (validateStep(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1)); };
  const back = () => { setErrors({}); setStep((s) => Math.max(s - 1, 0)); };
  const goTo = (i: number) => { setErrors({}); setStep(i); };

  const submit = async () => {
    // Re-validate every step before sending.
    for (let i = 0; i < STEPS.length; i++) {
      if (!validateStep(i)) { setStep(i); return; }
    }
    setOutcome({ state: "submitting" });
    const fd = new FormData();
    fd.append("data", JSON.stringify({ ...data, review: { declaration } }));
    fd.append("website", hp);
    for (const d of DOC_FIELDS) if (files[d.key]) fd.append(d.key, files[d.key] as File);
    try {
      const res = await fetch("/api/applications", { method: "POST", body: fd });
      const o = await toOutcome(res);
      setOutcome(o);
      if (o.state === "success") {
        try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
      }
    } catch {
      setOutcome({ state: "error", message: "We could not reach the server. Your application was not submitted — please try again." });
    }
  };

  if (outcome.state === "success") {
    return (
      <div className="space-y-6">
        <OutcomeNotice outcome={outcome} />
        <p className="text-sm text-ink-soft">You can track progress on the <a href="/admissions/status" className="font-semibold text-brand underline">Application Status</a> page using your reference number and email address.</p>
      </div>
    );
  }

  return (
    <div className="relative border border-line bg-white/70">
      <Honeypot value={hp} onChange={setHp} />
      {/* Progress */}
      <ol className="grid grid-cols-6 border-b border-line" aria-label="Application progress">
        {STEPS.map((s, i) => (
          <li key={s.key} className="relative">
            <button
              type="button"
              onClick={() => i < step && goTo(i)}
              disabled={i > step}
              aria-current={i === step ? "step" : undefined}
              className={`flex w-full flex-col items-center gap-2 px-1 py-4 text-center text-[0.68rem] font-semibold uppercase tracking-[0.08em] transition-colors sm:text-xs ${i === step ? "text-brand" : i < step ? "text-ink-soft hover:text-brand" : "text-ink-mute/60"}`}
            >
              <span className={`grid h-8 w-8 place-items-center rounded-full border text-sm ${i < step ? "border-accent bg-accent text-brand-deep" : i === step ? "border-brand bg-brand text-ivory" : "border-line"}`}>
                {i < step ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
              </span>
              <span className="hidden sm:block">{s.title}</span>
              <span className="sr-only">{i < step ? "(completed)" : i === step ? "(current step)" : ""}</span>
            </button>
            <span className={`absolute bottom-[-1px] left-0 h-[2px] w-full ${i <= step ? "bg-accent" : "bg-transparent"}`} aria-hidden="true" />
          </li>
        ))}
      </ol>

      <div className="p-6 md:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Step {step + 1} of {STEPS.length}</p>
        <h2 ref={headingRef} tabIndex={-1} className="mt-2 text-display-sm focus:outline-none md:text-3xl">{STEPS[step].long}</h2>

        <AnimatePresence mode="wait">
          <motion.div key={current} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }} className="mt-8">
            {current === "student" && (
              <div className="grid gap-6 md:grid-cols-2">
                <Field required autoComplete="off" {...bind("student", "firstName")} />
                <Field required {...bind("student", "lastName")} />
                <Field required type="date" max={new Date().toISOString().slice(0, 10)} {...bind("student", "dob")} />
                <Field required as="select" options={["Female", "Male", "Other", "Prefer not to say"]} {...bind("student", "gender")} />
                <Field required as="select" options={CLASSES} {...bind("student", "grade")} />
                <Field required {...bind("student", "nationality")} />
                <Field inputMode="numeric" hint="12 digits. Optional." {...bind("student", "aadhaar")} />
              </div>
            )}
            {current === "parent" && (
              <div className="space-y-6">
                <p className="text-sm text-ink-mute">Please provide details of at least one parent or guardian.</p>
                <div className="grid gap-6 md:grid-cols-2">
                  <Field {...bind("parent", "fatherName")} />
                  <Field {...bind("parent", "fatherOccupation")} />
                  <Field {...bind("parent", "motherName")} />
                  <Field {...bind("parent", "motherOccupation")} />
                  <Field {...bind("parent", "guardianName")} />
                  <Field {...bind("parent", "guardianRelation")} />
                </div>
              </div>
            )}
            {current === "academic" && (
              <div className="grid gap-6 md:grid-cols-2">
                <Field hint="Leave blank if applying for Nursery." {...bind("academic", "previousSchool")} />
                <Field {...bind("academic", "previousBoard")} />
                <Field {...bind("academic", "lastClass")} />
                <Field {...bind("academic", "lastResult")} />
                <Field as="textarea" className="md:col-span-2" {...bind("academic", "reasonForChange")} />
                <Field as="textarea" className="md:col-span-2" hint="Shared only with the admissions team and counsellor to help us support your child." {...bind("academic", "specialNeeds")} />
              </div>
            )}
            {current === "contact" && (
              <div className="grid gap-6 md:grid-cols-2">
                <Field required type="email" autoComplete="email" hint="Used for confirmation and status updates." {...bind("contact", "email")} />
                <Field required type="tel" inputMode="tel" autoComplete="tel" {...bind("contact", "phone")} />
                <Field type="tel" inputMode="tel" {...bind("contact", "altPhone")} />
                <Field required inputMode="numeric" autoComplete="postal-code" {...bind("contact", "pincode")} />
                <Field required as="textarea" className="md:col-span-2" autoComplete="street-address" {...bind("contact", "address")} />
                <Field required autoComplete="address-level2" {...bind("contact", "city")} />
              </div>
            )}
            {current === "documents" && (
              <div className="space-y-5">
                <p className="flex items-start gap-2 text-sm text-ink-mute"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" /> Documents are uploaded to private, access-controlled storage and are visible only to authorised admissions staff. PDF, JPG or PNG, up to 5 MB each.</p>
                {DOC_FIELDS.map((d) => {
                  const f = files[d.key];
                  const err = errors[d.key];
                  return (
                    <div key={d.key} className={`flex flex-col gap-3 border p-4 sm:flex-row sm:items-center sm:justify-between ${err ? "border-red-700" : "border-line"}`}>
                      <div>
                        <p className="text-sm font-semibold text-brand-deep">{d.label} {d.required ? <span className="text-red-800" aria-hidden="true">*</span> : <span className="font-normal text-ink-mute">(optional)</span>}</p>
                        <p className="text-xs text-ink-mute">{f ? `${f.name} · ${(f.size / 1024 / 1024).toFixed(2)} MB` : "No file chosen"}</p>
                        {err && <p className="field-error" id={`${d.key}-err`} role="alert">{err}</p>}
                      </div>
                      <div className="flex items-center gap-2">
                        {f && (
                          <button type="button" onClick={() => setFiles((s) => ({ ...s, [d.key]: null }))} className="grid h-10 w-10 place-items-center text-ink-mute hover:text-red-800" aria-label={`Remove ${d.label}`}>
                            <X className="h-4 w-4" />
                          </button>
                        )}
                        <label htmlFor={`f-${d.key}`} className="btn btn-ghost !min-h-[40px] cursor-pointer !px-4 text-sm">
                          <FileUp className="h-4 w-4" /> {f ? "Replace" : "Choose file"}
                        </label>
                        <input
                          id={`f-${d.key}`}
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                          className="sr-only"
                          aria-describedby={err ? `${d.key}-err` : undefined}
                          onChange={(e) => {
                            const file = e.target.files?.[0] ?? null;
                            setFiles((s) => ({ ...s, [d.key]: file }));
                            setErrors((er) => { const n = { ...er }; delete n[d.key]; return n; });
                            e.target.value = "";
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            {current === "review" && (
              <div className="space-y-8">
                {(["student", "parent", "academic", "contact"] as const).map((g, gi) => (
                  <section key={g} className="border-b border-line pb-6">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-display text-xl">{STEPS[gi].long}</h3>
                      <button type="button" onClick={() => goTo(gi)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"><Pencil className="h-3.5 w-3.5" /> Edit <span className="sr-only">{STEPS[gi].long}</span></button>
                    </div>
                    <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {Object.entries(data[g]).filter(([, v]) => v).map(([k, v]) => (
                        <div key={k}>
                          <dt className="text-xs text-ink-mute">{labels[k]}</dt>
                          <dd className="break-words text-sm font-medium text-brand-deep">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
                <section className="border-b border-line pb-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-xl">Documents</h3>
                    <button type="button" onClick={() => goTo(4)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"><Pencil className="h-3.5 w-3.5" /> Edit <span className="sr-only">documents</span></button>
                  </div>
                  <ul className="space-y-1 text-sm">
                    {DOC_FIELDS.map((d) => (
                      <li key={d.key} className="flex justify-between gap-4"><span className="text-ink-soft">{d.label}</span><span className="truncate font-medium text-brand-deep">{files[d.key]?.name ?? "—"}</span></li>
                    ))}
                  </ul>
                </section>
                <Checkbox name="declaration" checked={declaration} onChange={(v) => { setDeclaration(v); setErrors({}); }} error={errors.declaration} label="I declare that the information provided is true and complete to the best of my knowledge. I understand that submitting this application does not guarantee admission, and that incorrect information may lead to cancellation." />
                <OutcomeNotice outcome={outcome} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
          <button type="button" onClick={back} disabled={step === 0} className="btn btn-ghost disabled:invisible">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          {current === "review" ? (
            <button type="button" onClick={submit} disabled={outcome.state === "submitting"} className="btn btn-primary disabled:opacity-60">
              {outcome.state === "submitting" ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</> : <>Submit application <ArrowRight className="arrow h-4 w-4" /></>}
            </button>
          ) : (
            <button type="button" onClick={next} className="btn btn-primary">Continue <ArrowRight className="arrow h-4 w-4" /></button>
          )}
        </div>
        <p className="mt-4 text-xs text-ink-mute">Your progress on text fields is saved in this browser until you submit. Uploaded files are not saved until submission.</p>
      </div>
    </div>
  );
}

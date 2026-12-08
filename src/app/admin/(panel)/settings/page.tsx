import { requireRole } from "@/lib/admin/auth";
import { SETTINGS } from "@/lib/admin/roles";
import { saveContactSettings } from "@/lib/admin/actions";
import { school, fullAddress } from "@/config/school";
import { SubmitButton } from "@/components/admin/ConfirmButton";
import { Flash } from "@/components/admin/Flash";

export const metadata = { title: "Contact settings" };

export default async function Settings({ searchParams }: { searchParams: Record<string, string> }) {
  const staff = await requireRole(SETTINGS);
  const { data } = await staff.sb.from("site_settings").select("value").eq("key", "contact").maybeSingle();
  const v = (data?.value ?? {}) as Record<string, string>;
  const fields: [string, string, string][] = [
    ["email", "General email", school.contact.email],
    ["phone", "General phone", school.contact.phone],
    ["admissions_email", "Admissions email", school.contact.admissionsEmail],
    ["admissions_phone", "Admissions phone", school.contact.admissionsPhone],
    ["address", "Full address", fullAddress()],
    ["office_hours", "Office hours (single line)", "e.g. Mon–Fri 8:30 am – 3:30 pm; Sat 9 am – 12 pm"],
  ];
  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl">Contact settings</h1>
      <p className="mb-6 mt-1 text-sm text-ink-mute">Values entered here override the defaults in the configuration file across the website (header, footer and contact page). Leave a field blank to use the default shown.</p>
      <Flash searchParams={searchParams} />
      <form action={saveContactSettings} className="space-y-5 border border-line bg-white p-6 md:p-8">
        {fields.map(([k, label, ph]) => (
          <div key={k}>
            <label htmlFor={k} className="field-label">{label}</label>
            {k === "address" ? <textarea id={k} name={k} defaultValue={v[k] ?? ""} placeholder={ph} rows={3} className="field" /> : <input id={k} name={k} defaultValue={v[k] ?? ""} placeholder={ph} className="field" />}
          </div>
        ))}
        <SubmitButton>Save</SubmitButton>
      </form>
    </div>
  );
}

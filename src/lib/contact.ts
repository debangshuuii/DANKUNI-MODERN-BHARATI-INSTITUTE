import "server-only";
import { school, fullAddress } from "@/config/school";
import { getContactOverride } from "./data";

/** Contact details from the config file, overridden by values saved in the admin dashboard (Settings → Contact). */
export async function getContact() {
  const o = await getContactOverride();
  return {
    email: o.email || school.contact.email,
    phone: o.phone || school.contact.phone,
    admissionsEmail: o.admissions_email || school.contact.admissionsEmail,
    admissionsPhone: o.admissions_phone || school.contact.admissionsPhone,
    address: o.address || fullAddress(),
    officeHours: o.office_hours ? [{ days: "Office hours", hours: o.office_hours }] : [...school.contact.officeHours],
  };
}

export const telHref = (phone: string) => (/\d{6,}/.test(phone.replace(/\D/g, "")) ? `tel:${phone.replace(/[^\d+]/g, "")}` : null);
export const mailHref = (email: string) => (/^[^\s@\[]+@[^\s@]+\.[^\s@]+$/.test(email) ? `mailto:${email}` : null);

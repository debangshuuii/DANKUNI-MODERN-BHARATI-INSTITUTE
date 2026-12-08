import { z } from "zod";

const phone = z
  .string()
  .trim()
  .min(1, "Please enter a phone number")
  .regex(/^[+]?[\d\s-]{10,15}$/, "Enter a valid phone number (10–15 digits)");
const email = z.string().trim().min(1, "Please enter an email address").email("Enter a valid email address").max(160);
const name = (label: string) => z.string().trim().min(2, `Please enter ${label}`).max(120, "That looks too long");
const optional = (max = 500) => z.string().trim().max(max, "That looks too long").optional().or(z.literal(""));

export const CLASSES = ["Nursery", "LKG", "UKG", "Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"] as const;

export const enquirySchema = z.object({
  parentName: name("the parent or guardian’s name"),
  email,
  phone,
  childName: name("the child’s name"),
  grade: z.enum(CLASSES, { message: "Please choose a class" }),
  source: optional(80),
  message: optional(1500),
  consent: z.literal(true, { message: "Please agree so that we can contact you" }),
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

export const messageSchema = z.object({
  kind: z.enum(["contact", "alumni", "careers"]),
  name: name("your name"),
  email,
  phone: z.string().trim().regex(/^$|^[+]?[\d\s-]{10,15}$/, "Enter a valid phone number").optional(),
  department: optional(80),
  subject: z.string().trim().min(3, "Please add a subject").max(160),
  message: z.string().trim().min(10, "Please write a little more (at least 10 characters)").max(3000),
  consent: z.literal(true, { message: "Please agree so that we can respond" }),
});
export type MessageInput = z.infer<typeof messageSchema>;

const dob = z
  .string()
  .min(1, "Please enter the date of birth")
  .refine((v) => {
    const d = new Date(v);
    const now = new Date();
    return !isNaN(d.getTime()) && d < now && now.getFullYear() - d.getFullYear() <= 20;
  }, "Enter a valid date of birth");

export const applicationSteps = {
  student: z.object({
    firstName: name("the student’s first name"),
    lastName: name("the student’s last name"),
    dob,
    gender: z.enum(["Female", "Male", "Other", "Prefer not to say"], { message: "Please choose an option" }),
    grade: z.enum(CLASSES, { message: "Please choose the class applied for" }),
    nationality: z.string().trim().min(2, "Please enter nationality").max(60),
    aadhaar: z.string().trim().regex(/^$|^\d{4}\s?\d{4}\s?\d{4}$/, "Enter a 12-digit Aadhaar number or leave blank").optional(),
  }),
  parent: z.object({
    fatherName: optional(120),
    fatherOccupation: optional(120),
    motherName: optional(120),
    motherOccupation: optional(120),
    guardianName: optional(120),
    guardianRelation: optional(60),
  }).refine((v) => Boolean(v.fatherName || v.motherName || v.guardianName), { message: "Please enter at least one parent or guardian", path: ["fatherName"] }),
  academic: z.object({
    previousSchool: optional(160),
    previousBoard: optional(60),
    lastClass: optional(40),
    lastResult: optional(60),
    reasonForChange: optional(500),
    specialNeeds: optional(800),
  }),
  contact: z.object({
    email,
    phone,
    altPhone: z.string().trim().regex(/^$|^[+]?[\d\s-]{10,15}$/, "Enter a valid phone number").optional(),
    address: z.string().trim().min(10, "Please enter the full residential address").max(400),
    city: z.string().trim().min(2, "Please enter the city").max(80),
    pincode: z.string().trim().regex(/^\d{6}$/, "Enter a 6-digit PIN code"),
  }),
  review: z.object({
    declaration: z.literal(true, { message: "Please confirm the declaration to submit" }),
  }),
};

export const applicationSchema = z.object({
  student: applicationSteps.student,
  parent: applicationSteps.parent,
  academic: applicationSteps.academic,
  contact: applicationSteps.contact,
  review: applicationSteps.review,
});
export type ApplicationInput = z.infer<typeof applicationSchema>;

export const DOC_FIELDS = [
  { key: "birthCertificate", label: "Birth certificate", required: true },
  { key: "photo", label: "Passport-size photograph of the student", required: true },
  { key: "addressProof", label: "Address proof of parent / guardian", required: true },
  { key: "reportCard", label: "Previous year’s report card", required: false },
  { key: "transferCertificate", label: "Transfer certificate", required: false },
] as const;
export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_TYPES = ["application/pdf", "image/jpeg", "image/png"];

export const statusSchema = z.object({
  reference: z.string().trim().regex(/^APP-\d{4}-[A-Z0-9]{6}$/i, "Reference numbers look like APP-2027-AB12CD"),
  email,
});

export function fieldErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of err.issues) {
    const k = i.path.join(".");
    if (!out[k]) out[k] = i.message;
  }
  return out;
}

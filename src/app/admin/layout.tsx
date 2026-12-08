import type { Metadata } from "next";
import { school } from "@/config/school";

export const metadata: Metadata = { title: { default: "Admin", template: `%s · Admin · ${school.name}` }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#f6f5f2] text-ink">{children}</div>;
}

import type { Metadata } from "next";
import { school } from "@/config/school";
import { pageMeta } from "@/lib/seo";
import { PortalPage } from "../portal";

export const metadata: Metadata = pageMeta({ title: "Student Portal", description: "Student portal access for Dankuni Modern Bharati Institute.", path: "/student-portal" });
export default function Page() {
  return <PortalPage who="Student" url={school.portals.student} features={["Access assignments and study material", "View the timetable", "Submit homework online", "Check examination schedules", "Library account", "Class announcements"]} />;
}

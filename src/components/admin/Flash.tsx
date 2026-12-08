import { AlertTriangle, CheckCircle2 } from "lucide-react";

export function Flash({ searchParams }: { searchParams?: Record<string, string | string[] | undefined> }) {
  const saved = searchParams?.saved;
  const error = searchParams?.error;
  if (!saved && !error) return null;
  return error ? (
    <div role="alert" className="mb-6 flex items-start gap-3 border border-red-800/30 bg-red-50 p-4 text-sm text-red-900"><AlertTriangle className="h-5 w-5 shrink-0" /> {String(error)}</div>
  ) : (
    <div role="status" className="mb-6 flex items-start gap-3 border border-emerald-800/30 bg-emerald-50 p-4 text-sm text-emerald-900"><CheckCircle2 className="h-5 w-5 shrink-0" /> {String(saved)}</div>
  );
}

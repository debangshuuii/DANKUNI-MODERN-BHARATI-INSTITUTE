"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Trash2 } from "lucide-react";

/** Two-step destructive button: first click arms it, second click submits the enclosing form. */
export function ConfirmButton({ label = "Delete" }: { label?: string }) {
  const [armed, setArmed] = useState(false);
  const { pending } = useFormStatus();
  if (!armed) {
    return (
      <button type="button" onClick={() => setArmed(true)} className="inline-flex items-center gap-2 border border-red-800/30 px-4 py-2 text-sm font-semibold text-red-800 hover:bg-red-50">
        <Trash2 className="h-4 w-4" /> {label}
      </button>
    );
  }
  return (
    <span className="inline-flex items-center gap-2">
      <button type="submit" disabled={pending} className="inline-flex items-center gap-2 bg-red-800 px-4 py-2 text-sm font-semibold text-white hover:bg-red-900">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />} Confirm {label.toLowerCase()}
      </button>
      <button type="button" onClick={() => setArmed(false)} className="px-3 py-2 text-sm text-ink-mute hover:text-ink">Cancel</button>
    </span>
  );
}

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
      {pending && <Loader2 className="h-4 w-4 animate-spin" />} {children}
    </button>
  );
}

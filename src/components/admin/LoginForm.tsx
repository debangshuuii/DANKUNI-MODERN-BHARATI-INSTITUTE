"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, LogIn } from "lucide-react";
import { createBrowserSupabase } from "@/lib/supabase/browser";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const sb = createBrowserSupabase();
    if (!sb) return setError("Authentication is not configured.");
    setBusy(true);
    const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) return setError("Incorrect email or password.");
    router.replace("/admin");
    router.refresh();
  };

  const reset = async () => {
    setError(null);
    const sb = createBrowserSupabase();
    if (!sb || !email) return setError("Enter your email address first.");
    await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/admin/login` });
    setResetSent(true);
  };

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="email" className="field-label">Email</label>
        <input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
      </div>
      <div>
        <label htmlFor="password" className="field-label">Password</label>
        <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="field" />
      </div>
      {error && <p role="alert" className="field-error">{error}</p>}
      {resetSent && <p role="status" className="text-sm text-emerald-800">If an account exists for that email, a reset link has been sent.</p>}
      <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-60">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />} Sign in
      </button>
      <button type="button" onClick={reset} className="w-full text-center text-sm text-ink-mute hover:text-brand">Forgot password?</button>
    </form>
  );
}

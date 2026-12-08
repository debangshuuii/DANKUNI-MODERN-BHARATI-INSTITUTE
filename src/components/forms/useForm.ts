"use client";

import { useState } from "react";
import type { ZodTypeAny } from "zod";
import { fieldErrors } from "@/lib/validation";

/** Minimal controlled-form hook with zod validation and accessible error focus. */
export function useForm<T extends Record<string, any>>(initial: T, schema: ZodTypeAny) {
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = <K extends keyof T>(k: K, v: T[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k as string]) setErrors((e) => { const n = { ...e }; delete n[k as string]; return n; });
  };
  const bind = (k: keyof T & string) => ({
    name: k,
    value: String(values[k] ?? ""),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(k, e.target.value as T[typeof k]),
    error: errors[k],
  });
  const validate = () => {
    const r = schema.safeParse(values);
    if (r.success) { setErrors({}); return r.data; }
    const fe = fieldErrors(r.error);
    setErrors(fe);
    const first = Object.keys(fe)[0];
    if (first) setTimeout(() => document.getElementById(`f-${first.split(".").pop()}`)?.focus(), 0);
    return null;
  };
  return { values, set, bind, errors, setErrors, validate, reset: () => setValues(initial) };
}

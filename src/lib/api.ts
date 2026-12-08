import "server-only";
import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import type { ZodError } from "zod";
import { fieldErrors } from "./validation";

const buckets = new Map<string, { count: number; reset: number }>();

/** Simple in-memory rate limit per IP (per server instance). Use an edge store such as Upstash for multi-instance deployments. */
export function rateLimited(req: Request, key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const id = `${key}:${ip}`;
  const now = Date.now();
  const b = buckets.get(id);
  if (!b || b.reset < now) {
    buckets.set(id, { count: 1, reset: now + windowMs });
    return false;
  }
  b.count++;
  return b.count > limit;
}

export const reference = (prefix: string) =>
  `${prefix}-${new Date().getFullYear()}-${randomBytes(4).toString("base64").replace(/[^A-Z0-9]/gi, "").toUpperCase().padEnd(6, "X").slice(0, 6)}`;

export const ok = (message: string, ref?: string) => NextResponse.json({ ok: true, message, reference: ref });
export const notConfigured = () =>
  NextResponse.json(
    { ok: false, code: "not_configured", message: "The school’s online submission system has not been connected yet, so your details were not sent or stored." },
    { status: 503 },
  );
export const invalid = (err: ZodError) =>
  NextResponse.json({ ok: false, code: "validation", message: "Please correct the highlighted fields.", fieldErrors: fieldErrors(err) }, { status: 422 });
export const serverError = (msg = "Something went wrong on our side. Your details were not saved — please try again shortly.") =>
  NextResponse.json({ ok: false, code: "server", message: msg }, { status: 500 });
export const tooMany = () => NextResponse.json({ ok: false, code: "server", message: "Too many submissions from this connection. Please wait a few minutes and try again." }, { status: 429 });
/** Bots fill the hidden honeypot. Respond neutrally without storing anything or claiming success. */
export const rejected = () => NextResponse.json({ ok: false, code: "server", message: "Your submission could not be processed." }, { status: 400 });

import crypto from "node:crypto";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function decodeJwt(token: string) {
  if (!token) {
    return null;
  }

  try {
    const payload = token.split(".")[1];
    return JSON.parse(Buffer.from(payload, "base64").toString());
  } catch (_e) {
    return null;
  }
}

export function generateCodeVerifier(): string {
  return crypto.randomBytes(32).toString("base64url");
}

export function generateCodeChallenge(verifier: string): string {
  return crypto.createHash("sha256").update(verifier).digest("base64url");
}

export function iso(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function utcDateFromString(isoDate: string): Date {
  // Trim and quick exit for empty
  const s = isoDate?.trim();
  if (!s) return new Date(NaN);

  // Case 1: Strict YYYY-MM-DD
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) {
    const year = Number(m[1]);
    const month = Number(m[2]);
    const day = Number(m[3]);
    return new Date(Date.UTC(year, month - 1, day));
  }

  // Case 2: Full ISO strings (with or without timezone)
  // Ensure we interpret in UTC by appending 'Z' if timezone is missing
  // Examples handled: 2026-02-01T00:00:00, 2026-02-01T00:00:00Z, 2026-02-01T00:00:00+01:00
  const hasT = s.includes("T");
  const hasZone = /Z$|[+-]\d{2}:?\d{2}$/.test(s);
  const isoLike = hasT ? (hasZone ? s : `${s}Z`) : s;

  const d = new Date(isoLike);
  if (!Number.isNaN(d.getTime())) {
    // Normalize to UTC midnight for the parsed day
    return new Date(
      Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()),
    );
  }

  // Case 3: Fallback to Date.parse on the original string
  const parsed = Date.parse(s);
  if (!Number.isNaN(parsed)) {
    const dd = new Date(parsed);
    return new Date(
      Date.UTC(dd.getUTCFullYear(), dd.getUTCMonth(), dd.getUTCDate()),
    );
  }

  // Unrecognized format: return invalid Date
  return new Date(NaN);
}

export function formatLocalizedDate(dateStr: string, locale: string): string {
  const date = new Date(dateStr);

  const options: Intl.DateTimeFormatOptions = {
    weekday: "short",
    day: "2-digit",
    month: "long",
    year: "numeric",
  };

  let formatted = new Intl.DateTimeFormat(locale, options).format(date);

  if (locale.startsWith("en")) {
    formatted = formatted.replace(/^(\w+),/, "$1.");
  }

  if (locale.startsWith("de")) {
    formatted = formatted.replace(",", "");
  }

  return formatted;
}

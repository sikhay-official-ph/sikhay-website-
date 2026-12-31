/**
 * Client-side input sanitization, validation, and lightweight rate-limiting
 * helpers for SIKHAY's public forms.
 */

const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;

export const GOOGLE_SHEETS_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbxXSqHSC0X58JCuu68KFl7VGGF8DRXoktm1hUz6Zqqg02EIT7NCse49RmwxUMJt2NeAWQ/exec";

export function cleanText(value: string, maxLength: number): string {
  return value.replace(CONTROL_CHARS_RE, "").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function cleanMultilineText(value: string, maxLength: number): string {
  return value
    .replace(CONTROL_CHARS_RE, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

/**
 * Prevents spreadsheet formula injection (e.g. "=cmd|...") when values are
 * written to Google Sheets cells.
 */
export function sanitizeForSheet(value: string): string {
  if (!value) return "";
  return FORMULA_PREFIX_RE.test(value) ? `'${value}` : value;
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && EMAIL_RE.test(email);
}

/**
 * Validates optional profile links so only http:// or https:// URLs are kept.
 * Returns normalized string (or empty string if blank), or null if invalid.
 */
export function normalizeOptionalHttpUrl(raw: string): string | null {
  const cleaned = cleanText(raw, 300);
  if (!cleaned) return "";

  // Reject any explicit scheme other than http:// or https:// (e.g. javascript:, data:, ftp:)
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(cleaned) && !/^https?:\/\//i.test(cleaned)) {
    return null;
  }

  const candidate = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : `https://${cleaned}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    if (!parsed.hostname.includes(".")) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function pickAllowedOption(
  value: string,
  allowed: readonly string[],
  fallback: string
): string {
  return allowed.includes(value) ? value : fallback;
}

const RATE_LIMIT_PREFIX = "sikhay_rl_";

export function getCooldownRemainingMs(key: string, cooldownMs = 30_000): number {
  try {
    const raw = sessionStorage.getItem(`${RATE_LIMIT_PREFIX}${key}`);
    if (!raw) return 0;
    const last = Number(raw);
    if (!Number.isFinite(last)) return 0;
    return Math.max(0, cooldownMs - (Date.now() - last));
  } catch {
    return 0;
  }
}

export function recordSubmissionTimestamp(key: string): void {
  try {
    sessionStorage.setItem(`${RATE_LIMIT_PREFIX}${key}`, String(Date.now()));
  } catch {
    // Ignore storage unavailability
  }
}

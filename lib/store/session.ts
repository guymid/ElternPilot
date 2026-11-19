// DEMO login: any user name + any password is accepted. The name only selects which saved data folder
// (.data/users/<slug>/) is used. The password is never stored or checked. NOT real authentication.
import { AsyncLocalStorage } from "async_hooks";
import { createHash, createHmac, timingSafeEqual } from "crypto";

export const USER_COOKIE = "ep_user";
export const GUEST = "guest"; // used by scripts / API calls without a login cookie
export const ADMIN_COOKIE = "ep_admin";

const als = new AsyncLocalStorage<string>();

/** Normalised name: same name in different case/spacing → same user. */
export function normalizeName(name: string): string {
  return name.normalize("NFC").trim().replace(/\s+/g, " ").slice(0, 60);
}

/** File-system-safe folder name: readable part + short hash of the lower-cased name (avoids collisions like "Jürgen"/"Jurgen"). */
export function userSlug(name: string): string {
  const n = normalizeName(name).toLowerCase();
  const readable = n.normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "user";
  return `${readable}-${createHash("sha1").update(n).digest("hex").slice(0, 8)}`;
}

/** Run `fn` with a fixed user (used where work continues after the request, e.g. the streamed agent run). */
export function runAsUser<T>(name: string, fn: () => T): T {
  return als.run(name, fn);
}

/** The logged-in user's name (from the cookie), or null. */
export async function currentUserName(): Promise<string | null> {
  const fixed = als.getStore();
  if (fixed) return fixed;
  try {
    const { cookies } = await import("next/headers");
    const raw = (await cookies()).get(USER_COOKIE)?.value;
    return raw ? normalizeName(decodeURIComponent(raw)) || null : null;
  } catch {
    return null; // outside a request (scripts)
  }
}

// ADMIN AREA ("Admin area" in the user menu): one shared password, checked on the server. It comes only from
// ELTERNPILOT_ADMIN_PASSWORD in .env.local – there is no password in the code. Without the variable nobody
// can open the admin area.

const adminPassword = () => (process.env.ELTERNPILOT_ADMIN_PASSWORD ?? "").trim();
const sha256 = (s: string) => createHash("sha256").update(s).digest();

/** False when ELTERNPILOT_ADMIN_PASSWORD is missing or empty. */
export const adminConfigured = () => adminPassword().length > 0;

/** Compares in constant time (hashing first makes both sides the same length). */
export function checkAdminPassword(input: string): boolean {
  return adminConfigured() && timingSafeEqual(sha256(input), sha256(adminPassword()));
}

/**
 * The admin cookie's value: an HMAC keyed with the password. It cannot be made up without knowing the password,
 * and every admin session ends when the password is changed.
 */
export function adminToken(): string {
  return createHmac("sha256", adminPassword()).update("elternpilot-admin-v1").digest("hex");
}

/** True when this browser entered the admin password (and has not left the admin area or logged out since). */
export async function isAdmin(): Promise<boolean> {
  try {
    const { cookies } = await import("next/headers");
    const raw = (await cookies()).get(ADMIN_COOKIE)?.value;
    return adminConfigured() && !!raw && timingSafeEqual(sha256(raw), sha256(adminToken()));
  } catch {
    return false; // outside a request (scripts)
  }
}

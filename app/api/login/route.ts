import { cookies } from "next/headers";
import { ADMIN_COOKIE, currentUserName, isAdmin, normalizeName, USER_COOKIE } from "@/lib/store/session";
import { hasSavedData } from "@/lib/store/user";

// DEMO login – accepts ANY user name and ANY password. The password is not stored or checked; the name only
// selects the saved data folder. Anyone who types the same name sees the same data. Not real authentication.

/** Who is logged in (null → show the login screen), and whether the admin password was entered in this browser. */
export async function GET() {
  return Response.json({ user: await currentUserName(), admin: await isAdmin() });
}

/** Log in: { username, password } → session cookie (ends when the browser is closed). */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { username?: string; password?: string };
  const name = normalizeName(String(body.username ?? ""));
  if (!name) return Response.json({ error: "Please enter a user name." }, { status: 400 });
  const resumed = await hasSavedData(name);
  const jar = await cookies();
  jar.set(USER_COOKIE, encodeURIComponent(name), { httpOnly: true, sameSite: "lax", path: "/" });
  jar.delete(ADMIN_COOKIE); // a new login always starts as a normal user
  return Response.json({ user: name, resumed });
}

/** Log out (the saved data stays for the next login with the same name). */
export async function DELETE() {
  const jar = await cookies();
  jar.delete(USER_COOKIE);
  jar.delete(ADMIN_COOKIE);
  return Response.json({ user: null });
}

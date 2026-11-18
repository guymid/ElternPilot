import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminConfigured, adminToken, checkAdminPassword, currentUserName } from "@/lib/store/session";

// The admin area ("Admin area" in the user menu): one shared password (ELTERNPILOT_ADMIN_PASSWORD in .env.local) opens the "Under the hood" pages.
// The password is checked here, never in the browser.

/** Enter the admin area: { password } → admin cookie (ends when the browser is closed). */
export async function POST(req: Request) {
  if (!(await currentUserName())) return Response.json({ error: "Please log in first." }, { status: 401 });
  if (!adminConfigured()) return Response.json({ error: "No admin password is set. Add ELTERNPILOT_ADMIN_PASSWORD to .env.local and restart the server." }, { status: 503 });
  const body = (await req.json().catch(() => ({}))) as { password?: unknown };
  if (typeof body.password !== "string" || !checkAdminPassword(body.password)) {
    await new Promise((r) => setTimeout(r, 500)); // slows down guessing
    return Response.json({ error: "Wrong admin password." }, { status: 401 });
  }
  (await cookies()).set(ADMIN_COOKIE, adminToken(), { httpOnly: true, sameSite: "lax", path: "/" });
  return Response.json({ admin: true });
}

/** Leave the admin area. */
export async function DELETE() {
  (await cookies()).delete(ADMIN_COOKIE);
  return Response.json({ admin: false });
}

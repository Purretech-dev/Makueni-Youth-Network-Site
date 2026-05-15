import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { signValue, verifySignedValue } from "./security";

const sessionCookie = "makueni_admin";

export async function createSession(userId: number) {
  const cookieStore = await cookies();
  cookieStore.set(sessionCookie, signValue(String(userId)), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookie);
}

export async function getAdminId() {
  const cookieStore = await cookies();
  const value = verifySignedValue(cookieStore.get(sessionCookie)?.value);
  return value ? Number(value) : null;
}

export async function requireAdmin() {
  const adminId = await getAdminId();
  if (!adminId) redirect("/admin/login");
  return adminId;
}

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { createSession, getAdminId } from "@/lib/session";
import { verifyPassword } from "@/lib/security";
import { loginSchema } from "@/lib/validation";

type AdminUser = {
  id: number;
  password_hash: string;
};

async function loginAction(formData: FormData) {
  "use server";

  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const [rows] = await db.query(
    "SELECT id, password_hash FROM admin_users WHERE email = :email LIMIT 1",
    { email: parsed.data.email.toLowerCase() }
  );
  const user = (rows as AdminUser[])[0];

  if (!user || !verifyPassword(parsed.data.password, user.password_hash)) {
    return;
  }

  await createSession(user.id);
  redirect("/admin");
}

export default async function AdminLoginPage() {
  const adminId = await getAdminId();
  if (adminId) redirect("/admin");

  return (
    <main className="admin-shell">
      <div className="card" style={{ maxWidth: 480, margin: "40px auto" }}>
        <p className="eyebrow">Admin</p>
        <h1>Sign in</h1>
        <form className="form" action={loginAction}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" required />
          </div>
          <button className="button" type="submit">
            Sign In
          </button>
        </form>
      </div>
    </main>
  );
}

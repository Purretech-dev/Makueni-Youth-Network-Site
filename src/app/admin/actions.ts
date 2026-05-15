"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { clearSession, requireAdmin } from "@/lib/session";
import { postSchema, slugify } from "@/lib/validation";

export async function logoutAction() {
  await clearSession();
  redirect("/admin/login");
}

export async function createPostAction(formData: FormData) {
  await requireAdmin();

  const parsed = postSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const slug = `${slugify(parsed.data.title)}-${Date.now().toString(36)}`;
  const publishedAt = parsed.data.publishedAt ? new Date(parsed.data.publishedAt) : new Date();

  await db.execute(
    `INSERT INTO posts (title, slug, excerpt, content, category, published_at)
     VALUES (:title, :slug, :excerpt, :content, :category, :publishedAt)`,
    {
      title: parsed.data.title,
      slug,
      excerpt: parsed.data.excerpt,
      content: parsed.data.content,
      category: parsed.data.category,
      publishedAt
    }
  );

  redirect("/admin");
}

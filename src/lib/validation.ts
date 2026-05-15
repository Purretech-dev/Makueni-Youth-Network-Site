import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(190),
  phone: z.string().trim().max(40).optional(),
  topic: z.enum(["partnership", "programs", "volunteer", "donation", "media", "other"]),
  message: z.string().trim().min(10).max(2000),
  website: z.string().max(0).optional()
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(190),
  password: z.string().min(8).max(200)
});

export const postSchema = z.object({
  title: z.string().trim().min(4).max(180),
  excerpt: z.string().trim().min(20).max(500),
  content: z.string().trim().min(50).max(20000),
  category: z.enum(["news", "event"]),
  publishedAt: z.string().trim().optional()
});

export function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 200);
}

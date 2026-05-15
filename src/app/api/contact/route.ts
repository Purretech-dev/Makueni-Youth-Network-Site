import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashIp } from "@/lib/security";
import { contactSchema } from "@/lib/validation";

const attempts = new Map<string, number>();

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid request" }, { status: 400 });
  }

  if (parsed.data.website) {
    return NextResponse.json({ message: "Accepted" });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local";
  const key = hashIp(ip) ?? "anonymous";
  const count = attempts.get(key) ?? 0;

  if (count >= 5) {
    return NextResponse.json({ message: "Too many messages" }, { status: 429 });
  }

  attempts.set(key, count + 1);

  await db.execute(
    `INSERT INTO contact_messages (full_name, email, phone, topic, message, ip_hash)
     VALUES (:fullName, :email, :phone, :topic, :message, :ipHash)`,
    {
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      topic: parsed.data.topic,
      message: parsed.data.message,
      ipHash: key
    }
  );

  return NextResponse.json({ message: "Message sent" });
}

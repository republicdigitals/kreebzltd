import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INTERESTS = new Set(["buying", "leasing", "investing", "everything"]);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const interest = INTERESTS.has(body?.interest) ? body.interest : "everything";
    // honeypot — bots fill hidden fields
    if (body?.website) return NextResponse.json({ ok: true });
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }
    await prisma.listingAlert.upsert({
      where: { email_interest: { email, interest } },
      update: { active: true },
      create: { email, interest },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Listing alert signup failed:", error);
    return NextResponse.json({ error: "Something went wrong — try again." }, { status: 500 });
  }
}

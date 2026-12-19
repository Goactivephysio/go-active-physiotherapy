import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { connectDB, hasDb } from "@/lib/db";
import { ContactEnquiry } from "@/lib/models";
import { sendEnquiryEmail } from "@/lib/mail";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";

const Body = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(200),
  phone: z.string().trim().max(40).regex(/^[0-9+()\-.\s]*$/, "Invalid phone number").optional().default(""),
  service: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  consent: z.literal(true, { message: "Please accept the privacy notice" }),
  website: z.string().max(0).optional(), // honeypot
  startedAt: z.number().optional(),
  turnstileToken: z.string().max(2048).optional(),
});

export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  if (!rateLimit(`enq:${ip}`, 5, 10 * 60_000)) return NextResponse.json({ error: "Too many submissions. Please call us instead." }, { status: 429 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid submission" }, { status: 400 });
  const d = parsed.data;
  // Bots: filled honeypot or submitted in under 2 seconds — pretend success.
  if (d.website || (d.startedAt && Date.now() - d.startedAt < 2000)) return NextResponse.json({ ok: true });

  if (!(await verifyTurnstile(d.turnstileToken, ip))) return NextResponse.json({ error: "Verification failed. Please try again." }, { status: 400 });

  const record = { name: d.name, email: d.email, phone: d.phone, service: d.service, message: d.message };
  let stored = false, mailed = false;
  if (hasDb()) {
    try { await connectDB(); await ContactEnquiry.create({ ...record, ip }); stored = true; } catch (e) { console.error("[enquiry] db", (e as Error).message); }
  }
  try { mailed = await sendEnquiryEmail(record); } catch (e) { console.error("[enquiry] mail", (e as Error).message); }
  if (!stored && !mailed) return NextResponse.json({ error: "We couldn't send your message right now. Please call (289) 633-1222." }, { status: 503 });
  return NextResponse.json({ ok: true });
}

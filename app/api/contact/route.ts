import { NextResponse } from "next/server"
import { profile } from "@/lib/data"

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: unknown
      email?: unknown
      message?: unknown
      website?: unknown
    }

    // Honeypot anti-spam trap
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, mode: "live" })
    }

    const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : ""
    const email =
      typeof body.email === "string" ? body.email.trim().slice(0, 160) : ""
    const message =
      typeof body.message === "string" ? body.message.trim().slice(0, 2000) : ""

    if (!name || !email || !message || !email.includes("@")) {
      return NextResponse.json(
        { error: "Lengkapi nama, email valid, dan pesan terlebih dahulu." },
        { status: 400 }
      )
    }

    let delivered = false

    // 1. Optional Supabase persistence
    const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "")
    const sbKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (sbUrl && sbKey) {
      try {
        const res = await fetch(`${sbUrl}/rest/v1/contact_messages`, {
          method: "POST",
          headers: {
            apikey: sbKey,
            Authorization: `Bearer ${sbKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        })
        if (res.ok) delivered = true
      } catch {
        // Continue to next channel
      }
    }

    // 2. Optional Resend email delivery
    const resendKey = process.env.RESEND_API_KEY
    const toEmail = process.env.CONTACT_TO_EMAIL || profile.email
    if (resendKey) {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: [toEmail],
            reply_to: email,
            subject: `Pesan Portofolio — ${name}`,
            text: `Nama: ${name}\nEmail: ${email}\n\n${message}`,
          }),
        })
        if (res.ok) delivered = true
      } catch {
        // Continue to fallback
      }
    }

    if (delivered) {
      return NextResponse.json({ ok: true, mode: "live" })
    }

    // Graceful fallback so the UI opens a pre-filled email draft when no backend env is set
    return NextResponse.json({ ok: true, mode: "mailto" })
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    )
  }
}

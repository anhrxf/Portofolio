import { NextResponse } from "next/server"

const AVATAR_COLORS = ["#2563EB", "#4F46E5", "#0891B2", "#059669", "#7C3AED"]

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "")
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  return { url, key }
}

function formatDateId(iso?: string) {
  try {
    return new Date(iso || Date.now()).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  } catch {
    return "Baru saja"
  }
}

export async function GET() {
  const cfg = getSupabaseConfig()
  if (!cfg) {
    return NextResponse.json({ mode: "local", entries: [] })
  }

  try {
    const res = await fetch(
      `${cfg.url}/rest/v1/guestbook_entries?select=id,name,message,color,created_at&order=created_at.desc&limit=50`,
      {
        headers: {
          apikey: cfg.key,
          Authorization: `Bearer ${cfg.key}`,
        },
        cache: "no-store",
      }
    )

    if (!res.ok) {
      return NextResponse.json({ mode: "local", entries: [] })
    }

    const rows = (await res.json()) as Array<{
      id: string
      name: string
      message: string
      color: string
      created_at: string
    }>

    return NextResponse.json({
      mode: "live",
      entries: rows.map((row) => ({
        id: row.id,
        name: row.name,
        message: row.message,
        color: row.color || AVATAR_COLORS[0],
        createdAt: formatDateId(row.created_at),
      })),
    })
  } catch {
    return NextResponse.json({ mode: "local", entries: [] })
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: unknown
      message?: unknown
      website?: unknown
    }

    // Honeypot anti-spam field — bots fill it, humans never see it
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, mode: "spam-dropped" })
    }

    const name = typeof body.name === "string" ? body.name.trim().slice(0, 40) : ""
    const message =
      typeof body.message === "string" ? body.message.trim().slice(0, 240) : ""

    if (!name || !message) {
      return NextResponse.json(
        { error: "Nama dan pesan wajib diisi." },
        { status: 400 }
      )
    }

    const color = AVATAR_COLORS[name.length % AVATAR_COLORS.length]
    const cfg = getSupabaseConfig()

    if (!cfg) {
      return NextResponse.json({
        mode: "local",
        entry: {
          id: `${Date.now()}`,
          name,
          message,
          color,
          createdAt: formatDateId(),
        },
      })
    }

    const res = await fetch(`${cfg.url}/rest/v1/guestbook_entries`, {
      method: "POST",
      headers: {
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({ name, message, color }),
    })

    if (!res.ok) {
      return NextResponse.json({
        mode: "local",
        entry: {
          id: `${Date.now()}`,
          name,
          message,
          color,
          createdAt: formatDateId(),
        },
      })
    }

    const [created] = (await res.json()) as Array<{
      id: string
      name: string
      message: string
      color: string
      created_at: string
    }>

    return NextResponse.json({
      mode: "live",
      entry: {
        id: created.id,
        name: created.name,
        message: created.message,
        color: created.color || color,
        createdAt: formatDateId(created.created_at),
      },
    })
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    )
  }
}

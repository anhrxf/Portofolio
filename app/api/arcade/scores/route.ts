import { NextResponse } from "next/server"

const MAX_VALID_SCORE = 99999

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "")
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  return { url, key }
}

function formatDateShort(iso?: string) {
  try {
    return new Date(iso || Date.now()).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
    })
  } catch {
    return "-"
  }
}

export async function GET() {
  const cfg = getSupabaseConfig()
  if (!cfg) {
    return NextResponse.json({ mode: "local", scores: [] })
  }

  try {
    const res = await fetch(
      `${cfg.url}/rest/v1/arcade_scores?select=id,player_name,score,created_at&order=score.desc,created_at.asc&limit=10`,
      {
        headers: {
          apikey: cfg.key,
          Authorization: `Bearer ${cfg.key}`,
        },
        cache: "no-store",
      }
    )

    if (!res.ok) {
      return NextResponse.json({ mode: "local", scores: [] })
    }

    const rows = (await res.json()) as Array<{
      id: string
      player_name: string
      score: number
      created_at: string
    }>

    return NextResponse.json({
      mode: "live",
      scores: rows.map((row) => ({
        id: row.id,
        playerName: row.player_name,
        score: row.score,
        createdAt: formatDateShort(row.created_at),
      })),
    })
  } catch {
    return NextResponse.json({ mode: "local", scores: [] })
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      playerName?: unknown
      score?: unknown
      website?: unknown
    }

    // Honeypot anti-spam trap
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, mode: "spam-dropped" })
    }

    const playerName =
      typeof body.playerName === "string"
        ? body.playerName.trim().slice(0, 20)
        : ""
    const rawScore = Number(body.score)
    const score = Number.isFinite(rawScore) ? Math.floor(rawScore) : -1

    if (!playerName || score < 1 || score > MAX_VALID_SCORE) {
      return NextResponse.json(
        { error: "Nama (1–20 karakter) dan skor valid wajib diisi." },
        { status: 400 }
      )
    }

    const cfg = getSupabaseConfig()
    if (!cfg) {
      return NextResponse.json({
        mode: "local",
        entry: {
          id: `${Date.now()}`,
          playerName,
          score,
          createdAt: formatDateShort(),
        },
      })
    }

    const res = await fetch(`${cfg.url}/rest/v1/arcade_scores`, {
      method: "POST",
      headers: {
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({ player_name: playerName, score }),
    })

    if (!res.ok) {
      return NextResponse.json({
        mode: "local",
        entry: {
          id: `${Date.now()}`,
          playerName,
          score,
          createdAt: formatDateShort(),
        },
      })
    }

    const [created] = (await res.json()) as Array<{
      id: string
      player_name: string
      score: number
      created_at: string
    }>

    return NextResponse.json({
      mode: "live",
      entry: {
        id: created.id,
        playerName: created.player_name,
        score: created.score,
        createdAt: formatDateShort(created.created_at),
      },
    })
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    )
  }
}

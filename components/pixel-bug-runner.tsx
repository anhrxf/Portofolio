"use client"

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react"
import Link from "next/link"
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Gamepad2,
  Globe,
  Moon,
  RotateCw,
  Send,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react"
import { useLanguage } from "@/lib/i18n"

type ScoreEntry = {
  id: string
  playerName: string
  score: number
  createdAt: string
}

type GamePhase = "idle" | "playing" | "gameover"

type Obstacle = {
  x: number
  y: number
  w: number
  h: number
  kind: "bug" | "err404" | "drone"
  phase: number
}

type StarItem = {
  x: number
  y: number
  collected: boolean
}

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
  size: number
}

type FloatText = {
  x: number
  y: number
  text: string
  life: number
  color: string
}

const LOGICAL_W = 860
const LOGICAL_H = 300
const GROUND_Y = 248
const BEST_KEY = "anhar-arcade-best-v1"
const LOCAL_SCORES_KEY = "anhar-arcade-scores-v1"

// Crisp pixel sprite helper (each char draws one pixel block)
const MASCOT_FRAMES = {
  run1: [
    "...WWWWWW...",
    "..WWWWWWWW..",
    ".WWWWWWWWWW.",
    ".WWDDWWDDWW.",
    ".WWDDWWDDWW.",
    ".WWPPWWPPWW.",
    ".WWWWDDWWWW.",
    ".WWWWWWWWWW.",
    "..WW.WW.WW..",
    "..WW....WW..",
  ],
  run2: [
    "...WWWWWW...",
    "..WWWWWWWW..",
    ".WWWWWWWWWW.",
    ".WWDDWWDDWW.",
    ".WWDDWWDDWW.",
    ".WWPPWWPPWW.",
    ".WWWWDDWWWW.",
    ".WWWWWWWWWW.",
    "..WWW..WWW..",
    "....W..W....",
  ],
  duck: [
    "............",
    "............",
    "..WWWWWWWW..",
    ".WWWWWWWWWW.",
    ".WWDDWWDDWW.",
    ".WWPPWWPPWW.",
    ".WWWWDDWWWW.",
    ".WWWWWWWWWW.",
    ".WW.WWWW.WW.",
    "............",
  ],
  dead: [
    "...WWWWWW...",
    "..WWWWWWWW..",
    ".WWWWWWWWWW.",
    ".WDWDWWDWDW.",
    "..WDDWWDDW..",
    ".WWPPWWPPWW.",
    ".WWWWDDWWWW.",
    ".WWWDDDDWWW.",
    "..WW.WW.WW..",
    "..WW....WW..",
  ],
}

const BUG_SPRITE_1 = [
  "..R..RR..R..",
  "...RRRRRR...",
  "..RRRRRRRR..",
  ".RRWWWRWWWR.",
  ".RRRRRRRRRR.",
  "RR.RRRRRR.RR",
  "R..R.RR.R..R",
]

const BUG_SPRITE_2 = [
  "..R..RR..R..",
  "...RRRRRR...",
  "..RRRRRRRR..",
  ".RRWWWRWWWR.",
  ".RRRRRRRRRR.",
  ".R.RRRRRR.R.",
  "..R..RR..R..",
]

function drawSprite(
  ctx: CanvasRenderingContext2D,
  grid: string[],
  x: number,
  y: number,
  pixelSize: number,
  palette: Record<string, string>
) {
  for (let row = 0; row < grid.length; row++) {
    const line = grid[row]
    for (let col = 0; col < line.length; col++) {
      const ch = line[col]
      if (ch === ".") continue
      const color = palette[ch]
      if (!color) continue
      ctx.fillStyle = color
      ctx.fillRect(
        Math.round(x + col * pixelSize),
        Math.round(y + row * pixelSize),
        pixelSize,
        pixelSize
      )
    }
  }
}

export function PixelBugRunner() {
  const { lang, toggleLang } = useLanguage()
  const isEn = lang === "en"

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const rafRef = useRef<number>(0)

  const [phase, setPhase] = useState<GamePhase>("idle")
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [muted, setMuted] = useState(false)
  const [dayMode, setDayMode] = useState(false)

  // Leaderboard state
  const [scoresMode, setScoresMode] = useState<"live" | "local">("local")
  const [scores, setScores] = useState<ScoreEntry[]>([])
  const [playerName, setPlayerName] = useState("")
  const [trap, setTrap] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [submittedScore, setSubmittedScore] = useState<number | null>(null)
  const [submitMsg, setSubmitMsg] = useState("")

  // Mutable simulation state inside ref for buttery 60fps loop
  const gameRef = useRef({
    phase: "idle" as GamePhase,
    score: 0,
    speed: 320,
    time: 0,
    lastTs: 0,
    groundOffset: 0,
    spawnTimer: 1.0,
    starTimer: 2.3,
    milestone: 100,
    shake: 0,
    dayMode: false,
    muted: false,
    ducking: false,
    player: {
      x: 84,
      y: GROUND_Y - 40,
      vy: 0,
      w: 44,
      h: 40,
      onGround: true,
      jumpHold: false,
      squash: 1,
    },
    obstacles: [] as Obstacle[],
    stars: [] as StarItem[],
    particles: [] as Particle[],
    floats: [] as FloatText[],
  })

  useEffect(() => {
    gameRef.current.dayMode = dayMode
  }, [dayMode])

  useEffect(() => {
    gameRef.current.muted = muted
  }, [muted])

  // Load personal best & leaderboard on mount
  useEffect(() => {
    try {
      const savedBest = Number(window.localStorage.getItem(BEST_KEY) || "0")
      if (Number.isFinite(savedBest) && savedBest > 0) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBestScore(savedBest)
      }
      const savedScores = JSON.parse(
        window.localStorage.getItem(LOCAL_SCORES_KEY) || "[]"
      ) as ScoreEntry[]
      if (Array.isArray(savedScores)) setScores(savedScores.slice(0, 10))
    } catch {
      // Ignore storage errors
    }

    let cancelled = false
    fetch("/api/arcade/scores")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: { mode?: "live" | "local"; scores?: ScoreEntry[] } | null
        ) => {
          if (cancelled || !data) return
          if (data.mode === "live" && Array.isArray(data.scores)) {
            setScoresMode("live")
            setScores(data.scores)
          }
        }
      )
      .catch(() => {
        // Graceful local fallback
      })
    return () => {
      cancelled = true
    }
  }, [])

  const playTone = useCallback(
    (
      freq: number,
      endFreq: number,
      duration: number,
      type: OscillatorType = "square",
      gainVal = 0.045
    ) => {
      if (gameRef.current.muted) return
      try {
        if (!audioCtxRef.current) {
          const AC =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext })
              .webkitAudioContext
          if (!AC) return
          audioCtxRef.current = new AC()
        }
        const ctx = audioCtxRef.current
        if (ctx.state === "suspended") ctx.resume().catch(() => {})
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = type
        osc.frequency.setValueAtTime(freq, ctx.currentTime)
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(40, endFreq),
          ctx.currentTime + duration
        )
        gain.gain.setValueAtTime(gainVal, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + duration)
      } catch {
        // Ignore audio errors
      }
    },
    []
  )

  const spawnDust = (x: number, y: number, count: number, color: string) => {
    const g = gameRef.current
    for (let i = 0; i < count; i++) {
      g.particles.push({
        x,
        y,
        vx: -40 - Math.random() * 110,
        vy: -20 - Math.random() * 90,
        life: 0.3 + Math.random() * 0.25,
        color,
        size: 3 + Math.floor(Math.random() * 3),
      })
    }
  }

  const startGame = useCallback(() => {
    const g = gameRef.current
    g.phase = "playing"
    g.score = 0
    g.speed = 325
    g.time = 0
    g.lastTs = 0
    g.spawnTimer = 0.85
    g.starTimer = 1.9
    g.milestone = 100
    g.shake = 0
    g.ducking = false
    g.obstacles = []
    g.stars = []
    g.particles = []
    g.floats = []
    g.player = {
      x: 84,
      y: GROUND_Y - 40,
      vy: 0,
      w: 44,
      h: 40,
      onGround: true,
      jumpHold: false,
      squash: 1,
    }
    setScore(0)
    setSubmittedScore(null)
    setSubmitMsg("")
    setPhase("playing")
    playTone(340, 580, 0.09, "square", 0.04)
  }, [playTone])

  const triggerJump = useCallback(() => {
    const g = gameRef.current
    if (g.phase !== "playing") {
      startGame()
      return
    }
    if (g.player.onGround) {
      g.player.vy = -590
      g.player.onGround = false
      g.player.jumpHold = true
      g.player.squash = 1.22
      spawnDust(g.player.x + 16, GROUND_Y - 2, 6, g.dayMode ? "#CBD5E1" : "#60A5FA")
      playTone(300, 620, 0.11, "square", 0.042)
    }
  }, [playTone, startGame])

  const releaseJump = useCallback(() => {
    gameRef.current.player.jumpHold = false
  }, [])

  const setDuck = useCallback((active: boolean) => {
    const g = gameRef.current
    g.ducking = active
    if (active && !g.player.onGround && g.player.vy < 460) {
      g.player.vy = 460
    }
  }, [])

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
      ) {
        return
      }
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault()
        if (!e.repeat) triggerJump()
      } else if (e.code === "ArrowDown" || e.code === "KeyS") {
        e.preventDefault()
        setDuck(true)
      } else if (e.code === "Enter" && gameRef.current.phase !== "playing") {
        e.preventDefault()
        startGame()
      }
    }

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        releaseJump()
      } else if (e.code === "ArrowDown" || e.code === "KeyS") {
        setDuck(false)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("keyup", onKeyUp)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("keyup", onKeyUp)
    }
  }, [releaseJump, setDuck, startGame, triggerJump])

  // Main 60fps pixel canvas render & update loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const drawFrame = (ts: number) => {
      const g = gameRef.current
      if (!g.lastTs) g.lastTs = ts
      const dt = Math.min(0.05, Math.max(0.001, (ts - g.lastTs) / 1000))
      g.lastTs = ts
      g.time += dt

      // Update game physics when playing
      if (g.phase === "playing") {
        g.speed = Math.min(680, g.speed + dt * 11)
        g.groundOffset = (g.groundOffset + g.speed * dt) % 48
        g.score += dt * (g.speed / 28)
        const roundedScore = Math.floor(g.score)

        if (roundedScore >= g.milestone) {
          g.milestone += 100
          playTone(660, 990, 0.14, "square", 0.04)
          g.floats.push({
            x: g.player.x + 24,
            y: g.player.y - 16,
            text: `${roundedScore}!`,
            life: 0.75,
            color: "#38BDF8",
          })
        }

        setScore((prev) => (prev === roundedScore ? prev : roundedScore))

        // Player physics (variable jump height + fast drop)
        const gravity = g.player.jumpHold && g.player.vy < 0 ? 1320 : 1920
        const targetH = g.ducking && g.player.onGround ? 28 : 40
        g.player.h = targetH

        g.player.vy += gravity * dt
        g.player.y += g.player.vy * dt
        g.player.squash += (1 - g.player.squash) * Math.min(1, dt * 12)

        const floorY = GROUND_Y - g.player.h
        if (g.player.y >= floorY) {
          if (!g.player.onGround) {
            g.player.squash = 0.84
            spawnDust(
              g.player.x + 20,
              GROUND_Y - 2,
              4,
              g.dayMode ? "#94A3B8" : "#93C5FD"
            )
          }
          g.player.y = floorY
          g.player.vy = 0
          g.player.onGround = true
        }

        // Spawn obstacles
        g.spawnTimer -= dt
        if (g.spawnTimer <= 0) {
          const canDrone = roundedScore >= 110
          const roll = Math.random()
          if (canDrone && roll > 0.68) {
            const high = Math.random() > 0.45
            g.obstacles.push({
              x: LOGICAL_W + 30,
              y: high ? GROUND_Y - 76 : GROUND_Y - 46,
              w: 44,
              h: 22,
              kind: "drone",
              phase: Math.random() * 6,
            })
          } else if (roll > 0.42) {
            g.obstacles.push({
              x: LOGICAL_W + 30,
              y: GROUND_Y - 48,
              w: 36,
              h: 48,
              kind: "err404",
              phase: 0,
            })
          } else {
            g.obstacles.push({
              x: LOGICAL_W + 30,
              y: GROUND_Y - 28,
              w: 46,
              h: 28,
              kind: "bug",
              phase: Math.random() * 6,
            })
          }
          const minGap = Math.max(0.72, 1.48 - g.speed / 780)
          g.spawnTimer = minGap + Math.random() * 0.68
        }

        // Spawn bonus stars
        g.starTimer -= dt
        if (g.starTimer <= 0) {
          g.stars.push({
            x: LOGICAL_W + 40,
            y: GROUND_Y - 62 - Math.random() * 58,
            collected: false,
          })
          g.starTimer = 2.8 + Math.random() * 2.4
        }

        // Move & check obstacle collisions (forgiving hitbox padding!)
        const px = g.player.x + 8
        const py = g.player.y + 6
        const pw = g.player.w - 16
        const ph = g.player.h - 10

        for (const ob of g.obstacles) {
          ob.x -= g.speed * dt
          ob.phase += dt * 10
          const ox = ob.x + 5
          const oy = ob.y + 4
          const ow = ob.w - 10
          const oh = ob.h - 6
          if (px < ox + ow && px + pw > ox && py < oy + oh && py + ph > oy) {
            g.phase = "gameover"
            g.shake = 10
            const finalScore = Math.floor(g.score)
            setScore(finalScore)
            setPhase("gameover")
            setBestScore((prev) => {
              const next = Math.max(prev, finalScore)
              try {
                window.localStorage.setItem(BEST_KEY, String(next))
              } catch {
                // Ignore storage errors
              }
              return next
            })
            spawnDust(g.player.x + 22, g.player.y + 18, 16, "#EF4444")
            playTone(220, 68, 0.24, "sawtooth", 0.06)
            break
          }
        }
        g.obstacles = g.obstacles.filter((ob) => ob.x + ob.w > -40)

        // Move & collect stars
        for (const st of g.stars) {
          st.x -= g.speed * dt
          if (
            !st.collected &&
            px < st.x + 20 &&
            px + pw > st.x - 4 &&
            py < st.y + 20 &&
            py + ph > st.y - 4
          ) {
            st.collected = true
            g.score += 25
            playTone(760, 1140, 0.1, "triangle", 0.065)
            spawnDust(st.x + 8, st.y + 8, 8, "#FBBF24")
            g.floats.push({
              x: st.x,
              y: st.y - 6,
              text: "+25",
              life: 0.65,
              color: "#FBBF24",
            })
          }
        }
        g.stars = g.stars.filter((st) => !st.collected && st.x > -30)
      }

      // Particles & floating popups always update smoothly
      for (const p of g.particles) {
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.vy += 320 * dt
        p.life -= dt
      }
      g.particles = g.particles.filter((p) => p.life > 0)

      for (const ft of g.floats) {
        ft.y -= 36 * dt
        ft.life -= dt
      }
      g.floats = g.floats.filter((ft) => ft.life > 0)

      if (g.shake > 0) g.shake = Math.max(0, g.shake - dt * 36)

      // ── Render Scene ──
      const isDay = g.dayMode
      ctx.save()
      if (g.shake > 0) {
        ctx.translate(
          (Math.random() - 0.5) * g.shake,
          (Math.random() - 0.5) * g.shake
        )
      }

      // Sky gradient (matches portfolio Night / Sunrise palette!)
      const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y)
      if (isDay) {
        sky.addColorStop(0, "#BAE6FD")
        sky.addColorStop(0.55, "#FEF3C7")
        sky.addColorStop(1, "#FAF7F2")
      } else {
        sky.addColorStop(0, "#050510")
        sky.addColorStop(0.6, "#0B1633")
        sky.addColorStop(1, "#10214B")
      }
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H)

      // Pixel moon / sun
      if (isDay) {
        ctx.fillStyle = "rgba(251, 191, 36, 0.25)"
        ctx.beginPath()
        ctx.arc(710, 68, 42, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = "#FCD34D"
        ctx.fillRect(688, 46, 44, 44)
        ctx.fillStyle = "#FEF9C3"
        ctx.fillRect(694, 52, 32, 32)
      } else {
        // Twinkling pixel stars
        ctx.fillStyle = "#DBEAFE"
        for (let i = 0; i < 16; i++) {
          const sx = (i * 97 + 31) % LOGICAL_W
          const sy = (i * 43 + 19) % 120
          const alpha = 0.35 + 0.6 * Math.abs(Math.sin(g.time * 1.8 + i))
          ctx.globalAlpha = alpha
          ctx.fillRect(sx, sy, i % 3 === 0 ? 3 : 2, i % 3 === 0 ? 3 : 2)
        }
        ctx.globalAlpha = 1
        // Pixel crescent moon
        ctx.fillStyle = "rgba(147, 197, 253, 0.16)"
        ctx.beginPath()
        ctx.arc(710, 68, 40, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = "#EFF6FF"
        ctx.fillRect(690, 48, 38, 38)
        ctx.fillStyle = "#081228"
        ctx.fillRect(704, 48, 24, 24)
      }

      // Distant parallax pixel mountain ridge
      ctx.fillStyle = isDay ? "#E2D9CA" : "#0D1A3D"
      const mOff = (g.groundOffset * 0.35) % 180
      for (let x = -180; x < LOGICAL_W + 180; x += 180) {
        const px = Math.round(x - mOff)
        ctx.fillRect(px + 20, GROUND_Y - 38, 120, 38)
        ctx.fillRect(px + 42, GROUND_Y - 62, 76, 24)
        ctx.fillRect(px + 64, GROUND_Y - 80, 32, 18)
      }

      // Ground bed
      ctx.fillStyle = isDay ? "#F4EFE6" : "#060B1A"
      ctx.fillRect(0, GROUND_Y, LOGICAL_W, LOGICAL_H - GROUND_Y)
      ctx.fillStyle = isDay ? "#334155" : "#3B82F6"
      ctx.fillRect(0, GROUND_Y, LOGICAL_W, 3)

      // Moving pixel ground pebbles
      ctx.fillStyle = isDay ? "#94A3B8" : "#1E3A8A"
      for (let x = -48; x < LOGICAL_W + 48; x += 48) {
        const gx = Math.round(x - g.groundOffset)
        ctx.fillRect(gx + 6, GROUND_Y + 11, 14, 3)
        ctx.fillRect(gx + 28, GROUND_Y + 22, 8, 3)
        ctx.fillRect(gx + 16, GROUND_Y + 34, 18, 2)
      }

      // Collectible golden pixel stars
      for (const st of g.stars) {
        const bob = Math.sin(g.time * 5 + st.x * 0.04) * 3
        ctx.fillStyle = "#F59E0B"
        ctx.fillRect(Math.round(st.x + 2), Math.round(st.y + 6 + bob), 14, 6)
        ctx.fillRect(Math.round(st.x + 6), Math.round(st.y + 2 + bob), 6, 14)
        ctx.fillStyle = "#FEF08A"
        ctx.fillRect(Math.round(st.x + 6), Math.round(st.y + 6 + bob), 6, 6)
      }

      // Obstacles
      for (const ob of g.obstacles) {
        if (ob.kind === "bug") {
          const sprite = Math.floor(ob.phase) % 2 === 0 ? BUG_SPRITE_1 : BUG_SPRITE_2
          drawSprite(ctx, sprite, ob.x, ob.y, 4, {
            R: "#EF4444",
            W: "#FFFFFF",
          })
        } else if (ob.kind === "err404") {
          // Pixel 404 monolith
          ctx.fillStyle = isDay ? "#0F172A" : "#4F46E5"
          ctx.fillRect(Math.round(ob.x), Math.round(ob.y), ob.w, ob.h)
          ctx.fillStyle = isDay ? "#F8FAFC" : "#C7D2FE"
          ctx.fillRect(Math.round(ob.x + 3), Math.round(ob.y + 3), ob.w - 6, 3)
          ctx.fillStyle = "#FFFFFF"
          ctx.font = "bold 11px ui-monospace, monospace"
          ctx.textAlign = "center"
          ctx.fillText("404", Math.round(ob.x + ob.w / 2), Math.round(ob.y + 29))
        } else {
          // Flying ERR glitch drone
          const flap = Math.sin(ob.phase) * 3
          ctx.fillStyle = "#F97316"
          ctx.fillRect(Math.round(ob.x + 4), Math.round(ob.y + 4), ob.w - 8, 14)
          ctx.fillStyle = "#FDBA74"
          ctx.fillRect(Math.round(ob.x), Math.round(ob.y + flap), 8, 6)
          ctx.fillRect(
            Math.round(ob.x + ob.w - 8),
            Math.round(ob.y - flap),
            8,
            6
          )
          ctx.fillStyle = "#0B1630"
          ctx.font = "bold 9px ui-monospace, monospace"
          ctx.textAlign = "center"
          ctx.fillText("ERR", Math.round(ob.x + ob.w / 2), Math.round(ob.y + 14))
        }
      }

      // Mascot player sprite
      const spriteGrid =
        g.phase === "gameover"
          ? MASCOT_FRAMES.dead
          : g.ducking && g.player.onGround
            ? MASCOT_FRAMES.duck
            : Math.floor(g.time * (8 + g.speed / 110)) % 2 === 0
              ? MASCOT_FRAMES.run1
              : MASCOT_FRAMES.run2

      const mascotPalette = isDay
        ? { W: "#0B1630", D: "#FFFFFF", P: "#3B82F6" }
        : { W: "#FFFFFF", D: "#0B1630", P: "#60A5FA" }

      ctx.save()
      const cx = g.player.x + g.player.w / 2
      const by = g.player.y + g.player.h
      ctx.translate(cx, by)
      ctx.scale(2 - g.player.squash, g.player.squash)
      drawSprite(ctx, spriteGrid, -24, -40, 4, mascotPalette)
      ctx.restore()

      // Particles
      for (const p of g.particles) {
        ctx.globalAlpha = Math.max(0, p.life * 2)
        ctx.fillStyle = p.color
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size)
      }
      ctx.globalAlpha = 1

      // Floating +25 / milestone popups
      ctx.font = "bold 14px ui-monospace, monospace"
      ctx.textAlign = "center"
      for (const ft of g.floats) {
        ctx.globalAlpha = Math.max(0, ft.life * 1.4)
        ctx.fillStyle = ft.color
        ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y))
      }
      ctx.globalAlpha = 1

      ctx.restore()
      rafRef.current = window.requestAnimationFrame(drawFrame)
    }

    rafRef.current = window.requestAnimationFrame(drawFrame)
    return () => window.cancelAnimationFrame(rafRef.current)
  }, [playTone])

  const handleSubmitScore = async (e: FormEvent) => {
    e.preventDefault()
    const clean = playerName.trim().slice(0, 20)
    if (!clean || score < 1) {
      setSubmitMsg(
        isEn ? "Enter your name first." : "Masukkan nama kamu dulu."
      )
      return
    }
    setSubmitting(true)
    setSubmitMsg("")

    try {
      const res = await fetch("/api/arcade/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerName: clean,
          score,
          website: trap,
        }),
      })
      const data = (await res.json().catch(() => null)) as {
        mode?: "live" | "local" | "spam-dropped"
        entry?: ScoreEntry
        error?: string
      } | null

      if (!res.ok) {
        setSubmitMsg(data?.error || (isEn ? "Failed to save." : "Gagal menyimpan."))
        return
      }

      if (data?.entry) {
        setSubmittedScore(score)
        if (data.mode === "live") {
          setScoresMode("live")
          setScores((prev) =>
            [...prev, data.entry!]
              .sort((a, b) => b.score - a.score)
              .slice(0, 10)
          )
          setSubmitMsg(
            isEn
              ? "Score submitted to global leaderboard!"
              : "Skor masuk leaderboard global!"
          )
        } else {
          setScores((prev) => {
            const next = [...prev, data.entry!]
              .sort((a, b) => b.score - a.score)
              .slice(0, 10)
            try {
              window.localStorage.setItem(LOCAL_SCORES_KEY, JSON.stringify(next))
            } catch {
              // Ignore storage errors
            }
            return next
          })
          setSubmitMsg(
            isEn
              ? "Saved locally (run arcade_scores SQL to go live)."
              : "Tersimpan lokal (jalankan SQL arcade_scores agar live)."
          )
        }
      }
    } catch {
      setSubmitMsg(isEn ? "Network error." : "Gagal terhubung ke server.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        dayMode
          ? "topo-light text-[#071127]"
          : "topo-dark text-[#F4F7FF]"
      }`}
    >
      {/* Top bar */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          dayMode
            ? "border-[#071127]/10 bg-[#FAF7F2]/85"
            : "border-white/10 bg-[#050510]/82"
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-5 py-3.5 sm:px-8">
          <Link
            href="/"
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
              dayMode
                ? "border-[#071127]/12 bg-[#FFFDF9] text-[#071127] hover:border-[#2563EB]"
                : "border-white/14 bg-white/[0.06] text-[#E2E8F0] hover:border-[#60A5FA]/50 hover:text-white"
            }`}
          >
            <ArrowLeft size={14} aria-hidden />
            <span>{isEn ? "Back to Portfolio" : "Kembali"}</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle language"
              className={`inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border px-3 font-mono text-[10px] font-bold uppercase ${
                dayMode
                  ? "border-[#071127]/12 bg-[#FFFDF9] text-[#334155]"
                  : "border-white/14 bg-white/[0.06] text-[#E2E8F0]"
              }`}
            >
              <Globe size={13} aria-hidden />
              <span>{lang.toUpperCase()}</span>
            </button>
            <button
              type="button"
              onClick={() => setDayMode((d) => !d)}
              aria-label={dayMode ? "Switch to dark theme" : "Switch to light theme"}
              className={`grid size-9 cursor-pointer place-items-center rounded-full border ${
                dayMode
                  ? "border-[#071127]/12 bg-[#FFFDF9] text-[#2563EB]"
                  : "border-white/14 bg-white/[0.06] text-[#93C5FD]"
              }`}
            >
              {dayMode ? <Moon size={15} aria-hidden /> : <Sun size={15} aria-hidden />}
            </button>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
              className={`grid size-9 cursor-pointer place-items-center rounded-full border ${
                dayMode
                  ? "border-[#071127]/12 bg-[#FFFDF9] text-[#334155]"
                  : "border-white/14 bg-white/[0.06] text-[#E2E8F0]"
              }`}
            >
              {muted ? <VolumeX size={15} aria-hidden /> : <Volume2 size={15} aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 md:py-14">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p
              className={`inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] ${
                dayMode ? "text-[#2563EB]" : "text-[#60A5FA]"
              }`}
            >
              <Gamepad2 size={14} aria-hidden />
              Arcade · Mini Game
            </p>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
              Pixel Bug{" "}
              <span
                className={`font-serif-i font-normal ${
                  dayMode ? "text-[#2563EB]" : "text-[#93C5FD]"
                }`}
              >
                Runner
              </span>
            </h1>
            <p
              className={`mt-2 max-w-xl text-sm leading-relaxed ${
                dayMode ? "text-[#475569]" : "text-[#9AA8C7]"
              }`}
            >
              {isEn
                ? "Help the mascot dodge bugs, 404 monoliths, and ERR drones while collecting golden stars (+25 pts)."
                : "Bantu maskot loncatin bug merah, blok 404, dan drone ERR sambil kumpulkan bintang emas (+25 poin)."}
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono">
            <div
              className={`rounded-2xl border px-4 py-2.5 text-center ${
                dayMode
                  ? "shadow-day-card-sm border-[#071127]/12 bg-[#FFFDF9]"
                  : "border-white/14 bg-[#0A1128]/80"
              }`}
            >
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                {isEn ? "Score" : "Skor"}
              </p>
              <p className="text-xl font-bold tabular-nums">
                {String(score).padStart(4, "0")}
              </p>
            </div>
            <div
              className={`rounded-2xl border px-4 py-2.5 text-center ${
                dayMode
                  ? "shadow-day-card-sm border-[#071127]/12 bg-[#FFFDF9]"
                  : "border-white/14 bg-[#0A1128]/80"
              }`}
            >
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                HI
              </p>
              <p
                className={`text-xl font-bold tabular-nums ${
                  dayMode ? "text-[#2563EB]" : "text-[#60A5FA]"
                }`}
              >
                {String(bestScore).padStart(4, "0")}
              </p>
            </div>
          </div>
        </div>

        {/* Game Canvas Stage */}
        <section
          className={`relative overflow-hidden rounded-3xl border p-2 sm:p-3 ${
            dayMode
              ? "shadow-day-card border-[#071127]/14 bg-[#FFFDF9]"
              : "glass-night border-[#9AB3FF]/22"
          }`}
        >
          <div className="relative overflow-hidden rounded-2xl">
            <canvas
              ref={canvasRef}
              width={LOGICAL_W}
              height={LOGICAL_H}
              onPointerDown={(e) => {
                e.preventDefault()
                triggerJump()
              }}
              onPointerUp={releaseJump}
              onPointerCancel={releaseJump}
              className="block h-auto w-full touch-none select-none [image-rendering:pixelated]"
            />

            {/* Idle / Game Over overlay */}
            {phase !== "playing" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#050510]/52 px-4 text-center backdrop-blur-[2px]">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#93C5FD]">
                  {phase === "idle"
                    ? isEn
                      ? "Ready?"
                      : "Siap Main?"
                    : isEn
                      ? "Game Over"
                      : "Nabrak Bug!"}
                </p>
                <p className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
                  {phase === "idle"
                    ? isEn
                      ? "Press Space or Tap to Start"
                      : "Tekan Spasi atau Tap untuk Mulai"
                    : `${isEn ? "Final Score" : "Skor Akhir"}: ${score}`}
                </p>
                <button
                  type="button"
                  onClick={startGame}
                  className="mt-4 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-6 py-2 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(37,99,235,0.45)] transition-transform hover:-translate-y-0.5"
                >
                  <RotateCw size={15} aria-hidden />
                  <span>
                    {phase === "idle"
                      ? isEn
                        ? "Start Game"
                        : "Mulai Game"
                      : isEn
                        ? "Play Again"
                        : "Main Lagi"}
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile touch controls + desktop key hints */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1">
            <p
              className={`hidden font-mono text-[11px] sm:block ${
                dayMode ? "text-[#475569]" : "text-[#94A3B8]"
              }`}
            >
              {isEn
                ? "Space / ↑ / W : Jump · ↓ / S : Duck / Fast Drop"
                : "Spasi / ↑ / W : Loncat · ↓ / S : Nunduk / Turun Cepat"}
            </p>
            <div className="flex w-full items-center justify-center gap-2 sm:hidden">
              <button
                type="button"
                onPointerDown={() => setDuck(true)}
                onPointerUp={() => setDuck(false)}
                onPointerLeave={() => setDuck(false)}
                onPointerCancel={() => setDuck(false)}
                className="inline-flex min-h-[44px] flex-1 touch-none items-center justify-center gap-1.5 rounded-xl border border-white/16 bg-[#0B1633] text-xs font-semibold text-white active:bg-[#2563EB]"
              >
                <ArrowDown size={15} aria-hidden /> {isEn ? "Duck" : "Nunduk"}
              </button>
              <button
                type="button"
                onPointerDown={triggerJump}
                onPointerUp={releaseJump}
                onPointerCancel={releaseJump}
                className="inline-flex min-h-[44px] flex-1 touch-none items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-xs font-semibold text-white active:scale-[0.98]"
              >
                <ArrowUp size={15} aria-hidden /> {isEn ? "Jump" : "Loncat"}
              </button>
            </div>
          </div>
        </section>

        {/* Submit score + Global Leaderboard */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Submit score card */}
          <section
            className={`rounded-3xl border p-6 sm:p-7 ${
              dayMode ? "glass-day" : "glass-night"
            }`}
          >
            <h2 className="font-display text-xl font-bold">
              {isEn ? "Save Your High Score" : "Kirim Skor ke Leaderboard"}
            </h2>
            <p
              className={`mt-1 text-xs leading-relaxed ${
                dayMode ? "text-[#475569]" : "text-[#9AA8C7]"
              }`}
            >
              {scoresMode === "live"
                ? isEn
                  ? "Connected live to Supabase global leaderboard."
                  : "Terhubung live ke leaderboard global Supabase."
                : isEn
                  ? "Local mode until arcade_scores SQL table is enabled."
                  : "Mode lokal sampai tabel SQL arcade_scores dijalankan."}
            </p>

            <form onSubmit={handleSubmitScore} className="mt-5 space-y-3">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                maxLength={20}
                placeholder={isEn ? "Your nickname (max 20)" : "Nama panggilanmu (maks 20)"}
                aria-label="Nama pemain"
                className={`min-h-[44px] w-full rounded-xl border px-3.5 text-sm focus:outline-none focus:ring-2 ${
                  dayMode
                    ? "border-[#071127]/15 bg-[#FAF7F2] text-[#071127] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                    : "border-white/14 bg-[#070D1E] text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:ring-[#3B82F6]/25"
                }`}
              />
              <button
                type="submit"
                disabled={submitting || phase !== "gameover" || score < 1 || submittedScore === score}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={14} aria-hidden />
                <span>
                  {submitting
                    ? isEn
                      ? "Saving..."
                      : "Menyimpan..."
                    : submittedScore === score
                      ? isEn
                        ? "Score Saved!"
                        : "Skor Tersimpan!"
                      : `${isEn ? "Submit Score" : "Simpan Skor"} (${score})`}
                </span>
              </button>
              {submitMsg && (
                <p
                  className={`text-xs font-medium ${
                    dayMode ? "text-[#2563EB]" : "text-[#93C5FD]"
                  }`}
                  role="status"
                >
                  {submitMsg}
                </p>
              )}
            </form>
          </section>

          {/* Top 10 Leaderboard */}
          <section
            className={`rounded-3xl border p-6 sm:p-7 ${
              dayMode ? "glass-day" : "glass-night"
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display inline-flex items-center gap-2 text-xl font-bold">
                <Trophy size={18} className="text-[#FBBF24]" aria-hidden />
                <span>{isEn ? "Top 10 Leaderboard" : "Papan Skor Top 10"}</span>
              </h2>
              <span
                className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                  scoresMode === "live"
                    ? "bg-[#10B981]/20 text-[#10B981]"
                    : "bg-[#64748B]/20 text-[#94A3B8]"
                }`}
              >
                {scoresMode === "live" ? "Live" : "Local"}
              </span>
            </div>

            {scores.length === 0 ? (
              <div
                className={`rounded-2xl border border-dashed px-6 py-10 text-center text-xs ${
                  dayMode
                    ? "border-[#071127]/14 bg-[#FAF7F2] text-[#64748B]"
                    : "border-white/14 bg-[#070D1E] text-[#94A3B8]"
                }`}
              >
                {isEn
                  ? "No scores yet — play a round and claim #1!"
                  : "Belum ada skor — main sekarang dan rebut peringkat #1!"}
              </div>
            ) : (
              <ol className="space-y-2">
                {scores.map((entry, idx) => (
                  <li
                    key={entry.id}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm ${
                      idx === 0
                        ? "border-[#FBBF24]/45 bg-[#FBBF24]/10"
                        : dayMode
                          ? "border-[#071127]/10 bg-[#FAF7F2]"
                          : "border-white/10 bg-[#070D1E]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="w-6 shrink-0 font-mono text-xs font-bold text-[#94A3B8]">
                        {idx === 0
                          ? "🥇"
                          : idx === 1
                            ? "🥈"
                            : idx === 2
                              ? "🥉"
                              : `#${idx + 1}`}
                      </span>
                      <span className="truncate font-semibold">
                        {entry.playerName}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3 font-mono">
                      <span className="text-[10px] text-[#64748B]">
                        {entry.createdAt}
                      </span>
                      <span
                        className={`min-w-[44px] text-right font-bold tabular-nums ${
                          dayMode ? "text-[#2563EB]" : "text-[#60A5FA]"
                        }`}
                      >
                        {entry.score}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

"use client"

import { useRouter } from "next/navigation"
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react"
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FolderKanban,
  Gamepad2,
  Mail,
  Moon,
  MoonStar,
  Search,
  Sparkles,
  Sun,
  Sunrise,
  User,
  Wrench,
  X,
} from "lucide-react"
import { profile, projects, type Project } from "@/lib/data"

/* ──────────────────────────────────────────────────────────────────────────
   SpotlightCard — sleek mouse-follow radial glow surface (Vercel/Linear feel)
   ────────────────────────────────────────────────────────────────────────── */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(59, 130, 246, 0.16)",
}: {
  children: ReactNode
  className?: string
  spotlightColor?: string
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false })

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`glass-sheen relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   CopyValueButton — crisp one-click copy with animated checkmark state
   ────────────────────────────────────────────────────────────────────────── */
export function CopyValueButton({
  value,
  label,
  copiedLabel = "Tersalin!",
  className = "",
}: {
  value: string
  label: string
  copiedLabel?: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("textarea")
      input.value = value
      input.style.position = "fixed"
      input.style.opacity = "0"
      document.body.appendChild(input)
      input.select()
      try {
        document.execCommand("copy")
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1800)
      } finally {
        document.body.removeChild(input)
      }
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`inline-flex cursor-pointer items-center gap-1.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${className}`}
    >
      {copied ? (
        <>
          <Check size={14} className="text-[#10B981]" aria-hidden />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy size={14} aria-hidden />
          <span>{label}</span>
        </>
      )}
    </button>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   BackToTopButton — floating circular button with live scroll progress ring
   ────────────────────────────────────────────────────────────────────────── */
export function BackToTopButton({
  isLightZone,
}: {
  isLightZone: boolean
}) {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.35,
  })
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = latest > 0.14
    setVisible((prev) => (prev === next ? prev : next))
  })

  const radius = 19
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = useTransform(smoothProgress, [0, 1], [circumference, 0])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Kembali ke atas halaman"
          title="Kembali ke atas"
          className={`fixed bottom-5 right-5 z-30 grid size-12 cursor-pointer place-items-center rounded-full shadow-[0_10px_28px_rgba(2,6,23,0.28)] backdrop-blur-md transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
            isLightZone
              ? "border border-[#071127]/14 bg-white/92 text-[#071127]"
              : "border border-[#9AB3FF]/25 bg-[#0A1024]/88 text-white"
          }`}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -rotate-90"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke={isLightZone ? "rgba(7,17,39,0.08)" : "rgba(255,255,255,0.12)"}
              strokeWidth="2.5"
            />
            <motion.circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              style={{ strokeDashoffset }}
            />
          </svg>
          <ArrowUp size={17} aria-hidden />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   CommandPalette — Ctrl+K / ⌘K quick navigation & action launcher
   ────────────────────────────────────────────────────────────────────────── */
type CommandItem = {
  id: string
  group: "Navigasi" | "Proyek" | "Aksi Cepat"
  label: string
  hint: string
  keywords: string
  icon: ReactNode
  action: () => void
}

export function CommandPalette({
  open,
  onClose,
  themeMode,
  onSetThemeMode,
  onOpenProject,
  onJumpSection,
}: {
  open: boolean
  onClose: () => void
  themeMode: "night-to-day" | "day-to-night" | "full-dark" | "full-light"
  onSetThemeMode: (
    mode: "night-to-day" | "day-to-night" | "full-dark" | "full-light"
  ) => void
  onOpenProject: (project: Project) => void
  onJumpSection?: (id: string) => void
}) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open, onClose])

  const jumpTo = (id: string) => {
    onClose()
    if (onJumpSection) {
      onJumpSection(id)
      return
    }
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  const copyQuick = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId(null), 1500)
    } catch {
      onClose()
    }
  }

  const commands = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-home",
        group: "Navigasi",
        label: "Beranda (Hero)",
        hint: "#beranda",
        keywords: "home hero awal",
        icon: <Sparkles size={15} aria-hidden />,
        action: () => jumpTo("beranda"),
      },
      {
        id: "nav-about",
        group: "Navigasi",
        label: "Tentang Saya",
        hint: "#tentang",
        keywords: "about profil anhar bio",
        icon: <User size={15} aria-hidden />,
        action: () => jumpTo("tentang"),
      },
      {
        id: "nav-skills",
        group: "Navigasi",
        label: "Perjalanan, Keahlian & Proses",
        hint: "#keahlian",
        keywords: "skills tools journey timeline workflow proses",
        icon: <Wrench size={15} aria-hidden />,
        action: () => jumpTo("keahlian"),
      },
      {
        id: "nav-projects",
        group: "Navigasi",
        label: "Karya & Proyek",
        hint: "#proyek",
        keywords: "projects portfolio karya",
        icon: <FolderKanban size={15} aria-hidden />,
        action: () => jumpTo("proyek"),
      },
      {
        id: "nav-contact",
        group: "Navigasi",
        label: "Kontak & Buku Tamu",
        hint: "#kontak",
        keywords: "contact email whatsapp guestbook buku tamu",
        icon: <Mail size={15} aria-hidden />,
        action: () => jumpTo("kontak"),
      },
      {
        id: "nav-arcade",
        group: "Navigasi",
        label: "Arcade: Pixel Bug Runner",
        hint: "/arcade",
        keywords: "game mini game arcade pixel dino runner bug main",
        icon: <Gamepad2 size={15} aria-hidden />,
        action: () => {
          onClose()
          router.push("/arcade")
        },
      },
    ]

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `proj-${project.id}`,
      group: "Proyek",
      label: project.shortTitle,
      hint: project.impactBadge,
      keywords: `${project.title} ${project.category} ${project.stack.join(" ")}`,
      icon: <FolderKanban size={15} aria-hidden />,
      action: () => {
        onClose()
        onOpenProject(project)
        const el = document.getElementById("proyek")
        if (el) el.scrollIntoView({ behavior: "smooth" })
      },
    }))

    const actionItems: CommandItem[] = [
      {
        id: "act-theme-night",
        group: "Aksi Cepat",
        label: "Tema: Malam → Siang (Default)",
        hint: themeMode === "night-to-day" ? "Aktif" : "Night→Day",
        keywords: "theme night dark light malam siang default",
        icon: <Moon size={15} aria-hidden />,
        action: () => {
          onSetThemeMode("night-to-day")
          onClose()
        },
      },
      {
        id: "act-theme-sunrise",
        group: "Aksi Cepat",
        label: "Tema: Siang (Sunrise) → Malam",
        hint: themeMode === "day-to-night" ? "Aktif" : "Day→Night",
        keywords: "theme sunrise morning light pagi siang terang",
        icon: <Sunrise size={15} aria-hidden />,
        action: () => {
          onSetThemeMode("day-to-night")
          onClose()
        },
      },
      {
        id: "act-theme-full-dark",
        group: "Aksi Cepat",
        label: "Tema: Gelap Penuh (Full Dark)",
        hint: themeMode === "full-dark" ? "Aktif" : "Full Dark",
        keywords: "theme full dark mode gelap penuh midnight",
        icon: <MoonStar size={15} aria-hidden />,
        action: () => {
          onSetThemeMode("full-dark")
          onClose()
        },
      },
      {
        id: "act-theme-full-light",
        group: "Aksi Cepat",
        label: "Tema: Terang Penuh (Full Light)",
        hint: themeMode === "full-light" ? "Aktif" : "Full Light",
        keywords: "theme full light mode terang penuh cerah putih",
        icon: <Sun size={15} aria-hidden />,
        action: () => {
          onSetThemeMode("full-light")
          onClose()
        },
      },
      {
        id: "act-copy-email",
        group: "Aksi Cepat",
        label: copiedId === "act-copy-email" ? "Email berhasil disalin!" : "Salin alamat email",
        hint: profile.email,
        keywords: "copy email salin kontak gmail",
        icon:
          copiedId === "act-copy-email" ? (
            <Check size={15} className="text-[#10B981]" aria-hidden />
          ) : (
            <Copy size={15} aria-hidden />
          ),
        action: () => copyQuick("act-copy-email", profile.email),
      },
      {
        id: "act-copy-wa",
        group: "Aksi Cepat",
        label: copiedId === "act-copy-wa" ? "Nomor WhatsApp disalin!" : "Salin nomor WhatsApp",
        hint: profile.phone,
        keywords: "copy whatsapp wa telepon nomor hp",
        icon:
          copiedId === "act-copy-wa" ? (
            <Check size={15} className="text-[#10B981]" aria-hidden />
          ) : (
            <Copy size={15} aria-hidden />
          ),
        action: () => copyQuick("act-copy-wa", profile.phone),
      },
    ]

    return [...navItems, ...projectItems, ...actionItems]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeMode, copiedId, router])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q)
    )
  }, [commands, query])

  const groups: CommandItem["group"][] = ["Navigasi", "Proyek", "Aksi Cepat"]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#050510]/70 px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette navigasi cepat"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#9AB3FF]/25 bg-[#0B1224] text-[#F4F7FF] shadow-[0_28px_80px_rgba(2,6,23,0.72)]"
          >
            {/* Search bar */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search size={17} className="shrink-0 text-[#60A5FA]" aria-hidden />
              <input
                ref={inputRef}
                id="command-palette-input"
                name="commandSearch"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari section, proyek, atau aksi cepat..."
                className="w-full bg-transparent text-sm text-white placeholder:text-[#64748B] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup command palette"
                className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-lg border border-white/12 text-[#94A3B8] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={14} aria-hidden />
              </button>
            </div>

            {/* Results */}
            <div className="scroll-theme-dark max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm text-[#94A3B8]">
                  Tidak ada hasil untuk &ldquo;{query}&rdquo;.
                </p>
              ) : (
                groups.map((group) => {
                  const items = filtered.filter((i) => i.group === group)
                  if (items.length === 0) return null
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-3 pb-1 pt-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                        {group}
                      </p>
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={item.action}
                          className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#2563EB]/20 focus-visible:bg-[#2563EB]/25 focus-visible:outline-none"
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-[#93C5FD] transition-colors group-hover:border-[#60A5FA]/40 group-hover:bg-[#2563EB]/25 group-hover:text-white">
                              {item.icon}
                            </span>
                            <span className="truncate text-sm font-medium text-[#E2E8F0] group-hover:text-white">
                              {item.label}
                            </span>
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-[#64748B] group-hover:text-[#93C5FD]">
                            <span className="hidden sm:inline">{item.hint}</span>
                            <ArrowUpRight size={12} aria-hidden />
                          </span>
                        </button>
                      ))}
                    </div>
                  )
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#070D1D] px-4 py-2.5 text-[11px] text-[#64748B]">
              <span>Tekan Esc untuk menutup</span>
              <span className="font-mono text-[#93C5FD]">Ctrl / ⌘ + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
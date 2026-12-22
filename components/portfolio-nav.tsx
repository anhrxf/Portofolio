"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion"
import { Menu, X, Moon, MoonStar, Sun, Sunrise, Thermometer, Search } from "lucide-react"

export type ThemeMode = "night-to-day" | "day-to-night" | "full-dark" | "full-light"

const THEME_LABELS: Record<ThemeMode, { label: string; next: string; short: string }> = {
  "night-to-day": {
    label: "Mode Malam → Siang",
    next: "klik untuk Siang (Sunrise) → Malam",
    short: "Night",
  },
  "day-to-night": {
    label: "Mode Siang (Sunrise) → Malam",
    next: "klik untuk Gelap Penuh",
    short: "Sunrise",
  },
  "full-dark": {
    label: "Mode Gelap Penuh",
    next: "klik untuk Terang Penuh",
    short: "Full Dark",
  },
  "full-light": {
    label: "Mode Terang Penuh",
    next: "klik untuk Malam → Siang",
    short: "Full Light",
  },
}

export const NAV_ITEMS = [
  { id: "beranda", label: "Home" },
  { id: "tentang", label: "About" },
  { id: "keahlian", label: "Skills" },
  { id: "proyek", label: "Projects" },
  { id: "kontak", label: "Contact" },
] as const

function PeekingMascot({ isLight }: { isLight: boolean }) {
  return (
    <svg
      width="22"
      height="16"
      viewBox="0 0 24 18"
      fill="none"
      aria-hidden="true"
      className="animate-mascot-bob pointer-events-none select-none drop-shadow-[0_2px_6px_rgba(37,99,235,0.45)]"
    >
      {/* Cute rounded mascot peeking above the active pill (inspired by Eka Wahyu) */}
      <path
        d="M4 17C4 9.5 6.8 3 12 3C17.2 3 20 9.5 20 17"
        fill={isLight ? "#0B1630" : "#FFFFFF"}
      />
      <circle cx="9.2" cy="11.2" r="1.4" fill={isLight ? "#FFFFFF" : "#0B1630"} />
      <circle cx="14.8" cy="11.2" r="1.4" fill={isLight ? "#FFFFFF" : "#0B1630"} />
      <circle cx="7.4" cy="13.2" r="1.1" fill="#3B82F6" fillOpacity="0.65" />
      <circle cx="16.6" cy="13.2" r="1.1" fill="#3B82F6" fillOpacity="0.65" />
      <path
        d="M10.4 13.8C11 14.5 13 14.5 13.6 13.8"
        stroke={isLight ? "#FFFFFF" : "#0B1630"}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function PortfolioNav({
  activeSection,
  isLightZone,
  themeMode,
  onCycleTheme,
  onOpenCommand,
  onJumpSection,
}: {
  activeSection: string
  isLightZone: boolean
  themeMode: ThemeMode
  onCycleTheme: () => void
  onOpenCommand: () => void
  onJumpSection?: (id: string) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [interactive, setInteractive] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    mass: 0.35,
    restDelta: 0.0005,
  })

  // Continuous slow scroll-linked reveal measured directly from hero exit toward About
  const rawReveal = useMotionValue(0)
  const smoothReveal = useSpring(rawReveal, {
    stiffness: 70,
    damping: 26,
    mass: 0.72,
    restDelta: 0.001,
  })

  const headerOpacity = useTransform(smoothReveal, [0, 0.25, 1], [0, 0.28, 1])
  const headerY = useTransform(smoothReveal, [0, 1], [-18, 0])
  const headerScale = useTransform(smoothReveal, [0, 1], [0.982, 1])
  const progressOpacity = useTransform(smoothReveal, [0.2, 1], [0, 1])
  const mistOpacity = useTransform(smoothReveal, [0.08, 1], [0, 1])

  useEffect(() => {
    let revealStart = window.innerHeight * 0.85
    let revealEnd = window.innerHeight * 2.0

    const measure = () => {
      const heroEl = document.getElementById("beranda")
      const tentangEl = document.getElementById("tentang")
      if (heroEl && tentangEl) {
        const heroBottom = heroEl.getBoundingClientRect().bottom + window.scrollY
        const tentangTop = tentangEl.getBoundingClientRect().top + window.scrollY
        // Begin whispering in gently as hero un-pins, finish softly once About settles
        revealStart = Math.max(0, heroBottom - window.innerHeight * 0.95)
        revealEnd = Math.max(
          revealStart + window.innerHeight * 0.85,
          tentangTop - window.innerHeight * 0.15
        )
      } else {
        revealStart = window.innerHeight * 0.8
        revealEnd = window.innerHeight * 1.9
      }
      const span = Math.max(1, revealEnd - revealStart)
      const ratio = Math.min(1, Math.max(0, (window.scrollY - revealStart) / span))
      rawReveal.set(ratio)
    }

    const update = (latestY: number) => {
      const span = Math.max(1, revealEnd - revealStart)
      const ratio = Math.min(1, Math.max(0, (latestY - revealStart) / span))
      rawReveal.set(ratio)
    }

    measure()
    const unsubscribe = scrollY.on("change", update)
    window.addEventListener("resize", measure, { passive: true })
    return () => {
      unsubscribe()
      window.removeEventListener("resize", measure)
    }
  }, [rawReveal, scrollY])

  useMotionValueEvent(smoothReveal, "change", (latest) => {
    const next = latest > 0.42
    setInteractive((prev) => (prev === next ? prev : next))
  })

  const isMenuOpen = interactive && menuOpen

  useEffect(() => {
    const onScroll = () => {
      setMenuOpen((open) => (open ? false : open))
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isMenuOpen])

  return (
    <>
      {/* GPU-composited top viewport scroll progress bar — smoothly fades in with navbar */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: progressOpacity }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-transparent will-change-[opacity]"
      >
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#06B6D4] will-change-transform"
          style={{ scaleX }}
        />
      </motion.div>

      {/* Soft translucent top edge mist fading in slowly alongside the navbar */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: mistOpacity }}
        className={`pointer-events-none fixed inset-x-0 top-0 z-30 h-20 transition-colors duration-500 will-change-[opacity] ${
          isLightZone
            ? "bg-gradient-to-b from-[#FAF7F2]/65 via-[#FAF7F2]/28 to-transparent"
            : "bg-gradient-to-b from-[#050510]/55 via-[#050510]/22 to-transparent"
        }`}
      />

      {/* Backdrop dim scrim when mobile menu is open — tap anywhere outside to close */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-[35] bg-[#050510]/45 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Adaptive frosted-glass floating pill navbar — continuous slow scroll-linked glide */}
      <motion.header
        style={{ opacity: headerOpacity, y: headerY, scale: headerScale }}
        aria-hidden={!interactive}
        inert={!interactive ? true : undefined}
        className={`fixed inset-x-0 top-[max(0.65rem,env(safe-area-inset-top))] z-40 flex flex-col items-center px-3.5 will-change-transform sm:top-4 sm:px-4 ${
          interactive ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <nav
          aria-label="Navigasi utama"
          className={`relative flex w-full max-w-[840px] items-center justify-between gap-2 rounded-full px-3 py-2 backdrop-blur-md transition-colors duration-300 ${
            isLightZone
              ? "border border-[#071127]/10 bg-[#FFFDF9]/84 text-[#071127] shadow-[0_10px_28px_rgba(7,17,39,0.10),inset_0_1px_0_rgba(255,253,249,0.92)]"
              : "border border-white/16 bg-[#0A1128]/78 text-[#F4F7FF] shadow-[0_10px_30px_rgba(2,6,23,0.42),inset_0_1px_0_rgba(255,255,255,0.12)]"
          }`}
        >
          {/* Brand mark */}
          <a
            href="#beranda"
            onClick={(e) => {
              setMenuOpen(false)
              if (onJumpSection) {
                e.preventDefault()
                onJumpSection("beranda")
              }
            }}
            className={`font-display flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[13px] font-bold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:px-3 sm:text-sm ${
              isLightZone ? "text-[#071127]" : "text-white"
            }`}
          >
            <span className="inline-block size-2 shrink-0 rounded-full bg-[#2563EB] shadow-[0_0_8px_#2563EB]" />
            <span className="whitespace-nowrap">M. Fadhil Anhar</span>
          </a>

          {/* Desktop links with gliding blue pill & peeking mascot */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    if (onJumpSection) {
                      e.preventDefault()
                      onJumpSection(item.id)
                    }
                  }}
                  className={`relative rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? "text-white"
                      : isLightZone
                        ? "text-[#334155] hover:text-[#071127]"
                        : "text-[#CBD5E1] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] shadow-[0_4px_14px_rgba(37,99,235,0.45)]"
                    >
                      <span className="pointer-events-none absolute -top-[13px] left-1/2 -translate-x-1/2">
                        <PeekingMascot isLight={isLightZone} />
                      </span>
                    </motion.span>
                  )}
                  {item.label}
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-1.5">
            {/* Command Palette trigger (Ctrl+K / ⌘K) */}
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Buka pencarian cepat (Ctrl+K)"
              title="Pencarian cepat (Ctrl+K)"
              className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                isLightZone
                  ? "border-[#071127]/12 bg-[#F8FAFC] text-[#334155] hover:border-[#2563EB] hover:text-[#071127]"
                  : "border-white/14 bg-white/[0.06] text-[#CBD5E1] hover:border-[#60A5FA]/50 hover:text-white"
              }`}
            >
              <Search size={14} aria-hidden />
              <span className="hidden font-mono text-[10px] sm:inline">Ctrl K</span>
            </button>

            {/* 4-Mode Theme Toggle: Night · Sunrise · Full Dark · Full Light */}
            <button
              type="button"
              onClick={onCycleTheme}
              aria-label={`${THEME_LABELS[themeMode].label} — ${THEME_LABELS[themeMode].next}`}
              title={`${THEME_LABELS[themeMode].label} (${THEME_LABELS[themeMode].next})`}
              className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                isLightZone
                  ? themeMode === "day-to-night"
                    ? "border-[#D97706]/35 bg-[#FEF3C7]/85 text-[#B45309] hover:bg-[#FDE68A]/80"
                    : themeMode === "full-light"
                      ? "border-[#0284C7]/30 bg-[#E0F2FE]/85 text-[#0369A1] hover:bg-[#BAE6FD]/80"
                      : "border-[#071127]/12 bg-[#EFF4FF] text-[#2563EB] hover:bg-[#DBEAFE]"
                  : themeMode === "full-dark"
                    ? "border-[#60A5FA]/40 bg-[#2563EB]/25 text-[#93C5FD] hover:bg-[#2563EB]/35"
                    : "border-white/15 bg-white/8 text-[#93C5FD] hover:bg-white/16"
              }`}
            >
              {themeMode === "day-to-night" ? (
                <Sunrise size={15} aria-hidden />
              ) : themeMode === "full-dark" ? (
                <MoonStar size={15} aria-hidden />
              ) : themeMode === "full-light" ? (
                <Sun size={15} aria-hidden />
              ) : (
                <Moon size={15} aria-hidden />
              )}
              <span className="hidden font-mono text-[10px] font-semibold lg:inline">
                {THEME_LABELS[themeMode].short}
              </span>
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
              className={`grid size-9 shrink-0 cursor-pointer touch-manipulation place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] md:hidden ${
                isLightZone
                  ? "bg-[#071127]/8 text-[#071127] hover:bg-[#071127]/14"
                  : "bg-white/12 text-white hover:bg-white/20"
              }`}
            >
              {isMenuOpen ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown rendered cleanly as sibling of nav pill */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className={`mt-1.5 w-full max-w-[840px] overflow-hidden rounded-2xl p-2 shadow-2xl backdrop-blur-md md:hidden ${
                isLightZone
                  ? "border border-[#071127]/10 bg-[#FFFDF9]/92 text-[#071127]"
                  : "border border-white/16 bg-[#0A1128]/90 text-[#F4F7FF]"
              }`}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      setMenuOpen(false)
                      if (onJumpSection) {
                        e.preventDefault()
                        onJumpSection(item.id)
                      }
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white"
                        : isLightZone
                          ? "text-[#334155] hover:bg-[#F1F5F9]"
                          : "text-[#CBD5E1] hover:bg-white/8"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="size-1.5 rounded-full bg-white" />}
                  </a>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}

/* Scroll-reactive Atmosphere Thermometer (inspired by Juan's iconic side thermometer,
   safely docked at right-4 min-[1380px]:flex so it NEVER overlaps cards at 1440px) */
export function ScrollThermometer({
  activeSection,
  isLightZone,
}: {
  activeSection: string
  isLightZone: boolean
}) {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    mass: 0.35,
    restDelta: 0.001,
  })
  const scaleY = useTransform(smoothProgress, [0, 1], [1, 0.14])
  const [temp, setTemp] = useState(28)

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextTemp = Math.round(28 - latest * 26)
    setTemp((prev) => (prev === nextTemp ? prev : nextTemp))
  })

  const activeLabel = NAV_ITEMS.find((n) => n.id === activeSection)?.label ?? "Home"

  const bulbColor =
    temp >= 20 ? "#38BDF8" : temp >= 12 ? "#2563EB" : temp >= 6 ? "#6366F1" : "#06B6D4"

  return (
    <aside
      aria-label="Indikator suasana halaman"
      className={`fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-2xl px-2.5 py-3.5 transition-colors duration-300 min-[1380px]:flex ${
        isLightZone
          ? "border border-[#071127]/14 bg-[#FFFDF9]/92 text-[#071127] shadow-[0_10px_28px_rgba(7,17,39,0.1)] backdrop-blur-md"
          : "border border-[#9AB3FF]/20 bg-[#0A1024]/82 text-[#F4F7FF] shadow-[0_10px_28px_rgba(2,6,23,0.45)] backdrop-blur-md"
      }`}
    >
      <Thermometer size={14} style={{ color: bulbColor }} aria-hidden />
      <span
        className="font-mono text-[11px] font-bold tabular-nums leading-none"
        style={{ color: isLightZone ? "#071127" : "#F4F7FF" }}
      >
        {temp}°
      </span>

      {/* Thermometer tube + bulb (GPU scaleY, zero layout thrash) */}
      <div className="relative flex flex-col items-center py-0.5">
        <div
          className={`relative h-24 w-2.5 overflow-hidden rounded-full border ${
            isLightZone
              ? "border-[#071127]/12 bg-[#E2E8F0]"
              : "border-white/15 bg-white/10"
          }`}
        >
          <motion.div
            style={{ scaleY }}
            className="absolute inset-0 origin-bottom rounded-full bg-gradient-to-t from-[#2563EB] via-[#38BDF8] to-[#06B6D4] will-change-transform"
          />
        </div>
        <span
          aria-hidden="true"
          className="-mt-1.5 size-4 rounded-full border-2 border-white/80 shadow-md transition-colors duration-300"
          style={{ backgroundColor: bulbColor }}
        />
      </div>

      <span
        className={`[writing-mode:vertical-rl] rotate-180 text-[9px] font-semibold uppercase tracking-[0.18em] ${
          isLightZone ? "text-[#475569]" : "text-[#94A3B8]"
        }`}
      >
        {activeLabel}
      </span>
    </aside>
  )
}

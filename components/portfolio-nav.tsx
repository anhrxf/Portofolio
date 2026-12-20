"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Moon, Sun, Thermometer, Search } from "lucide-react"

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
  scrollProgress,
  fullDarkMode,
  onToggleFullDark,
  onOpenCommand,
}: {
  activeSection: string
  isLightZone: boolean
  scrollProgress: number
  fullDarkMode: boolean
  onToggleFullDark: () => void
  onOpenCommand: () => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      {/* Subtle top viewport scroll progress bar (all viewports) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#06B6D4] transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Adaptive floating pill navbar */}
      <header className="fixed inset-x-0 top-4 z-40 flex flex-col items-center px-4">
        <nav
          aria-label="Navigasi utama"
          className={`relative flex w-full max-w-[740px] items-center justify-between gap-2 rounded-full px-3 py-2 transition-all duration-300 ${
            isLightZone
              ? "border border-[#071127]/12 bg-white/92 text-[#071127] shadow-[0_12px_32px_rgba(7,17,39,0.12)] backdrop-blur-xl"
              : scrolled
                ? "border border-[#9AB3FF]/20 bg-[#0A1024]/88 text-[#F4F7FF] shadow-[0_12px_34px_rgba(2,6,23,0.52)] backdrop-blur-xl"
                : "border border-white/16 bg-[#060B1A]/80 text-[#F4F7FF] shadow-[0_8px_28px_rgba(2,6,23,0.42)] backdrop-blur-xl"
          }`}
        >
          {/* Brand mark */}
          <a
            href="#beranda"
            onClick={() => setMenuOpen(false)}
            className={`font-display flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              isLightZone ? "text-[#071127]" : "text-white"
            }`}
          >
            <span className="inline-block size-2 rounded-full bg-[#2563EB] shadow-[0_0_8px_#2563EB]" />
            <span>Anhar.</span>
          </a>

          {/* Desktop links with gliding blue pill & peeking mascot */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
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

            {/* Interactive Mode Toggle: Dual-Theme (Eka Wahyu) <-> Full Midnight (Bachtiar) */}
            <button
              type="button"
              onClick={onToggleFullDark}
              aria-pressed={fullDarkMode}
              aria-label={
                fullDarkMode
                  ? "Aktifkan mode dual-theme (malam ke terang)"
                  : "Aktifkan mode gelap penuh"
              }
              title={
                fullDarkMode
                  ? "Mode Gelap Penuh — klik untuk Dual-Theme"
                  : "Mode Dual-Theme — klik untuk Gelap Penuh"
              }
              className={`grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                isLightZone
                  ? "border-[#071127]/12 bg-[#EFF4FF] text-[#2563EB] hover:bg-[#DBEAFE]"
                  : fullDarkMode
                    ? "border-[#60A5FA]/40 bg-[#2563EB]/25 text-[#93C5FD] hover:bg-[#2563EB]/35"
                    : "border-white/15 bg-white/8 text-[#93C5FD] hover:bg-white/16"
              }`}
            >
              {fullDarkMode ? <Moon size={15} aria-hidden /> : <Sun size={15} aria-hidden />}
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              className={`grid size-9 shrink-0 cursor-pointer touch-manipulation place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] md:hidden ${
                isLightZone
                  ? "bg-[#071127]/8 text-[#071127] hover:bg-[#071127]/14"
                  : "bg-white/12 text-white hover:bg-white/20"
              }`}
            >
              {menuOpen ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown rendered cleanly as sibling of nav pill */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className={`mt-2 w-full max-w-[740px] overflow-hidden rounded-2xl p-2 shadow-2xl md:hidden ${
                isLightZone
                  ? "border border-[#071127]/12 bg-white/96 text-[#071127] backdrop-blur-xl"
                  : "border border-[#9AB3FF]/20 bg-[#0A1024]/95 text-[#F4F7FF] backdrop-blur-xl"
              }`}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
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
      </header>
    </>
  )
}

/* Scroll-reactive Atmosphere Thermometer (inspired by Juan's iconic side thermometer,
   safely docked at right-4 min-[1380px]:flex so it NEVER overlaps cards at 1440px) */
export function ScrollThermometer({
  activeSection,
  isLightZone,
  scrollProgress,
}: {
  activeSection: string
  isLightZone: boolean
  scrollProgress: number
}) {
  // Cools gently from 28°C (warm welcome) down to 2°C (crisp midnight footer)
  const temp = Math.round(28 - scrollProgress * 26)
  const fillPct = Math.max(12, Math.round((1 - scrollProgress * 0.85) * 100))
  const activeLabel = NAV_ITEMS.find((n) => n.id === activeSection)?.label ?? "Home"

  const bulbColor =
    temp >= 20 ? "#38BDF8" : temp >= 12 ? "#2563EB" : temp >= 6 ? "#6366F1" : "#06B6D4"

  return (
    <aside
      aria-label="Indikator suasana halaman"
      className={`fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-2xl px-2.5 py-3.5 transition-all duration-300 min-[1380px]:flex ${
        isLightZone
          ? "border border-[#071127]/14 bg-white/92 text-[#071127] shadow-[0_10px_28px_rgba(7,17,39,0.1)] backdrop-blur-md"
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

      {/* Thermometer tube + bulb */}
      <div className="relative flex flex-col items-center py-0.5">
        <div
          className={`relative h-24 w-2.5 overflow-hidden rounded-full border ${
            isLightZone
              ? "border-[#071127]/12 bg-[#E2E8F0]"
              : "border-white/15 bg-white/10"
          }`}
        >
          <div
            className="absolute inset-x-0 bottom-0 rounded-full bg-gradient-to-t from-[#2563EB] via-[#38BDF8] to-[#06B6D4] transition-[height] duration-150"
            style={{ height: `${fillPct}%` }}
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

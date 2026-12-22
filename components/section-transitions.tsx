"use client"

import { useRef } from "react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"

/* ──────────────────────────────────────────────────────────────────────────
   Architectural Scroll-Scrubbed Chapter Divider
   Draws a crisp hairline outward from center while rotating a minimal compass
   diamond in sync with scroll position. Adapts cleanly to dark & light zones.
   ────────────────────────────────────────────────────────────────────────── */
export function ChapterDivider({
  from,
  to,
  label,
  tone = "dark",
}: {
  from: string
  to: string
  label: string
  tone?: "dark" | "light"
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 45%"],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.4,
    restDelta: 0.001,
  })

  const lineScale = useTransform(smooth, [0, 1], [0.08, 1])
  const diamondRotate = useTransform(smooth, [0, 1], [0, 90])
  const labelY = useTransform(smooth, [0, 1], [8, 0])
  const labelOpacity = useTransform(smooth, [0.05, 0.55], [0.25, 1])

  const isDark = tone === "dark"

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="mx-auto max-w-6xl px-6 py-8 md:px-10 md:py-12"
    >
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { y: labelY, opacity: labelOpacity }
        }
        className="mb-3 flex items-center justify-between gap-4 font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
      >
        <span className={isDark ? "text-[#64748B]" : "text-[#94A3B8]"}>
          {from}
        </span>
        <span
          className={`inline-flex items-center gap-2 ${
            isDark ? "text-[#93C5FD]" : "text-[#2563EB]"
          }`}
        >
          <span>{label}</span>
        </span>
        <span className={isDark ? "text-[#60A5FA]" : "text-[#1D4ED8]"}>
          {to}
        </span>
      </motion.div>

      <div className="relative flex items-center justify-center">
        {/* Static subtle track */}
        <div
          className={`h-px w-full ${
            isDark ? "bg-white/[0.08]" : "bg-[#071127]/[0.08]"
          }`}
        />

        {/* Scroll-drawn gradient line expanding from center */}
        <motion.div
          style={reduceMotion ? undefined : { scaleX: lineScale }}
          className={`absolute inset-x-0 h-[1.5px] origin-center will-change-transform ${
            isDark
              ? "bg-gradient-to-r from-transparent via-[#60A5FA]/70 to-transparent"
              : "bg-gradient-to-r from-transparent via-[#2563EB]/65 to-transparent"
          }`}
        />

        {/* Center rotating compass node */}
        <motion.span
          style={reduceMotion ? undefined : { rotate: diamondRotate }}
          className={`relative z-10 grid size-6 shrink-0 place-items-center rounded-md border will-change-transform ${
            isDark
              ? "border-[#60A5FA]/50 bg-[#050510] text-[#7DD3FC] shadow-[0_0_16px_rgba(59,130,246,0.28)]"
              : "border-[#2563EB]/35 bg-[#F6F8FC] text-[#2563EB] shadow-[0_2px_10px_rgba(37,99,235,0.12)]"
          }`}
        >
          <span className="size-1.5 rotate-45 rounded-[1px] bg-current" />
        </motion.span>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   Cinematic Night → Day Horizon Band (between Skills & Projects)
   Dual-layer opposing parallax typography + scroll-rising curved ridge +
   soft atmospheric horizon arc. Respects fullDarkMode & prefers-reduced-motion.
   ────────────────────────────────────────────────────────────────────────── */
export function HorizonTransitionBand({
  fullDarkMode,
}: {
  fullDarkMode: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 30,
    mass: 0.45,
    restDelta: 0.001,
  })

  const frontX = useTransform(smooth, [0, 1], ["-5.5%", "5.5%"])
  const backX = useTransform(smooth, [0, 1], ["6%", "-6%"])
  const arcScale = useTransform(smooth, [0, 0.55, 1], [0.84, 1.05, 1.12])
  const arcOpacity = useTransform(smooth, [0.1, 0.55, 0.95], [0.28, 0.85, 0.45])
  const ridgeY = useTransform(smooth, [0, 0.8], [26, 0])
  const badgeOpacity = useTransform(smooth, [0.2, 0.52, 0.86], [0, 1, 0.92])
  const badgeY = useTransform(smooth, [0.2, 0.52], [12, 0])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative overflow-hidden py-24 transition-colors duration-500 md:py-32 ${
        fullDarkMode
          ? "bg-gradient-to-b from-[#050510] via-[#0B1536] to-[#050510]"
          : "bg-gradient-to-b from-[#050510] via-[#0E1E45] to-[#1E3A8A]/85"
      }`}
    >
      {/* Soft emerging horizon glow arc */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { scale: arcScale, opacity: arcOpacity }
        }
        className={`pointer-events-none absolute left-1/2 top-[58%] h-[320px] w-[78vw] max-w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[72px] will-change-transform md:h-[380px] ${
          fullDarkMode
            ? "bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.34),rgba(79,70,229,0.12)_55%,transparent_75%)]"
            : "bg-[radial-gradient(ellipse_at_center,rgba(191,219,254,0.48),rgba(96,165,250,0.2)_52%,transparent_74%)]"
        }`}
      />

      {/* Upper ghost outlined track drifting gently LEFT */}
      <motion.div
        style={reduceMotion ? undefined : { x: backX }}
        className="pointer-events-none mb-2 flex select-none items-center justify-center whitespace-nowrap will-change-transform md:mb-3"
      >
        <span className="text-outline-light font-display text-[clamp(1.5rem,4.6vw,3.4rem)] font-bold uppercase tracking-[0.26em] opacity-65">
          Design · Fullstack · Mobile · AI/ML · QA
        </span>
      </motion.div>

      {/* Main monumental display word drifting gently RIGHT */}
      <motion.div
        style={reduceMotion ? undefined : { x: frontX }}
        className="relative z-10 flex select-none items-center justify-center whitespace-nowrap will-change-transform"
      >
        <span
          className={`font-display bg-clip-text text-[clamp(3.8rem,15.5vw,13rem)] font-bold leading-[0.9] tracking-[-0.06em] text-transparent ${
            fullDarkMode
              ? "bg-gradient-to-b from-white via-[#60A5FA] to-[#1E3A8A]"
              : "bg-gradient-to-b from-white via-[#DBEAFE] to-[#93C5FD]"
          }`}
        >
          PORTFOLIO
        </span>
      </motion.div>

      {/* Subtle floating chapter cue */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { opacity: badgeOpacity, y: badgeY }
        }
        className="relative z-20 mt-5 flex justify-center md:mt-6"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#050A18]/65 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DBEAFE] backdrop-blur-md">
          <span className="size-1.5 rounded-full bg-[#38BDF8]" />
          <span>Entering Selected Works</span>
        </span>
      </motion.div>

      {/* Curved rising horizon seam bridging seamlessly into Projects canvas */}
      <motion.div
        style={reduceMotion ? undefined : { y: ridgeY }}
        className="pointer-events-none absolute inset-x-0 -bottom-[2px] z-10 w-full overflow-hidden leading-none will-change-transform"
      >
        <svg
          viewBox="0 0 1440 92"
          fill="none"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16 md:h-20"
        >
          <path
            d="M0 92V56C280 8 560 72 860 32C1120 -2 1300 44 1440 24V92H0Z"
            fill={fullDarkMode ? "#050510" : "#F6F8FC"}
            fillOpacity="0.28"
          />
          <path
            d="M0 92V66C320 18 680 82 1040 28C1220 2 1350 48 1440 42V92H0Z"
            fill={fullDarkMode ? "#050510" : "#F6F8FC"}
          />
        </svg>
      </motion.div>
    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   Subtle Non-Blocking Chapter Jump Toast
   Glides gently into top-center when user navigates via navbar, quick links,
   or Command Palette — never traps clicks or blocks scrolling.
   ────────────────────────────────────────────────────────────────────────── */
export function SectionJumpIndicator({
  notice,
}: {
  notice: { id: string; code: string; label: string; tick: number } | null
}) {
  const reduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[4.6rem] z-[60] flex justify-center px-4 md:top-[5.25rem]"
    >
      <AnimatePresence mode="wait">
        {notice && (
          <motion.div
            key={`${notice.id}-${notice.tick}`}
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10, scale: 0.96 }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reduceMotion
                ? { opacity: 0, transition: { duration: 0.16 } }
                : { opacity: 0, y: -6, scale: 0.97, transition: { duration: 0.2 } }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[#93C5FD]/30 bg-[#071127]/92 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E0F2FE] shadow-[0_10px_28px_rgba(2,6,23,0.45)] backdrop-blur-md"
          >
            <span className="text-[#60A5FA]">{notice.code}</span>
            <span className="h-2.5 w-px bg-white/20" />
            <span>{notice.label}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

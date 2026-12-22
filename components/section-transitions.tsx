"use client"

import { useRef, type ReactNode } from "react"
import { useLanguage } from "@/lib/i18n"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"

/* ──────────────────────────────────────────────────────────────────────────
   1. Full-Viewport Architectural Curtain Wipe on Section Jump
      Triggered when user clicks navbar links, brand logo, quick shortcuts,
      or Command Palette items. Dual-panel sweep covers screen, jumps cleanly
      under the veil, displays monumental chapter typography, and peels upward.
   ────────────────────────────────────────────────────────────────────────── */
export type CurtainState = {
  id: string
  code: string
  label: string
  sub: string
  tick: number
} | null

export function SectionCurtainOverlay({
  curtain,
}: {
  curtain: CurtainState
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) return null

  return (
    <AnimatePresence>
      {curtain && (
        <div
          key={`curtain-${curtain.tick}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
        >
          {/* Leading cobalt-indigo accent blade (sweeps ahead on enter, trails on exit) */}
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{
              clipPath: [
                "inset(100% 0% 0% 0%)",
                "inset(0% 0% 0% 0%)",
                "inset(0% 0% 0% 0%)",
                "inset(0% 0% 100% 0%)",
              ],
            }}
            transition={{
              duration: 0.86,
              times: [0, 0.28, 0.62, 1],
              ease: [0.76, 0, 0.24, 1],
            }}
            className="absolute inset-0 bg-gradient-to-t from-[#1D4ED8] via-[#2563EB] to-[#4F46E5] will-change-[clip-path]"
          />

          {/* Main matte midnight architectural curtain */}
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{
              clipPath: [
                "inset(100% 0% 0% 0%)",
                "inset(0% 0% 0% 0%)",
                "inset(0% 0% 0% 0%)",
                "inset(0% 0% 100% 0%)",
              ],
            }}
            transition={{
              duration: 0.86,
              times: [0.05, 0.34, 0.58, 0.94],
              ease: [0.76, 0, 0.24, 1],
            }}
            className="absolute inset-0 flex items-center justify-center bg-[#050916] will-change-[clip-path]"
          >
            {/* Fine architectural grid texture */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,178,255,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,178,255,0.055)_1px,transparent_1px)] bg-[size:64px_64px]" />

            {/* Soft centered ambient horizon glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[38vh] w-[62vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.22),transparent_70%)]" />

            {/* Center monumental chapter title card */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: [20, 0, 0, -18],
                scale: [0.95, 1, 1, 1.03],
              }}
              transition={{
                duration: 0.86,
                times: [0.16, 0.36, 0.58, 0.78],
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 flex flex-col items-center px-6 text-center"
            >
              <span className="text-outline-light font-display text-[clamp(3.6rem,14vw,7.5rem)] font-bold leading-none tracking-[-0.05em]">
                {curtain.code}
              </span>

              {/* Sweeping laser hairline */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: [0, 1, 1, 0] }}
                transition={{
                  duration: 0.86,
                  times: [0.2, 0.42, 0.58, 0.76],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="my-3 h-[1.5px] w-40 origin-center bg-gradient-to-r from-transparent via-[#60A5FA] to-transparent sm:w-56"
              />

              <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                {curtain.label}
              </p>
              <p className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-[#93C5FD] sm:text-xs">
                {curtain.sub}
              </p>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   2. Monumental Scroll-Scrubbed Chapter Gate (replaces subtle divider)
      Oversized outlined chapter number sliding in parallax behind a crisp
      mask-revealed banner, dual opposing micro-captions, and rotating reticle.
   ────────────────────────────────────────────────────────────────────────── */
export function ChapterDivider({
  from,
  to,
  label,
  sub,
  tone = "dark",
}: {
  from: string
  to: string
  label: string
  sub?: string
  tone?: "dark" | "light"
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 94%", "end 25%"],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.45,
    restDelta: 0.001,
  })

  const numY = useTransform(smooth, [0, 1], [34, -26])
  const numScale = useTransform(smooth, [0, 0.55, 1], [0.88, 1.03, 1.08])
  const numOpacity = useTransform(smooth, [0, 0.4, 1], [0.18, 0.72, 0.3])

  const lineScale = useTransform(smooth, [0, 0.85], [0, 1])
  const reticleRotate = useTransform(smooth, [0, 1], [0, 180])
  const leftDrift = useTransform(smooth, [0, 1], [-22, 10])
  const rightDrift = useTransform(smooth, [0, 1], [22, -10])
  const titleClip = useTransform(
    smooth,
    [0.08, 0.62],
    ["inset(0% 28% 0% 28%)", "inset(0% 0% 0% 0%)"]
  )
  const titleScale = useTransform(smooth, [0.08, 0.62], [0.94, 1])

  const isDark = tone === "dark"

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative mx-auto max-w-6xl overflow-hidden px-6 py-14 md:px-10 md:py-20"
    >
      {/* Monumental parallax outlined chapter number behind gate */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { y: numY, scale: numScale, opacity: numOpacity }
        }
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <span
          className={`font-display select-none text-[clamp(6.5rem,20vw,13rem)] font-bold leading-none tracking-[-0.06em] ${
            isDark ? "text-outline-light opacity-30" : "text-outline-dark opacity-70"
          }`}
        >
          {to}
        </span>
      </motion.div>

      <div className="relative z-10">
        {/* Top micro telemetry row with opposing drift */}
        <div className="mb-4 flex items-center justify-between gap-4 font-mono text-[10px] font-semibold uppercase tracking-[0.22em]">
          <motion.span
            style={reduceMotion ? undefined : { x: leftDrift }}
            className={`will-change-transform ${
              isDark ? "text-[#64748B]" : "text-[#94A3B8]"
            }`}
          >
            {from} · Exit
          </motion.span>
          <motion.span
            style={reduceMotion ? undefined : { x: rightDrift }}
            className={`will-change-transform ${
              isDark ? "text-[#60A5FA]" : "text-[#2563EB]"
            }`}
          >
            Enter · {to}
          </motion.span>
        </div>

        {/* Aperture hairline + central rotating reticle */}
        <div className="relative flex items-center justify-center">
          <div
            className={`h-px w-full ${
              isDark ? "bg-white/[0.08]" : "bg-[#071127]/[0.08]"
            }`}
          />
          <motion.div
            style={reduceMotion ? undefined : { scaleX: lineScale }}
            className={`absolute inset-x-0 h-[1.5px] origin-center will-change-transform ${
              isDark
                ? "bg-gradient-to-r from-transparent via-[#60A5FA] to-transparent"
                : "bg-gradient-to-r from-transparent via-[#2563EB] to-transparent"
            }`}
          />

          <motion.span
            style={reduceMotion ? undefined : { rotate: reticleRotate }}
            className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-xl border will-change-transform ${
              isDark
                ? "border-[#60A5FA]/55 bg-[#050510] text-[#7DD3FC] shadow-[0_0_24px_rgba(59,130,246,0.34)]"
                : "border-[#2563EB]/40 bg-[#FAF7F2] text-[#2563EB] shadow-[0_6px_18px_rgba(37,99,235,0.16)]"
            }`}
          >
            <span className="size-2.5 rotate-45 rounded-[2px] border border-current" />
          </motion.span>
        </div>

        {/* Mask-revealed chapter title banner */}
        <motion.div
          style={
            reduceMotion
              ? undefined
              : { clipPath: titleClip, scale: titleScale }
          }
          className="mt-4 flex flex-col items-center text-center will-change-[clip-path,transform]"
        >
          <span
            className={`font-display text-lg font-bold tracking-tight sm:text-xl md:text-2xl ${
              isDark ? "text-white" : "text-[#071127]"
            }`}
          >
            {label}
          </span>
          {sub && (
            <span
              className={`mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] ${
                isDark ? "text-[#93C5FD]" : "text-[#2563EB]"
              }`}
            >
              {sub}
            </span>
          )}
        </motion.div>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   3. Section Reveal Stage (stacked-sheet scroll settle depth)
      Wraps non-sticky content sections for tactile depth arrival on scroll.
   ────────────────────────────────────────────────────────────────────────── */
export function SectionRevealStage({
  children,
}: {
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 26%"],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.5,
    restDelta: 0.001,
  })

  const y = useTransform(smooth, [0, 1], [38, 0])
  const scale = useTransform(smooth, [0, 1], [0.968, 1])

  if (reduceMotion) return <>{children}</>

  return (
    <div ref={ref} className="relative">
      <motion.div
        style={{ y, scale, transformOrigin: "50% 0%" }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   4. Cinematic Night → Day Horizon Band (between Skills & Projects)
      Expanding breaking-dawn iris glow + 3 opposing parallax type tracks +
      3-layer rising curved horizon silhouettes bridging into Projects.
   ────────────────────────────────────────────────────────────────────────── */
export function HorizonTransitionBand({
  themeMode,
}: {
  themeMode: "night-to-day" | "day-to-night" | "full-dark" | "full-light"
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { t } = useLanguage()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.45,
    restDelta: 0.001,
  })

  const isDayToNight = themeMode === "day-to-night"
  const isFullDark = themeMode === "full-dark"
  const isFullLight = themeMode === "full-light"

  const topX = useTransform(smooth, [0, 1], ["8%", "-8%"])
  const midX = useTransform(smooth, [0, 1], ["-6%", "6%"])
  const midScale = useTransform(smooth, [0.1, 0.55, 1], [0.92, 1.03, 1.07])
  const botX = useTransform(smooth, [0, 1], ["5%", "-5%"])
  const irisScale = useTransform(smooth, [0, 0.55, 1], [0.42, 1.18, 1.42])
  const irisOpacity = useTransform(smooth, [0.05, 0.5, 0.96], [0.22, 0.95, 0.55])
  const ruleScale = useTransform(smooth, [0.12, 0.65], [0.1, 1])
  const ridgeFarY = useTransform(smooth, [0, 0.85], [34, 0])
  const ridgeMidY = useTransform(smooth, [0, 0.85], [22, 0])
  const badgeOpacity = useTransform(smooth, [0.18, 0.48, 0.88], [0, 1, 0.95])
  const badgeY = useTransform(smooth, [0.18, 0.48], [16, 0])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={
        isDayToNight
          ? {
              background:
                "linear-gradient(to bottom, #FAF7F2 0%, #FFEDD5 22%, #FDBA74 38%, #6366F1 64%, #1E1B4B 82%, #050510 100%)",
            }
          : isFullLight
            ? {
                background:
                  "linear-gradient(to bottom, #FAF7F2 0%, #E0F2FE 32%, #FFEDD5 62%, #FAF7F2 100%)",
              }
            : undefined
      }
      className={`relative overflow-hidden py-28 transition-colors duration-500 md:py-40 ${
        isFullDark
          ? "bg-gradient-to-b from-[#050510] via-[#0B1740] to-[#050510]"
          : isDayToNight || isFullLight
            ? ""
            : "bg-gradient-to-b from-[#050510] via-[#0E2154] to-[#2563EB]/90"
      }`}
    >
      {/* Subtle architectural perspective grid */}
      <div
        className={`pointer-events-none absolute inset-0 bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_76%)] ${
          isDayToNight || isFullLight
            ? "bg-[linear-gradient(to_right,rgba(7,17,39,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,17,39,0.06)_1px,transparent_1px)]"
            : "bg-[linear-gradient(to_right,rgba(191,219,254,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(191,219,254,0.06)_1px,transparent_1px)]"
        }`}
      />

      {/* Expanding breaking-dawn (or golden-dusk) iris glow */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { scale: irisScale, opacity: irisOpacity }
        }
        className={`pointer-events-none absolute left-1/2 top-[56%] h-[360px] w-[86vw] max-w-[1120px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[68px] will-change-transform md:h-[460px] ${
          isFullDark
            ? "bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.45),rgba(79,70,229,0.2)_48%,transparent_76%)]"
            : isDayToNight
              ? "bg-[radial-gradient(ellipse_at_center,rgba(253,186,116,0.68),rgba(249,115,22,0.28)_42%,rgba(79,70,229,0.22)_64%,transparent_78%)]"
              : isFullLight
                ? "bg-[radial-gradient(ellipse_at_center,rgba(254,215,170,0.62),rgba(147,197,253,0.42)_46%,transparent_76%)]"
                : "bg-[radial-gradient(ellipse_at_center,rgba(240,249,255,0.68),rgba(147,197,253,0.34)_44%,rgba(37,99,235,0.14)_62%,transparent_78%)]"
        }`}
      />

      {/* Layer 1: Upper outlined track drifting LEFT */}
      <motion.div
        style={reduceMotion ? undefined : { x: topX }}
        className="pointer-events-none mb-2 flex select-none items-center justify-center whitespace-nowrap will-change-transform md:mb-3"
      >
        <span
          className={`font-display text-[clamp(1.4rem,4.4vw,3.4rem)] font-bold uppercase tracking-[0.28em] opacity-70 ${
            isDayToNight || isFullLight ? "text-outline-dark" : "text-outline-light"
          }`}
        >
          Design · Fullstack · Mobile · AI/ML · FinTech
        </span>
      </motion.div>

      {/* Layer 2: Monumental display title scaling & drifting RIGHT */}
      <motion.div
        style={reduceMotion ? undefined : { x: midX, scale: midScale }}
        className="relative z-10 flex select-none items-center justify-center whitespace-nowrap will-change-transform"
      >
        <span
          className={`font-display bg-clip-text text-[clamp(4rem,16.5vw,13.8rem)] font-bold leading-[0.88] tracking-[-0.06em] text-transparent drop-shadow-[0_18px_40px_rgba(2,6,23,0.24)] ${
            isFullDark
              ? "bg-gradient-to-b from-white via-[#60A5FA] to-[#1E3A8A]"
              : isDayToNight
                ? "bg-gradient-to-b from-[#071127] via-[#1E3A8A] to-[#FDBA74]"
                : isFullLight
                  ? "bg-gradient-to-b from-[#071127] via-[#2563EB] to-[#60A5FA]"
                  : "bg-gradient-to-b from-white via-[#E0F2FE] to-[#BFDBFE]"
          }`}
        >
          PORTFOLIO
        </span>
      </motion.div>

      {/* Layer 3: Lower tech track drifting LEFT */}
      <motion.div
        style={reduceMotion ? undefined : { x: botX }}
        className="pointer-events-none mt-2 flex select-none items-center justify-center whitespace-nowrap will-change-transform md:mt-3"
      >
        <span
          className={`font-mono text-[11px] font-semibold uppercase tracking-[0.34em] sm:text-xs md:text-sm ${
            isDayToNight
              ? "text-[#FDE68A]/90"
              : isFullLight
                ? "text-[#1E3A8A]/75"
                : "text-[#DBEAFE]/80"
          }`}
        >
          Next.js · Laravel · Express · Flutter · PyTorch · Supabase · MQL5
        </span>
      </motion.div>

      {/* Expanding aperture hairline + badge */}
      <motion.div
        style={reduceMotion ? undefined : { opacity: badgeOpacity, y: badgeY }}
        className="relative z-20 mx-auto mt-7 flex max-w-md flex-col items-center gap-3 px-6 will-change-transform md:mt-9"
      >
        <motion.div
          style={reduceMotion ? undefined : { scaleX: ruleScale }}
          className={`h-px w-full origin-center bg-gradient-to-r from-transparent to-transparent ${
            isFullLight ? "via-[#2563EB]/45" : "via-white/70"
          }`}
        />
        <span
          className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] backdrop-blur-md ${
            isFullLight
              ? "border-[#071127]/12 bg-white/88 text-[#071127] shadow-[0_10px_28px_rgba(7,17,39,0.1)]"
              : "border-white/25 bg-[#050A18]/72 text-[#F0F9FF] shadow-[0_10px_28px_rgba(2,6,23,0.45)]"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${
              isDayToNight
                ? "bg-[#FBBF24] shadow-[0_0_8px_#FBBF24]"
                : isFullLight
                  ? "bg-[#2563EB]"
                  : "bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]"
            }`}
          />
          <span>
            {isDayToNight
              ? t.dividers.horizonDusk
              : t.dividers.horizonWorks}
          </span>
        </span>
      </motion.div>

      {/* Triple-layer rising curved horizon ridges bridging seamlessly into Projects */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-[2px] z-10 h-16 w-full overflow-hidden leading-none sm:h-20 md:h-28">
        <motion.svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          style={reduceMotion ? undefined : { y: ridgeFarY }}
          className="absolute inset-0 block h-full w-full will-change-transform"
        >
          <path
            d="M0 120V60C260 6 580 88 900 34C1140 -6 1310 52 1440 28V120H0Z"
            fill={isFullDark || isDayToNight ? "#1E3A8A" : "#EBE3D5"}
            fillOpacity={isFullDark || isDayToNight ? "0.34" : "0.42"}
          />
        </motion.svg>
        <motion.svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          style={reduceMotion ? undefined : { y: ridgeMidY }}
          className="absolute inset-0 block h-full w-full will-change-transform"
        >
          <path
            d="M0 120V74C300 22 640 94 1020 40C1200 14 1340 58 1440 44V120H0Z"
            fill={isFullDark || isDayToNight ? "#0B1633" : "#F5EFE4"}
            fillOpacity={isFullDark || isDayToNight ? "0.68" : "0.68"}
          />
        </motion.svg>
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="relative block h-full w-full"
        >
          <path
            d="M0 120V86C340 34 720 100 1080 54C1250 32 1360 64 1440 58V120H0Z"
            fill={isFullDark || isDayToNight ? "#050510" : "#FAF7F2"}
          />
        </svg>
      </div>
    </div>
  )
}

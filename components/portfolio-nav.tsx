"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { motion, AnimatePresence, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { Menu, X, Moon, MoonStar, Sun, Sunrise, Thermometer, Search, Globe, Gamepad2 } from "lucide-react"
import { useLanguage } from "@/lib/i18n"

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

function MascotEyeTrackerOrb({
  isLight,
  interactive,
  isMobile = false,
  onExpand,
}: {
  isLight: boolean
  interactive: boolean
  isMobile?: boolean
  onExpand: (fromHover?: boolean) => void
}) {
  const orbRef = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()
  const [blinking, setBlinking] = useState(false)

  const eyeX = useMotionValue(0)
  const eyeY = useMotionValue(0)
  const smoothEyeX = useSpring(eyeX, { stiffness: 260, damping: 24, mass: 0.4 })
  const smoothEyeY = useSpring(eyeY, { stiffness: 260, damping: 24, mass: 0.4 })

  // Subtle 2.5D parallax so cheeks & smile shift slightly with the gaze
  const faceX = useTransform(smoothEyeX, (v) => v * 0.35)
  const faceY = useTransform(smoothEyeY, (v) => v * 0.35)

  useEffect(() => {
    if (reduceMotion) return
    let rafId = 0
    let lastX = 0
    let lastY = 0

    const updateGaze = () => {
      rafId = 0
      const el = orbRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width * 0.5
      const cy = rect.top + rect.height * 0.5
      const dx = lastX - cx
      const dy = lastY - cy
      const dist = Math.hypot(dx, dy)
      // Smooth normalized clamping so eyes track naturally close or far
      const strength = Math.min(1, dist / 180)
      const angle = Math.atan2(dy, dx)
      eyeX.set(Math.cos(angle) * strength * 2.4)
      eyeY.set(Math.sin(angle) * strength * 1.9)
    }

    const onPointerMove = (e: PointerEvent) => {
      lastX = e.clientX
      lastY = e.clientY
      if (rafId === 0) rafId = window.requestAnimationFrame(updateGaze)
    }

    const onLeave = () => {
      eyeX.set(0)
      eyeY.set(0)
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    document.addEventListener("mouseleave", onLeave)
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId)
      window.removeEventListener("pointermove", onPointerMove)
      document.removeEventListener("mouseleave", onLeave)
    }
  }, [eyeX, eyeY, reduceMotion])

  // Gentle periodic blink while idling as the mini mascot
  useEffect(() => {
    if (reduceMotion) return
    let active = true
    let tid = 0

    const schedule = (delay: number) => {
      tid = window.setTimeout(() => {
        if (!active) return
        setBlinking(true)
        tid = window.setTimeout(() => {
          if (!active) return
          setBlinking(false)
          schedule(2800 + Math.random() * 2600)
        }, 125)
      }, delay)
    }

    schedule(1800)
    return () => {
      active = false
      window.clearTimeout(tid)
    }
  }, [reduceMotion])

  return (
    <motion.button
      ref={orbRef}
      type="button"
      onClick={() => onExpand(false)}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onExpand(true)
      }}
      onFocus={() => onExpand(false)}
      aria-label="Buka kembali navigasi utama"
      title="Arahkan kursor atau klik untuk membuka navigasi"
      initial={{ opacity: 0, scale: isMobile ? 0.56 : 0.45, y: isMobile ? -4 : -6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{
        opacity: 0,
        scale: isMobile ? 0.56 : 0.45,
        y: -4,
        transition: { duration: isMobile ? 0.22 : 0.16, ease: [0.4, 0, 0.2, 1] },
      }}
      transition={
        isMobile
          ? { type: "spring", stiffness: 220, damping: 25, mass: 0.85 }
          : { type: "spring", stiffness: 300, damping: 22, mass: 0.7 }
      }
      className={`group relative grid size-12 cursor-pointer place-items-center rounded-full border backdrop-blur-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
        interactive ? "pointer-events-auto" : "pointer-events-none"
      } ${
        isLight
          ? "border-[#071127]/14 bg-[#FFFDF9]/92 shadow-[0_12px_28px_-4px_rgba(7,17,39,0.34),0_6px_14px_-2px_rgba(7,17,39,0.2),inset_0_1px_0_rgba(255,255,255,0.92)]"
          : "border-white/24 bg-[#0A1128]/86 shadow-[0_0_22px_rgba(226,232,240,0.26),0_6px_22px_rgba(147,197,253,0.18),inset_0_1px_0_rgba(255,255,255,0.22)]"
      }`}
    >
      {/* Cute mascot whose eyes follow the user's cursor */}
      <span className="animate-mascot-bob pointer-events-none flex items-center justify-center">
        <svg
          width="32"
          height="26"
          viewBox="0 0 32 26"
          fill="none"
          aria-hidden="true"
          className={`overflow-visible ${
            isLight
              ? "drop-shadow-[0_3px_8px_rgba(7,17,39,0.42)]"
              : "drop-shadow-[0_0_8px_rgba(226,232,240,0.34)]"
          }`}
        >
          {/* Character silhouette — matches PeekingMascot polarity (#0B1630 on light zones, #FFFFFF on dark zones) */}
          <path
            d="M4 23C4 12.2 8.2 3.5 16 3.5C23.8 3.5 28 12.2 28 23C28 24.4 26.8 25 25.5 24.4C24.2 23.8 23.2 23.8 21.8 24.4C20.5 25 19.3 25 18 24.4C16.7 23.8 15.3 23.8 14 24.4C12.7 25 11.5 25 10.2 24.4C8.8 23.8 7.8 23.8 6.5 24.4C5.2 25 4 24.4 4 23Z"
            fill={isLight ? "#0B1630" : "#FFFFFF"}
            stroke={isLight ? "rgba(255,255,255,0.22)" : "rgba(191,219,254,0.4)"}
            strokeWidth="1.2"
          />
          {/* Subtle blush cheeks tracking gaze slightly */}
          <motion.g style={reduceMotion ? undefined : { x: faceX, y: faceY }}>
            <circle
              cx="8.6"
              cy="17.2"
              r="1.8"
              fill={isLight ? "#3B82F6" : "#60A5FA"}
              fillOpacity={isLight ? "0.65" : "0.48"}
            />
            <circle
              cx="23.4"
              cy="17.2"
              r="1.8"
              fill={isLight ? "#3B82F6" : "#60A5FA"}
              fillOpacity={isLight ? "0.65" : "0.48"}
            />
            {/* Tiny gentle smile */}
            <path
              d="M14 18.2C14.8 19.1 17.2 19.1 18 18.2"
              stroke={isLight ? "#FFFFFF" : "#0B1630"}
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </motion.g>
          {/* Eye sockets + live cursor-tracking pupils */}
          <motion.g
            style={{
              transformOrigin: "16px 14px",
              ...(reduceMotion ? {} : { x: smoothEyeX, y: smoothEyeY }),
            }}
            animate={{ scaleY: blinking ? 0.14 : 1 }}
            transition={{ duration: 0.08 }}
          >
            <ellipse
              cx="11.8"
              cy="14"
              rx="2.0"
              ry="2.25"
              fill={isLight ? "#FFFFFF" : "#0B1630"}
            />
            <ellipse
              cx="20.2"
              cy="14"
              rx="2.0"
              ry="2.25"
              fill={isLight ? "#FFFFFF" : "#0B1630"}
            />
            {/* Tiny lively eye catchlights */}
            <circle
              cx="11.1"
              cy="13.1"
              r="0.65"
              fill={isLight ? "#0B1630" : "#FFFFFF"}
              fillOpacity={isLight ? "0.45" : "1"}
            />
            <circle
              cx="19.5"
              cy="13.1"
              r="0.65"
              fill={isLight ? "#0B1630" : "#FFFFFF"}
              fillOpacity={isLight ? "0.45" : "1"}
            />
          </motion.g>
        </svg>
      </span>
    </motion.button>
  )
}

// Platform-aware motion & idle-collapse tokens:
// - Desktop keeps its snappy pause (~0.9s) because mouse hover cancels collapse.
// - Mobile/touch lacks hover and scrolls in short bursts, so it waits noticeably
//   longer (~2.2s after scroll, +0.45s on initial hero reveal, ~3.2s after tap)
//   with a softer morph curve so users can read & reach the upper bar comfortably.
const NAV_COLLAPSE_TIMING = {
  desktopIdleMs: 900,
  desktopLeaveRecollapseMs: 140,
  mobileIdleMs: 2200,
  mobileRevealGraceMs: 450,
  mobileRevealWindowMs: 1500,
  mobileExpandHoldMs: 3200,
} as const

const MOBILE_NAV_MEDIA_QUERY = "(max-width: 767px), (hover: none), (pointer: coarse)"

function subscribeMobileNavMode(callback: () => void) {
  if (typeof window === "undefined") return () => {}
  const media = window.matchMedia(MOBILE_NAV_MEDIA_QUERY)
  media.addEventListener("change", callback)
  return () => media.removeEventListener("change", callback)
}

function getMobileNavSnapshot() {
  if (typeof window === "undefined") return false
  return window.matchMedia(MOBILE_NAV_MEDIA_QUERY).matches
}

function getMobileNavServerSnapshot() {
  return false
}

function useIsMobileNavMode() {
  return useSyncExternalStore(
    subscribeMobileNavMode,
    getMobileNavSnapshot,
    getMobileNavServerSnapshot
  )
}

export function PortfolioNav({
  activeSection,
  isLightZone,
  themeMode,
  hidden = false,
  onCycleTheme,
  onOpenCommand,
  onJumpSection,
}: {
  activeSection: string
  isLightZone: boolean
  themeMode: ThemeMode
  hidden?: boolean
  onCycleTheme: () => void
  onOpenCommand: () => void
  onJumpSection?: (id: string) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [interactive, setInteractive] = useState(false)
  const [isIdleCompact, setIsIdleCompact] = useState(false)
  const [isNavHovered, setIsNavHovered] = useState(false)
  const [isFocusWithin, setIsFocusWithin] = useState(false)
  const [isTouchHolding, setIsTouchHolding] = useState(false)
  const idleTimerRef = useRef<number | null>(null)
  const leaveTimerRef = useRef<number | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const wasCollapsedBeforeHoverRef = useRef(false)
  const expandedByTapRef = useRef(false)
  const revealedAtRef = useRef(0)
  const wasInteractiveRef = useRef(false)
  const scheduleIdleRef = useRef<((delayMs?: number) => void) | null>(null)
  const isMobileNav = useIsMobileNavMode()
  const reduceMotion = useReducedMotion()
  const { lang, toggleLang, t } = useLanguage()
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

  const isMenuOpen = interactive && menuOpen && !isIdleCompact
  const showCompactMascot = interactive && isIdleCompact && !reduceMotion && !isMenuOpen && !isFocusWithin && !isNavHovered

  // Track cursor coordinates lightly so leaving the expanded nav right after
  // hovering the mascot orb always re-collapses cleanly (even across AnimatePresence swap).
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      if (!wasCollapsedBeforeHoverRef.current || isIdleCompact) return
      const rect = navRef.current?.getBoundingClientRect()
      if (!rect) return
      const inside =
        e.clientX >= rect.left - 8 &&
        e.clientX <= rect.right + 8 &&
        e.clientY >= rect.top - 10 &&
        e.clientY <= rect.bottom + 10
      setIsNavHovered((prev) => (prev === inside ? prev : inside))
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    return () => window.removeEventListener("pointermove", onPointerMove)
  }, [isIdleCompact])

  // Idle scroll collapse: shrink into the eye-tracking mascot after scrolling stops.
  // Desktop keeps a crisp pause (~0.9s) and supports hover-to-expand / leave-to-recollapse.
  // Mobile/touch waits longer (~2.2s, ~3.2s after tap) and pauses while a finger is held down.
  useEffect(() => {
    const clearIdle = () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current)
        idleTimerRef.current = null
      }
    }
    const clearLeave = () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current)
        leaveTimerRef.current = null
      }
    }

    if (interactive && !wasInteractiveRef.current) {
      revealedAtRef.current = Date.now()
    }
    wasInteractiveRef.current = interactive

    if (reduceMotion || !interactive) {
      clearIdle()
      clearLeave()
      scheduleIdleRef.current = null
      return
    }

    const resolveIdleDelay = () => {
      if (!isMobileNav) return NAV_COLLAPSE_TIMING.desktopIdleMs
      if (expandedByTapRef.current) return NAV_COLLAPSE_TIMING.mobileExpandHoldMs
      const isFreshReveal =
        Date.now() - revealedAtRef.current < NAV_COLLAPSE_TIMING.mobileRevealWindowMs
      return isFreshReveal
        ? NAV_COLLAPSE_TIMING.mobileIdleMs + NAV_COLLAPSE_TIMING.mobileRevealGraceMs
        : NAV_COLLAPSE_TIMING.mobileIdleMs
    }

    const startIdleTimer = (customDelayMs?: number) => {
      clearIdle()
      const delay = customDelayMs ?? resolveIdleDelay()
      idleTimerRef.current = window.setTimeout(() => {
        expandedByTapRef.current = false
        setIsIdleCompact(true)
        idleTimerRef.current = null
      }, delay)
    }

    scheduleIdleRef.current = startIdleTimer

    if (isNavHovered || isFocusWithin || menuOpen || (isMobileNav && isTouchHolding)) {
      clearIdle()
      clearLeave()
    } else if (wasCollapsedBeforeHoverRef.current && !isIdleCompact) {
      // Returned from hovering the mascot orb in the same scroll position:
      // re-collapse straight back to the orb instead of restarting the scroll-idle wait.
      clearIdle()
      clearLeave()
      leaveTimerRef.current = window.setTimeout(() => {
        wasCollapsedBeforeHoverRef.current = false
        setIsIdleCompact(true)
        leaveTimerRef.current = null
      }, NAV_COLLAPSE_TIMING.desktopLeaveRecollapseMs)
    } else if (!isIdleCompact) {
      startIdleTimer()
    }

    const onScroll = () => {
      clearLeave()
      wasCollapsedBeforeHoverRef.current = false
      expandedByTapRef.current = false
      setIsIdleCompact(false)
      setMenuOpen((open) => (open ? false : open))
      if (!isNavHovered && !isFocusWithin && !(isMobileNav && isTouchHolding)) {
        startIdleTimer()
      }
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return
      setIsTouchHolding(true)
    }

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return
      setIsTouchHolding(false)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    if (isMobileNav) {
      window.addEventListener("pointerdown", onPointerDown, { passive: true })
      window.addEventListener("pointerup", onPointerUp, { passive: true })
      window.addEventListener("pointercancel", onPointerUp, { passive: true })
    }
    return () => {
      clearIdle()
      clearLeave()
      scheduleIdleRef.current = null
      window.removeEventListener("scroll", onScroll)
      if (isMobileNav) {
        window.removeEventListener("pointerdown", onPointerDown)
        window.removeEventListener("pointerup", onPointerUp)
        window.removeEventListener("pointercancel", onPointerUp)
      }
    }
  }, [
    interactive,
    isIdleCompact,
    isMobileNav,
    isNavHovered,
    isFocusWithin,
    isTouchHolding,
    menuOpen,
    reduceMotion,
  ])

  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isMenuOpen])

  const handleExpandNav = (fromHover = false) => {
    if (fromHover) {
      wasCollapsedBeforeHoverRef.current = true
      expandedByTapRef.current = false
      setIsNavHovered(true)
    } else {
      wasCollapsedBeforeHoverRef.current = false
      expandedByTapRef.current = isMobileNav
    }
    setIsIdleCompact(false)
  }

  return (
    <>
      {/* GPU-composited top viewport scroll progress bar — hides cleanly when modal is open */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: progressOpacity }}
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-transparent transition-opacity duration-200 will-change-[opacity] ${
          hidden ? "!opacity-0" : ""
        }`}
      >
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#06B6D4] will-change-transform"
          style={{ scaleX }}
        />
      </motion.div>

      {/* Soft translucent top edge mist fading in slowly alongside the navbar (softens when idle-compact or modal open) */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: mistOpacity }}
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-20 will-change-[opacity]"
      >
        <div
          className={`h-full w-full transition-all duration-300 ${
            showCompactMascot || hidden ? "opacity-0" : "opacity-100"
          } ${
            isLightZone
              ? "bg-gradient-to-b from-[#FAF7F2]/65 via-[#FAF7F2]/28 to-transparent"
              : "bg-gradient-to-b from-[#050510]/55 via-[#050510]/22 to-transparent"
          }`}
        />
      </motion.div>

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

      {/* Adaptive frosted-glass floating pill navbar — morphs smoothly into the eye-tracking white mascot when idle */}
      <motion.header
        style={{ opacity: headerOpacity, y: headerY, scale: headerScale }}
        aria-hidden={!interactive || hidden}
        inert={!interactive || hidden ? true : undefined}
        onClickCapture={() => {
          if (isMobileNav && !isIdleCompact && !menuOpen && !reduceMotion) {
            expandedByTapRef.current = true
            scheduleIdleRef.current?.(NAV_COLLAPSE_TIMING.mobileExpandHoldMs)
          }
        }}
        onFocusCapture={() => {
          setIsFocusWithin(true)
          setIsIdleCompact(false)
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocusWithin(false)
          }
        }}
        className={`pointer-events-none fixed inset-x-0 top-[max(0.65rem,env(safe-area-inset-top))] z-40 flex flex-col items-center px-3.5 transition-opacity duration-200 will-change-transform sm:top-4 sm:px-4 ${
          hidden ? "!opacity-0" : ""
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {showCompactMascot ? (
            <MascotEyeTrackerOrb
              key="mascot-orb"
              isLight={isLightZone}
              interactive={interactive}
              isMobile={isMobileNav}
              onExpand={handleExpandNav}
            />
          ) : (
            <motion.nav
              key="full-nav"
              ref={navRef}
              aria-label="Navigasi utama"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  if (leaveTimerRef.current !== null) {
                    window.clearTimeout(leaveTimerRef.current)
                    leaveTimerRef.current = null
                  }
                  setIsNavHovered(true)
                  setIsIdleCompact(false)
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") {
                  setIsNavHovered(false)
                }
              }}
              initial={{
                opacity: 0,
                scaleX: isMobileNav ? 0.36 : 0.28,
                scaleY: isMobileNav ? 0.86 : 0.82,
              }}
              animate={{ opacity: 1, scaleX: 1, scaleY: 1 }}
              exit={{
                opacity: 0,
                scaleX: isMobileNav ? 0.34 : 0.22,
                scaleY: isMobileNav ? 0.84 : 0.78,
                transition: {
                  duration: isMobileNav ? 0.36 : 0.22,
                  ease: isMobileNav ? [0.22, 1, 0.36, 1] : [0.4, 0, 0.2, 1],
                },
              }}
              transition={
                isMobileNav
                  ? { type: "spring", stiffness: 230, damping: 26, mass: 0.85 }
                  : { type: "spring", stiffness: 280, damping: 26, mass: 0.75 }
              }
              style={{ transformOrigin: "50% 50%" }}
              className={`relative flex w-full max-w-[840px] items-center justify-between gap-2 rounded-full px-3 py-2 backdrop-blur-md transition-colors duration-300 ${
                interactive ? "pointer-events-auto" : "pointer-events-none"
              } ${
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
                  {t.nav[item.id]}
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

            {/* Arcade mini-game link (shown directly in top pill on sm+, and inside hamburger menu on mobile) */}
            <Link
              href="/arcade"
              aria-label="Buka mini game Pixel Bug Runner"
              title="Mini Game: Pixel Bug Runner"
              className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:inline-flex ${
                isLightZone
                  ? "border-[#071127]/12 bg-[#FFFDF9] text-[#334155] hover:border-[#2563EB] hover:text-[#2563EB]"
                  : "border-white/14 bg-white/[0.06] text-[#CBD5E1] hover:border-[#60A5FA]/50 hover:text-white"
              }`}
            >
              <Gamepad2 size={15} aria-hidden />
            </Link>

            {/* Language Toggle: ID ↔ EN */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === "id"
                  ? "Ganti bahasa ke Inggris"
                  : "Switch language to Indonesian"
              }
              title={lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
              className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-xl border px-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                isLightZone
                  ? "border-[#071127]/12 bg-[#FFFDF9] text-[#334155] hover:border-[#2563EB] hover:text-[#071127]"
                  : "border-white/14 bg-white/[0.06] text-[#CBD5E1] hover:border-[#60A5FA]/50 hover:text-white"
              }`}
            >
              <Globe size={13} aria-hidden />
              <span>{lang === "id" ? "ID" : "EN"}</span>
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
            </motion.nav>
          )}
        </AnimatePresence>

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
                interactive ? "pointer-events-auto" : "pointer-events-none"
              } ${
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
                    <span>{t.nav[item.id]}</span>
                    {isActive && <span className="size-1.5 rounded-full bg-white" />}
                  </a>
                )
              })}
              <Link
                href="/arcade"
                onClick={() => setMenuOpen(false)}
                className={`mt-1 flex min-h-[44px] items-center justify-between rounded-xl border border-dashed px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isLightZone
                    ? "border-[#2563EB]/35 bg-[#EFF6FF]/60 text-[#1D4ED8] hover:bg-[#DBEAFE]"
                    : "border-[#60A5FA]/35 bg-[#2563EB]/14 text-[#93C5FD] hover:bg-[#2563EB]/24"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Gamepad2 size={15} aria-hidden />
                  <span>Arcade · Pixel Bug Runner</span>
                </span>
              </Link>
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

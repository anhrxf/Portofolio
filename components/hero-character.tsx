"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion"
import {
  CircleAlert,
  Glasses,
  Hand,
  Lightbulb,
  Smile,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { profile } from "@/lib/data"

type ReactionId = "wink" | "cool" | "think" | "excited" | "surprised" | "smile"

type ReactionConfig = {
  id: ReactionId
  label: string
  src: string
  animClass: string
  accent: string
  aura: string
  border: string
  glow: string
  textAccent: string
  Icon: LucideIcon
  springTarget: { y: number; rotate: number; scale: number }
  springConfig: { stiffness: number; damping: number; mass: number }
  messages: string[]
}

const REACTION_DURATION_MS = 3800

const REACTION_STYLES: ReactionConfig[] = [
  {
    id: "wink",
    label: "Peace",
    src: profile.heroCutoutWink,
    animClass: "animate-hero-wink",
    accent: "#22D3EE",
    aura: "radial-gradient(circle, rgba(34,211,238,0.36) 0%, rgba(14,165,233,0.16) 46%, transparent 76%)",
    border: "rgba(34, 211, 238, 0.48)",
    glow: "0 14px 34px rgba(2, 6, 23, 0.72), 0 0 24px rgba(34, 211, 238, 0.16)",
    textAccent: "#67E8F9",
    Icon: Hand,
    springTarget: { y: -8, rotate: 2.2, scale: 1.028 },
    springConfig: { stiffness: 280, damping: 16, mass: 0.6 },
    messages: [
      "Yuk, ngobrol soal proyek!",
      "Santai aja, scroll pelan-pelan ya.",
    ],
  },
  {
    id: "cool",
    label: "Fokus",
    src: profile.heroCutoutCool,
    animClass: "animate-hero-cool",
    accent: "#60A5FA",
    aura: "radial-gradient(circle, rgba(96,165,250,0.38) 0%, rgba(79,70,229,0.18) 48%, transparent 76%)",
    border: "rgba(96, 165, 250, 0.5)",
    glow: "0 14px 34px rgba(2, 6, 23, 0.74), 0 0 24px rgba(96, 165, 250, 0.18)",
    textAccent: "#93C5FD",
    Icon: Glasses,
    springTarget: { y: -6, rotate: -1.8, scale: 1.025 },
    springConfig: { stiffness: 250, damping: 18, mass: 0.7 },
    messages: [
      "UI rapi, kode juga bersih.",
      "Detail kecil yang bikin beda.",
    ],
  },
  {
    id: "think",
    label: "Ide",
    src: profile.heroCutoutThink,
    animClass: "animate-hero-think",
    accent: "#818CF8",
    aura: "radial-gradient(circle, rgba(129,140,248,0.36) 0%, rgba(99,102,241,0.16) 48%, transparent 76%)",
    border: "rgba(129, 140, 248, 0.5)",
    glow: "0 14px 34px rgba(2, 6, 23, 0.74), 0 0 24px rgba(129, 140, 248, 0.18)",
    textAccent: "#A5B4FC",
    Icon: Lightbulb,
    springTarget: { y: -5, rotate: -2.4, scale: 1.018 },
    springConfig: { stiffness: 190, damping: 17, mass: 0.75 },
    messages: [
      "Lagi cari ide seru nih?",
      "Hmm... fitur apa lagi ya?",
    ],
  },
  {
    id: "excited",
    label: "Gas!",
    src: profile.heroCutoutExcited,
    animClass: "animate-hero-excited",
    accent: "#34D399",
    aura: "radial-gradient(circle, rgba(52,211,153,0.34) 0%, rgba(16,185,129,0.15) 48%, transparent 76%)",
    border: "rgba(52, 211, 153, 0.5)",
    glow: "0 14px 34px rgba(2, 6, 23, 0.74), 0 0 24px rgba(52, 211, 153, 0.18)",
    textAccent: "#6EE7B7",
    Icon: Zap,
    springTarget: { y: -11, rotate: 0, scale: 1.036 },
    springConfig: { stiffness: 310, damping: 14, mass: 0.55 },
    messages: [
      "Gas! Ayo kolaborasi bareng.",
      "Siap bikin web yang keren!",
    ],
  },
  {
    id: "surprised",
    label: "Kaget",
    src: profile.heroCutoutSurprised,
    animClass: "animate-hero-surprised",
    accent: "#FBBF24",
    aura: "radial-gradient(circle, rgba(251,191,36,0.32) 0%, rgba(245,158,11,0.14) 48%, transparent 76%)",
    border: "rgba(251, 191, 36, 0.5)",
    glow: "0 14px 34px rgba(2, 6, 23, 0.74), 0 0 24px rgba(251, 191, 36, 0.16)",
    textAccent: "#FCD34D",
    Icon: CircleAlert,
    springTarget: { y: -9, rotate: -1.4, scale: 1.03 },
    springConfig: { stiffness: 340, damping: 15, mass: 0.52 },
    messages: [
      "Eh, kaget! Diklik terus nih.",
      "Waduh, hampir jatuh kacamata.",
    ],
  },
  {
    id: "smile",
    label: "Sapa",
    src: profile.heroCutoutSmile,
    animClass: "animate-hero-nod",
    accent: "#7DD3FC",
    aura: "radial-gradient(circle, rgba(125,211,252,0.36) 0%, rgba(59,130,246,0.17) 46%, transparent 76%)",
    border: "rgba(125, 211, 252, 0.48)",
    glow: "0 14px 34px rgba(2, 6, 23, 0.72), 0 0 24px rgba(125, 211, 252, 0.16)",
    textAccent: "#BAE6FD",
    Icon: Smile,
    springTarget: { y: -7, rotate: -2.8, scale: 1.028 },
    springConfig: { stiffness: 240, damping: 16, mass: 0.65 },
    messages: [
      "Makasih udah mampir di sini!",
      "Lihat karya terbaik di bawah ya.",
    ],
  },
]

const DEFAULT_AURA =
  "radial-gradient(circle, rgba(125,211,252,0.34) 0%, rgba(59,130,246,0.16) 46%, transparent 76%)"

export function HeroCharacter() {
  const reduceMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const reactionTimerRef = useRef<number | null>(null)

  const [isHovered, setIsHovered] = useState(false)
  const [isBlinking, setIsBlinking] = useState(false)
  const [activeReactionIndex, setActiveReactionIndex] = useState<number | null>(
    null
  )
  const [clickCount, setClickCount] = useState(0)
  const [reactionTick, setReactionTick] = useState(0)

  const activeReaction =
    activeReactionIndex !== null ? REACTION_STYLES[activeReactionIndex] : null
  const isReacting = isHovered || activeReaction !== null

  // Pointer-tracking normalized coords (-1 to 1) relative to hero viewport
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.55 })
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.55 })

  // Subtle 2.5D head/torso tracking anchored near the waist so shoulders stay grounded
  const trackRotateZ = useTransform(smoothX, [-1, 1], [-2.8, 2.8])
  const trackRotateY = useTransform(smoothX, [-1, 1], [-6.5, 6.5])
  const trackRotateX = useTransform(smoothY, [-1, 1], [3, -2.5])
  const trackShiftX = useTransform(smoothX, [-1, 1], [-7, 7])
  const trackShiftY = useTransform(smoothY, [-1, 1], [-3, 4])

  // Glasses reflection subtly slides opposite the head tilt for realistic depth
  const glintShiftX = useTransform(smoothX, [-1, 1], [5, -5])
  const glintShiftY = useTransform(smoothY, [-1, 1], [3, -3])

  // Soft mouse follow across the whole screen (fine pointers only)
  useEffect(() => {
    if (reduceMotion) return
    const media = window.matchMedia("(pointer: fine)")
    if (!media.matches) return

    let rafId = 0
    let lastX = 0
    let lastY = 0

    const applyMove = () => {
      rafId = 0
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        pointerX.set(0)
        pointerY.set(0)
        return
      }
      const centerX = rect.left + rect.width * 0.5
      const centerY = rect.top + rect.height * 0.34
      const nx = Math.max(
        -1,
        Math.min(1, (lastX - centerX) / (window.innerWidth * 0.48))
      )
      const ny = Math.max(
        -1,
        Math.min(1, (lastY - centerY) / (window.innerHeight * 0.48))
      )
      pointerX.set(nx)
      pointerY.set(ny)
    }

    const onPointerMove = (e: PointerEvent) => {
      lastX = e.clientX
      lastY = e.clientY
      if (rafId === 0) rafId = window.requestAnimationFrame(applyMove)
    }

    const onMouseLeave = () => {
      pointerX.set(0)
      pointerY.set(0)
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    document.addEventListener("mouseleave", onMouseLeave)
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId)
      window.removeEventListener("pointermove", onPointerMove)
      document.removeEventListener("mouseleave", onMouseLeave)
    }
  }, [pointerX, pointerY, reduceMotion])

  // Organic periodic eye-blink loop (with occasional natural double-blink)
  useEffect(() => {
    if (reduceMotion) return
    let active = true
    let timeoutId = 0

    const scheduleBlink = (delayMs: number) => {
      timeoutId = window.setTimeout(() => {
        if (!active) return
        setIsBlinking(true)
        timeoutId = window.setTimeout(() => {
          if (!active) return
          setIsBlinking(false)
          const doDouble = Math.random() < 0.24
          if (doDouble) {
            timeoutId = window.setTimeout(() => {
              if (!active) return
              setIsBlinking(true)
              timeoutId = window.setTimeout(() => {
                if (!active) return
                setIsBlinking(false)
                scheduleBlink(3400 + Math.random() * 2400)
              }, 115)
            }, 130)
          } else {
            scheduleBlink(3100 + Math.random() * 2500)
          }
        }, 125)
      }, delayMs)
    }

    scheduleBlink(2100)
    return () => {
      active = false
      window.clearTimeout(timeoutId)
    }
  }, [reduceMotion])

  useEffect(() => {
    return () => {
      if (reactionTimerRef.current !== null) {
        window.clearTimeout(reactionTimerRef.current)
      }
    }
  }, [])

  const triggerReactionCycle = () => {
    const nextIndex = clickCount % REACTION_STYLES.length
    setClickCount((prev) => prev + 1)
    setActiveReactionIndex(nextIndex)
    setReactionTick((prev) => prev + 1)

    if (reactionTimerRef.current !== null) {
      window.clearTimeout(reactionTimerRef.current)
    }
    reactionTimerRef.current = window.setTimeout(() => {
      setActiveReactionIndex(null)
      reactionTimerRef.current = null
    }, REACTION_DURATION_MS)
  }

  // Determine which frame is currently visible (strictly mutually exclusive for zero arm ghosting)
  const showingClickPose = activeReaction !== null
  const showHoverSmile = !showingClickPose && isHovered
  const showBlink = !showingClickPose && !showHoverSmile && isBlinking
  const showNeutral = !showingClickPose && !showHoverSmile && !showBlink
  const showRefGlassesGlint = showNeutral || showBlink || showHoverSmile

  const activeMessage = activeReaction
    ? activeReaction.messages[
        Math.floor((clickCount - 1) / REACTION_STYLES.length) %
          activeReaction.messages.length
      ]
    : null

  const motionTarget = reduceMotion
    ? { y: 0, rotate: 0, scale: 1 }
    : activeReaction
      ? activeReaction.springTarget
      : showHoverSmile
        ? { y: -6, rotate: -2.2, scale: 1.024 }
        : { y: 0, rotate: 0, scale: 1 }

  const motionTransition = activeReaction
    ? { type: "spring" as const, ...activeReaction.springConfig }
    : { type: "spring" as const, stiffness: 240, damping: 16, mass: 0.65 }

  const animClass = reduceMotion
    ? ""
    : activeReaction
      ? activeReaction.animClass
      : showHoverSmile
        ? "animate-hero-nod"
        : "animate-hero-breathe"

  const animKey = activeReaction
    ? `react-${reactionTick}`
    : showHoverSmile
      ? "hover-smile"
      : "idle"

  const ReactionIcon = activeReaction ? activeReaction.Icon : Sparkles

  return (
    <div
      ref={containerRef}
      className="relative aspect-[757/906] w-[min(52svh,98vw)] sm:w-[min(56.8svh,580px)] md:w-[min(60.2svh,610px)]"
      style={{ perspective: "950px" }}
    >
      {/* Screen-reader live region announcing new character reaction message */}
      <span className="sr-only" aria-live="polite">
        {activeReaction && activeMessage
          ? `${activeReaction.label}: ${activeMessage}`
          : ""}
      </span>

      {/* Dynamic subtle ambient aura that shifts hue with each reaction */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isReacting ? 0.94 : 0.42,
          scale: isReacting ? 1.1 : 0.98,
        }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        style={{ background: activeReaction ? activeReaction.aura : DEFAULT_AURA }}
        className="pointer-events-none absolute left-1/2 top-[28%] h-[58%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen transition-[background] duration-300 will-change-transform"
      />

      {/* Pointer-following 2.5D head/torso tracking wrapper */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : {
                x: trackShiftX,
                y: trackShiftY,
                rotateZ: trackRotateZ,
                rotateY: trackRotateY,
                rotateX: trackRotateX,
                transformOrigin: "50% 92%",
              }
        }
        className="relative h-full w-full will-change-transform"
      >
        {/* Dynamic spring physics wrapper tailored per reaction style */}
        <motion.div
          animate={motionTarget}
          transition={motionTransition}
          className="relative h-full w-full will-change-transform"
          style={{ transformOrigin: "50% 88%" }}
        >
          {/* Keyed keyframe burst animation tailored uniquely per reaction */}
          <div
            key={animKey}
            className={`relative h-full w-full ${animClass}`}
            style={{ transformOrigin: "50% 92%" }}
          >
            {/* Base neutral frame */}
            <Image
              src={profile.heroCutout}
              alt={`Ilustrasi karakter ${profile.name}`}
              fill
              priority
              sizes="(max-width: 640px) 420px, (max-width: 1024px) 560px, 620px"
              className={`pointer-events-none select-none object-contain object-bottom transition-opacity duration-100 ease-out ${
                showNeutral || showBlink || showHoverSmile
                  ? "opacity-100"
                  : "opacity-0"
              }`}
              draggable={false}
            />

            {/* Natural eye-blink frame */}
            <Image
              src={profile.heroCutoutBlink}
              alt=""
              aria-hidden="true"
              fill
              priority
              sizes="(max-width: 640px) 420px, (max-width: 1024px) 560px, 620px"
              className={`pointer-events-none select-none object-contain object-bottom transition-opacity duration-[70ms] ease-out ${
                showBlink ? "opacity-100" : "opacity-0"
              }`}
              draggable={false}
            />

            {/* Preloaded expression frames (zero flicker, zero ghosting) */}
            {REACTION_STYLES.map((style) => {
              const isVisible =
                activeReaction?.id === style.id ||
                (showHoverSmile && style.id === "smile")
              return (
                <Image
                  key={style.id}
                  src={style.src}
                  alt=""
                  aria-hidden="true"
                  fill
                  priority
                  sizes="(max-width: 640px) 420px, (max-width: 1024px) 560px, 620px"
                  className={`pointer-events-none select-none object-contain object-bottom transition-opacity duration-150 ease-out ${
                    isVisible ? "opacity-100" : "opacity-0"
                  }`}
                  draggable={false}
                />
              )
            })}

            {/* Pointer-tracking glasses reflections (active only on reference-aligned frames) */}
            {showRefGlassesGlint && (
              <motion.div
                aria-hidden="true"
                style={reduceMotion ? undefined : { x: glintShiftX, y: glintShiftY }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  className={`animate-glasses-glint pointer-events-none absolute left-[46.6%] top-[22.2%] h-[6.2%] w-[11.6%] rounded-[38%] bg-[radial-gradient(ellipse_at_38%_34%,rgba(239,246,255,0.82)_0%,rgba(147,197,253,0.34)_44%,transparent_76%)] mix-blend-screen transition-opacity duration-200 ${
                    isReacting ? "opacity-90" : "opacity-75"
                  }`}
                />
                <div
                  style={{ animationDelay: "0.14s" }}
                  className={`animate-glasses-glint pointer-events-none absolute left-[60.2%] top-[23.6%] h-[5.9%] w-[9.6%] rounded-[38%] bg-[radial-gradient(ellipse_at_36%_34%,rgba(239,246,255,0.78)_0%,rgba(147,197,253,0.32)_44%,transparent_76%)] mix-blend-screen transition-opacity duration-200 ${
                    isReacting ? "opacity-90" : "opacity-75"
                  }`}
                />
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="animate-lens-sparkle pointer-events-none absolute left-[48.2%] top-[23.0%] h-[4.2%] w-[5%] text-[#F0F9FF] drop-shadow-[0_0_6px_rgba(186,230,253,0.95)]"
                >
                  <path
                    d="M12 0L14.3 9.7L24 12L14.3 14.3L12 24L9.7 14.3L0 12L9.7 9.7L12 0Z"
                    fill="currentColor"
                  />
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  style={{ animationDelay: "0.18s" }}
                  className="animate-lens-sparkle pointer-events-none absolute left-[61.6%] top-[24.4%] h-[3.4%] w-[4%] text-[#E0F2FE] drop-shadow-[0_0_5px_rgba(186,230,253,0.9)]"
                >
                  <path
                    d="M12 0L14.3 9.7L24 12L14.3 14.3L12 24L9.7 14.3L0 12L9.7 9.7L12 0Z"
                    fill="currentColor"
                  />
                </svg>
              </motion.div>
            )}

            {/* Unique per-reaction vector VFX */}
            <AnimatePresence mode="wait">
              {!reduceMotion && activeReaction?.id === "wink" && (
                <motion.div
                  key={`fx-wink-${reactionTick}`}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0"
                >
                  <motion.svg
                    viewBox="0 0 24 24"
                    fill="none"
                    initial={{ opacity: 0, scale: 0.2, rotate: -30 }}
                    animate={{ opacity: 1, scale: [0.3, 1.2, 0.95], rotate: 12 }}
                    exit={{ opacity: 0, scale: 0.3 }}
                    transition={{ duration: 0.45 }}
                    className="absolute left-[14%] top-[22%] h-[6%] w-[7%] text-[#67E8F9] drop-shadow-[0_0_10px_rgba(34,211,238,0.95)]"
                  >
                    <path
                      d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z"
                      fill="currentColor"
                    />
                  </motion.svg>
                  <motion.div
                    initial={{ opacity: 0.9, scale: 0.4 }}
                    animate={{ opacity: 0, scale: 1.5 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="absolute left-[14%] top-[22%] h-10 w-10 -translate-x-1/4 -translate-y-1/4 rounded-full border-2 border-[#22D3EE]"
                  />
                </motion.div>
              )}

              {!reduceMotion && activeReaction?.id === "cool" && (
                <motion.div
                  key={`fx-cool-${reactionTick}`}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0"
                >
                  {/* Diagonal anime lens flash sweep across glasses */}
                  <div className="absolute left-[38%] top-[20%] h-[10%] w-[32%] overflow-hidden rounded-full">
                    <div className="animate-glasses-sweep h-full w-[42%] bg-gradient-to-r from-transparent via-[#E0F2FE] to-transparent opacity-90" />
                  </div>
                  <motion.svg
                    viewBox="0 0 24 24"
                    fill="none"
                    initial={{ opacity: 0, scale: 0.2 }}
                    animate={{ opacity: [0, 1, 0.85], scale: [0.2, 1.3, 0.95] }}
                    exit={{ opacity: 0, scale: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.14 }}
                    className="absolute left-[63%] top-[21.5%] h-[5.6%] w-[6.6%] text-[#E0F2FE] drop-shadow-[0_0_12px_rgba(96,165,250,1)]"
                  >
                    <path
                      d="M12 0L14.3 9.7L24 12L14.3 14.3L12 24L9.7 14.3L0 12L9.7 9.7L12 0Z"
                      fill="currentColor"
                    />
                  </motion.svg>
                </motion.div>
              )}

              {!reduceMotion && activeReaction?.id === "think" && (
                <motion.div
                  key={`fx-think-${reactionTick}`}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0"
                >
                  {[
                    { left: "22%", top: "24%", size: 8, delay: 0.05 },
                    { left: "17%", top: "19%", size: 12, delay: 0.15 },
                    { left: "12%", top: "13%", size: 16, delay: 0.25 },
                  ].map((dot, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0.3, y: 8 }}
                      animate={{ opacity: 0.92, scale: 1, y: [0, -4, 0] }}
                      exit={{ opacity: 0, scale: 0.3 }}
                      transition={{
                        delay: dot.delay,
                        duration: 0.45,
                        y: {
                          repeat: Infinity,
                          duration: 2.2,
                          ease: "easeInOut",
                          delay: dot.delay,
                        },
                      }}
                      style={{
                        left: dot.left,
                        top: dot.top,
                        width: `${dot.size}px`,
                        height: `${dot.size}px`,
                      }}
                      className="absolute rounded-full border border-[#A5B4FC]/80 bg-[#1E1B4B]/80 shadow-[0_0_10px_rgba(129,140,248,0.55)]"
                    />
                  ))}
                </motion.div>
              )}

              {!reduceMotion && activeReaction?.id === "excited" && (
                <motion.svg
                  key={`fx-excited-${reactionTick}`}
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  fill="none"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: [0, 1, 0.85], scale: [0.65, 1.08, 1] }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute left-[10%] top-[4%] h-[20%] w-[24%] text-[#34D399] drop-shadow-[0_0_8px_rgba(52,211,153,0.85)]"
                >
                  <path
                    d="M60 12V30M26 26L40 40M94 26L80 40M14 60H32"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M88 58L91 66L99 69L91 72L88 80L85 72L77 69L85 66L88 58Z"
                    fill="#6EE7B7"
                  />
                </motion.svg>
              )}

              {!reduceMotion && activeReaction?.id === "surprised" && (
                <motion.svg
                  key={`fx-surprised-${reactionTick}`}
                  aria-hidden="true"
                  viewBox="0 0 90 90"
                  fill="none"
                  initial={{ opacity: 0, scale: 0.3, y: 12, rotate: -14 }}
                  animate={{
                    opacity: 1,
                    scale: [0.3, 1.18, 1],
                    y: 0,
                    rotate: -8,
                  }}
                  exit={{ opacity: 0, scale: 0.4, y: -6 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute left-[14%] top-[7%] h-[15%] w-[18%] text-[#FBBF24] drop-shadow-[0_0_10px_rgba(251,191,36,0.9)]"
                >
                  <path
                    d="M28 16L25 50M54 14L47 48"
                    stroke="currentColor"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <circle cx="24" cy="68" r="5.5" fill="currentColor" />
                  <circle cx="44" cy="66" r="5.5" fill="currentColor" />
                </motion.svg>
              )}

              {!reduceMotion &&
                (activeReaction?.id === "smile" || showHoverSmile) && (
                  <motion.div
                    key={
                      activeReaction
                        ? `fx-smile-${reactionTick}`
                        : "fx-hover-smile"
                    }
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="pointer-events-none absolute inset-0"
                  >
                    <motion.svg
                      viewBox="0 0 24 24"
                      fill="none"
                      initial={{ opacity: 0, scale: 0.2, rotate: -20, y: 6 }}
                      animate={{ opacity: 1, scale: 1, rotate: 8, y: 0 }}
                      exit={{ opacity: 0, scale: 0.3, y: -4 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      className="absolute right-[13%] top-[10%] h-[5.5%] w-[6.5%] text-[#BAE6FD] drop-shadow-[0_0_8px_rgba(125,211,252,0.9)]"
                    >
                      <path
                        d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
                        fill="currentColor"
                      />
                    </motion.svg>
                    <motion.svg
                      viewBox="0 0 24 24"
                      fill="none"
                      initial={{ opacity: 0, scale: 0.2, rotate: 18, y: 6 }}
                      animate={{ opacity: 0.9, scale: 0.85, rotate: -10, y: 0 }}
                      exit={{ opacity: 0, scale: 0.3, y: -4 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 18,
                        delay: 0.06,
                      }}
                      className="absolute left-[18%] top-[18%] h-[3.8%] w-[4.5%] text-[#E0F2FE] drop-shadow-[0_0_6px_rgba(186,230,253,0.9)]"
                    >
                      <path
                        d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
                        fill="currentColor"
                      />
                    </motion.svg>
                  </motion.div>
                )}
            </AnimatePresence>

            {/* Speech bubble: dynamic message, mood tag, timer bar & directional tail */}
            <AnimatePresence mode="wait">
              {activeReaction && activeMessage ? (
                <motion.div
                  key={`bubble-${reactionTick}`}
                  aria-hidden="true"
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.82, y: 12, x: -8 }
                  }
                  animate={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, scale: 1, y: 0, x: 0 }
                  }
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.88, y: 6 }
                  }
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  style={{
                    borderColor: activeReaction.border,
                    boxShadow: activeReaction.glow,
                  }}
                  className="pointer-events-none absolute right-1 top-[1%] z-40 max-w-[178px] rounded-2xl border bg-[#071126]/92 px-3.5 py-2.5 backdrop-blur-md sm:-right-[10%] sm:top-[14%] sm:max-w-[228px] sm:px-4 sm:py-3 md:-right-[18%] lg:-right-[24%]"
                >
                  {/* Subtle directional speech pointer toward character (desktop/tablet) */}
                  <span
                    aria-hidden="true"
                    style={{
                      borderLeftColor: activeReaction.border,
                      borderBottomColor: activeReaction.border,
                    }}
                    className="pointer-events-none absolute -left-[7px] bottom-5 hidden h-3 w-3 rotate-45 border-b border-l bg-[#071126]/92 sm:block"
                  />

                  {/* Top mood badge + cycle indicator */}
                  <div className="mb-1 flex items-center justify-between gap-3">
                    <span
                      style={{ color: activeReaction.textAccent }}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
                    >
                      <ReactionIcon size={12} aria-hidden />
                      <span>{activeReaction.label}</span>
                    </span>
                    <span className="font-mono text-[10px] text-[#94A3B8]">
                      {(activeReactionIndex ?? 0) + 1}/{REACTION_STYLES.length}
                    </span>
                  </div>

                  {/* Distinct reaction sentence */}
                  <p className="font-display text-xs font-semibold leading-snug tracking-tight text-[#F0F9FF] sm:text-[13.5px]">
                    {activeMessage}
                  </p>

                  {/* Subtle bottom timer progress bar */}
                  {!reduceMotion && (
                    <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        style={{
                          backgroundColor: activeReaction.accent,
                          animationDuration: `${REACTION_DURATION_MS}ms`,
                        }}
                        className="animate-bubble-timer h-full w-full"
                      />
                    </div>
                  )}
                </motion.div>
              ) : (
                showHoverSmile && (
                  <motion.div
                    key="bubble-hover"
                    aria-hidden="true"
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.84, y: 10, x: -6 }
                    }
                    animate={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1, y: 0, x: 0 }
                    }
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.88, y: 6 }
                    }
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    className="pointer-events-none absolute right-2 top-[12%] z-40 inline-flex items-center gap-1.5 rounded-full border border-[#93C5FD]/45 bg-[#08132B]/92 px-3 py-1.5 font-display text-xs font-semibold tracking-wide text-[#E0F2FE] shadow-[0_10px_26px_rgba(2,6,23,0.65)] backdrop-blur-md sm:right-[1%] sm:top-[24%] sm:text-[13px]"
                  >
                    <Sparkles
                      size={13}
                      className="text-[#7DD3FC]"
                      aria-hidden
                    />
                    <span>Halo! Coba klik</span>
                  </motion.div>
                )
              )}
            </AnimatePresence>

            {/* Interactive silhouette-shaped hit target (head + torso only, never steals sky) */}
            <button
              type="button"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onFocus={() => setIsHovered(true)}
              onBlur={() => setIsHovered(false)}
              onClick={triggerReactionCycle}
              aria-label={`Sapa karakter ${profile.shortName}, klik untuk ganti ekspresi dan kalimat`}
              className="pointer-events-auto absolute bottom-[6%] left-[12%] right-[12%] top-[4%] cursor-pointer rounded-t-[48%] bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
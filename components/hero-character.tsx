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
import { profile } from "@/lib/data"
import { HERO_MESSAGES_EN, useLanguage } from "@/lib/i18n"

type ClickReactionId = "wink" | "cool" | "think" | "excited" | "surprised"

type ReactionConfig = {
  id: ClickReactionId
  src: string
  aura: string
  springTarget: { y: number; rotate: number; scale: number }
  springConfig: { stiffness: number; damping: number; mass: number }
  messages: string[]
}

const REACTION_DURATION_MS = 4200

// Hover uses `smile` exclusively; clicking cycles strictly through 5 distinct poses
// so `smile` never repeats twice in a row.
const CLICK_REACTIONS: ReactionConfig[] = [
  {
    id: "wink",
    src: profile.heroCutoutWink,
    aura: "radial-gradient(circle, rgba(125,211,252,0.22) 0%, rgba(59,130,246,0.09) 48%, transparent 76%)",
    springTarget: { y: -4.5, rotate: 1.3, scale: 1.015 },
    springConfig: { stiffness: 120, damping: 19, mass: 0.92 },
    messages: [
      "Lagi mampir lihat karya ya? Santai aja.",
      "Kalau ada ide menarik, ngobrol yuk.",
    ],
  },
  {
    id: "cool",
    src: profile.heroCutoutCool,
    aura: "radial-gradient(circle, rgba(147,197,253,0.22) 0%, rgba(79,70,229,0.09) 48%, transparent 76%)",
    springTarget: { y: -3.2, rotate: -1.1, scale: 1.012 },
    springConfig: { stiffness: 112, damping: 20, mass: 0.96 },
    messages: [
      "Tampilan rapi penting, kode juga harus bersih.",
      "Biasanya hal kecil yang paling kerasa bedanya.",
    ],
  },
  {
    id: "think",
    src: profile.heroCutoutThink,
    aura: "radial-gradient(circle, rgba(165,180,252,0.2) 0%, rgba(99,102,241,0.08) 48%, transparent 76%)",
    springTarget: { y: -2.4, rotate: -1.4, scale: 1.008 },
    springConfig: { stiffness: 102, damping: 20, mass: 1.04 },
    messages: [
      "Hmm, proyek berikutnya enaknya bikin apa ya?",
      "Lagi nyari referensi atau mau kolaborasi?",
    ],
  },
  {
    id: "excited",
    src: profile.heroCutoutExcited,
    aura: "radial-gradient(circle, rgba(110,231,183,0.18) 0%, rgba(56,189,248,0.08) 48%, transparent 76%)",
    springTarget: { y: -6, rotate: 0.4, scale: 1.018 },
    springConfig: { stiffness: 132, damping: 18, mass: 0.88 },
    messages: [
      "Asyik! Ayo bangun sesuatu yang kepakai.",
      "Kalau cocok, kita eksekusi bareng.",
    ],
  },
  {
    id: "surprised",
    src: profile.heroCutoutSurprised,
    aura: "radial-gradient(circle, rgba(253,230,138,0.16) 0%, rgba(147,197,253,0.08) 48%, transparent 76%)",
    springTarget: { y: -5, rotate: -0.7, scale: 1.014 },
    springConfig: { stiffness: 128, damping: 19, mass: 0.9 },
    messages: [
      "Eh, kaget — ternyata ada yang klik juga.",
      "Pelan-pelan, kacamatanya hampir melorot.",
    ],
  },
]

const HOVER_SPRING_TARGET = { y: -3.5, rotate: -0.9, scale: 1.012 }
const IDLE_SPRING_TARGET = { y: 0, rotate: 0, scale: 1 }
const DEFAULT_SPRING_CONFIG = { stiffness: 112, damping: 20, mass: 0.95 }
const POSE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const DEFAULT_AURA_DARK =
  "radial-gradient(circle, rgba(125,211,252,0.22) 0%, rgba(59,130,246,0.1) 46%, transparent 76%)"
const DEFAULT_AURA_LIGHT =
  "radial-gradient(circle, rgba(254,215,170,0.42) 0%, rgba(251,146,60,0.12) 48%, transparent 76%)"

export function HeroCharacter({ isLight = false }: { isLight?: boolean }) {
  const reduceMotion = useReducedMotion()
  const { lang, t } = useLanguage()
  const containerRef = useRef<HTMLDivElement>(null)
  const reactionTimerRef = useRef<number | null>(null)
  const clickCountRef = useRef(0)

  const [isHovered, setIsHovered] = useState(false)
  const [hoverSuppressed, setHoverSuppressed] = useState(false)
  const [isBlinking, setIsBlinking] = useState(false)
  const [activeReactionIndex, setActiveReactionIndex] = useState<number | null>(
    null
  )
  const [messageVariant, setMessageVariant] = useState(0)
  const [reactionTick, setReactionTick] = useState(0)

  const activeReaction =
    activeReactionIndex !== null ? CLICK_REACTIONS[activeReactionIndex] : null
  const showHoverSmile = activeReaction === null && isHovered && !hoverSuppressed
  const isReacting = showHoverSmile || activeReaction !== null

  // Pointer-tracking normalized coords (-1 to 1) relative to hero viewport
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 })

  // Subtle 2.5D head/torso tracking anchored near the waist so shoulders stay grounded
  const trackRotateZ = useTransform(smoothX, [-1, 1], [-2.2, 2.2])
  const trackRotateY = useTransform(smoothX, [-1, 1], [-5.2, 5.2])
  const trackRotateX = useTransform(smoothY, [-1, 1], [2.4, -2])
  const trackShiftX = useTransform(smoothX, [-1, 1], [-5, 5])
  const trackShiftY = useTransform(smoothY, [-1, 1], [-2, 3])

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
    const step = clickCountRef.current
    clickCountRef.current = step + 1
    const nextIndex = step % CLICK_REACTIONS.length
    const nextVariant = Math.floor(step / CLICK_REACTIONS.length)

    // Suppress hover `smile` for the rest of this hover session so it never replays
    // once the click reaction finishes while the cursor stays on the character.
    setHoverSuppressed(true)
    setActiveReactionIndex(nextIndex)
    setMessageVariant(nextVariant)
    setReactionTick((prev) => prev + 1)

    if (reactionTimerRef.current !== null) {
      window.clearTimeout(reactionTimerRef.current)
    }
    reactionTimerRef.current = window.setTimeout(() => {
      setActiveReactionIndex(null)
      reactionTimerRef.current = null
    }, REACTION_DURATION_MS)
  }

  // Strictly mutually exclusive visible layers for clean swaps with zero ghosting
  const showBlink = activeReaction === null && !showHoverSmile && isBlinking
  const showNeutral = activeReaction === null && !showHoverSmile
  const showRefGlassesGlint = showNeutral || showHoverSmile

  const activeMessages = activeReaction
    ? lang === "en"
      ? HERO_MESSAGES_EN[activeReaction.id] ?? activeReaction.messages
      : activeReaction.messages
    : null
  const activeMessage = activeMessages
    ? activeMessages[messageVariant % activeMessages.length]
    : null

  const motionTarget = reduceMotion
    ? IDLE_SPRING_TARGET
    : activeReaction
      ? activeReaction.springTarget
      : showHoverSmile
        ? HOVER_SPRING_TARGET
        : IDLE_SPRING_TARGET

  const motionTransition = activeReaction
    ? { type: "spring" as const, ...activeReaction.springConfig }
    : { type: "spring" as const, ...DEFAULT_SPRING_CONFIG }

  return (
    <div
      ref={containerRef}
      className="relative aspect-[757/906] w-[min(49svh,90vw)] sm:w-[min(52svh,500px)] md:w-[min(54svh,520px)] lg:w-[min(60.2svh,600px)]"
      style={{ perspective: "950px" }}
    >
      {/* Screen-reader live announcement for dialogue changes */}
      <span className="sr-only" aria-live="polite">
        {activeMessage ?? ""}
      </span>

      {/* Soft moonlit / sunrise ambient aura */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isReacting ? 0.78 : isLight ? 0.52 : 0.4,
          scale: isReacting ? 1.04 : 0.98,
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: activeReaction
            ? activeReaction.aura
            : isLight
              ? DEFAULT_AURA_LIGHT
              : DEFAULT_AURA_DARK,
        }}
        className={`pointer-events-none absolute left-1/2 top-[28%] h-[58%] w-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[background] duration-500 will-change-transform ${
          isLight ? "mix-blend-soft-light" : "mix-blend-screen"
        }`}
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
        {/* Smooth spring pose wrapper — never remounted so transitions stay seamless */}
        <motion.div
          animate={motionTarget}
          transition={motionTransition}
          className="relative h-full w-full will-change-transform"
          style={{ transformOrigin: "50% 88%" }}
        >
          {/* Continuous calm idle breath — stays mounted permanently for zero jump */}
          <div
            className={`relative h-full w-full ${
              reduceMotion ? "" : "animate-hero-breathe"
            }`}
            style={{ transformOrigin: "50% 92%" }}
          >
            {/* Base neutral frame (layered beneath active reactions for zero-dip crossfade) */}
            <motion.div
              initial={false}
              animate={
                reduceMotion
                  ? { opacity: showNeutral ? 1 : 0 }
                  : {
                      opacity: showNeutral ? 1 : 0,
                      scale: showNeutral ? 1 : 0.99,
                    }
              }
              transition={{
                duration: reduceMotion ? 0.1 : showNeutral ? 0.42 : 0.48,
                ease: POSE_EASE,
              }}
              className={`pointer-events-none absolute inset-0 will-change-[opacity,transform] ${
                showNeutral ? "z-10" : "z-0"
              }`}
              style={{ transformOrigin: "50% 90%" }}
            >
              <Image
                src={profile.heroCutout}
                alt={`Ilustrasi karakter ${profile.name}`}
                fill
                priority
                sizes="(max-width: 640px) 400px, (max-width: 1024px) 540px, 600px"
                className="pointer-events-none select-none object-contain object-bottom"
                draggable={false}
              />
            </motion.div>

            {/* Natural eye-blink frame (snappy blink transition) */}
            <motion.div
              initial={false}
              animate={{ opacity: showBlink ? 1 : 0 }}
              transition={{
                duration: showBlink ? 0.085 : 0.11,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-0 z-[12] will-change-[opacity]"
            >
              <Image
                src={profile.heroCutoutBlink}
                alt=""
                aria-hidden="true"
                fill
                priority
                sizes="(max-width: 640px) 400px, (max-width: 1024px) 540px, 600px"
                className="pointer-events-none select-none object-contain object-bottom"
                draggable={false}
              />
            </motion.div>

            {/* Hover-only smile frame (soft welcoming dissolve) */}
            <motion.div
              initial={false}
              animate={
                reduceMotion
                  ? { opacity: showHoverSmile ? 1 : 0 }
                  : {
                      opacity: showHoverSmile ? 1 : 0,
                      scale: showHoverSmile ? 1 : 0.99,
                      y: showHoverSmile ? 0 : 4,
                    }
              }
              transition={{
                duration: reduceMotion ? 0.1 : showHoverSmile ? 0.36 : 0.32,
                ease: POSE_EASE,
              }}
              className={`pointer-events-none absolute inset-0 will-change-[opacity,transform] ${
                showHoverSmile ? "z-[15]" : "z-[5]"
              }`}
              style={{ transformOrigin: "50% 90%" }}
            >
              <Image
                src={profile.heroCutoutSmile}
                alt=""
                aria-hidden="true"
                fill
                priority
                sizes="(max-width: 640px) 400px, (max-width: 1024px) 540px, 600px"
                className="pointer-events-none select-none object-contain object-bottom"
                draggable={false}
              />
            </motion.div>

            {/* Preloaded click reaction frames (layered silky cross-dissolve with gentle settle) */}
            {CLICK_REACTIONS.map((style) => {
              const isCurrent = activeReaction?.id === style.id
              return (
                <motion.div
                  key={style.id}
                  initial={false}
                  animate={
                    reduceMotion
                      ? { opacity: isCurrent ? 1 : 0 }
                      : {
                          opacity: isCurrent ? 1 : 0,
                          scale: isCurrent ? 1 : 0.985,
                          y: isCurrent ? 0 : 6,
                        }
                  }
                  transition={{
                    opacity: {
                      duration: reduceMotion ? 0.1 : isCurrent ? 0.42 : 0.36,
                      ease: POSE_EASE,
                    },
                    scale: {
                      duration: isCurrent ? 0.52 : 0.38,
                      ease: POSE_EASE,
                    },
                    y: {
                      duration: isCurrent ? 0.52 : 0.38,
                      ease: POSE_EASE,
                    },
                  }}
                  className={`pointer-events-none absolute inset-0 will-change-[opacity,transform] ${
                    isCurrent ? "z-20" : "z-[6]"
                  }`}
                  style={{ transformOrigin: "50% 90%" }}
                >
                  <Image
                    src={style.src}
                    alt=""
                    aria-hidden="true"
                    fill
                    priority
                    sizes="(max-width: 640px) 400px, (max-width: 1024px) 540px, 600px"
                    className="pointer-events-none select-none object-contain object-bottom"
                    draggable={false}
                  />
                </motion.div>
              )
            })}

            {/* Pointer-tracking glasses reflections (smoothly faded instead of hard mount/unmount) */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ opacity: showRefGlassesGlint ? 1 : 0 }}
              transition={{ duration: 0.35, ease: POSE_EASE }}
              style={reduceMotion ? undefined : { x: glintShiftX, y: glintShiftY }}
              className="pointer-events-none absolute inset-0 z-[22] will-change-[opacity,transform]"
            >
              <div
                className={`animate-glasses-glint pointer-events-none absolute left-[46.6%] top-[22.2%] h-[6.2%] w-[11.6%] rounded-[38%] bg-[radial-gradient(ellipse_at_38%_34%,rgba(239,246,255,0.78)_0%,rgba(147,197,253,0.3)_44%,transparent_76%)] mix-blend-screen transition-opacity duration-300 ${
                  isReacting ? "opacity-85" : "opacity-70"
                }`}
              />
              <div
                style={{ animationDelay: "0.14s" }}
                className={`animate-glasses-glint pointer-events-none absolute left-[60.2%] top-[23.6%] h-[5.9%] w-[9.6%] rounded-[38%] bg-[radial-gradient(ellipse_at_36%_34%,rgba(239,246,255,0.74)_0%,rgba(147,197,253,0.28)_44%,transparent_76%)] mix-blend-screen transition-opacity duration-300 ${
                  isReacting ? "opacity-85" : "opacity-70"
                }`}
              />
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="animate-lens-sparkle pointer-events-none absolute left-[48.2%] top-[23.0%] h-[4%] w-[4.8%] text-[#F0F9FF] drop-shadow-[0_0_5px_rgba(186,230,253,0.85)]"
              >
                <path
                  d="M12 0L14.3 9.7L24 12L14.3 14.3L12 24L9.7 14.3L0 12L9.7 9.7L12 0Z"
                  fill="currentColor"
                />
              </svg>
            </motion.div>

            {/* Subtle diagonal lens glint strictly on the glasses-adjust pose */}
            <AnimatePresence mode="wait">
              {!reduceMotion && activeReaction?.id === "cool" && (
                <motion.div
                  key={`fx-cool-${reactionTick}`}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0"
                >
                  <div className="absolute left-[38%] top-[20%] h-[10%] w-[30%] overflow-hidden rounded-full">
                    <div className="animate-glasses-sweep h-full w-[38%] bg-gradient-to-r from-transparent via-[#F0F9FF]/85 to-transparent" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Interactive silhouette-shaped hit target (permanently mounted for stable focus) */}
            <button
              type="button"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setIsHovered(true)
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") {
                  setIsHovered(false)
                  setHoverSuppressed(false)
                }
              }}
              onFocus={() => setIsHovered(true)}
              onBlur={() => {
                setIsHovered(false)
                setHoverSuppressed(false)
              }}
              onClick={triggerReactionCycle}
              aria-label={`Sapa karakter ${profile.shortName}, klik untuk ganti ekspresi dan kalimat`}
              className="pointer-events-auto absolute bottom-[6%] left-[12%] right-[12%] top-[4%] z-30 cursor-pointer rounded-t-[48%] bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93C5FD]"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Simple, crisp speech bubble placed OUTSIDE the character silhouette:
          - Mobile & tablet (< lg): centered cleanly in open sky ABOVE hair
          - Desktop (lg+): floated to the right with generous clearance past head & hands */}
      <AnimatePresence mode="wait">
        {activeReaction && activeMessage ? (
          <motion.div
            key={`bubble-${reactionTick}`}
            aria-hidden="true"
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }
            }
            animate={
              reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reduceMotion
                ? { opacity: 0, transition: { duration: 0.12 } }
                : {
                    opacity: 0,
                    y: -6,
                    scale: 0.96,
                    transition: { duration: 0.18, ease: POSE_EASE },
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0.16 }
                : { type: "spring", stiffness: 240, damping: 24, mass: 0.75 }
            }
            className={`pointer-events-none absolute bottom-[calc(100%+16px)] left-1/2 z-40 w-[min(calc(100vw-2.5rem),256px)] -translate-x-1/2 rounded-2xl border px-4 py-2.5 text-center shadow-[0_10px_28px_rgba(2,6,23,0.32)] lg:bottom-auto lg:left-[calc(78%+30px)] lg:top-[18%] lg:w-max lg:max-w-[248px] lg:translate-x-0 lg:text-left ${
              isLight
                ? "border-[#0F172A]/15 bg-[#0F172A] text-[#F8FAFC]"
                : "border-white/80 bg-[#F8FAFC] text-[#0F172A]"
            }`}
          >
            {/* Simple matching tail (points down on mobile/tablet, left on desktop) */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-[5px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 lg:-left-[5px] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 ${
                isLight ? "bg-[#0F172A]" : "bg-[#F8FAFC]"
              }`}
            />

            <p className="relative text-[13px] font-medium leading-snug sm:text-[13.5px]">
              {activeMessage}
            </p>
          </motion.div>
        ) : (
          showHoverSmile && (
            <motion.div
              key="bubble-hover"
              aria-hidden="true"
              initial={
                reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.95 }
              }
              animate={
                reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                reduceMotion
                  ? { opacity: 0, transition: { duration: 0.12 } }
                  : {
                      opacity: 0,
                      y: -4,
                      scale: 0.96,
                      transition: { duration: 0.16, ease: POSE_EASE },
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0.16 }
                  : { type: "spring", stiffness: 240, damping: 24, mass: 0.75 }
              }
              className={`pointer-events-none absolute bottom-[calc(100%+16px)] left-1/2 z-40 w-max -translate-x-1/2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-[0_8px_22px_rgba(2,6,23,0.3)] lg:bottom-auto lg:left-[calc(78%+30px)] lg:top-[20%] lg:translate-x-0 ${
                isLight
                  ? "border-[#0F172A]/15 bg-[#0F172A] text-[#F8FAFC]"
                  : "border-white/80 bg-[#F8FAFC] text-[#0F172A]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-[4px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 lg:-left-[4px] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 ${
                  isLight ? "bg-[#0F172A]" : "bg-[#F8FAFC]"
                }`}
              />
              <span className="relative">{t.hero.hoverBubble}</span>
            </motion.div>
          )
        )}
      </AnimatePresence>
    </div>
  )
}

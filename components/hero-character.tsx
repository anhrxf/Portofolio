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
import { Sparkles } from "lucide-react"
import { profile } from "@/lib/data"

export function HeroCharacter() {
  const reduceMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const tapTimerRef = useRef<number | null>(null)
  const nodTimerRef = useRef<number | null>(null)

  const [isHovered, setIsHovered] = useState(false)
  const [tapSmiling, setTapSmiling] = useState(false)
  const [isBlinking, setIsBlinking] = useState(false)
  const [nodTick, setNodTick] = useState(0)

  const isReacting = isHovered || tapSmiling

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
      // Only track while hero character is visible on screen
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        pointerX.set(0)
        pointerY.set(0)
        return
      }
      const centerX = rect.left + rect.width * 0.5
      const centerY = rect.top + rect.height * 0.34
      const nx = Math.max(-1, Math.min(1, (lastX - centerX) / (window.innerWidth * 0.48)))
      const ny = Math.max(-1, Math.min(1, (lastY - centerY) / (window.innerHeight * 0.48)))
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
      if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current)
      if (nodTimerRef.current !== null) window.clearTimeout(nodTimerRef.current)
    }
  }, [])

  const triggerCheerfulTap = () => {
    setTapSmiling(true)
    setNodTick((n) => n + 1)
    if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current)
    tapTimerRef.current = window.setTimeout(() => {
      setTapSmiling(false)
      tapTimerRef.current = null
    }, 1750)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
    if (nodTimerRef.current !== null) window.clearTimeout(nodTimerRef.current)
    nodTimerRef.current = window.setTimeout(() => {
      setNodTick((n) => n + 1)
    }, 20)
  }

  const showSmile = isReacting
  const showBlink = !showSmile && isBlinking

  return (
    <div
      ref={containerRef}
      className="relative aspect-[757/906] w-[min(52svh,98vw)] sm:w-[min(56.8svh,580px)] md:w-[min(60.2svh,610px)]"
      style={{ perspective: "950px" }}
    >
      {/* Dynamic subtle ambient aura that warms when character smiles */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: showSmile ? 0.92 : 0.42,
          scale: showSmile ? 1.08 : 0.98,
        }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-1/2 top-[28%] h-[58%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(125,211,252,0.34)_0%,rgba(59,130,246,0.16)_46%,transparent_76%)] mix-blend-screen will-change-transform"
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
        {/* Idle breathing animation + happy hover/tap tilt & bounce */}
        <motion.div
          animate={
            reduceMotion
              ? { y: 0, rotate: 0, scale: 1 }
              : showSmile
                ? {
                    y: -7,
                    rotate: -3.2,
                    scale: 1.028,
                  }
                : {
                    y: 0,
                    rotate: 0,
                    scale: 1,
                  }
          }
          transition={{
            type: "spring",
            stiffness: 240,
            damping: 16,
            mass: 0.65,
          }}
          className="relative h-full w-full will-change-transform"
          style={{ transformOrigin: "50% 88%" }}
        >
          {/* Subtle continuous idle breath + playful tap nod */}
          <div
            key={nodTick > 0 ? `nod-${nodTick}` : "idle"}
            className={`relative h-full w-full ${
              !reduceMotion
                ? nodTick > 0 && showSmile
                  ? "animate-hero-nod"
                  : "animate-hero-breathe"
                : ""
            }`}
            style={{ transformOrigin: "50% 92%" }}
          >
            {/* Base neutral frame */}
            <Image
              src={profile.heroCutout}
              alt={`Ilustrasi karakter ${profile.name}`}
              fill
              priority
              sizes="(max-width: 640px) 420px, (max-width: 1024px) 560px, 620px"
              className="pointer-events-none select-none object-contain object-bottom"
              draggable={false}
            />

            {/* Natural eye-blink frame (preloaded for zero-flicker blink) */}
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

            {/* Happy smiling reaction frame (crossfades smoothly on hover/touch) */}
            <Image
              src={profile.heroCutoutSmile}
              alt=""
              aria-hidden="true"
              fill
              priority
              sizes="(max-width: 640px) 420px, (max-width: 1024px) 560px, 620px"
              className={`pointer-events-none select-none object-contain object-bottom transition-opacity duration-200 ease-out ${
                showSmile ? "opacity-100" : "opacity-0"
              }`}
              draggable={false}
            />

            {/* Pointer-tracking glasses reflections + subtle starlight glints */}
            <motion.div
              aria-hidden="true"
              style={reduceMotion ? undefined : { x: glintShiftX, y: glintShiftY }}
              className="pointer-events-none absolute inset-0"
            >
              <div
                className={`animate-glasses-glint pointer-events-none absolute left-[46.6%] top-[22.2%] h-[6.2%] w-[11.6%] rounded-[38%] bg-[radial-gradient(ellipse_at_38%_34%,rgba(239,246,255,0.82)_0%,rgba(147,197,253,0.34)_44%,transparent_76%)] mix-blend-screen transition-opacity duration-200 ${
                  showSmile ? "opacity-90" : "opacity-75"
                }`}
              />
              <div
                style={{ animationDelay: "0.14s" }}
                className={`animate-glasses-glint pointer-events-none absolute left-[60.2%] top-[23.6%] h-[5.9%] w-[9.6%] rounded-[38%] bg-[radial-gradient(ellipse_at_36%_34%,rgba(239,246,255,0.78)_0%,rgba(147,197,253,0.32)_44%,transparent_76%)] mix-blend-screen transition-opacity duration-200 ${
                  showSmile ? "opacity-90" : "opacity-75"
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

            {/* Cheerful anime sparkles that bloom beside head when smiling */}
            <AnimatePresence>
              {showSmile && !reduceMotion && (
                <>
                  <motion.svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    initial={{ opacity: 0, scale: 0.2, rotate: -20, y: 6 }}
                    animate={{ opacity: 1, scale: 1, rotate: 8, y: 0 }}
                    exit={{ opacity: 0, scale: 0.3, y: -4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    className="pointer-events-none absolute right-[13%] top-[10%] h-[5.5%] w-[6.5%] text-[#BAE6FD] drop-shadow-[0_0_8px_rgba(125,211,252,0.9)]"
                  >
                    <path
                      d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
                      fill="currentColor"
                    />
                  </motion.svg>
                  <motion.svg
                    aria-hidden="true"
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
                    className="pointer-events-none absolute left-[18%] top-[18%] h-[3.8%] w-[4.5%] text-[#E0F2FE] drop-shadow-[0_0_6px_rgba(186,230,253,0.9)]"
                  >
                    <path
                      d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
                      fill="currentColor"
                    />
                  </motion.svg>
                </>
              )}
            </AnimatePresence>

            {/* Minimal vector greeting pill appearing gently beside right shoulder on hover/tap */}
            <AnimatePresence>
              {showSmile && (
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.82, y: 10, x: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                  exit={{ opacity: 0, scale: 0.86, y: 6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="pointer-events-none absolute -right-1 top-[26%] z-20 inline-flex items-center gap-1.5 rounded-full border border-[#93C5FD]/45 bg-[#08132B]/90 px-3 py-1 font-display text-xs font-semibold tracking-wide text-[#E0F2FE] shadow-[0_10px_26px_rgba(2,6,23,0.65)] sm:right-[2%] sm:text-[13px]"
                >
                  <Sparkles size={13} className="text-[#7DD3FC]" aria-hidden />
                  <span>Halo!</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Interactive silhouette-shaped hit target (head + torso only, never steals sky) */}
            <button
              type="button"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={() => setIsHovered(false)}
              onFocus={() => setIsHovered(true)}
              onBlur={() => setIsHovered(false)}
              onClick={triggerCheerfulTap}
              aria-label={`Sapa karakter ${profile.shortName}`}
              className="pointer-events-auto absolute bottom-[6%] left-[12%] right-[12%] top-[4%] cursor-pointer rounded-t-[48%] bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

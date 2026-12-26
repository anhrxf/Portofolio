"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

// Resets on fresh page load / refresh (F5), but stays true during client-side
// navigation back from /arcade or /proyek/[slug] so the splash never replays annoyingly.
let hasPlayedIntro = false

const EXIT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function IntroSplash({ isLight = false }: { isLight?: boolean }) {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => !hasPlayedIntro)

  useEffect(() => {
    if (hasPlayedIntro) {
      const id = window.setTimeout(() => setVisible(false), 0)
      return () => window.clearTimeout(id)
    }

    if (reduceMotion) {
      const id = window.setTimeout(() => {
        hasPlayedIntro = true
        setVisible(false)
      }, 0)
      return () => window.clearTimeout(id)
    }

    const doneTimer = window.setTimeout(() => {
      hasPlayedIntro = true
      setVisible(false)
    }, 1380)

    return () => window.clearTimeout(doneTimer)
  }, [reduceMotion])

  return (
    <AnimatePresence>
      {visible && !reduceMotion && (
        <motion.div
          key="intro-splash"
          role="status"
          aria-live="polite"
          aria-label="Memuat portofolio M. Fadhil Anhar"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.48, ease: EXIT_EASE },
          }}
          className={`pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 select-none ${
            isLight
              ? "bg-[#FAF7F2] text-[#071127]"
              : "bg-[#050510] text-[#F4F7FF]"
          }`}
        >
          {/* Soft ambient halo behind mascot logo */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0, 0.9, 0.7], scale: [0.7, 1.08, 1] }}
            transition={{ duration: 0.9, ease: EXIT_EASE }}
            className={`pointer-events-none absolute h-64 w-64 rounded-full blur-3xl ${
              isLight ? "bg-[#38BDF8]/22" : "bg-[#2563EB]/28"
            }`}
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: -18,
              scale: 0.96,
              transition: { duration: 0.36, ease: EXIT_EASE },
            }}
            transition={{ type: "spring", stiffness: 240, damping: 22, mass: 0.85 }}
            className="relative flex flex-col items-center"
          >
            {/* Cute upper-bar mascot character floating freely (no enclosing circle) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
              className="relative flex items-center justify-center"
            >
              <svg
                width="104"
                height="84"
                viewBox="0 0 32 26"
                fill="none"
                aria-hidden="true"
                className={`overflow-visible ${
                  isLight
                    ? "drop-shadow-[0_10px_22px_rgba(7,17,39,0.28)]"
                    : "drop-shadow-[0_0_24px_rgba(147,197,253,0.4)]"
                }`}
              >
                {/* Exact mascot silhouette matching upper-bar character */}
                <path
                  d="M4 23C4 12.2 8.2 3.5 16 3.5C23.8 3.5 28 12.2 28 23C28 24.4 26.8 25 25.5 24.4C24.2 23.8 23.2 23.8 21.8 24.4C20.5 25 19.3 25 18 24.4C16.7 23.8 15.3 23.8 14 24.4C12.7 25 11.5 25 10.2 24.4C8.8 23.8 7.8 23.8 6.5 24.4C5.2 25 4 24.4 4 23Z"
                  fill={isLight ? "#0B1630" : "#FFFFFF"}
                  stroke={isLight ? "rgba(255,255,255,0.22)" : "rgba(191,219,254,0.4)"}
                  strokeWidth="1"
                />
                {/* Soft blush cheeks & gentle smile glancing gently */}
                <motion.g
                  initial={{ x: 0 }}
                  animate={{ x: [0, -0.9, 0.9, 0] }}
                  transition={{ duration: 0.95, delay: 0.18, ease: "easeInOut" }}
                >
                  <circle
                    cx="8.6"
                    cy="17.2"
                    r="1.8"
                    fill={isLight ? "#3B82F6" : "#60A5FA"}
                    fillOpacity={isLight ? "0.65" : "0.5"}
                  />
                  <circle
                    cx="23.4"
                    cy="17.2"
                    r="1.8"
                    fill={isLight ? "#3B82F6" : "#60A5FA"}
                    fillOpacity={isLight ? "0.65" : "0.5"}
                  />
                  <path
                    d="M14 18.2C14.8 19.1 17.2 19.1 18 18.2"
                    stroke={isLight ? "#FFFFFF" : "#0B1630"}
                    strokeWidth="1.35"
                    strokeLinecap="round"
                  />
                </motion.g>
                {/* Lively glancing + blinking eyes */}
                <motion.g
                  style={{ transformOrigin: "16px 14px" }}
                  initial={{ x: 0, scaleY: 1 }}
                  animate={{
                    x: [0, -2.1, 2.1, 0],
                    scaleY: [1, 1, 1, 0.12, 1],
                  }}
                  transition={{
                    x: { duration: 0.95, delay: 0.18, ease: "easeInOut" },
                    scaleY: {
                      duration: 1.05,
                      delay: 0.25,
                      times: [0, 0.55, 0.72, 0.82, 0.95],
                    },
                  }}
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
            </motion.div>

            {/* Brand mark text */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: EXIT_EASE }}
              className={`font-display mt-5 text-lg font-bold tracking-tight ${
                isLight ? "text-[#071127]" : "text-white"
              }`}
            >
              M. Fadhil Anhar
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.72 }}
              transition={{ duration: 0.45, delay: 0.3, ease: EXIT_EASE }}
              className={`mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] ${
                isLight ? "text-[#2563EB]" : "text-[#93C5FD]"
              }`}
            >
              Portfolio · 2026
            </motion.p>

            {/* Minimal hairline progress sweep */}
            <div
              className={`mt-5 h-[2px] w-36 overflow-hidden rounded-full ${
                isLight ? "bg-[#071127]/12" : "bg-white/12"
              }`}
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.15, ease: [0.4, 0, 0.2, 1] }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#06B6D4]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  CandlestickChart,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Database,
  Download,
  FileCode2,
  FileText,
  FlaskConical,
  Mail,
  Palette,
  RotateCw,
  Smartphone,
  Wrench,
} from "lucide-react"
import { FaGithub, FaInstagram } from "react-icons/fa"
import {
  SiAxios,
  SiDart,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFlask,
  SiFlutter,
  SiFramer,
  SiGit,
  SiGooglegemini,
  SiJest,
  SiJsonwebtokens,
  SiLaravel,
  SiLeaflet,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPrisma,
  SiPwa,
  SiPython,
  SiPytorch,
  SiReact,
  SiReactrouter,
  SiShadcnui,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiWhatsapp,
} from "react-icons/si"
import {
  intentShortcuts,
  journeyMilestones,
  marqueeRoles,
  profile,
  skills,
  softwareTools,
  type ProjectCategory,
  type ToolKey,
} from "@/lib/data"
import { CopyValueButton, SpotlightCard } from "@/components/interactive-ui"
import { HeroCharacter } from "@/components/hero-character"
import { ProcessStepper } from "@/components/process-stepper"
import {
  getLocalizedJourney,
  getLocalizedSkill,
  useLanguage,
} from "@/lib/i18n"

const HERO_STARS = [
  { left: "7%", top: "13%", size: 2.5, delay: "0s", duration: "2.8s" },
  { left: "14%", top: "24%", size: 3, delay: "1.1s", duration: "3.6s" },
  { left: "22%", top: "10%", size: 2, delay: "0.4s", duration: "2.5s" },
  { left: "31%", top: "20%", size: 2.5, delay: "1.9s", duration: "3.9s" },
  { left: "38%", top: "11%", size: 2, delay: "2.2s", duration: "3.1s" },
  { left: "46%", top: "8%", size: 1.8, delay: "0.7s", duration: "2.7s" },
  { left: "58%", top: "9%", size: 2.2, delay: "1.4s", duration: "3.3s" },
  { left: "64%", top: "16%", size: 2.8, delay: "0.8s", duration: "2.9s" },
  { left: "72%", top: "25%", size: 3, delay: "1.7s", duration: "4.1s" },
  { left: "79%", top: "12%", size: 2.2, delay: "0.2s", duration: "2.6s" },
  { left: "86%", top: "18%", size: 2.5, delay: "2.4s", duration: "3.4s" },
  { left: "92%", top: "24%", size: 2.2, delay: "0.5s", duration: "3.0s" },
  { left: "11%", top: "36%", size: 2, delay: "1.5s", duration: "3.7s" },
  { left: "27%", top: "33%", size: 1.8, delay: "2.6s", duration: "3.2s" },
  { left: "76%", top: "34%", size: 1.8, delay: "1.0s", duration: "3.5s" },
  { left: "89%", top: "36%", size: 2.2, delay: "2.8s", duration: "2.8s" },
]

function ToolIcon({ toolKey, color }: { toolKey: ToolKey; color: string }) {
  const props = { size: 18, style: { color }, "aria-hidden": true as const }
  switch (toolKey) {
    case "figma":
      return <SiFigma {...props} />
    case "canva":
      return <Palette {...props} />
    case "shadcn":
      return <SiShadcnui {...props} />
    case "framer":
      return <SiFramer {...props} />
    case "react":
      return <SiReact {...props} />
    case "nextjs":
      return <SiNextdotjs {...props} />
    case "typescript":
      return <SiTypescript {...props} />
    case "tailwind":
      return <SiTailwindcss {...props} />
    case "vite":
      return <SiVite {...props} />
    case "reactrouter":
      return <SiReactrouter {...props} />
    case "axios":
      return <SiAxios {...props} />
    case "leaflet":
      return <SiLeaflet {...props} />
    case "recharts":
      return <BarChart3 {...props} />
    case "flutter":
      return <SiFlutter {...props} />
    case "dart":
      return <SiDart {...props} />
    case "pwa":
      return <SiPwa {...props} />
    case "laravel":
      return <SiLaravel {...props} />
    case "php":
      return <SiPhp {...props} />
    case "nodejs":
      return <SiNodedotjs {...props} />
    case "express":
      return <SiExpress {...props} />
    case "flask":
      return <SiFlask {...props} />
    case "prisma":
      return <SiPrisma {...props} />
    case "supabase":
      return <SiSupabase {...props} />
    case "mongodb":
      return <SiMongodb {...props} />
    case "mysql":
      return <SiMysql {...props} />
    case "sqlite":
      return <SiSqlite {...props} />
    case "jwt":
      return <SiJsonwebtokens {...props} />
    case "s3":
      return <Cloud {...props} />
    case "python":
      return <SiPython {...props} />
    case "pytorch":
      return <SiPytorch {...props} />
    case "gemini":
      return <SiGooglegemini {...props} />
    case "mql5":
      return <CandlestickChart {...props} />
    case "jest":
      return <SiJest {...props} />
    case "phpunit":
      return <FlaskConical {...props} />
    case "docker":
      return <SiDocker {...props} />
    case "vercel":
      return <SiVercel {...props} />
    case "git":
      return <SiGit {...props} />
    case "ooxml":
      return <FileCode2 {...props} />
    case "jspdf":
      return <FileText {...props} />
    case "word":
      return <FileText {...props} />
  }
}

/* Lush alpine spruce silhouette builder modeled after the painted evergreens in the hero landscape:
   solid irregular inner crown, dense overlapping multi-twig boughs, jagged needle tips, and natural
   asymmetry — zero bare trunk gaps or geometric triangle/arrow artifacts. */
function buildBotanicalSpruce({
  cx,
  topY,
  baseY,
  maxRadius,
  tiers,
  seed,
  lean = 0,
}: {
  cx: number
  topY: number
  baseY: number
  maxRadius: number
  tiers: number
  seed: number
  lean?: number
}): string {
  const rand = (n: number) => {
    const x = Math.sin(seed * 127.1 + n * 311.7) * 43758.5453123
    return x - Math.floor(x)
  }
  const f = (n: number) => n.toFixed(1)
  const h = baseY - topY

  // Build left profile (top -> bottom) and right profile (bottom -> top) as ONE continuous
  // solid organic foliage silhouette with dense overlapping drooping conifer branches.
  const leftPts: string[] = []
  const rightPts: string[] = []

  const xAt = (t: number) => cx + lean * (1 - t)

  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1)
    const y = topY + t * h
    const center = xAt(t)

    // Smoothly flared conifer envelope with natural tier-to-tier irregularity
    const env = Math.pow(t, 0.86)
    const rL = maxRadius * env * (0.62 + rand(i * 11.3 + 1) * 0.56)
    const rR = maxRadius * env * (0.62 + rand(i * 13.7 + 2) * 0.56)

    // Deeply feathered inner recess keeps crown core solid & lush (never showing fishbone gaps)
    const innerL = rL * (0.34 + rand(i * 5.1) * 0.2)
    const innerR = rR * (0.34 + rand(i * 6.3) * 0.2)

    const dropL = 6 + t * 22 + rand(i * 3.7) * 8
    const dropR = 6 + t * 22 + rand(i * 4.9) * 8
    const stepH = h / tiers

    if (i === 0) {
      // Natural wispy needle leader tip (no arrowhead)
      leftPts.push(`L${f(center - 1.8)} ${f(y + stepH * 0.35)}`)
      leftPts.push(`L${f(center - 5.2)} ${f(y + stepH * 0.65)}`)
      leftPts.push(`L${f(center - 2.6)} ${f(y + stepH * 0.78)}`)
      rightPts.unshift(`L${f(center + 1.8)} ${f(y + stepH * 0.32)}`)
      rightPts.unshift(`L${f(center + 5.5)} ${f(y + stepH * 0.68)}`)
      rightPts.unshift(`L${f(center + 2.8)} ${f(y + stepH * 0.82)}`)
      continue
    }

    // Left bough: outer feathered twig -> secondary sub-tuft -> soft underside dip -> inner recess
    const lTipX = center - rL
    const lTipY = y + dropL
    const lMidX = center - rL * 0.68
    const lMidY = y + dropL * 0.32 + (rand(i * 8.1) - 0.5) * 4
    const lSubX = center - rL * 0.84
    const lSubY = y + dropL * 0.82 + 4
    const lBackX = center - innerL
    const lBackY = y + dropL * 0.65 + stepH * 0.42

    leftPts.push(`Q${f(center - innerL * 0.9)} ${f(y + stepH * 0.08)} ${f(lMidX)} ${f(lMidY)}`)
    leftPts.push(`L${f(lTipX)} ${f(lTipY)}`)
    leftPts.push(`Q${f(lTipX + rL * 0.14)} ${f(lTipY + 5)} ${f(lSubX)} ${f(lSubY)}`)
    leftPts.push(`L${f(center - rL * 0.92)} ${f(lSubY + 5)}`)
    leftPts.push(`Q${f(center - rL * 0.58)} ${f(lSubY + 9)} ${f(lBackX)} ${f(lBackY)}`)

    // Right bough: asymmetric feathered twig -> secondary sub-tuft -> soft underside dip -> inner recess
    const rTipX = center + rR
    const rTipY = y + dropR
    const rMidX = center + rR * 0.66
    const rMidY = y + dropR * 0.3 + (rand(i * 9.3) - 0.5) * 4
    const rSubX = center + rR * 0.84
    const rSubY = y + dropR * 0.8 + 4
    const rBackX = center + innerR
    const rBackY = y + dropR * 0.64 + stepH * 0.44

    // Build rightPts in reverse order so contour closes smoothly bottom -> top
    rightPts.unshift(`Q${f(center + innerR * 0.9)} ${f(y + stepH * 0.08)} ${f(rMidX)} ${f(rMidY)}`)
    rightPts.unshift(`L${f(rTipX)} ${f(rTipY)}`)
    rightPts.unshift(`Q${f(rTipX - rR * 0.14)} ${f(rTipY + 5)} ${f(rSubX)} ${f(rSubY)}`)
    rightPts.unshift(`L${f(center + rR * 0.92)} ${f(rSubY + 5)}`)
    rightPts.unshift(`Q${f(center + rR * 0.58)} ${f(rSubY + 9)} ${f(rBackX)} ${f(rBackY)}`)
  }

  return (
    `M${f(xAt(0))} ${f(topY - 4)} ` +
    leftPts.join(" ") +
    ` L${f(cx - maxRadius * 0.6)} ${f(baseY)} L${f(cx + maxRadius * 0.6)} ${f(baseY)} ` +
    rightPts.join(" ") +
    " Z"
  )
}

const FOREST_PATHS = {
  farBack: buildBotanicalSpruce({
    cx: 178,
    topY: 420,
    baseY: 730,
    maxRadius: 56,
    tiers: 18,
    seed: 19,
    lean: -3,
  }),
  midTree: buildBotanicalSpruce({
    cx: 108,
    topY: 298,
    baseY: 730,
    maxRadius: 82,
    tiers: 22,
    seed: 42,
    lean: 4,
  }),
  frontTall: buildBotanicalSpruce({
    cx: 18,
    topY: 112,
    baseY: 730,
    maxRadius: 118,
    tiers: 28,
    seed: 7,
    lean: -5,
  }),
  edgeSapling: buildBotanicalSpruce({
    cx: -14,
    topY: 360,
    baseY: 730,
    maxRadius: 88,
    tiers: 16,
    seed: 63,
    lean: 4,
  }),
}

/* Layered atmospheric spruce silhouettes matching the painted evergreens in the hero landscape. */
function ForestCurtainPaths({ isLight = false }: { isLight?: boolean }) {
  const farFill = isLight ? "#45607B" : "#0E1D38"
  const midFill = isLight ? "#243D59" : "#071022"
  const frontFill = isLight ? "#12243A" : "#02060F"

  return (
    <>
      {/* Distant misty conifer */}
      <path d={FOREST_PATHS.farBack} fill={farFill} opacity={isLight ? 0.68 : 0.72} />
      {/* Mid-ground lush spruce */}
      <path d={FOREST_PATHS.midTree} fill={midFill} opacity={isLight ? 0.88 : 0.92} />
      {/* Tall foreground framing pine + low understory boughs */}
      <path d={FOREST_PATHS.frontTall} fill={frontFill} />
      <path d={FOREST_PATHS.edgeSapling} fill={frontFill} />
      {/* Rolling organic hillside bank grounding all trunks seamlessly */}
      <path
        d="M-10 730 V622 Q34 616 74 636 Q128 664 176 668 Q214 672 248 730 H-10 Z"
        fill={frontFill}
      />
      <path
        d="M-10 730 V658 Q56 648 118 672 Q178 696 248 708 V730 H-10 Z"
        fill={midFill}
        opacity={isLight ? 0.35 : 0.45}
      />
    </>
  )
}

function ForestCurtainLeft({ isLight = false }: { isLight?: boolean }) {
  return (
    <svg
      viewBox="0 0 250 720"
      fill="none"
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
      className="h-full w-full"
    >
      <ForestCurtainPaths isLight={isLight} />
    </svg>
  )
}

function ForestCurtainRight({ isLight = false }: { isLight?: boolean }) {
  return (
    <svg
      viewBox="0 0 250 720"
      fill="none"
      preserveAspectRatio="xMaxYMax meet"
      aria-hidden="true"
      className="h-full w-full"
    >
      <g transform="translate(250 0) scale(-1 1)">
        <ForestCurtainPaths isLight={isLight} />
      </g>
    </svg>
  )
}

export function HeroSection({
  isLight = false,
  onJumpSection,
}: {
  isLight?: boolean
  onJumpSection?: (id: string) => void
}) {
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { t } = useLanguage()

  // Phase 1: Inside pinned hero stage (0 -> 1 while hero is sticky)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  })

  // Phase 2: Exiting hero as RoleMarquee & About (#tentang) enter view (0 -> 1)
  const { scrollYProgress: exitProgress } = useScroll({
    target: heroRef,
    offset: ["end end", "end start"],
  })

  // Silky cinematic spring smoothing wheel notches without jitter or lag
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.38,
    restDelta: 0.0005,
  })

  const smoothExit = useSpring(exitProgress, {
    stiffness: 130,
    damping: 28,
    mass: 0.42,
    restDelta: 0.0005,
  })

  // Stage A (0 -> 0.56): Foreground forest curtains part outward smoothly (~scroll 1)
  const leftTreeX = useTransform(smoothProgress, [0, 0.56], ["0%", "-116%"])
  const rightTreeX = useTransform(smoothProgress, [0, 0.56], ["0%", "116%"])
  const treeScale = useTransform(smoothProgress, [0, 0.56], [1, 1.16])
  const treeOpacity = useTransform(smoothProgress, [0.22, 0.56], [1, 0])

  // Subtle whisper scroll cue fades away smoothly once scrolling starts
  const cueOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0])
  const cueY = useTransform(smoothProgress, [0, 0.14], [0, 10])

  // Layer z-0: Sky & glowing moon gently sink downward for atmospheric depth
  const skyY = useTransform(smoothProgress, [0, 1], ["0%", "5.5%"])
  const skyScale = useTransform(smoothProgress, [0, 1], [1, 1.045])

  // Layer z-20: Giant "WELCOME TO MY PORTFOLIO" glides up smoothly (~scroll 2)
  const titleOpacity = useTransform(smoothProgress, [0.24, 0.62], [0, 1])
  const titleY = useTransform(smoothProgress, [0.24, 0.68, 1], [38, 0, -14])
  const titleScale = useTransform(smoothProgress, [0.24, 0.68], [0.93, 1])

  // Layer z-30: Interactive living character gently rises for parallax depth
  const charY = useTransform(smoothProgress, [0, 1], [0, -24])
  const charScale = useTransform(smoothProgress, [0, 1], [1, 1.035])

  // Layer z-42: Hero stays 100% BRIGHT throughout hero scroll — ONLY dims slowly
  // once the user reaches About (#tentang) so the landing page gracefully melts away!
  const exitVeilOpacity = useTransform(smoothExit, [0.1, 0.92], [0, 0.92])
  const heroStageScale = useTransform(smoothExit, [0.1, 1], [1, 0.97])

  // Layer z-50: Action pills stay bright through hero, fade smoothly as About enters
  const ctaReveal = useTransform(smoothProgress, [0.52, 0.74], [0, 1])
  const ctaExit = useTransform(smoothExit, [0, 0.42], [1, 0])
  const ctaOpacity = useTransform([ctaReveal, ctaExit], ([r, e]: number[]) => r * e)
  const ctaY = useTransform(smoothProgress, [0.52, 0.74], [16, 0])
  const ctaPointer = useTransform(ctaOpacity, (v) => (v > 0.2 ? "auto" : "none"))

  return (
    <section
      id="beranda"
      ref={heroRef}
      className={`relative w-full transition-colors duration-500 ${
        isLight ? "bg-[#FAF7F2]" : "bg-[#050510]"
      } ${reduceMotion ? "h-[100svh]" : "h-[210svh] md:h-[235vh]"}`}
    >
      {/* Sticky full-viewport stage (pinned while scroll drives all depth layers) */}
      <motion.div
        style={reduceMotion ? undefined : { scale: heroStageScale }}
        className={`sticky top-0 h-[100svh] w-full overflow-hidden select-none transition-colors duration-500 will-change-transform ${
          isLight ? "bg-[#FAF7F2]" : "bg-[#050510]"
        }`}
      >
        {/* z-0: Pixel-aligned Night Moon / Morning Sunrise sky crossfade */}
        <motion.div
          style={reduceMotion ? undefined : { y: skyY, scale: skyScale }}
          className="pointer-events-none absolute -top-[14%] -bottom-[4%] inset-x-0 z-0 will-change-transform"
        >
          <Image
            src="/hero-night-landscape.jpg"
            alt={
              isLight
                ? ""
                : "Lanskap malam pegunungan dan hutan pinus di bawah sinar bulan"
            }
            aria-hidden={isLight}
            fill
            priority
            sizes="100vw"
            className={`object-cover object-top transition-opacity duration-700 ease-out ${
              isLight ? "opacity-0" : "opacity-100"
            }`}
          />
          <Image
            src="/hero-day-landscape.jpg"
            alt={
              isLight
                ? "Lanskap pagi matahari terbit di pegunungan dan hutan pinus"
                : ""
            }
            aria-hidden={!isLight}
            fill
            priority
            sizes="100vw"
            className={`object-cover object-top transition-opacity duration-700 ease-out ${
              isLight ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Atmospheric gradient wash matching active time of day */}
          <div
            className={`absolute inset-0 transition-opacity duration-700 ${
              isLight
                ? "bg-gradient-to-b from-[#0284C7]/14 via-transparent to-[#FAF7F2]/88"
                : "bg-gradient-to-b from-[#050510]/36 via-[#050510]/12 to-[#050510]/94"
            }`}
          />

          {/* Pixel-locked moon / sunrise atmospheric glow mirroring the exact 16:9 image bounds */}
          <div
            aria-hidden="true"
            className={`celestial-glow-anchor ${isLight ? "is-day" : "is-night"}`}
          >
            <div className="celestial-glow-frame">
              {isLight ? (
                <>
                  <div className="celestial-glow-layer sun-glow-aura animate-moon-aura" />
                  <div className="celestial-glow-layer sun-glow-corona animate-moon-glow" />
                </>
              ) : (
                <>
                  <div className="celestial-glow-layer moon-glow-aura animate-moon-aura" />
                  <div className="celestial-glow-layer moon-glow-corona animate-moon-glow" />
                </>
              )}
            </div>
          </div>

          {!isLight &&
            HERO_STARS.map((star, idx) => (
              <span
                key={idx}
                aria-hidden="true"
                className="animate-star-twinkle absolute rounded-full bg-[#EFF6FF] shadow-[0_0_8px_rgba(219,234,254,0.95),0_0_16px_rgba(147,197,253,0.65)]"
                style={{
                  left: star.left,
                  top: star.top,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  animationDelay: star.delay,
                  animationDuration: star.duration,
                }}
              />
            ))}
        </motion.div>

        {/* z-20: Giant display title */}
        <motion.div
          style={
            reduceMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: titleOpacity, y: titleY, scale: titleScale }
          }
          className="pointer-events-none absolute inset-x-0 top-[14svh] z-20 flex flex-col items-center px-4 text-center will-change-transform sm:top-[15svh] md:top-[13svh]"
        >
          <p
            className={`font-display text-[11px] font-semibold uppercase tracking-[0.34em] sm:text-sm sm:tracking-[0.38em] md:text-base ${
              isLight
                ? "text-[#0F243E] [text-shadow:0_2px_14px_rgba(255,255,255,0.85)]"
                : "text-[#DBEAFE] [text-shadow:0_4px_18px_rgba(2,6,23,0.95)]"
            }`}
          >
            {t.hero.welcome}
          </p>
          <h1
            className={`font-display mt-1 text-[clamp(2.55rem,11.8vw,10.6rem)] font-bold leading-[0.88] tracking-[-0.05em] ${
              isLight
                ? "text-[#0B1B36] [text-shadow:0_8px_28px_rgba(255,255,255,0.75)]"
                : "text-white [text-shadow:0_12px_32px_rgba(2,6,23,0.92)]"
            }`}
          >
            PORTFOLIO
          </h1>
        </motion.div>

        {/* z-25: Static soft rim-glow behind character */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] flex justify-center"
        >
          <div
            className={`h-[58svh] w-[68svh] max-w-[98vw] translate-y-[6%] rounded-full ${
              isLight
                ? "bg-[radial-gradient(ellipse_at_center,rgba(254,215,170,0.42),transparent_68%)]"
                : "bg-[radial-gradient(ellipse_at_center,rgba(96,165,250,0.22),transparent_68%)]"
            }`}
          />
        </div>

        {/* z-30: Living interactive character */}
        <motion.div
          style={reduceMotion ? undefined : { y: charY, scale: charScale }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center justify-end will-change-transform"
        >
          <HeroCharacter isLight={isLight} />
        </motion.div>

        {/* z-35: Smooth bottom valley vignette blending seamlessly into RoleMarquee */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-[35] h-28 sm:h-40 ${
            isLight
              ? "bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/68 to-transparent"
              : "bg-gradient-to-t from-[#050510] via-[#050510]/68 to-transparent"
          }`}
        />

        {/* z-10: Organic pine silhouettes framing behind title & character */}
        {!reduceMotion && (
          <motion.div
            style={{ opacity: treeOpacity }}
            className="pointer-events-none absolute inset-0 z-10 flex justify-between overflow-hidden"
          >
            <motion.div
              style={{ x: leftTreeX, scale: treeScale, transformOrigin: "left bottom" }}
              className="h-full w-[38vw] max-w-[148px] sm:w-[30vw] sm:max-w-[210px] md:w-[28vw] md:max-w-[280px] will-change-transform"
            >
              <ForestCurtainLeft isLight={isLight} />
            </motion.div>
            <motion.div
              style={{ x: rightTreeX, scale: treeScale, transformOrigin: "right bottom" }}
              className="h-full w-[38vw] max-w-[148px] sm:w-[30vw] sm:max-w-[210px] md:w-[28vw] md:max-w-[280px] will-change-transform"
            >
              <ForestCurtainRight isLight={isLight} />
            </motion.div>
          </motion.div>
        )}

        {/* z-42: Gentle fade veil entering About (#tentang) */}
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: exitVeilOpacity }}
            className={`pointer-events-none absolute inset-0 z-[42] will-change-[opacity] ${
              isLight ? "bg-[#FAF7F2]" : "bg-[#050510]"
            }`}
          />
        )}

        {/* z-45: Crisp scroll cue */}
        {!reduceMotion && (
          <motion.div
            style={{ opacity: cueOpacity, y: cueY }}
            className="pointer-events-none absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-[45] flex -translate-x-1/2 flex-col items-center gap-1.5 will-change-transform"
          >
            <span
              className={`whitespace-nowrap rounded-full border px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] ${
                isLight
                  ? "border-[#071127]/15 bg-white/92 text-[#0F243E] shadow-[0_8px_22px_rgba(15,36,62,0.16)]"
                  : "border-white/22 bg-[#050510]/88 text-[#DBEAFE] shadow-[0_8px_24px_rgba(2,6,23,0.75)]"
              }`}
            >
              {t.hero.scrollCue}
            </span>
            <ArrowDown
              size={14}
              className={`animate-bounce ${isLight ? "text-[#2563EB]" : "text-[#93C5FD]"}`}
              aria-hidden
            />
          </motion.div>
        )}

        {/* z-50: Compact CTAs */}
        <motion.div
          style={
            reduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: ctaOpacity, y: ctaY }
          }
          className="pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-6xl justify-center px-5"
        >
          <motion.div
            style={reduceMotion ? { pointerEvents: "auto" } : { pointerEvents: ctaPointer }}
            className={`inline-flex items-center gap-2 rounded-full border p-1.5 ${
              isLight
                ? "border-[#071127]/12 bg-[#FFFDF9]/92 shadow-[0_14px_32px_rgba(15,36,62,0.18)]"
                : "border-white/18 bg-[#070E21]/88 shadow-[0_14px_34px_rgba(2,6,23,0.68)]"
            }`}
          >
            <a
              href="#proyek"
              onClick={(e) => {
                if (onJumpSection) {
                  e.preventDefault()
                  onJumpSection("proyek")
                }
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-5 py-2 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:text-sm"
            >
              {t.hero.viewProjects} <ArrowDown size={14} aria-hidden />
            </a>
            <a
              href="#kontak"
              onClick={(e) => {
                if (onJumpSection) {
                  e.preventDefault()
                  onJumpSection("kontak")
                }
              }}
              className={`inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full border px-5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:text-sm ${
                isLight
                  ? "border-[#071127]/12 bg-[#F1F5F9] text-[#071127] hover:bg-[#E2E8F0]"
                  : "border-white/15 bg-white/[0.06] text-white hover:bg-white/14"
              }`}
            >
              {t.hero.contact} <ArrowUpRight size={14} aria-hidden />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export function RoleMarquee({ isLight = false }: { isLight?: boolean }) {
  const repeated = [...marqueeRoles, ...marqueeRoles]
  return (
    <div
      aria-label="Fokus keahlian"
      className={`relative overflow-hidden border-y py-4 transition-colors duration-500 ${
        isLight
          ? "border-[#071127]/10 bg-[#F4EFE6]"
          : "border-[#9AB3FF]/14 bg-[#070B1A]"
      }`}
    >
      <div className="animate-marquee flex items-center gap-10 pr-10">
        {repeated.map((role, idx) => (
          <span
            key={`${role}-${idx}`}
            className={`font-display flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] ${
              isLight ? "text-[#1E293B]" : "text-[#CBD5E1]"
            }`}
          >
            <span className="size-1.5 rounded-full bg-[#2563EB]" aria-hidden />
            {role}
          </span>
        ))}
      </div>
    </div>
  )
}

export function IntentQuickStrip({
  isLight = false,
  onSelectFilter,
}: {
  isLight?: boolean
  onSelectFilter: (filter: "Semua" | ProjectCategory) => void
}) {
  const { t } = useLanguage()
  const handlePick = (filter: "Semua" | ProjectCategory) => {
    onSelectFilter(filter)
  }

  return (
    <section className="px-6 pb-16 pt-2 md:px-10 md:pb-20">
      <div className="mx-auto max-w-6xl">
        <div
          className={`rounded-2xl p-6 sm:p-8 ${
            isLight ? "glass-day" : "glass-night"
          }`}
        >
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p
                className={`font-mono text-[10px] font-semibold uppercase tracking-[0.22em] ${
                  isLight ? "text-[#2563EB]" : "text-[#60A5FA]"
                }`}
              >
                {t.intent.eyebrow}
              </p>
              <h2
                className={`font-display mt-1 text-xl font-bold sm:text-2xl ${
                  isLight ? "text-[#071127]" : "text-white"
                }`}
              >
                {t.intent.heading}
              </h2>
            </div>
            <p className={`text-xs ${isLight ? "text-[#475569]" : "text-[#9AA8C7]"}`}>
              {t.intent.subtitle}
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {intentShortcuts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePick(item.filter)}
                className={`group flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  isLight
                    ? "border-[#071127]/12 bg-[#F8FAFC] hover:border-[#2563EB]/60 hover:bg-[#EFF6FF]"
                    : "border-white/12 bg-white/[0.04] hover:border-[#3B82F6]/60 hover:bg-[#2563EB]/12"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: item.accent }}
                      aria-hidden
                    />
                    <span
                      className={`font-display truncate text-sm font-bold ${
                        isLight ? "text-[#071127]" : "text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <p
                    className={`mt-1 truncate text-xs ${
                      isLight ? "text-[#64748B]" : "text-[#9AA8C7]"
                    }`}
                  >
                    {item.sub}
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className={`shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                    isLight
                      ? "text-[#94A3B8] group-hover:text-[#2563EB]"
                      : "text-[#64748B] group-hover:text-[#93C5FD]"
                  }`}
                  aria-hidden
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Portrait3DCard({
  flipped,
  onToggleFlip,
  isLight,
}: {
  flipped: boolean
  onToggleFlip: () => void
  isLight: boolean
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { t } = useLanguage()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 24, mass: 0.55 })
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 24, mass: 0.55 })

  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-13, 13])
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [11, -11])

  const glareX = useTransform(smoothX, [-0.5, 0.5], [18, 82])
  const glareY = useTransform(smoothY, [-0.5, 0.5], [18, 82])
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), rgba(255,255,255,0.08) 28%, transparent 60%)`
  const glareOpacity = useMotionValue(0)
  const smoothGlareOpacity = useSpring(glareOpacity, {
    stiffness: 180,
    damping: 26,
  })

  // Opposite parallax shift on orbiting badges so they float genuinely ahead of the card
  const chipLeftX = useTransform(smoothX, [-0.5, 0.5], [-12, 12])
  const chipLeftY = useTransform(smoothY, [-0.5, 0.5], [-10, 10])
  const chipRightX = useTransform(smoothX, [-0.5, 0.5], [-16, 16])
  const chipRightY = useTransform(smoothY, [-0.5, 0.5], [-12, 12])
  const chipBottomX = useTransform(smoothX, [-0.5, 0.5], [-10, 10])
  const chipBottomY = useTransform(smoothY, [-0.5, 0.5], [-8, 8])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5))
    const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5))
    pointerX.set(nx)
    pointerY.set(ny)
    glareOpacity.set(1)
  }

  const handleLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
    glareOpacity.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: 0.1 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative mx-auto w-full max-w-[360px]"
    >
      {/* Orbiting discipline pills with live cursor parallax */}
      <motion.span
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: chipLeftX, y: chipLeftY }}
        className={`pointer-events-none absolute -left-6 top-14 z-30 hidden rounded-full border px-3 py-1 font-mono text-[10px] font-bold backdrop-blur-md will-change-transform sm:inline-flex ${
          isLight
            ? "shadow-day-card-sm border-[#0284C7]/30 bg-[#FFFDF9]/95 text-[#0369A1]"
            : "border-[#38BDF8]/45 bg-[#081228]/95 text-[#7DD3FC] shadow-[0_10px_24px_rgba(2,6,23,0.65)]"
        }`}
      >
        <span className="animate-orbit-float inline-block">Palembang</span>
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: chipRightX, y: chipRightY }}
        className={`pointer-events-none absolute -right-6 top-1/3 z-30 hidden rounded-full border px-3 py-1 font-mono text-[10px] font-bold backdrop-blur-md will-change-transform sm:inline-flex ${
          isLight
            ? "shadow-day-card-sm border-[#4F46E5]/30 bg-[#FFFDF9]/95 text-[#4338CA]"
            : "border-[#818CF8]/45 bg-[#081228]/95 text-[#C7D2FE] shadow-[0_10px_24px_rgba(2,6,23,0.65)]"
        }`}
      >
        <span
          className="animate-orbit-float inline-block"
          style={{ animationDelay: "1.4s" }}
        >
          UMDP Sem 5
        </span>
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: chipBottomX, y: chipBottomY }}
        className={`pointer-events-none absolute -right-5 bottom-16 z-30 hidden rounded-full border px-3 py-1 font-mono text-[10px] font-bold backdrop-blur-md will-change-transform sm:inline-flex ${
          isLight
            ? "shadow-day-card-sm border-[#0891B2]/30 bg-[#FFFDF9]/95 text-[#0E7490]"
            : "border-[#22D3EE]/45 bg-[#081228]/95 text-[#67E8F9] shadow-[0_10px_24px_rgba(2,6,23,0.65)]"
        }`}
      >
        <span
          className="animate-orbit-float inline-block"
          style={{ animationDelay: "2.4s" }}
        >
          DPIB &apos;24
        </span>
      </motion.span>

      <div className="perspective-1200 relative">
        {/* Soft colored ambient halo beneath card */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-3 rounded-[2.1rem] blur-2xl ${
            isLight
              ? "bg-gradient-to-br from-[#2563EB]/20 via-[#0F172A]/12 to-[#06B6D4]/16"
              : "bg-gradient-to-br from-[#2563EB]/28 via-[#4F46E5]/12 to-[#06B6D4]/22"
          }`}
        />

        {/* Interactive 3D tilt frame */}
        <motion.div
          style={
            reduceMotion
              ? undefined
              : {
                  rotateX: tiltX,
                  rotateY: tiltY,
                  transformStyle: "preserve-3d",
                }
          }
          className="relative will-change-transform"
        >
          {/* Physical 3D card edge/slab backing visible when tilted */}
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(-12px)" }}
            className={`pointer-events-none absolute inset-0 rounded-[1.75rem] border ${
              isLight
                ? "border-[#1E293B]/20 bg-gradient-to-br from-[#334155] via-[#1E293B] to-[#0F172A] shadow-[0_28px_54px_-14px_rgba(7,17,39,0.34),0_12px_24px_-8px_rgba(15,23,42,0.2)]"
                : "border-[#60A5FA]/20 bg-gradient-to-br from-[#172554] via-[#0B1224] to-[#020617] shadow-[0_32px_68px_-10px_rgba(2,6,23,0.78)]"
            }`}
          />

          <button
            type="button"
            onClick={onToggleFlip}
            aria-pressed={flipped}
            aria-label={
              flipped
                ? "Kartu profil belakang sedang tampil. Klik untuk melihat foto."
                : "Klik untuk membalik kartu foto profil."
            }
            className="preserve-3d relative block aspect-[4/5] w-full cursor-pointer rounded-[1.75rem] text-left transition-transform duration-700 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
            style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
          >
            {/* Front Face */}
            <div
              className="backface-hidden preserve-3d absolute inset-0 rounded-[1.75rem]"
            >
              {/* Clipped photo & gradient backdrop */}
              <div
                className={`absolute inset-0 overflow-hidden rounded-[1.75rem] border bg-[#0B1224] ${
                  isLight
                    ? "border-[#071127]/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_26px_54px_-14px_rgba(7,17,39,0.34),0_10px_22px_-8px_rgba(15,23,42,0.18)]"
                    : "border-[#9AB3FF]/28 shadow-[0_24px_60px_rgba(2,6,23,0.65)]"
                }`}
              >
                <Image
                  src={profile.photo}
                  alt={`Foto ${profile.name}`}
                  fill
                  sizes="(max-width: 768px) 90vw, 360px"
                  className="object-cover object-[22%_34%] transition-transform duration-500 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/92 via-[#050510]/18 to-transparent" />
                {/* Glossy specular sheen tracking cursor */}
                {!reduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    style={{
                      background: glareBg,
                      opacity: smoothGlareOpacity,
                    }}
                    className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                  />
                )}
              </div>

              {/* Elevated 3D top badge */}
              <div
                style={{ transform: "translateZ(34px)" }}
                className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/24 bg-[#050510]/72 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_8px_20px_rgba(2,6,23,0.45)] backdrop-blur-md"
              >
                <RotateCw size={11} aria-hidden />
                <span>{t.about.flipHint}</span>
              </div>

              {/* Elevated 3D bottom caption */}
              <div
                style={{ transform: "translateZ(42px)" }}
                className="pointer-events-none absolute inset-x-0 bottom-0 p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#93C5FD] [text-shadow:0_2px_10px_rgba(2,6,23,0.65)]">
                  DESIGN × CODE
                </p>
                <p className="font-display mt-1 text-xl font-bold text-white [text-shadow:0_4px_14px_rgba(2,6,23,0.7)]">
                  {profile.shortName}.
                </p>
                <p className="text-xs text-[#CBD5E1] [text-shadow:0_2px_10px_rgba(2,6,23,0.65)]">
                  {profile.role}
                </p>
              </div>
            </div>

            {/* Back Face */}
            <div className="backface-hidden rotate-y-180 preserve-3d absolute inset-0 rounded-[1.75rem]">
              {/* Clipped card background */}
              <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] border border-[#3B82F6]/40 bg-gradient-to-br from-[#0D1633] via-[#091127] to-[#050814] shadow-[0_24px_60px_rgba(37,99,235,0.28)]">
                {!reduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    style={{
                      background: glareBg,
                      opacity: smoothGlareOpacity,
                    }}
                    className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                  />
                )}
              </div>

              {/* Elevated 3D content layers */}
              <div className="preserve-3d relative flex h-full flex-col justify-between p-7">
                <div style={{ transform: "translateZ(26px)" }}>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/20 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD] ring-1 ring-[#3B82F6]/30">
                      {t.about.backLabel}
                    </span>
                    <RotateCw size={14} className="text-[#93C5FD]" aria-hidden />
                  </div>

                  <h3 className="font-display mt-6 text-2xl font-bold text-white">
                    {profile.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#93C5FD]">{profile.studyFocus}</p>

                  <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    {t.about.backRows.map(([k, v]) => (
                      <div key={k}>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                          {k}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-white">{v}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{ transform: "translateZ(34px)" }}
                  className="flex flex-wrap gap-1.5 border-t border-white/10 pt-4"
                >
                  {["Trading", "Retro Game", "UI Visual", "AI Lab"].map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#9AB3FF]/20 bg-white/6 px-2.5 py-1 font-mono text-[10px] text-[#E2E8F0]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </button>
        </motion.div>
      </div>

      {/* Mobile-visible identity pills matching desktop */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:hidden">
        <span
          className={`inline-flex rounded-full border px-3 py-1 font-mono text-[10px] font-bold ${
            isLight
              ? "shadow-day-card-sm border-[#0284C7]/30 bg-[#FFFDF9]/95 text-[#0369A1]"
              : "border-[#38BDF8]/45 bg-[#081228]/95 text-[#7DD3FC]"
          }`}
        >
          Palembang
        </span>
        <span
          className={`inline-flex rounded-full border px-3 py-1 font-mono text-[10px] font-bold ${
            isLight
              ? "shadow-day-card-sm border-[#4F46E5]/30 bg-[#FFFDF9]/95 text-[#4338CA]"
              : "border-[#818CF8]/45 bg-[#081228]/95 text-[#C7D2FE]"
          }`}
        >
          UMDP Sem 5
        </span>
        <span
          className={`inline-flex rounded-full border px-3 py-1 font-mono text-[10px] font-bold ${
            isLight
              ? "shadow-day-card-sm border-[#0891B2]/30 bg-[#FFFDF9]/95 text-[#0E7490]"
              : "border-[#22D3EE]/45 bg-[#081228]/95 text-[#67E8F9]"
          }`}
        >
          DPIB &apos;24
        </span>
      </div>
    </motion.div>
  )
}

export function AboutSection({
  isLight = false,
  onJumpSection,
}: {
  isLight?: boolean
  onJumpSection?: (id: string) => void
}) {
  const [flipped, setFlipped] = useState(false)
  const { lang, t } = useLanguage()

  return (
    <section
      id="tentang"
      className={`relative scroll-mt-20 px-6 py-20 transition-colors duration-500 md:px-10 md:py-24 ${
        isLight ? "text-[#071127]" : "text-[#F4F7FF]"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          {/* Bio & positioning — styled with AIR MAIL postcard accents */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <p
              className={`font-display mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] ${
                isLight ? "text-[#2563EB]" : "text-[#60A5FA]"
              }`}
            >
              <span className="h-px w-6 bg-[#2563EB]" aria-hidden />
              {t.about.eyebrow}
            </p>
            <h2
              className={`font-display text-3xl font-bold leading-[1.1] tracking-[-0.035em] sm:text-4xl md:text-5xl ${
                isLight ? "text-[#071127]" : "text-white"
              }`}
            >
              {t.about.greeting}{" "}
              <span
                className={`bg-clip-text text-transparent ${
                  isLight
                    ? "bg-gradient-to-r from-[#1D4ED8] via-[#4F46E5] to-[#0891B2]"
                    : "bg-gradient-to-r from-[#60A5FA] via-[#818CF8] to-[#22D3EE]"
                }`}
              >
                {profile.name}
              </span>
            </h2>
            <p
              className={`mt-3 text-balance font-serif-i text-2xl ${
                isLight ? "text-[#334155]" : "text-[#CBD5E1]"
              }`}
            >
              {t.about.tagline}
            </p>

            {/* AIR MAIL postcard-inspired bio card */}
            <div
              className={`glass-sheen relative mt-7 overflow-hidden rounded-2xl border ${
                isLight
                  ? "glass-day border-[#071127]/12"
                  : "glass-night border-[#9AB3FF]/25"
              }`}
            >
              {/* Top airmail diagonal stripe */}
              <div aria-hidden="true" className="airmail-stripe h-2 w-full opacity-90" />

              <div className="relative p-6 sm:p-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${
                      isLight
                        ? "border-[#059669]/25 bg-[#ECFDF5] text-[#047857]"
                        : "border-[#10B981]/35 bg-[#10B981]/12 text-[#6EE7B7]"
                    }`}
                  >
                    <span className="size-1.5 rounded-full bg-[#10B981]" />
                    {t.about.availability}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`rounded-lg border border-dashed px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.18em] ${
                      isLight
                        ? "border-[#2563EB]/40 text-[#2563EB]"
                        : "border-[#60A5FA]/45 text-[#93C5FD]"
                    }`}
                  >
                    AIR MAIL · SI
                  </span>
                </div>

                <p
                  className={`text-sm leading-7 sm:text-base ${
                    isLight ? "text-[#334155]" : "text-[#CBD5E1]"
                  }`}
                >
                  {t.about.bio1Start}{" "}
                  <strong
                    className={`font-semibold ${
                      isLight ? "text-[#071127]" : "text-white"
                    }`}
                  >
                    {lang === "en" ? "Information Systems" : "Sistem Informasi"}
                  </strong>{" "}
                  {t.about.bio1End}
                </p>
                <p
                  className={`mt-3 text-sm leading-7 ${
                    isLight ? "text-[#475569]" : "text-[#9AA8C7]"
                  }`}
                >
                  {t.about.bio2}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#proyek"
                onClick={(e) => {
                  if (onJumpSection) {
                    e.preventDefault()
                    onJumpSection("proyek")
                  }
                }}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  isLight
                    ? "bg-[#071127] text-white shadow-[0_8px_22px_rgba(7,17,39,0.2)]"
                    : "bg-white text-[#071127]"
                }`}
              >
                {t.about.exploreProjects} <ArrowUpRight size={15} aria-hidden />
              </a>
              <CopyValueButton
                value={profile.email}
                label={t.about.copyEmail}
                copiedLabel={t.about.copiedEmail}
                className={`min-h-[44px] rounded-full border px-4 py-2.5 text-xs font-semibold ${
                  isLight
                    ? "border-[#071127]/15 bg-white text-[#1E293B] hover:border-[#2563EB] hover:text-[#2563EB]"
                    : "border-[#9AB3FF]/25 bg-white/[0.06] text-[#E2E8F0] hover:border-[#60A5FA] hover:bg-white/12 hover:text-white"
                }`}
              />
              {profile.cvUrl && (
                <a
                  href={profile.cvUrl}
                  download
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isLight
                      ? "border-[#071127]/15 bg-white text-[#071127] hover:bg-[#F1F5F9]"
                      : "border-[#9AB3FF]/25 bg-white/6 text-white hover:bg-white/12"
                  }`}
                >
                  {t.about.downloadCv} <Download size={15} aria-hidden />
                </a>
              )}
              <div className="ml-1 flex items-center gap-2">
                {[
                  {
                    href: profile.github,
                    label: "GitHub Anhar",
                    icon: <FaGithub size={16} aria-hidden />,
                    ext: true,
                  },
                  {
                    href: profile.instagram,
                    label: "Instagram Anhar",
                    icon: <FaInstagram size={16} aria-hidden />,
                    ext: true,
                  },
                  {
                    href: `https://wa.me/62${profile.phone.slice(1)}`,
                    label: "WhatsApp Anhar",
                    icon: <SiWhatsapp size={16} aria-hidden />,
                    ext: true,
                  },
                  {
                    href: `mailto:${profile.email}`,
                    label: "Email Anhar",
                    icon: <Mail size={16} aria-hidden />,
                    ext: false,
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.ext ? "_blank" : undefined}
                    rel={s.ext ? "noopener noreferrer" : undefined}
                    aria-label={s.label}
                    className={`grid size-10 place-items-center rounded-full border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                      isLight
                        ? "border-[#071127]/14 bg-white text-[#334155] hover:border-[#2563EB] hover:text-[#2563EB]"
                        : "border-[#9AB3FF]/18 bg-[#0C142B]/80 text-[#CBD5E1] hover:border-[#3B82F6] hover:text-white"
                    }`}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Interactive 3D Tilt + Flip-Card Portrait + Parallax Orbiting Chips */}
          <Portrait3DCard
            flipped={flipped}
            onToggleFlip={() => setFlipped((f) => !f)}
            isLight={isLight}
          />
        </div>

        {/* Summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className={`glass-sheen mt-14 grid gap-6 overflow-hidden rounded-2xl p-6 sm:grid-cols-3 sm:p-8 ${
            isLight ? "glass-day" : "glass-night"
          }`}
        >
          {t.about.summaryItems.map(([label, value]) => (
            <div
              key={label}
              className={`border-b pb-4 last:border-0 last:pb-0 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6 sm:last:border-0 ${
                isLight ? "border-[#071127]/10" : "border-white/10"
              }`}
            >
              <p
                className={`font-mono text-[10px] font-semibold uppercase tracking-[0.2em] ${
                  isLight ? "text-[#2563EB]" : "text-[#60A5FA]"
                }`}
              >
                {label}
              </p>
              <p
                className={`font-display mt-2 text-base font-semibold ${
                  isLight ? "text-[#071127]" : "text-white"
                }`}
              >
                {value}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Editorial Story Cards with bespoke Nano Banana illustrations */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            {
              src: "/editorial-blueprint-to-ui.jpg",
              alt:
                lang === "en"
                  ? "Illustration of architectural blueprints transforming into UI wireframes and a modern laptop"
                  : "Ilustrasi cetak biru arsitektur berubah menjadi wireframe UI dan laptop modern",
              eyebrow:
                lang === "en"
                  ? "Origin · SMKN 2 PLG"
                  : "Asal Mula · SMKN 2 PLG",
              title:
                lang === "en"
                  ? "From Blueprint to Interface"
                  : "Dari Blueprint ke Antarmuka",
              body:
                lang === "en"
                  ? "Starting in Building Design & Modeling (DPIB, 2021–2024) taught me proportion, drafting grids, and technical detail. At UMDP Information Systems, that mindset clicked naturally with UI wireframes and web code."
                  : "Berangkat dari jurusan DPIB (2021–2024), saya terbiasa menata proporsi, garis bantu, dan detail teknis. Saat masuk Sistem Informasi UMDP, pola pikir itu langsung menyatu dengan wireframe UI dan kode web.",
            },
            {
              src: "/editorial-beyond-code.jpg",
              alt:
                lang === "en"
                  ? "Illustration of interests beyond code: candlestick chart, retro handheld console, UI color swatches, and AI prism"
                  : "Ilustrasi minat di luar ngoding: grafik candlestick, konsol retro, palet UI, dan prisma AI",
              eyebrow:
                lang === "en"
                  ? "Beyond Code · Interests"
                  : "Beyond Code · Minat",
              title:
                lang === "en"
                  ? "Trading, Retro Games, UI & AI Lab"
                  : "Trading, Game Retro, UI & AI Lab",
              body:
                lang === "en"
                  ? "Between Bilcode projects and my internship, I enjoy analyzing XAUUSD & stock markets, crafting retro mini games (/arcade), exploring visual UI layouts, and tinkering with AI automation."
                  : "Saat tidak mengerjakan proyek Bilcode atau magang, saya senang menganalisa market XAUUSD & saham, meracik mini game retro (/arcade), mengeksplorasi antarmuka visual, dan ngoprek otomasi AI.",
            },
          ].map((story, idx) => (
            <motion.article
              key={story.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className={`glass-sheen group overflow-hidden rounded-2xl border ${
                isLight
                  ? "glass-day border-[#071127]/12"
                  : "glass-night border-[#9AB3FF]/20"
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050B1D]">
                <Image
                  src={story.src}
                  alt={story.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B1D]/75 via-transparent to-transparent"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#050B1D]/72 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD] backdrop-blur-md">
                  {story.eyebrow}
                </span>
              </div>
              <div className="p-6">
                <h3
                  className={`font-display text-lg font-bold tracking-tight ${
                    isLight ? "text-[#071127]" : "text-white"
                  }`}
                >
                  {story.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-7 ${
                    isLight ? "text-[#475569]" : "text-[#CBD5E1]"
                  }`}
                >
                  {story.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

const TOOL_FILTER_TABS = [
  "Semua",
  "Design & Frontend",
  "Mobile",
  "Backend & DB",
  "AI, ML & Algo",
  "Testing & DevOps",
] as const

type ToolFilter = (typeof TOOL_FILTER_TABS)[number]

function matchesToolFilter(group: string, filter: ToolFilter): boolean {
  if (filter === "Semua") return true
  if (filter === "Design & Frontend") {
    return (
      group === "UI Design" ||
      group === "Visual" ||
      group === "UI System" ||
      group === "Motion" ||
      group === "Frontend" ||
      group === "Framework" ||
      group === "Styling" ||
      group === "Build Tool" ||
      group === "HTTP Client" ||
      group === "Maps" ||
      group === "Data Viz"
    )
  }
  if (filter === "Mobile") return group === "Mobile"
  if (filter === "Backend & DB") {
    return (
      group === "Backend" ||
      group === "Database" ||
      group === "Runtime" ||
      group === "Auth" ||
      group === "Storage"
    )
  }
  if (filter === "AI, ML & Algo") {
    return group === "AI & ML" || group === "Algo & Quant"
  }
  return (
    group === "Testing" ||
    group === "DevOps" ||
    group === "Deploy" ||
    group === "VCS" ||
    group === "Docs" ||
    group === "Language"
  )
}

function IlluminatedTimelineItem({
  item,
  idx,
  nodePos,
  progress,
  isLight,
  isOpen,
  onToggle,
  registerNode,
}: {
  item: (typeof journeyMilestones)[number]
  idx: number
  nodePos: number
  progress: MotionValue<number>
  isLight: boolean
  isOpen: boolean
  onToggle: () => void
  registerNode: (idx: number, el: HTMLSpanElement | null) => void
}) {
  const reduceMotion = useReducedMotion()
  const isLeft = idx % 2 === 0

  // Single measured anchor (`nodePos` = exact vertical center of this card's dot on the rail)
  // Causal chain: card starts emerging → beam reaches card's dot → dot ignites & card sharpens together.
  // While the card is still blurry (`progress < sharpAt`), the beam has NOT passed the dot and the dot stays muted.
  const start = Math.max(0, nodePos - 0.085)
  const sharpAt = Math.max(0.02, nodePos)
  const settle = Math.min(1, sharpAt + 0.065)

  const litOpacity = useTransform(progress, [start, sharpAt], [0.34, 1])
  const litScale = useTransform(progress, [start, sharpAt], [0.962, 1])
  const litY = useTransform(progress, [start, sharpAt], [18, 0])
  const blurValue = useTransform(
    progress,
    [start, sharpAt],
    ["blur(1.5px)", "blur(0px)"]
  )
  const veilOpacity = useTransform(progress, [start, sharpAt], [0.48, 0])
  const barScaleX = useTransform(progress, [start, sharpAt], [0, 1])

  // Vertical line segment coupled directly to this card's focus/blur state
  const segOpacity = useTransform(progress, [start, sharpAt], [0, 1])
  const segBlur = useTransform(
    progress,
    [start, sharpAt],
    ["blur(1.8px)", "blur(0px)"]
  )

  // Dot strictly follows the beam reaching `nodePos` & the card coming into focus
  const dotStart = Math.max(0, sharpAt - 0.028)
  const dotLitOpacity = useTransform(progress, [dotStart, sharpAt], [0, 1])
  const dotBlur = useTransform(
    progress,
    [Math.max(0, sharpAt - 0.045), sharpAt],
    ["blur(1.2px)", "blur(0px)"]
  )
  const dotScale = useTransform(
    progress,
    [Math.max(0, sharpAt - 0.03), sharpAt, settle],
    [0.88, 1.38, 1.1]
  )
  const glowOpacity = useTransform(
    progress,
    [start, Math.max(start + 0.01, sharpAt - 0.005), sharpAt, Math.min(1, settle + 0.1)],
    [0, 0.7, 0.9, 0.25]
  )

  return (
    <div className="relative md:grid md:grid-cols-2 md:items-start md:gap-10">
      {/* Card-coupled glowing line segment: stays dim/blurred while card is blurry, sharpens with card */}
      <motion.span
        aria-hidden="true"
        style={
          reduceMotion
            ? { opacity: 0.75 }
            : {
                opacity: segOpacity,
                filter: segBlur,
                scaleY: barScaleX,
                transformOrigin: "top",
              }
        }
        className="pointer-events-none absolute -left-[17px] inset-y-0 z-[5] w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#2563EB]/75 via-[#60A5FA] to-[#22D3EE]/75 shadow-[0_0_10px_rgba(59,130,246,0.55)] will-change-[transform,opacity,filter] md:left-1/2"
      />

      {/* Timeline node: outer span locks exact center on line (11px mobile / 50% desktop) and vertical center of card; inner span scales freely */}
      <span
        ref={(el) => registerNode(idx, el)}
        aria-hidden="true"
        className="pointer-events-none absolute -left-[17px] top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
      >
        <motion.span
          style={reduceMotion ? undefined : { scale: dotScale, filter: dotBlur }}
          className={`relative block size-3.5 origin-center rounded-full border-2 will-change-[transform,filter] ${
            isLight
              ? "border-[#94A3B8] bg-[#E2E8F0]"
              : "border-white/20 bg-[#0A1020]"
          }`}
        >
          <motion.span
            style={reduceMotion ? { opacity: 1 } : { opacity: dotLitOpacity }}
            className="absolute -inset-[2px] rounded-full bg-[#3B82F6] shadow-[0_0_10px_#3B82F6,0_0_22px_rgba(59,130,246,0.95),0_0_34px_rgba(96,165,250,0.65)] ring-2 ring-[#DBEAFE]"
          />
        </motion.span>
      </span>

      <motion.article
        style={
          reduceMotion
            ? undefined
            : {
                opacity: litOpacity,
                scale: litScale,
                y: litY,
                filter: blurValue,
              }
        }
        className={`glass-sheen group relative overflow-hidden rounded-2xl p-6 transition-colors will-change-[transform,opacity,filter] ${
          isLight
            ? "glass-day hover:border-[#2563EB]/45"
            : "glass-night hover:border-[#3B82F6]/45"
        } ${isLeft ? "md:col-start-1" : "md:col-start-2"}`}
      >
        {/* Top glowing beam sweeping across as node illuminates */}
        <motion.span
          aria-hidden="true"
          style={reduceMotion ? undefined : { scaleX: barScaleX }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#22D3EE]"
        />

        {/* Subtle corner glow blooming on activation */}
        <motion.span
          aria-hidden="true"
          style={reduceMotion ? { opacity: 0.16 } : { opacity: glowOpacity }}
          className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full blur-2xl ${
            isLight ? "bg-[#60A5FA]/30" : "bg-[#3B82F6]/38"
          }`}
        />

        {/* Dim veil that melts away as the scroll beam opens the card */}
        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            style={{ opacity: veilOpacity }}
            className={`pointer-events-none absolute inset-0 z-10 ${
              isLight ? "bg-[#E2E8F0]" : "bg-[#030612]"
            }`}
          />
        )}

        <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider ring-1 ${
                isLight
                  ? "bg-[#ECFEFF] text-[#0E7490] ring-[#06B6D4]/30"
                  : "bg-[#040914] text-[#22D3EE] ring-[#22D3EE]/30"
              }`}
            >
              {item.chapter}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ring-1 ${
                isLight
                  ? "bg-[#EFF6FF] text-[#1D4ED8] ring-[#2563EB]/25"
                  : "bg-[#2563EB]/20 text-[#93C5FD] ring-[#3B82F6]/30"
              }`}
            >
              {item.tag}
            </span>
          </div>
          <span
            className={`text-[11px] font-medium ${
              isLight ? "text-[#64748B]" : "text-[#94A3B8]"
            }`}
          >
            {item.context}
          </span>
        </div>

        <h3
          className={`font-display relative z-20 mt-4 text-lg font-bold ${
            isLight ? "text-[#071127]" : "text-white"
          }`}
        >
          {item.title}
        </h3>
        <p
          className={`relative z-20 mt-2 text-sm leading-relaxed ${
            isLight ? "text-[#475569]" : "text-[#CBD5E1]"
          }`}
        >
          {item.summary}
        </p>

        <div className="relative z-20 mt-4 grid grid-cols-2 gap-2">
          {item.metrics.map((m) => (
            <div
              key={m.label}
              className={`rounded-xl border px-3 py-2 ${
                isLight
                  ? "border-[#071127]/10 bg-[#F8FAFC]"
                  : "border-[#9AB3FF]/15 bg-[#040914]/90"
              }`}
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#64748B]">
                {m.label}
              </p>
              <p
                className={`font-mono mt-0.5 text-sm font-bold ${
                  isLight ? "text-[#0284C7]" : "text-[#67E8F9]"
                }`}
              >
                {m.value}
              </p>
            </div>
          ))}
        </div>

        <div
          className={`relative z-20 mt-4 border-t pt-3 ${
            isLight ? "border-[#071127]/10" : "border-white/10"
          }`}
        >
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={onToggle}
            className={`inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              isLight
                ? "text-[#2563EB] hover:text-[#1D4ED8]"
                : "text-[#93C5FD] hover:text-white"
            }`}
          >
            <span>{isOpen ? "Tutup detail" : "Detail alur"}</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
              aria-hidden
            />
          </button>

          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="space-y-2 overflow-hidden pt-3"
              >
                {item.details.map((line) => (
                  <li
                    key={line}
                    className={`flex items-start gap-2 text-xs leading-relaxed ${
                      isLight ? "text-[#334155]" : "text-[#CBD5E1]"
                    }`}
                  >
                    <span
                      className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                        isLight ? "bg-[#2563EB]" : "bg-[#38BDF8]"
                      }`}
                      aria-hidden
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </motion.article>
    </div>
  )
}

function SkillFlowStepDot({
  idx,
  total,
  accent,
  progress,
  isLight,
}: {
  idx: number
  total: number
  accent: string
  progress: MotionValue<number>
  isLight: boolean
}) {
  const reduceMotion = useReducedMotion()
  // Exact physical position of each dot along the horizontal `justify-between` rail (`0 → 1`)
  const nodePos = total > 1 ? idx / (total - 1) : 0
  const dotStart = idx === 0 ? 0 : Math.max(0, nodePos - 0.04)
  const dotSharp = idx === 0 ? 0.06 : nodePos
  const settle = Math.min(1, dotSharp + 0.09)

  const litOpacity = useTransform(progress, [dotStart, dotSharp], [0, 1])
  const dotBlur = useTransform(
    progress,
    [dotStart, dotSharp],
    ["blur(1.2px)", "blur(0px)"]
  )
  const scale = useTransform(
    progress,
    [dotStart, dotSharp, settle],
    [0.92, 1.24, 1.04]
  )

  return (
    <motion.span
      style={reduceMotion ? undefined : { scale, filter: dotBlur }}
      className={`relative z-10 inline-flex size-8 items-center justify-center rounded-full border font-mono text-[10px] font-bold will-change-[transform,filter] ${
        isLight
          ? "border-[#CBD5E1] bg-[#E2E8F0] text-[#64748B]"
          : "border-white/15 bg-[#080E1E] text-[#475569]"
      }`}
    >
      {/* Bright glowing fill + luminous ring ignited ONLY once the beam touches this dot */}
      <motion.span
        aria-hidden="true"
        style={
          reduceMotion
            ? {
                opacity: 1,
                backgroundColor: accent,
                boxShadow: `0 0 10px ${accent}99`,
              }
            : {
                opacity: litOpacity,
                backgroundColor: accent,
                boxShadow: `0 0 10px ${accent}99`,
              }
        }
        className="absolute -inset-[1px] rounded-full ring-1 ring-white/60"
      />
      {/* Dim label (before touch) */}
      <span className="relative z-10">{String(idx + 1).padStart(2, "0")}</span>
      {/* Crisp illuminated label (after touch) */}
      <motion.span
        aria-hidden="true"
        style={reduceMotion ? { opacity: 1 } : { opacity: litOpacity }}
        className="absolute inset-0 z-20 inline-flex items-center justify-center font-bold text-[#050A18]"
      >
        {String(idx + 1).padStart(2, "0")}
      </motion.span>
    </motion.span>
  )
}

function IlluminatedSkillCard({
  skill,
  idx,
  total,
  Icon,
  progress,
  isLight,
}: {
  skill: (typeof skills)[number]
  idx: number
  total: number
  Icon: typeof Palette
  progress: MotionValue<number>
  isLight: boolean
}) {
  const reduceMotion = useReducedMotion()
  // Locked to the exact horizontal dot anchor (`0 → 1`) so card, rail & dot sharpen together
  const nodePos = total > 1 ? idx / (total - 1) : 0
  const start = idx === 0 ? 0 : Math.max(0, nodePos - 0.14)
  const peak = idx === 0 ? 0.06 : nodePos
  const settle = Math.min(1, peak + 0.09)

  const cardOpacity = useTransform(progress, [start, peak], [0.34, 1])
  const cardScale = useTransform(progress, [start, peak, settle], [0.952, 1.012, 1])
  const cardY = useTransform(progress, [start, peak], [20, 0])
  const cardBlur = useTransform(
    progress,
    [start, peak],
    ["blur(1.5px)", "blur(0px)"]
  )
  const veilOpacity = useTransform(progress, [start, peak], [0.34, 0])
  const barScaleX = useTransform(progress, [start, peak], [0, 1])
  const outerHaloOpacity = useTransform(
    progress,
    [start, peak, settle],
    [0, isLight ? 0.16 : 0.24, isLight ? 0.04 : 0.08]
  )
  const innerGlowOpacity = useTransform(
    progress,
    [start, peak, settle],
    [0, isLight ? 0.14 : 0.22, isLight ? 0.05 : 0.09]
  )
  const iconScale = useTransform(progress, [start, peak, settle], [0.88, 1.08, 1])

  return (
    <motion.div
      style={
        reduceMotion
          ? undefined
          : {
              opacity: cardOpacity,
              scale: cardScale,
              y: cardY,
              filter: cardBlur,
            }
      }
      className="relative will-change-[transform,opacity,filter]"
    >
      {/* Subtle whisper edge glow behind each card (never thick or neon-heavy) */}
      <motion.span
        aria-hidden="true"
        style={
          reduceMotion
            ? { opacity: isLight ? 0.06 : 0.1, backgroundColor: skill.accent }
            : { opacity: outerHaloOpacity, backgroundColor: skill.accent }
        }
        className="pointer-events-none absolute -inset-[1px] rounded-[1.05rem] blur-sm will-change-[opacity]"
      />

      <SpotlightCard
        spotlightColor={isLight ? "rgba(37, 99, 235, 0.08)" : "rgba(59, 130, 246, 0.1)"}
        className={`group relative h-full rounded-2xl transition-transform duration-300 hover:-translate-y-0.5 ${
          isLight
            ? "glass-day hover:border-[#2563EB]/35"
            : "glass-night hover:border-[#3B82F6]/35"
        }`}
      >
        <article className="relative flex h-full flex-col overflow-hidden p-7">
          {/* Unlit dark/muted veil melting away as the card opens */}
          {!reduceMotion && (
            <motion.span
              aria-hidden="true"
              style={{ opacity: veilOpacity }}
              className={`pointer-events-none absolute inset-0 z-20 rounded-2xl ${
                isLight ? "bg-[#E2E8F0]" : "bg-[#030612]"
              }`}
            />
          )}

          {/* Hairline top accent beam sweeping smoothly left → right */}
          <motion.span
            aria-hidden="true"
            style={
              reduceMotion
                ? {
                    background: `linear-gradient(90deg, ${skill.accent}aa, transparent)`,
                  }
                : {
                    scaleX: barScaleX,
                    background: `linear-gradient(90deg, ${skill.accent}cc, ${skill.accent}55, transparent)`,
                  }
            }
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[1.5px] origin-left"
          />

          {/* Soft restrained inner corner tint */}
          <motion.span
            aria-hidden="true"
            style={
              reduceMotion
                ? { opacity: isLight ? 0.06 : 0.1, backgroundColor: skill.accent }
                : { opacity: innerGlowOpacity, backgroundColor: skill.accent }
            }
            className={`pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full blur-2xl ${
              isLight ? "mix-blend-multiply" : "mix-blend-screen"
            }`}
          />

          <div className="relative z-10 flex items-center justify-between">
            <motion.span
              style={reduceMotion ? undefined : { scale: iconScale, color: skill.accent }}
              className={`grid size-11 place-items-center rounded-xl border ${
                isLight
                  ? "border-[#071127]/10 bg-[#F8FAFC]"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <Icon size={20} aria-hidden />
            </motion.span>
            <span
              className={`font-mono text-[11px] font-semibold tracking-[0.16em] ${
                isLight ? "text-[#64748B]" : "text-[#94A3B8]"
              }`}
            >
              {String(idx + 1).padStart(2, "0")}
            </span>
          </div>

          <h3
            className={`font-display relative z-10 mt-6 text-2xl font-bold tracking-tight ${
              isLight ? "text-[#071127]" : "text-white"
            }`}
          >
            {skill.name}
          </h3>
          <p
            className={`relative z-10 mt-1 text-xs font-semibold uppercase tracking-[0.14em] ${
              isLight ? "text-[#2563EB]" : "text-[#93C5FD]"
            }`}
          >
            {skill.subtitle}
          </p>
          <p
            className={`relative z-10 mt-3 text-sm leading-7 ${
              isLight ? "text-[#475569]" : "text-[#CBD5E1]"
            }`}
          >
            {skill.desc}
          </p>

          <div
            className={`relative z-10 mt-auto border-t pt-4 ${
              isLight ? "border-[#071127]/10" : "border-white/10"
            }`}
          >
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
              Output Utama
            </p>
            <p
              className={`mt-1 text-xs font-medium ${
                isLight ? "text-[#1D4ED8]" : "text-[#BFDBFE]"
              }`}
            >
              {skill.outputFocus}
            </p>
          </div>
        </article>
      </SpotlightCard>
    </motion.div>
  )
}

export function SkillsAndJourneySection({
  isLight = false,
}: {
  isLight?: boolean
}) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const lineTrackRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef<Array<HTMLSpanElement | null>>([])
  const skillsGridRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { lang, t } = useLanguage()
  const [openChapter, setOpenChapter] = useState<string | null>(null)
  const [toolFilter, setToolFilter] = useState<ToolFilter>("Semua")
  const [dotRatios, setDotRatios] = useState<number[]>(() =>
    journeyMilestones.map((_, i) => (i + 0.5) / journeyMilestones.length)
  )
  const localizedJourney = journeyMilestones.map((item) =>
    getLocalizedJourney(item, lang)
  )
  const localizedSkills = skills.map((skill) => getLocalizedSkill(skill, lang))

  const registerNode = (idx: number, el: HTMLSpanElement | null) => {
    nodeRefs.current[idx] = el
  }

  // Keep every milestone's dot anchor ratio pixel-accurate across resize, fonts & accordion toggles
  useEffect(() => {
    const measureNodes = () => {
      const trackEl = lineTrackRef.current
      if (!trackEl) return
      const trackRect = trackEl.getBoundingClientRect()
      if (trackRect.height <= 0) return

      const next = journeyMilestones.map((_, idx) => {
        const nodeEl = nodeRefs.current[idx]
        if (!nodeEl) return (idx + 0.5) / journeyMilestones.length
        const nodeRect = nodeEl.getBoundingClientRect()
        const centerY = nodeRect.top + nodeRect.height * 0.5
        return Math.min(1, Math.max(0, (centerY - trackRect.top) / trackRect.height))
      })

      setDotRatios((prev) =>
        prev.length === next.length && prev.every((v, i) => Math.abs(v - next[i]) < 0.002)
          ? prev
          : next
      )
    }

    measureNodes()
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measureNodes) : null
    if (observer && timelineRef.current) observer.observe(timelineRef.current)
    window.addEventListener("resize", measureNodes, { passive: true })
    return () => {
      observer?.disconnect()
      window.removeEventListener("resize", measureNodes)
    }
  }, [openChapter, lang])

  // Scroll-scrubbed vertical journey beam
  const { scrollYProgress: rawTimeline } = useScroll({
    target: timelineRef,
    offset: ["start 82%", "end 64%"],
  })
  const timelineProgress = useSpring(rawTimeline, {
    stiffness: 130,
    damping: 28,
    mass: 0.42,
    restDelta: 0.001,
  })
  const lineScale = useTransform(timelineProgress, [0, 1], [0, 1])

  // Scroll-scrubbed sequential illumination for the 6 Core Skill cards
  const { scrollYProgress: rawSkills } = useScroll({
    target: skillsGridRef,
    offset: ["start 86%", "end 70%"],
  })
  const skillsProgress = useSpring(rawSkills, {
    stiffness: 120,
    damping: 26,
    mass: 0.45,
    restDelta: 0.001,
  })
  const skillsRailScale = useTransform(skillsProgress, [0, 1], [0, 1])

  const skillIcons = [Palette, Code2, Database, Smartphone, Cpu, Wrench]
  const visibleTools = softwareTools.filter((t) => matchesToolFilter(t.group, toolFilter))

  return (
    <section
      id="keahlian"
      className={`relative scroll-mt-20 px-6 pb-12 pt-16 transition-colors duration-500 md:px-10 md:pb-14 md:pt-20 ${
        isLight ? "text-[#071127]" : "text-[#F4F7FF]"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <p
              className={`font-display mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] ${
                isLight ? "text-[#2563EB]" : "text-[#60A5FA]"
              }`}
            >
              <span className="h-px w-6 bg-[#2563EB]" aria-hidden />
              {t.skills.eyebrow}
            </p>
            <h2
              className={`font-display text-3xl font-bold tracking-[-0.035em] sm:text-4xl md:text-5xl ${
                isLight ? "text-[#071127]" : "text-white"
              }`}
            >
              {t.skills.title}{" "}
              <span
                className={`font-serif-i font-normal ${
                  isLight ? "text-[#2563EB]" : "text-[#93C5FD]"
                }`}
              >
                {t.skills.titleAccent}
              </span>
            </h2>
          </div>
          <p
            className={`max-w-md text-sm leading-7 md:text-right ${
              isLight ? "text-[#475569]" : "text-[#9AA8C7]"
            }`}
          >
            {t.skills.subtitle}
          </p>
        </motion.div>

        {/* Field-Telemetry Chapter Timeline */}
        <div ref={timelineRef} className="relative mb-20 pl-7 md:pl-0">
          <div
            ref={lineTrackRef}
            aria-hidden="true"
            className={`absolute bottom-2 left-[11px] top-2 w-[2px] -translate-x-1/2 rounded-full md:left-1/2 ${
              isLight ? "bg-[#071127]/10" : "bg-white/10"
            }`}
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute bottom-2 left-[11px] top-2 z-[4] w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#2563EB] via-[#6366F1] to-[#06B6D4] md:left-1/2"
          />

          <div className="space-y-5 md:space-y-6">
            {localizedJourney.map((item, idx) => (
              <IlluminatedTimelineItem
                key={item.chapter}
                item={item}
                idx={idx}
                nodePos={dotRatios[idx] ?? (idx + 0.5) / localizedJourney.length}
                progress={timelineProgress}
                isLight={isLight}
                isOpen={openChapter === item.chapter}
                onToggle={() =>
                  setOpenChapter(openChapter === item.chapter ? null : item.chapter)
                }
                registerNode={registerNode}
              />
            ))}
          </div>
        </div>

        {/* Divider & Sub-chapter 2B: Skills & Tech Stack — ONE focused, non-repetitive section */}
        <div
          className={`mb-8 border-t pt-14 ${
            isLight ? "border-[#071127]/10" : "border-white/10"
          }`}
        >
          <p
            className={`font-mono text-[10px] font-semibold uppercase tracking-[0.22em] ${
              isLight ? "text-[#2563EB]" : "text-[#60A5FA]"
            }`}
          >
            02B / Keahlian &amp; Perangkat
          </p>
          <h3
            className={`font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl ${
              isLight ? "text-[#071127]" : "text-white"
            }`}
          >
            Kompetensi inti &amp;{" "}
            <span
              className={`font-serif-i font-normal ${
                isLight ? "text-[#2563EB]" : "text-[#93C5FD]"
              }`}
            >
              tech stack
            </span>
          </h3>
        </div>

        {/* Sequential Scroll-Illuminated Core 6-card Discipline Grid */}
        <div ref={skillsGridRef} className="mt-6">
          {/* Sleek live step rail showing 01 → 06 lighting up in sequence */}
          <div
            aria-hidden="true"
            className="relative mb-6 flex items-center justify-between px-1 sm:px-2"
          >
            <div
              className={`absolute inset-x-5 top-1/2 h-[2px] -translate-y-1/2 rounded-full sm:inset-x-6 ${
                isLight ? "bg-[#071127]/10" : "bg-white/10"
              }`}
            />
            <motion.div
              style={
                reduceMotion
                  ? {
                      background:
                        "linear-gradient(90deg, #3B82F6 0%, #818CF8 55%, #10B981 100%)",
                    }
                  : {
                      scaleX: skillsRailScale,
                      background:
                        "linear-gradient(90deg, #3B82F6 0%, #818CF8 55%, #10B981 100%)",
                    }
              }
              className="absolute inset-x-5 top-1/2 h-[2px] origin-left -translate-y-1/2 rounded-full will-change-transform sm:inset-x-6"
            />
            {localizedSkills.map((skill, idx) => (
              <SkillFlowStepDot
                key={skill.name}
                idx={idx}
                total={localizedSkills.length}
                accent={skill.accent}
                progress={skillsProgress}
                isLight={isLight}
              />
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {localizedSkills.map((skill, idx) => {
              const Icon = skillIcons[idx % skillIcons.length]
              return (
                <IlluminatedSkillCard
                  key={skill.name}
                  skill={skill}
                  idx={idx}
                  total={localizedSkills.length}
                  Icon={Icon}
                  progress={skillsProgress}
                  isLight={isLight}
                />
              )
            })}
          </div>
        </div>

        {/* Interactive Filterable Tech Stack Panel + smooth marquee */}
        <div
          className={`glass-sheen mt-10 overflow-hidden rounded-2xl border p-5 sm:p-6 ${
            isLight
              ? "glass-sheen-light shadow-day-card border-[#071127]/11 bg-[#FFFDF9]/95"
              : "border-[#9AB3FF]/16 bg-[#080F22]/85"
          }`}
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p
                className={`font-mono text-[10px] font-semibold uppercase tracking-[0.2em] ${
                  isLight ? "text-[#2563EB]" : "text-[#60A5FA]"
                }`}
              >
                {t.skills.toolsEyebrow}
              </p>
              <p
                className={`mt-0.5 text-xs ${
                  isLight ? "text-[#64748B]" : "text-[#9AA8C7]"
                }`}
              >
                {t.skills.toolsSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter tools">
              {TOOL_FILTER_TABS.map((tab) => {
                const isActive = toolFilter === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setToolFilter(tab)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                      isActive
                        ? "bg-[#2563EB] text-white shadow-[0_4px_12px_rgba(37,99,235,0.4)]"
                        : isLight
                          ? "border border-[#071127]/12 bg-[#F8FAFC] text-[#334155] hover:border-[#2563EB]/45 hover:text-[#071127]"
                          : "border border-white/10 bg-white/[0.04] text-[#CBD5E1] hover:border-[#60A5FA]/40 hover:text-white"
                    }`}
                  >
                    {tab === "Semua" ? t.skills.allFilter : tab}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {visibleTools.map((tool) => (
              <div
                key={tool.key}
                className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors ${
                  isLight
                    ? "border-[#071127]/10 bg-[#F8FAFC] hover:border-[#2563EB]/40 hover:bg-[#EFF6FF]"
                    : "border-white/10 bg-white/[0.04] hover:border-[#3B82F6]/45 hover:bg-white/[0.07]"
                }`}
              >
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-lg ring-1 ${
                    isLight
                      ? "bg-[#0F172A] ring-[#071127]/10"
                      : "bg-[#050A18] ring-white/10"
                  }`}
                >
                  <ToolIcon toolKey={tool.key} color={tool.color} />
                </span>
                <div className="min-w-0 leading-tight">
                  <p
                    className={`truncate text-xs font-bold ${
                      isLight ? "text-[#071127]" : "text-white"
                    }`}
                  >
                    {tool.name}
                  </p>
                  <p className="truncate font-mono text-[10px] text-[#64748B]">
                    {tool.group}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider & Sub-chapter 2C: Process */}
        <div
          className={`mt-16 border-t pt-4 ${
            isLight ? "border-[#071127]/10" : "border-white/10"
          }`}
        >
          <ProcessStepper isLight={isLight} />
        </div>
      </div>
    </section>
  )
}

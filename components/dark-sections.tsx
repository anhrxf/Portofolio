"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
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
  FolderOpen,
  Layers,
  Mail,
  Palette,
  RotateCw,
  Smartphone,
  Wrench,
} from "lucide-react"
import { FaGithub, FaInstagram } from "react-icons/fa"
import {
  SiAxios,
  SiCplusplus,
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
  allTechItems,
  intentShortcuts,
  journeyMilestones,
  marqueeRoles,
  primaryRoleTags,
  profile,
  projects,
  skills,
  softSkills,
  softwareTools,
  type ProjectCategory,
  type ToolKey,
} from "@/lib/data"
import { CopyValueButton, SpotlightCard } from "@/components/interactive-ui"
import { HeroCharacter } from "@/components/hero-character"
import { ProcessStepper } from "@/components/process-stepper"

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
    case "cpp":
      return <SiCplusplus {...props} />
    case "word":
      return <FileText {...props} />
  }
}

/* Clean zero-watermark multi-tier evergreen silhouettes anchored flush to the outer
   edges with `meet` scaling so branches NEVER get sliced vertically on narrow mobile screens. */
function ForestCurtainPaths() {
  return (
    <>
      {/* Distant misty inner conifer (centered at x=118, fully inside 220x720) */}
      <path
        d="M118 300 Q108 330 98 355 L110 350 Q98 388 84 420 L100 413 Q86 456 70 492 L90 483 Q74 532 56 572 L80 560 Q62 610 44 654 L70 642 L36 720 H200 L166 642 L192 654 Q174 610 156 560 L180 572 Q162 532 146 483 L166 492 Q150 456 136 413 L152 420 Q138 388 126 350 L138 355 Q128 330 118 300 Z"
        fill="#071022"
        opacity="0.72"
      />
      {/* Tall outer foreground pine tapering cleanly from spire (0,70) to base (168,720) */}
      <path
        d="M0 720 V70 Q12 104 28 132 L14 128 Q30 168 48 204 L24 198 Q46 244 70 286 L36 276 Q62 328 92 376 L48 364 Q78 422 114 474 L62 458 Q96 520 136 576 L76 558 Q114 622 158 678 L168 720 H0 Z"
        fill="#02050D"
      />
      {/* Soft grounded hillside bank blending smoothly into bottom #050510 vignette */}
      <path
        d="M0 720 V642 Q98 656 216 720 H0 Z"
        fill="#02050D"
      />
    </>
  )
}

function ForestCurtainLeft() {
  return (
    <svg
      viewBox="0 0 220 720"
      fill="none"
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
      className="h-full w-full"
    >
      <ForestCurtainPaths />
    </svg>
  )
}

function ForestCurtainRight() {
  return (
    <svg
      viewBox="0 0 220 720"
      fill="none"
      preserveAspectRatio="xMaxYMax meet"
      aria-hidden="true"
      className="h-full w-full"
    >
      <g transform="translate(220 0) scale(-1 1)">
        <ForestCurtainPaths />
      </g>
    </svg>
  )
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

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

  // Stage A (0 -> 0.32): Foreground forest curtains part outward smoothly
  const leftTreeX = useTransform(smoothProgress, [0, 0.32], ["0%", "-116%"])
  const rightTreeX = useTransform(smoothProgress, [0, 0.32], ["0%", "116%"])
  const treeScale = useTransform(smoothProgress, [0, 0.32], [1, 1.16])
  const treeOpacity = useTransform(smoothProgress, [0.12, 0.32], [1, 0])

  // Subtle whisper scroll cue fades away smoothly once scrolling starts
  const cueOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0])
  const cueY = useTransform(smoothProgress, [0, 0.1], [0, 10])

  // Layer z-0: Sky & glowing moon gently sink downward for atmospheric depth
  const skyY = useTransform(smoothProgress, [0, 1], ["0%", "5.5%"])
  const skyScale = useTransform(smoothProgress, [0, 1], [1, 1.045])

  // Layer z-20: Giant "WELCOME TO MY PORTFOLIO" glides up smoothly behind the character
  const titleOpacity = useTransform(smoothProgress, [0.08, 0.34], [0, 1])
  const titleY = useTransform(smoothProgress, [0.08, 0.4, 1], [28, 0, -14])
  const titleScale = useTransform(smoothProgress, [0.08, 0.4], [0.95, 1])

  // Layer z-30: Interactive living character gently rises for parallax depth
  const charY = useTransform(smoothProgress, [0, 1], [0, -24])
  const charScale = useTransform(smoothProgress, [0, 1], [1, 1.035])

  // Layer z-42: Hero stays 100% BRIGHT throughout hero scroll — ONLY dims slowly
  // once the user reaches About (#tentang) so the landing page gracefully melts away!
  const exitVeilOpacity = useTransform(smoothExit, [0.1, 0.92], [0, 0.92])
  const heroStageScale = useTransform(smoothExit, [0.1, 1], [1, 0.97])

  // Layer z-50: Action pills stay bright through hero, fade smoothly as About enters
  const ctaReveal = useTransform(smoothProgress, [0.24, 0.42], [0, 1])
  const ctaExit = useTransform(smoothExit, [0, 0.42], [1, 0])
  const ctaOpacity = useTransform([ctaReveal, ctaExit], ([r, e]: number[]) => r * e)
  const ctaY = useTransform(smoothProgress, [0.24, 0.42], [14, 0])
  const ctaPointer = useTransform(ctaOpacity, (v) => (v > 0.2 ? "auto" : "none"))

  return (
    <section
      id="beranda"
      ref={heroRef}
      className={`relative w-full bg-[#050510] ${
        reduceMotion ? "h-[100svh]" : "h-[155svh] md:h-[180vh]"
      }`}
    >
      {/* Sticky full-viewport stage (pinned while scroll drives all depth layers) */}
      <motion.div
        style={reduceMotion ? undefined : { scale: heroStageScale }}
        className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#050510] select-none will-change-transform"
      >
        {/* z-0: Moonlit sky lifted higher (-top-[14%] -bottom-[4%]) so moon sits proudly above character */}
        <motion.div
          style={reduceMotion ? undefined : { y: skyY, scale: skyScale }}
          className="pointer-events-none absolute -top-[14%] -bottom-[4%] inset-x-0 z-0 will-change-transform"
        >
          <Image
            src="/hero-night-landscape.jpg"
            alt="Lanskap malam pegunungan dan hutan pinus di bawah sinar bulan"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050510]/36 via-[#050510]/12 to-[#050510]/94" />

          {/* Smooth atmospheric moonlight halation locked to exact moon center (50%, 28.77%) */}
          <div aria-hidden="true" className="moon-glow-anchor">
            <div className="moon-glow-layer moon-glow-aura animate-moon-aura" />
            <div className="moon-glow-layer moon-glow-corona animate-moon-glow" />
            <div className="moon-glow-layer moon-glow-rim animate-moon-glow" />
          </div>

          {HERO_STARS.map((star, idx) => (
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

        {/* z-20: Giant display title — name pill removed cleanly since it sat behind character */}
        <motion.div
          style={
            reduceMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: titleOpacity, y: titleY, scale: titleScale }
          }
          className="pointer-events-none absolute inset-x-0 top-[14svh] z-20 flex flex-col items-center px-4 text-center will-change-transform sm:top-[15svh] md:top-[13svh]"
        >
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.34em] text-[#DBEAFE] [text-shadow:0_4px_18px_rgba(2,6,23,0.95)] sm:text-sm sm:tracking-[0.38em] md:text-base">
            Welcome to my
          </p>
          <h1 className="font-display mt-1 text-[clamp(2.55rem,11.8vw,10.6rem)] font-bold leading-[0.88] tracking-[-0.05em] text-white [text-shadow:0_12px_32px_rgba(2,6,23,0.92)]">
            PORTFOLIO
          </h1>
        </motion.div>

        {/* z-25: Static soft rim-glow behind character (zero per-frame drop-shadow cost) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] flex justify-center"
        >
          <div className="h-[58svh] w-[68svh] max-w-[98vw] translate-y-[6%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(96,165,250,0.22),transparent_68%)]" />
        </div>

        {/* z-30: Living interactive character with breathing, blinking, cursor tracking & hover smile */}
        <motion.div
          style={reduceMotion ? undefined : { y: charY, scale: charScale }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center justify-end will-change-transform"
        >
          <HeroCharacter />
        </motion.div>

        {/* z-35: Smooth bottom valley vignette blending character seamlessly into RoleMarquee */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[35] h-28 bg-gradient-to-t from-[#050510] via-[#050510]/68 to-transparent sm:h-40"
        />

        {/* z-10: Organic pine silhouettes framing behind the title & character, parting smoothly on scroll */}
        {!reduceMotion && (
          <motion.div
            style={{ opacity: treeOpacity }}
            className="pointer-events-none absolute inset-0 z-10 flex justify-between overflow-hidden"
          >
            <motion.div
              style={{ x: leftTreeX, scale: treeScale, transformOrigin: "left bottom" }}
              className="h-full w-[38vw] max-w-[148px] sm:w-[30vw] sm:max-w-[210px] md:w-[28vw] md:max-w-[280px] will-change-transform"
            >
              <ForestCurtainLeft />
            </motion.div>
            <motion.div
              style={{ x: rightTreeX, scale: treeScale, transformOrigin: "right bottom" }}
              className="h-full w-[38vw] max-w-[148px] sm:w-[30vw] sm:max-w-[210px] md:w-[28vw] md:max-w-[280px] will-change-transform"
            >
              <ForestCurtainRight />
            </motion.div>
          </motion.div>
        )}

        {/* z-42: Gentle fade-to-night veil triggered ONLY as user reaches About (#tentang) */}
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: exitVeilOpacity }}
            className="pointer-events-none absolute inset-0 z-[42] bg-[#050510] will-change-[opacity]"
          />
        )}

        {/* z-45: Crisp scroll cue visible at scrollY=0, vanishes immediately on scroll (no heavy blur) */}
        {!reduceMotion && (
          <motion.div
            style={{ opacity: cueOpacity, y: cueY }}
            className="pointer-events-none absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-[45] flex -translate-x-1/2 flex-col items-center gap-1.5 will-change-transform"
          >
            <span className="whitespace-nowrap rounded-full border border-white/22 bg-[#050510]/88 px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DBEAFE] shadow-[0_8px_24px_rgba(2,6,23,0.75)]">
              Scroll untuk mulai
            </span>
            <ArrowDown
              size={14}
              className="animate-bounce text-[#93C5FD]"
              aria-hidden
            />
          </motion.div>
        )}

        {/* z-50: Compact CTAs fading in gently on scroll reveal and fading out entering About */}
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
            className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-[#070E21]/88 p-1.5 shadow-[0_14px_34px_rgba(2,6,23,0.68)]"
          >
            <a
              href="#proyek"
              className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-5 py-2 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.45)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:text-sm"
            >
              Lihat Proyek <ArrowDown size={14} aria-hidden />
            </a>
            <a
              href="#kontak"
              className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.06] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:text-sm"
            >
              Hubungi <ArrowUpRight size={14} aria-hidden />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export function RoleMarquee() {
  const repeated = [...marqueeRoles, ...marqueeRoles]
  return (
    <div
      aria-label="Fokus keahlian"
      className="relative overflow-hidden border-y border-[#9AB3FF]/14 bg-[#070B1A] py-4"
    >
      <div className="animate-marquee flex items-center gap-10 pr-10">
        {repeated.map((role, idx) => (
          <span
            key={`${role}-${idx}`}
            className="font-display flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#CBD5E1]"
          >
            <span className="size-1.5 rounded-full bg-[#3B82F6]" aria-hidden />
            {role}
          </span>
        ))}
      </div>
    </div>
  )
}

/* Non-blocking reimagining of Bachtiar's "What brings you here today?" selector:
   jumps smoothly to #proyek with the matching category filter already active! */
export function IntentQuickStrip({
  onSelectFilter,
}: {
  onSelectFilter: (filter: "Semua" | ProjectCategory) => void
}) {
  const handlePick = (filter: "Semua" | ProjectCategory) => {
    onSelectFilter(filter)
    const target = document.getElementById("proyek")
    if (target) target.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="px-6 pb-16 pt-2 md:px-10 md:pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="glass-night rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#60A5FA]">
                Akses Cepat
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-white sm:text-2xl">
                Apa yang ingin kamu{" "}
                <span className="font-serif-i font-normal text-[#93C5FD]">
                  jelajahi hari ini?
                </span>
              </h2>
            </div>
            <p className="text-xs text-[#9AA8C7]">
              Pilih kategori untuk langsung memfilter bagian proyek.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {intentShortcuts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePick(item.filter)}
                className="group flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.04] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#3B82F6]/60 hover:bg-[#2563EB]/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: item.accent }}
                      aria-hidden
                    />
                    <span className="font-display truncate text-sm font-bold text-white">
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-[#9AA8C7]">{item.sub}</p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-[#64748B] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#93C5FD]"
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

export function AboutSection() {
  const [flipped, setFlipped] = useState(false)

  return (
    <section
      id="tentang"
      className="relative scroll-mt-20 px-6 py-20 text-[#F4F7FF] md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          {/* Bio & positioning — styled with AIR MAIL postcard accents (inspired by Juan) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-display mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#60A5FA]">
              <span className="h-px w-6 bg-[#2563EB]" aria-hidden />
              01 / About Me
            </p>
            <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.035em] text-white sm:text-4xl md:text-5xl">
              Halo, saya{" "}
              <span className="bg-gradient-to-r from-[#60A5FA] via-[#818CF8] to-[#22D3EE] bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h2>
            <p className="mt-3 text-balance font-serif-i text-2xl text-[#CBD5E1]">
              mempertemukan desain yang rapi dengan kode yang fungsional.
            </p>

            {/* AIR MAIL postcard-inspired bio card (Juan postcard + Bachtiar accent bar) */}
            <div className="glass-night relative mt-7 overflow-hidden rounded-2xl border border-[#9AB3FF]/25">
              {/* Top airmail diagonal stripe */}
              <div aria-hidden="true" className="airmail-stripe h-2 w-full opacity-90" />

              <div className="relative p-6 sm:p-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/12 px-3 py-1 text-[11px] font-semibold text-[#6EE7B7]">
                    <span className="size-1.5 rounded-full bg-[#10B981]" />
                    {profile.availability}
                  </span>
                  <span
                    aria-hidden="true"
                    className="rounded-lg border border-dashed border-[#60A5FA]/45 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-[#93C5FD]"
                  >
                    AIR MAIL · SI
                  </span>
                </div>

                <p className="text-sm leading-7 text-[#CBD5E1] sm:text-base">
                  Saya mahasiswa{" "}
                  <strong className="font-semibold text-white">
                    {profile.studyFocus}
                  </strong>{" "}
                  yang tertarik pada proses merancang pengalaman pengguna sejak tahap
                  wireframe dan desain antarmuka, hingga membangunnya menjadi aplikasi web
                  responsif serta memastikan kualitasnya melalui pengujian terstruktur.
                </p>
                <p className="mt-3 text-sm leading-7 text-[#9AA8C7]">
                  Terbiasa berkolaborasi dalam proyek tim — baik sebagai desainer, backend
                  developer, maupun penyusun dokumentasi teknis dan test plan.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#proyek"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#071127] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                Jelajahi Proyek <ArrowUpRight size={15} aria-hidden />
              </a>
              <CopyValueButton
                value={profile.email}
                label="Salin Email"
                copiedLabel="Email tersalin"
                className="min-h-[44px] rounded-full border border-[#9AB3FF]/25 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-[#E2E8F0] hover:border-[#60A5FA] hover:bg-white/12 hover:text-white"
              />
              {profile.cvUrl && (
                <a
                  href={profile.cvUrl}
                  download
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#9AB3FF]/25 bg-white/6 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                >
                  Unduh CV <Download size={15} aria-hidden />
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
                    className="grid size-10 place-items-center rounded-full border border-[#9AB3FF]/18 bg-[#0C142B]/80 text-[#CBD5E1] transition-all hover:border-[#3B82F6] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Interactive 3D Flip-Card Portrait (Bachtiar) + Orbiting Role Chips (Juan Snow-Globe!) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative mx-auto w-full max-w-[360px]"
          >
            {/* Subtle orbiting discipline pills around frame edges */}
            <span
              aria-hidden="true"
              className="animate-orbit-float pointer-events-none absolute -left-6 top-14 z-30 hidden rounded-full border border-[#38BDF8]/45 bg-[#081228]/95 px-3 py-1 font-mono text-[10px] font-bold text-[#7DD3FC] shadow-[0_8px_22px_rgba(2,6,23,0.65)] backdrop-blur-md sm:inline-flex"
            >
              UI Design
            </span>
            <span
              aria-hidden="true"
              className="animate-orbit-float pointer-events-none absolute -right-6 top-1/3 z-30 hidden rounded-full border border-[#818CF8]/45 bg-[#081228]/95 px-3 py-1 font-mono text-[10px] font-bold text-[#C7D2FE] shadow-[0_8px_22px_rgba(2,6,23,0.65)] backdrop-blur-md sm:inline-flex"
              style={{ animationDelay: "1.4s" }}
            >
              Next.js
            </span>
            <span
              aria-hidden="true"
              className="animate-orbit-float pointer-events-none absolute -right-5 bottom-16 z-30 hidden rounded-full border border-[#22D3EE]/45 bg-[#081228]/95 px-3 py-1 font-mono text-[10px] font-bold text-[#67E8F9] shadow-[0_8px_22px_rgba(2,6,23,0.65)] backdrop-blur-md sm:inline-flex"
              style={{ animationDelay: "2.4s" }}
            >
              QA Testing
            </span>

            <div className="perspective-1200 relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#2563EB]/25 via-[#4F46E5]/10 to-[#06B6D4]/20 blur-xl"
              />

              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                aria-pressed={flipped}
                aria-label={
                  flipped
                    ? "Kartu profil belakang sedang tampil. Klik untuk melihat foto."
                    : "Klik untuk membalik kartu foto profil."
                }
                className="preserve-3d relative block aspect-[4/5] w-full cursor-pointer rounded-[1.75rem] text-left transition-transform duration-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
                style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
              >
                {/* Front Face */}
                <div className="backface-hidden absolute inset-0 overflow-hidden rounded-[1.75rem] border border-[#9AB3FF]/28 bg-[#0B1224] shadow-[0_24px_60px_rgba(2,6,23,0.65)]">
                  <Image
                    src={profile.photo}
                    alt={`Foto ${profile.name}`}
                    fill
                    sizes="(max-width: 768px) 90vw, 360px"
                    className="object-cover object-[22%_34%] transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/92 via-[#050510]/18 to-transparent" />

                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#050510]/68 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    <RotateCw size={11} aria-hidden />
                    <span>Klik untuk balik</span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#93C5FD]">
                      DESIGN × CODE
                    </p>
                    <p className="font-display mt-1 text-xl font-bold text-white">
                      {profile.shortName}.
                    </p>
                    <p className="text-xs text-[#CBD5E1]">{profile.role}</p>
                  </div>
                </div>

                {/* Back Face */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#3B82F6]/40 bg-gradient-to-br from-[#0D1633] via-[#091127] to-[#050814] p-7 shadow-[0_24px_60px_rgba(37,99,235,0.28)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/20 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD] ring-1 ring-[#3B82F6]/30">
                        Profil Singkat
                      </span>
                      <RotateCw size={14} className="text-[#93C5FD]" aria-hidden />
                    </div>

                    <h3 className="font-display mt-6 text-2xl font-bold text-white">
                      {profile.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#93C5FD]">{profile.studyFocus}</p>

                    <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                      {[
                        ["Peran utama", "UI Design & Web Development"],
                        ["Pendekatan", "User-centered & teruji"],
                        ["Kolaborasi", profile.availability],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                            {k}
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-white">{v}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                    {["Figma", "Next.js", "TypeScript", "Laravel 13"].map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[#9AB3FF]/20 bg-white/6 px-2.5 py-1 font-mono text-[10px] text-[#E2E8F0]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-night mt-14 grid gap-6 rounded-2xl p-6 sm:grid-cols-3 sm:p-8"
        >
          {[
            ["Nama Lengkap", profile.name],
            ["Fokus Studi", profile.studyFocus],
            ["Bidang Utama", "UI Design · Web Dev · Testing"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="border-b border-white/10 pb-4 last:border-0 last:pb-0 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6 sm:last:border-0"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
                {label}
              </p>
              <p className="font-display mt-2 text-base font-semibold text-white">{value}</p>
            </div>
          ))}
        </motion.div>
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

export function SkillsAndJourneySection() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [openChapter, setOpenChapter] = useState<string | null>(null)
  const [toolFilter, setToolFilter] = useState<ToolFilter>("Semua")
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 55%"],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.08, 1])

  const skillIcons = [Palette, Code2, Database, Smartphone, Cpu, Wrench]
  const marqueeTools = [...softwareTools, ...softwareTools]
  const visibleTools = softwareTools.filter((t) => matchesToolFilter(t.group, toolFilter))

  return (
    <section
      id="keahlian"
      className="relative scroll-mt-20 px-6 pb-12 pt-16 text-[#F4F7FF] md:px-10 md:pb-14 md:pt-20"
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
            <p className="font-display mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#60A5FA]">
              <span className="h-px w-6 bg-[#2563EB]" aria-hidden />
              02 / Journey &amp; Skills
            </p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.035em] text-white sm:text-4xl md:text-5xl">
              Perjalanan &amp;{" "}
              <span className="font-serif-i font-normal text-[#93C5FD]">keahlian</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#9AA8C7] md:text-right">
            Rekam jejak dari desain antarmuka, fullstack web, aplikasi mobile Flutter,
            hingga integrasi AI/ML dan pengujian otomatis.
          </p>
        </motion.div>

        {/* Field-Telemetry Chapter Timeline (Juan LCD metrics + expandable log + Bachtiar center gradient rail) */}
        <div ref={timelineRef} className="relative mb-20 pl-7 md:pl-0">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-[2px] rounded-full bg-white/10 md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute bottom-2 left-2.5 top-2 w-[2px] rounded-full bg-gradient-to-b from-[#3B82F6] via-[#6366F1] to-[#06B6D4] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-5 md:space-y-6">
            {journeyMilestones.map((item, idx) => {
              const isLeft = idx % 2 === 0
              const isOpen = openChapter === item.chapter
              return (
                <div
                  key={item.chapter}
                  className="relative md:grid md:grid-cols-2 md:items-start md:gap-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-7 z-10 size-3 rounded-full border-2 border-[#050510] bg-[#3B82F6] shadow-[0_0_12px_rgba(59,130,246,0.9)] md:left-1/2 md:-translate-x-1/2"
                  />

                  <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className={`glass-night group relative overflow-hidden rounded-2xl p-6 transition-colors hover:border-[#3B82F6]/45 ${
                      isLeft ? "md:col-start-1" : "md:col-start-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#040914] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#22D3EE] ring-1 ring-[#22D3EE]/30">
                          {item.chapter}
                        </span>
                        <span className="rounded-full bg-[#2563EB]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD] ring-1 ring-[#3B82F6]/30">
                          {item.tag}
                        </span>
                      </div>
                      <span className="text-[11px] font-medium text-[#94A3B8]">
                        {item.context}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                      {item.summary}
                    </p>

                    {/* Dark LCD-style metric boxes (inspired by Juan telemetry cards) */}
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {item.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-[#9AB3FF]/15 bg-[#040914]/90 px-3 py-2"
                        >
                          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#64748B]">
                            {m.label}
                          </p>
                          <p className="font-mono mt-0.5 text-sm font-bold text-[#67E8F9]">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Expandable "Detail alur" accordion (inspired by Juan's "Full log") */}
                    <div className="mt-4 border-t border-white/10 pt-3">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenChapter(isOpen ? null : item.chapter)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#93C5FD] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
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
                            className="overflow-hidden pt-3 space-y-2"
                          >
                            {item.details.map((line) => (
                              <li
                                key={line}
                                className="flex items-start gap-2 text-xs leading-relaxed text-[#CBD5E1]"
                              >
                                <span
                                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#38BDF8]"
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
            })}
          </div>
        </div>

        {/* Divider & Sub-chapter 2B: Skills & Tech Stack */}
        <div className="mb-8 border-t border-white/10 pt-14">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#60A5FA]">
            02B / Keahlian &amp; Perangkat
          </p>
          <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Kompetensi inti &amp;{" "}
            <span className="font-serif-i font-normal text-[#93C5FD]">tech stack</span>
          </h3>
        </div>

        {/* Bachtiar-inspired Bento Skills Overview Row with SpotlightCard glow */}
        <div className="mb-5 grid gap-5 md:grid-cols-12">
          <SpotlightCard className="glass-night rounded-2xl p-6 md:col-span-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
              Primary Roles
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {primaryRoleTags.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-[#9AB3FF]/20 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  {role}
                </span>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard
            spotlightColor="rgba(255, 255, 255, 0.16)"
            className="flex flex-col justify-between rounded-2xl border border-[#60A5FA]/35 bg-gradient-to-br from-[#2563EB] via-[#4338CA] to-[#0E1E4A] p-6 shadow-[0_18px_45px_rgba(37,99,235,0.28)] md:col-span-3"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DBEAFE]">
              Fokus Aktif
            </p>
            <div className="mt-4">
              <p className="font-display text-4xl font-bold leading-none text-white">
                {projects.length} Proyek
              </p>
              <p className="mt-1.5 text-xs text-[#E0E7FF]">
                Design, Fullstack, Mobile, AI &amp; QA
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard className="glass-night rounded-2xl p-6 md:col-span-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
              Soft Skills
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {softSkills.map((s) => (
                <span
                  key={s}
                  className="rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-[#CBD5E1]"
                >
                  {s}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </div>

        {/* Balanced Core 6-card Skills Bento Grid (3x2 desktop, 2x3 tablet, 1 col mobile) */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, idx) => {
            const Icon = skillIcons[idx % skillIcons.length]
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.09 }}
              >
                <SpotlightCard className="glass-night group h-full rounded-2xl transition-all hover:-translate-y-1 hover:border-[#3B82F6]/45">
                  <article className="relative flex h-full flex-col p-7">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px]"
                      style={{
                        background: `linear-gradient(90deg, ${skill.accent}, transparent)`,
                      }}
                    />
                    <div className="flex items-center justify-between">
                      <span
                        className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/5"
                        style={{ color: skill.accent }}
                      >
                        <Icon size={20} aria-hidden />
                      </span>
                      <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#94A3B8]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display mt-6 text-2xl font-bold tracking-tight text-white">
                      {skill.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                      {skill.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#CBD5E1]">{skill.desc}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {skill.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/12 bg-white/6 px-3 py-1.5 font-mono text-[11px] font-medium text-[#E2E8F0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto border-t border-white/10 pt-4">
                      <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                        Output Utama
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#BFDBFE]">
                        {skill.outputFocus}
                      </p>
                    </div>
                  </article>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>

        {/* Interactive Filterable Tech Stack Panel + smooth marquee */}
        <div className="mt-10 rounded-2xl border border-[#9AB3FF]/16 bg-[#080F22]/85 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
                Tech Stack &amp; Tools
              </p>
              <p className="mt-0.5 text-xs text-[#9AA8C7]">
                Filter perangkat berdasarkan kategori kerja.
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
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
                      isActive
                        ? "bg-[#2563EB] text-white shadow-[0_4px_12px_rgba(37,99,235,0.4)]"
                        : "border border-white/10 bg-white/[0.04] text-[#CBD5E1] hover:border-[#60A5FA]/40 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {visibleTools.map((tool) => (
              <div
                key={tool.key}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 transition-colors hover:border-[#3B82F6]/45 hover:bg-white/[0.07]"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#050A18] ring-1 ring-white/10">
                  <ToolIcon toolKey={tool.key} color={tool.color} />
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-xs font-bold text-white">{tool.name}</p>
                  <p className="truncate font-mono text-[10px] text-[#94A3B8]">{tool.group}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Horizontal smooth marquee ticker underneath */}
          <div className="mt-5 overflow-hidden border-t border-white/8 pt-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-marquee-slow flex items-center gap-6 pr-6">
              {marqueeTools.map((tool, idx) => (
                <span
                  key={`${tool.key}-ticker-${idx}`}
                  className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] font-medium text-[#9AA8C7]"
                >
                  <span
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: tool.color }}
                    aria-hidden
                  />
                  {tool.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Divider & Sub-chapter 2C: Process & Summary Folders */}
        <div className="mt-16 border-t border-white/10 pt-4">
          <ProcessStepper />
        </div>

        {/* Eka Wahyu's signature 3 frosted-glass folder stat cards */}
        <GlassFoldersShowcase />
      </div>
    </section>
  )
}

function GlassFoldersShowcase() {
  const folders = [
    {
      count: `${projects.length}`,
      label: "Proyek",
      sub: "SWMS · RapiLaporan · XAU · +8",
      href: "#proyek",
      color: "#2563EB",
      icon: FolderOpen,
      sheets: ["SWMS", "RapiLaporan", "XAU Terminal"],
    },
    {
      count: `${skills.length}`,
      label: "Bidang Keahlian",
      sub: "Design · Fullstack · Mobile · AI",
      href: "#keahlian",
      color: "#4F46E5",
      icon: Layers,
      sheets: ["Fullstack", "Flutter", "AI & ML"],
    },
    {
      count: `${allTechItems.length}`,
      label: "Teknologi & Tools",
      sub: "Next.js · Laravel · Flutter · PyTorch",
      href: "#keahlian",
      color: "#06B6D4",
      icon: Code2,
      sheets: ["Next.js", "Laravel", "PyTorch"],
    },
  ]

  return (
    <div className="mt-20">
      <div className="mb-8 text-center">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#93C5FD]">
          Ringkasan Karya
        </p>
        <p className="mt-1 text-sm text-[#9AA8C7]">
          Arahkan kursor atau klik folder untuk melihat pratinjau cepat.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {folders.map((folder, idx) => {
          const Icon = folder.icon
          return (
            <motion.a
              key={folder.label}
              href={folder.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative flex flex-col items-center rounded-2xl p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
            >
              <div className="relative h-48 w-full max-w-[260px]">
                <div
                  className="absolute inset-x-0 bottom-0 top-8 rounded-2xl border border-white/15 shadow-[0_20px_45px_rgba(2,6,23,0.5)]"
                  style={{
                    background: `linear-gradient(145deg, ${folder.color}66, #091124 85%)`,
                  }}
                />
                <div
                  className="absolute left-0 top-4 h-6 w-24 rounded-t-xl border-x border-t border-white/18"
                  style={{ background: `${folder.color}80` }}
                />

                {folder.sheets.map((sheet, sIdx) => (
                  <div
                    key={sheet}
                    className={`absolute left-1/2 top-11 flex h-24 w-[76%] -translate-x-1/2 items-start justify-between rounded-xl border border-[#071127]/12 bg-white px-3 py-2 text-[#071127] shadow-lg transition-all duration-300 ${
                      sIdx === 0
                        ? "-rotate-6 group-hover:-translate-x-[68%] group-hover:-translate-y-8 group-hover:-rotate-12"
                        : sIdx === 1
                          ? "translate-y-0 group-hover:-translate-y-11"
                          : "rotate-6 group-hover:-translate-x-[32%] group-hover:-translate-y-7 group-hover:rotate-12"
                    }`}
                  >
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                      {sheet}
                    </span>
                    <span
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: folder.color }}
                    />
                  </div>
                ))}

                <div className="absolute inset-x-0 bottom-0 flex h-[58%] flex-col justify-between rounded-2xl border border-white/22 bg-[#0B142C]/78 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl transition-transform duration-300 group-hover:translate-y-0.5">
                  <div className="flex items-center justify-between">
                    <span
                      className="grid size-8 place-items-center rounded-lg text-white shadow-inner"
                      style={{ backgroundColor: `${folder.color}cc` }}
                    >
                      <Icon size={15} aria-hidden />
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-white/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      aria-hidden
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-3xl font-bold leading-none text-white">
                        {folder.count}
                      </span>
                      <span className="text-xs font-semibold text-[#E2E8F0]">
                        {folder.label}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[11px] text-[#CBD5E1]">{folder.sub}</p>
                  </div>
                </div>
              </div>
            </motion.a>
          )
        })}
      </div>
    </div>
  )
}

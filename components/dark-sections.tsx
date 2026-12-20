"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Download,
  FileText,
  FolderOpen,
  Layers,
  Mail,
  Palette,
  RotateCw,
  Wrench,
} from "lucide-react"
import { FaGithub, FaInstagram } from "react-icons/fa"
import {
  SiFigma,
  SiJest,
  SiLaravel,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiTypescript,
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
import { ProcessStepper } from "@/components/process-stepper"

const HERO_STARS = [
  { left: "8%", top: "14%", size: 2, delay: "0s" },
  { left: "18%", top: "24%", size: 2.5, delay: "1.1s" },
  { left: "27%", top: "12%", size: 2, delay: "0.4s" },
  { left: "38%", top: "18%", size: 1.5, delay: "2.2s" },
  { left: "63%", top: "15%", size: 2, delay: "0.8s" },
  { left: "72%", top: "26%", size: 2.5, delay: "1.7s" },
  { left: "84%", top: "12%", size: 2, delay: "2.6s" },
  { left: "92%", top: "22%", size: 2, delay: "0.3s" },
  { left: "14%", top: "38%", size: 1.5, delay: "1.5s" },
  { left: "88%", top: "36%", size: 1.5, delay: "2.9s" },
]

function ToolIcon({ toolKey, color }: { toolKey: ToolKey; color: string }) {
  const props = { size: 18, style: { color }, "aria-hidden": true as const }
  switch (toolKey) {
    case "figma":
      return <SiFigma {...props} />
    case "react":
      return <SiReact {...props} />
    case "nextjs":
      return <SiNextdotjs {...props} />
    case "typescript":
      return <SiTypescript {...props} />
    case "tailwind":
      return <SiTailwindcss {...props} />
    case "laravel":
      return <SiLaravel {...props} />
    case "php":
      return <SiPhp {...props} />
    case "mongodb":
      return <SiMongodb {...props} />
    case "nodejs":
      return <SiNodedotjs {...props} />
    case "jest":
      return <SiJest {...props} />
    case "vite":
      return <SiVite {...props} />
    case "canva":
      return <Palette {...props} />
    case "word":
      return <FileText {...props} />
  }
}

/* Clean zero-watermark vector pine forest curtain framing the hero edges at scrollY=0,
   parting outward smoothly like Eka Wahyu's /hutan.svg as the viewer begins scrolling. */
function ForestCurtainLeft() {
  return (
    <svg
      viewBox="0 0 360 720"
      fill="none"
      preserveAspectRatio="xMinYMax slice"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Distant dark pine silhouettes */}
      <path
        d="M0 720V210l28 48h-16l34 56h-18l38 64h-20l44 74h-24l50 86h-26l54 102v80H0Z"
        fill="#030712"
        opacity="0.9"
      />
      <path
        d="M84 720V320l22 42h-12l26 50h-14l32 58h-16l38 66h-20l42 78h-22l44 86v20H84Z"
        fill="#050B18"
        opacity="0.94"
      />
      {/* Foreground heavy mossy pine branch edge */}
      <path
        d="M0 720V80c18 28 32 52 50 76l-24 6c26 30 48 56 76 80l-30 8c28 34 56 62 90 92l-36 10c32 40 62 72 98 112l-40 12c34 42 66 80 100 132H0Z"
        fill="#02050D"
      />
      {/* Lower edge foliage bank */}
      <path
        d="M0 720V605c45-16 90 12 135-8 42-18 82 14 132 22 36 6 66 36 93 101H0Z"
        fill="#02050D"
      />
    </svg>
  )
}

function ForestCurtainRight() {
  return (
    <svg
      viewBox="0 0 360 720"
      fill="none"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
      className="h-full w-full scale-x-[-1]"
    >
      <path
        d="M0 720V210l28 48h-16l34 56h-18l38 64h-20l44 74h-24l50 86h-26l54 102v80H0Z"
        fill="#030712"
        opacity="0.9"
      />
      <path
        d="M84 720V320l22 42h-12l26 50h-14l32 58h-16l38 66h-20l42 78h-22l44 86v20H84Z"
        fill="#050B18"
        opacity="0.94"
      />
      <path
        d="M0 720V80c18 28 32 52 50 76l-24 6c26 30 48 56 76 80l-30 8c28 34 56 62 90 92l-36 10c32 40 62 72 98 112l-40 12c34 42 66 80 100 132H0Z"
        fill="#02050D"
      />
      <path
        d="M0 720V605c45-16 90 12 135-8 42-18 82 14 132 22 36 6 66 36 93 101H0Z"
        fill="#02050D"
      />
    </svg>
  )
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  })

  // Stage A (0 -> 0.22): Foreground forest curtains part outward like stepping out of the woods
  const leftTreeX = useTransform(scrollYProgress, [0, 0.24], ["0%", "-110%"])
  const rightTreeX = useTransform(scrollYProgress, [0, 0.24], ["0%", "110%"])
  const treeScale = useTransform(scrollYProgress, [0, 0.24], [1, 1.32])
  const treeOpacity = useTransform(scrollYProgress, [0.1, 0.26], [1, 0])

  // Subtle whisper scroll cue fades away the instant the viewer scrolls
  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0])

  // Layer z-0: Sky & glowing moon gently sink downward behind peaks as you climb
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"])
  const skyScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  // Layer z-20: Giant "WELCOME TO MY PORTFOLIO" starts COMPLETELY HIDDEN at scrollY=0,
  // fades in & rises dramatically right behind Anhar's cutout (0.14 -> 0.36), then drifts calmly
  const titleOpacity = useTransform(scrollYProgress, [0.12, 0.34, 0.78, 0.94], [0, 1, 1, 0.15])
  const titleY = useTransform(scrollYProgress, [0.12, 0.42, 1], ["38px", "0px", "-120px"])
  const titleScale = useTransform(scrollYProgress, [0.12, 0.42], [0.92, 1])

  // Layer z-30: Anhar's cutout + dark bottom wipe apron rises smoothly across the scene
  const charY = useTransform(scrollYProgress, [0, 0.48, 1], ["0%", "-6%", "-58%"])
  const charScale = useTransform(scrollYProgress, [0, 0.48], [1, 1.07])

  // Layer z-35: Action pills gently reveal once the title is visible (0.28 -> 0.48)
  const ctaOpacity = useTransform(scrollYProgress, [0.24, 0.44, 0.76, 0.9], [0, 1, 1, 0])
  const ctaY = useTransform(scrollYProgress, [0.24, 0.44], [20, 0])

  return (
    <section
      id="beranda"
      ref={heroRef}
      className={`relative w-full bg-[#050510] ${
        reduceMotion ? "h-[100svh]" : "h-[195svh] md:h-[225vh]"
      }`}
    >
      {/* Sticky full-viewport stage (pinned while scroll drives all 5 depth layers) */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#050510] select-none">
        {/* z-0: Moonlit sky, snow mountains & twinkling stars */}
        <motion.div
          style={reduceMotion ? undefined : { y: skyY, scale: skyScale }}
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          <Image
            src="/hero-night-landscape.jpg"
            alt="Lanskap malam pegunungan dan hutan pinus di bawah sinar bulan"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050510]/48 via-[#050510]/16 to-[#050510]/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_36%_at_50%_22%,rgba(147,197,253,0.22),transparent_70%)]" />

          {HERO_STARS.map((star, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="animate-star-twinkle absolute rounded-full bg-[#DBEAFE]"
              style={{
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
              }}
            />
          ))}
        </motion.div>

        {/* z-20: Giant display title — HIDDEN at scrollY=0, reveals behind character on scroll! */}
        <motion.div
          style={
            reduceMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: titleOpacity, y: titleY, scale: titleScale }
          }
          className="pointer-events-none absolute inset-x-0 top-[14svh] z-20 flex flex-col items-center px-4 text-center will-change-transform sm:top-[15svh] md:top-[14svh]"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-[0.38em] text-[#DBEAFE] drop-shadow-[0_4px_18px_rgba(2,6,23,0.95)] sm:text-sm md:text-base">
            Welcome to my
          </p>
          <h1 className="font-display mt-1 text-[clamp(3.1rem,12.8vw,10.8rem)] font-bold leading-[0.88] tracking-[-0.05em] text-white drop-shadow-[0_12px_36px_rgba(2,6,23,0.92)]">
            PORTFOLIO
          </h1>
          <p className="mt-2 font-serif-i text-lg text-[#BFDBFE] drop-shadow-[0_4px_16px_rgba(2,6,23,0.9)] sm:text-2xl">
            {profile.name}
          </p>
        </motion.div>

        {/* z-30: Anhar's transparent cartoon character + seamless solid #050510 wipe apron below */}
        <motion.div
          style={reduceMotion ? undefined : { y: charY, scale: charScale }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center justify-end will-change-transform"
        >
          <div className="relative h-[58svh] w-[48.5svh] max-h-[650px] max-w-[543px] sm:h-[64svh] sm:w-[53.5svh] md:h-[67svh] md:w-[56svh]">
            <Image
              src={profile.heroCutout}
              alt={`Ilustrasi karakter ${profile.name}`}
              fill
              priority
              sizes="(max-width: 640px) 390px, (max-width: 1024px) 500px, 560px"
              className="object-contain object-bottom drop-shadow-[0_0_28px_rgba(96,165,250,0.28)]"
            />
          </div>

          {/* Seamless dark wipe apron that sweeps upward as hero ends (Eka Wahyu h-[68vh] trick!) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-full h-[80svh] bg-[#050510]"
          />
        </motion.div>

        {/* z-35: Smooth bottom valley vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[35] h-32 bg-gradient-to-t from-[#050510] via-[#050510]/65 to-transparent sm:h-40"
        />

        {/* z-40: Foreground pine forest curtains framing the quiet portrait at scrollY=0,
            zooming & parting wide open on first scroll! */}
        {!reduceMotion && (
          <motion.div
            style={{ opacity: treeOpacity }}
            className="pointer-events-none absolute inset-0 z-40 flex justify-between overflow-hidden"
          >
            <motion.div
              style={{ x: leftTreeX, scale: treeScale, transformOrigin: "left bottom" }}
              className="h-full w-[38vw] max-w-[420px] min-w-[115px] will-change-transform"
            >
              <ForestCurtainLeft />
            </motion.div>
            <motion.div
              style={{ x: rightTreeX, scale: treeScale, transformOrigin: "right bottom" }}
              className="h-full w-[38vw] max-w-[420px] min-w-[115px] will-change-transform"
            >
              <ForestCurtainRight />
            </motion.div>
          </motion.div>
        )}

        {/* z-45: Ultra-subtle scroll cue visible ONLY at scrollY=0, vanishes immediately on scroll */}
        {!reduceMotion && (
          <motion.div
            style={{ opacity: cueOpacity }}
            className="pointer-events-none absolute bottom-6 left-1/2 z-[45] flex -translate-x-1/2 flex-col items-center gap-1.5"
          >
            <span className="rounded-full border border-white/18 bg-[#050510]/65 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DBEAFE] backdrop-blur-sm">
              Scroll untuk mulai
            </span>
            <ArrowDown
              size={14}
              className="animate-bounce text-[#93C5FD]"
              aria-hidden
            />
          </motion.div>
        )}

        {/* z-50: Compact CTAs fading in gently once the viewer triggers the scroll reveal */}
        <motion.div
          style={reduceMotion ? { opacity: 1, y: 0 } : { opacity: ctaOpacity, y: ctaY }}
          className="absolute inset-x-0 bottom-6 z-50 mx-auto flex max-w-6xl justify-center px-5"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-[#070E21]/82 p-1.5 shadow-[0_14px_34px_rgba(2,6,23,0.68)] backdrop-blur-md">
            <a
              href="#proyek"
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-5 py-2 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.45)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:text-sm"
            >
              Lihat Proyek <ArrowDown size={14} aria-hidden />
            </a>
            <a
              href="#kontak"
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.06] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:text-sm"
            >
              Hubungi <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        </motion.div>
      </div>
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
  "Design & Visual",
  "Frontend",
  "Backend & DB",
  "Testing & Docs",
] as const

type ToolFilter = (typeof TOOL_FILTER_TABS)[number]

function matchesToolFilter(group: string, filter: ToolFilter): boolean {
  if (filter === "Semua") return true
  if (filter === "Design & Visual") return group === "UI Design" || group === "Visual"
  if (filter === "Frontend") {
    return group === "Frontend" || group === "Framework" || group === "Language" || group === "Styling" || group === "Build Tool"
  }
  if (filter === "Backend & DB") {
    return group === "Backend" || group === "Database" || group === "Runtime"
  }
  return group === "Testing" || group === "Docs"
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

  const skillIcons = [Palette, Code2, Wrench]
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
            Kombinasi pembelajaran akademik, proyek tim nyata, dan keterampilan desain hingga
            implementasi web.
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
                UI Design, Web App &amp; QA Testing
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

        {/* Balanced Core 3-column Skills Bento Grid */}
        <div className="grid gap-5 md:grid-cols-3">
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
      sub: "SiBanjir · SIPP · SapaKampus",
      href: "#proyek",
      color: "#2563EB",
      icon: FolderOpen,
      sheets: ["SiBanjir", "SIPP Travel", "SapaKampus"],
    },
    {
      count: `${skills.length}`,
      label: "Bidang Keahlian",
      sub: "Design · Web Dev · Tools",
      href: "#keahlian",
      color: "#4F46E5",
      icon: Layers,
      sheets: ["UI Design", "Frontend", "Workflow"],
    },
    {
      count: `${allTechItems.length}`,
      label: "Teknologi & Tools",
      sub: "Figma · React · Laravel · Jest",
      href: "#keahlian",
      color: "#06B6D4",
      icon: Code2,
      sheets: ["Next.js", "TypeScript", "Laravel 13"],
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

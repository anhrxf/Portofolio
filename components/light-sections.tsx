"use client"

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react"
import { createPortal } from "react-dom"
import Link from "next/link"
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion"
import {
  ArrowRight,
  ArrowUpRight,
  CandlestickChart,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  ExternalLink,
  FileCheck2,
  Film,
  Gamepad2,
  Heart,
  Mail,
  MessageSquare,
  QrCode,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  TrendingUp,
  Waypoints,
  X,
} from "lucide-react"
import { FaGithub, FaInstagram } from "react-icons/fa"
import { SiGmail, SiWhatsapp } from "react-icons/si"
import { profile, projects, type Project, type ProjectCategory } from "@/lib/data"
import { CopyValueButton } from "@/components/interactive-ui"
import { getLocalizedProject, useLanguage } from "@/lib/i18n"

const GUESTBOOK_STORAGE_KEY = "anhar-portfolio-guestbook-v1"
const EMPTY_SNAPSHOT = "[]"
const guestbookListeners = new Set<() => void>()

function subscribeGuestbook(onStoreChange: () => void) {
  guestbookListeners.add(onStoreChange)
  const handleStorage = (e: StorageEvent) => {
    if (e.key === GUESTBOOK_STORAGE_KEY) onStoreChange()
  }
  window.addEventListener("storage", handleStorage)
  return () => {
    guestbookListeners.delete(onStoreChange)
    window.removeEventListener("storage", handleStorage)
  }
}

function getGuestbookSnapshot(): string {
  try {
    return window.localStorage.getItem(GUESTBOOK_STORAGE_KEY) ?? EMPTY_SNAPSHOT
  } catch {
    return EMPTY_SNAPSHOT
  }
}

function parseGuestbookEntries(raw: string): GuestbookEntry[] {
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as GuestbookEntry[]) : []
  } catch {
    return []
  }
}

type GuestbookEntry = {
  id: string
  name: string
  message: string
  createdAt: string
  color: string
}

const AVATAR_COLORS = ["#2563EB", "#4F46E5", "#0891B2", "#0D9488", "#1D4ED8"]

/* ──────────────────────────────────────────────────────────────────────────
   Dark → Light Interstitial Transition Band (Eka Wahyu base; adapts to fullDarkMode)
   ────────────────────────────────────────────────────────────────────────── */
export function ThemeTransitionBand({ fullDarkMode }: { fullDarkMode: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const x = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative overflow-hidden py-20 transition-colors duration-500 md:py-28 ${
        fullDarkMode
          ? "bg-gradient-to-b from-[#050510] via-[#0B1430] to-[#050510]"
          : "bg-gradient-to-b from-[#050510] via-[#0F1B3B] to-[#FAF7F2]"
      }`}
    >
      <motion.div
        style={{ x }}
        className="flex select-none items-center justify-center whitespace-nowrap"
      >
        <span
          className={`font-display bg-clip-text text-[clamp(4.2rem,17vw,14rem)] font-bold leading-none tracking-[-0.06em] text-transparent opacity-95 ${
            fullDarkMode
              ? "bg-gradient-to-b from-white via-[#60A5FA] to-[#1E3A8A]"
              : "bg-gradient-to-b from-white via-[#BFDBFE] to-[#071127]"
          }`}
        >
          PORTFOLIO
        </span>
      </motion.div>
    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   Domain-authentic schematic preview cards (zero fake screenshots / watermarks)
   ────────────────────────────────────────────────────────────────────────── */
export function ProjectPreviewArt({
  project,
  inModal = false,
}: {
  project: Project
  inModal?: boolean
}) {
  const headerPad = inModal ? "pr-12" : ""

  if (project.id === "swms") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#041A16] via-[#065F46] to-[#0D9488] p-5 text-white">
        <div className={`flex items-center justify-between gap-2 ${headerPad}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/14 px-2.5 py-1 font-mono text-[10px] font-semibold">
            <Cpu size={12} aria-hidden /> ML + FULLSTACK
          </span>
          <span className="font-mono text-[10px] text-[#99F6E4]">Bilcode Test</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-2.5 pt-3">
          <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <p className="font-display text-2xl font-bold leading-none">49</p>
            <p className="mt-1 text-[10px] text-[#CCFBF1]">PHPUnit Passed</p>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <p className="font-display text-2xl font-bold leading-none">CV</p>
            <p className="mt-1 text-[10px] text-[#CCFBF1]">MobileNetV3</p>
          </div>
        </div>

        <p className="font-mono text-[10px] text-[#99F6E4]">
          Laravel · Python · Flutter · Docker
        </p>
      </div>
    )
  }

  if (project.id === "rapilaporan") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1228] via-[#1E3A8A] to-[#2563EB] p-5 text-white">
        <div className={`flex items-center justify-between gap-2 ${headerPad}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/14 px-2.5 py-1 font-mono text-[10px] font-semibold">
            <FileCheck2 size={12} aria-hidden /> DOCX CHECKER
          </span>
          <span className="font-mono text-[10px] text-[#BFDBFE]">Live</span>
        </div>

        <div className="my-auto space-y-2 rounded-xl border border-white/16 bg-white/10 p-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between text-[10px] text-[#DBEAFE]">
            <span>Audit &amp; Fix OOXML</span>
            <span className="font-mono font-semibold text-white">Before / After</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-white/18">
              <div className="h-full w-11/12 rounded-full bg-[#93C5FD]" />
            </div>
            <div className="h-1.5 w-4/5 rounded-full bg-white/18">
              <div className="h-full w-3/4 rounded-full bg-[#67E8F9]" />
            </div>
          </div>
          <p className="text-[10px] text-white/85">
            Margin · Font · Spasi · PDF · Gemini AI
          </p>
        </div>

        <p className="font-mono text-[10px] text-[#BFDBFE]">
          Next.js 16 · JSZip · Gemini API
        </p>
      </div>
    )
  }

  if (project.id === "xauterminal") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1A1308] via-[#452C0A] to-[#B45309] p-5 text-white">
        <div className={`flex items-center justify-between gap-2 ${headerPad}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/14 px-2.5 py-1 font-mono text-[10px] font-semibold">
            <CandlestickChart size={12} aria-hidden /> XAUUSD · MT5
          </span>
          <span className="font-mono text-[10px] text-[#FDE68A]">Live</span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-2 pt-2">
          {[
            { mode: "Scalp", tf: "M15 · 1.5R" },
            { mode: "Day", tf: "H1 · 2R" },
            { mode: "Swing", tf: "H4 · 3R" },
          ].map((preset) => (
            <div
              key={preset.mode}
              className="rounded-lg border border-white/16 bg-[#110C04]/55 p-2.5 backdrop-blur-sm"
            >
              <p className="font-display text-sm font-bold text-[#FDE68A]">
                {preset.mode}
              </p>
              <p className="mt-0.5 font-mono text-[9px] text-white/80">
                {preset.tf}
              </p>
            </div>
          ))}
        </div>

        <p className="font-mono text-[10px] text-[#FDE68A]">
          Node.js · Python Flask · MQL5 (Demo)
        </p>
      </div>
    )
  }

  if (project.id === "ruangberdua") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#230B1B] via-[#6B1D47] to-[#DB2777] p-5 text-white">
        <div className={`flex items-center justify-between gap-2 ${headerPad}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/16 px-2.5 py-1 font-mono text-[10px] font-semibold">
            <Heart size={12} aria-hidden /> PRIVATE PWA
          </span>
          <span className="font-mono text-[10px] text-[#FBCFE8]">Live</span>
        </div>

        <div className="my-auto space-y-2 rounded-xl border border-white/18 bg-white/10 p-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between text-[10px] text-[#FCE7F3]">
            <span>Real-time Sync</span>
            <span className="font-mono font-semibold text-white">10 Fitur</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Home", "Explore", "Kenangan", "Main", "Rencana"].map((tab) => (
              <span
                key={tab}
                className="rounded bg-white/16 px-2 py-0.5 text-[10px] font-semibold"
              >
                {tab}
              </span>
            ))}
          </div>
        </div>

        <p className="font-mono text-[10px] text-[#FBCFE8]">
          Next.js 14 · Supabase · Web Push
        </p>
      </div>
    )
  }

  if (project.id === "sahamvision") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#061A14] via-[#065F46] to-[#059669] p-5 text-white">
        <div className={`flex items-center justify-between gap-2 ${headerPad}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/14 px-2.5 py-1 font-mono text-[10px] font-semibold">
            <TrendingUp size={12} aria-hidden /> MARKET WATCH
          </span>
          <span className="font-mono text-[10px] text-[#A7F3D0]">FinTech</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-2.5 pt-2">
          <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <p className="font-display text-xl font-bold leading-none">IHSG</p>
            <p className="mt-1 text-[10px] text-[#D1FAE5]">Ticker &amp; Bluechip</p>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <p className="font-display text-xl font-bold leading-none">US</p>
            <p className="mt-1 text-[10px] text-[#D1FAE5]">Tech &amp; Executive UI</p>
          </div>
        </div>

        <p className="font-mono text-[10px] text-[#A7F3D0]">
          Laravel 13 · PHP 8.3 · Blade · Vite
        </p>
      </div>
    )
  }

  if (project.id === "sibanjir") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#07152E] via-[#0E2656] to-[#1D4ED8] p-5 text-white">
        <div className={`flex items-center justify-between gap-2 ${headerPad}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/14 px-2.5 py-1 font-mono text-[10px] font-semibold">
            <ShieldCheck size={12} aria-hidden /> PETA + QA REPORT
          </span>
          <span className="font-mono text-[10px] text-[#BFDBFE]">BPBD Palembang</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-2.5 pt-3">
          <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <p className="font-display text-2xl font-bold leading-none">59</p>
            <p className="mt-1 text-[10px] text-[#BFDBFE]">Test Cases</p>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <p className="font-display text-2xl font-bold leading-none">4</p>
            <p className="mt-1 text-[10px] text-[#BFDBFE]">E2E Scenarios</p>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-2 rounded-lg bg-[#051024]/55 px-3 py-1.5 font-mono text-[10px] text-[#86EFAC]">
          <CheckCircle2 size={12} aria-hidden />
          <span>Next.js · Leaflet · Prisma · Jest</span>
        </div>
      </div>
    )
  }

  if (project.id === "sipp") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#11123A] via-[#27236E] to-[#4F46E5] p-5 text-white">
        <div className={`flex items-center justify-between gap-2 ${headerPad}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/14 px-2.5 py-1 font-mono text-[10px] font-semibold">
            E-TIKET TRAVEL
          </span>
          <span className="font-mono text-[10px] text-[#C7D2FE]">PAW II</span>
        </div>

        <div className="my-auto flex items-center justify-between gap-3 rounded-xl border border-white/18 bg-white/10 p-3.5 backdrop-blur-sm">
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#C7D2FE]">
              Fitur Utama
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["Pilih Kursi", "Waitlist", "Driver Sync"].map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-white/16 px-2 py-0.5 text-[10px] font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-white text-[#1E1B4B] shadow-md">
            <QrCode size={26} aria-hidden />
          </span>
        </div>

        <p className="font-mono text-[10px] text-[#C7D2FE]">
          Laravel 13 · PHP 8.3 · MongoDB
        </p>
      </div>
    )
  }

  if (project.id === "jelajahpasar") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1C140D] via-[#78350F] to-[#D97706] p-5 text-white">
        <div className={`flex items-center justify-between gap-2 ${headerPad}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] font-semibold">
            <Smartphone size={12} aria-hidden /> MOBILE APP
          </span>
          <span className="font-mono text-[10px] text-[#FDE68A]">Multi-OS</span>
        </div>

        <div className="my-auto flex items-center gap-3 rounded-xl border border-white/18 bg-white/10 p-3.5 backdrop-blur-sm">
          <div className="grid h-14 w-9 shrink-0 grid-rows-3 gap-1 rounded-lg border border-white/35 bg-[#1C140D]/55 p-1.5">
            <span className="rounded-sm bg-[#FDE68A]/75" />
            <span className="rounded-sm bg-white/35" />
            <span className="rounded-sm bg-white/20" />
          </div>
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#FDE68A]">
              Arsitektur Flutter
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["Provider", "Cache", "Image Picker"].map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-white/16 px-2 py-0.5 text-[10px] font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="font-mono text-[10px] text-[#FDE68A]">
          Flutter · Dart · Android / iOS / Web
        </p>
      </div>
    )
  }

  if (project.id === "katalogstreaming") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#120B24] via-[#312E81] to-[#6366F1] p-5 text-white">
        <div className={`flex items-center justify-between gap-2 ${headerPad}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/14 px-2.5 py-1 font-mono text-[10px] font-semibold">
            <Film size={12} aria-hidden /> STREAMING UI
          </span>
          <span className="font-mono text-[10px] text-[#C7D2FE]">Live</span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-2 pt-2">
          {["Catalog", "Detail", "API Sync"].map((item, i) => (
            <div
              key={item}
              className="flex h-16 flex-col justify-end rounded-lg border border-white/18 bg-white/10 p-2 backdrop-blur-sm"
            >
              <span
                className="mb-auto h-1.5 rounded-full bg-[#C7D2FE]/70"
                style={{ width: `${62 + i * 14}%` }}
              />
              <span className="text-[10px] font-semibold text-white/90">{item}</span>
            </div>
          ))}
        </div>

        <p className="font-mono text-[10px] text-[#C7D2FE]">
          React · Vite · Axios · React Router
        </p>
      </div>
    )
  }

  if (project.id === "kapalwisata") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#061822] via-[#0F4C5C] to-[#0891B2] p-5 text-white">
        <div className={`flex items-center justify-between gap-2 ${headerPad}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/14 px-2.5 py-1 font-mono text-[10px] font-semibold">
            <Waypoints size={12} aria-hidden /> REST API
          </span>
          <span className="font-mono text-[10px] text-[#A5F3FC]">Topik 35</span>
        </div>

        <div className="my-auto space-y-1.5 rounded-xl border border-white/18 bg-[#04131B]/55 p-3 font-mono text-[10px] backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-[#67E8F9]">GET /kapal</span>
            <span className="text-white/65">public</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#67E8F9]">GET /dermaga</span>
            <span className="text-white/65">public</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#FDE68A]">POST / PUT / DEL</span>
            <span className="text-white/75">x-api-key</span>
          </div>
        </div>

        <p className="font-mono text-[10px] text-[#A5F3FC]">
          Express 5 · MongoDB · JWT · bcrypt
        </p>
      </div>
    )
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#062436] via-[#0E4F66] to-[#06B6D4] p-5 text-white">
      <div className={`flex items-center justify-between gap-2 ${headerPad}`}>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] font-semibold">
          <Sparkles size={12} aria-hidden /> ETIKA PESAN
        </span>
        <span className="font-mono text-[10px] text-[#CFFAFE]">Live</span>
      </div>

      <div className="my-auto space-y-2 rounded-xl border border-white/18 bg-white/12 p-3.5 backdrop-blur-sm">
        <div className="flex items-center justify-between text-[10px] text-[#CFFAFE]">
          <span>Analisis Struktur</span>
          <span className="font-mono font-semibold text-white">4 Persona</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-4/5 rounded-full bg-[#A5F3FC]" />
        </div>
        <p className="text-[11px] leading-snug text-white/90">
          Salam · Perkenalan · Keperluan · Penutup
        </p>
      </div>

      <p className="font-mono text-[10px] text-[#CFFAFE]">React · TypeScript · Vite</p>
    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   Projects Showcase (Eka Wahyu topo + Juan hanging wire/clip cards + Bachtiar connect bar)
   ────────────────────────────────────────────────────────────────────────── */
const FILTER_OPTIONS: ("Semua" | ProjectCategory)[] = [
  "Semua",
  "Web App",
  "Backend & QA",
  "UI & Frontend",
  "Mobile",
]

export function ProjectsSection({
  fullDarkMode,
  activeFilter,
  onFilterChange,
  selectedProject,
  onSelectProject,
}: {
  fullDarkMode: boolean
  activeFilter: "Semua" | ProjectCategory
  onFilterChange: (filter: "Semua" | ProjectCategory) => void
  selectedProject: Project | null
  onSelectProject: (project: Project | null) => void
}) {
  const [modalTab, setModalTab] = useState<"summary" | "stack">("summary")
  const [focusedIndex, setFocusedIndex] = useState(0)
  const { lang, t } = useLanguage()

  const localizedSelectedProject = selectedProject
    ? getLocalizedProject(selectedProject, lang)
    : null

  const filteredRaw =
    activeFilter === "Semua"
      ? projects
      : projects.filter((p) => p.category === activeFilter)
  const filtered = filteredRaw.map((p) => getLocalizedProject(p, lang))

  const safeIndex = Math.min(focusedIndex, Math.max(0, filtered.length - 1))

  const openProjectModal = (project: Project) => {
    setModalTab("summary")
    onSelectProject(project)
  }

  useEffect(() => {
    if (!selectedProject) return
    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = "hidden"
    document.documentElement.style.overflow = "hidden"

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelectProject(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [selectedProject, onSelectProject])

  const handleStep = (dir: -1 | 1) => {
    if (filtered.length <= 1) return
    setFocusedIndex((prev) => (prev + dir + filtered.length) % filtered.length)
  }

  return (
    <section
      id="proyek"
      className={`relative scroll-mt-20 px-6 pb-20 pt-10 transition-colors duration-500 md:px-10 md:pb-24 md:pt-14 ${
        fullDarkMode ? "text-[#F4F7FF]" : "text-[#071127]"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p
              className={`font-display mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] ${
                fullDarkMode ? "text-[#60A5FA]" : "text-[#2563EB]"
              }`}
            >
              <span className="h-px w-6 bg-[#2563EB]" aria-hidden />
              {t.projects.eyebrow}
            </p>
            <h2
              className={`font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl md:text-5xl ${
                fullDarkMode ? "text-white" : "text-[#071127]"
              }`}
            >
              {t.projects.title}{" "}
              <span
                className={`font-serif-i font-normal ${
                  fullDarkMode ? "text-[#93C5FD]" : "text-[#2563EB]"
                }`}
              >
                {t.projects.titleAccent}
              </span>
            </h2>
          </div>

          <p
            className={`max-w-md text-sm leading-7 md:text-right ${
              fullDarkMode ? "text-[#9AA8C7]" : "text-[#475569]"
            }`}
          >
            {t.projects.subtitle}
          </p>
        </motion.div>

        {/* Filter pills + outer carousel controls (outside cards!) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter kategori proyek"
          >
            {FILTER_OPTIONS.map((option) => {
              const count =
                option === "Semua"
                  ? projects.length
                  : projects.filter((p) => p.category === option).length
              const isActive = activeFilter === option

              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    onFilterChange(option)
                    setFocusedIndex(0)
                  }}
                  className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? fullDarkMode
                        ? "border-[#93C5FD] bg-[#2563EB] text-white shadow-[3px_3px_0_#38BDF8]"
                        : "border-[#071127] bg-[#2563EB] text-white shadow-[3px_3px_0_#071127]"
                      : fullDarkMode
                        ? "border-white/15 bg-white/[0.05] text-[#CBD5E1] hover:border-[#60A5FA] hover:text-white"
                        : "border-[#071127]/15 bg-white text-[#334155] hover:border-[#2563EB] hover:text-[#071127]"
                  }`}
                >
                  <span>{option === "Semua" ? t.projects.allFilter : option}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                      isActive
                        ? "bg-white/25 text-white"
                        : fullDarkMode
                          ? "bg-[#2563EB]/25 text-[#93C5FD]"
                          : "bg-[#EFF4FF] text-[#2563EB]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {filtered.length > 1 && (
            <div className="flex items-center gap-2">
              <span
                className={`mr-1 font-mono text-xs ${
                  fullDarkMode ? "text-[#94A3B8]" : "text-[#64748B]"
                }`}
              >
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(filtered.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Sorot proyek sebelumnya"
                className={`grid size-10 cursor-pointer place-items-center rounded-full border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  fullDarkMode
                    ? "border-white/18 bg-[#0C142B] text-white hover:border-[#60A5FA] hover:bg-[#2563EB]"
                    : "border-[#071127]/18 bg-white text-[#071127] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                }`}
              >
                <ChevronLeft size={17} aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Sorot proyek berikutnya"
                className={`grid size-10 cursor-pointer place-items-center rounded-full border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  fullDarkMode
                    ? "border-white/18 bg-[#0C142B] text-white hover:border-[#60A5FA] hover:bg-[#2563EB]"
                    : "border-[#071127]/18 bg-white text-[#071127] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                }`}
              >
                <ChevronRight size={17} aria-hidden />
              </button>
            </div>
          )}
        </div>

        {/* Horizontal hanging wire rail running cleanly across clip pins */}
        <div aria-hidden="true" className="relative -mb-[11px] hidden lg:block">
          <div
            className={`h-[2px] w-full rounded-full ${
              fullDarkMode
                ? "bg-gradient-to-r from-transparent via-[#60A5FA]/70 to-transparent"
                : "bg-gradient-to-r from-transparent via-[#071127]/45 to-transparent"
            }`}
          />
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isHighlighted = idx === safeIndex && filtered.length > 1
              return (
                <div
                  key={project.id}
                  className={`relative flex flex-col ${idx < 3 ? "lg:pt-5" : "pt-0"}`}
                >
                  {/* Vertical hanger stem + clip pin on the top row locking onto the wire rail */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 top-0 z-10 hidden h-7 w-4 -translate-x-1/2 rounded-sm border shadow-sm ${
                      idx < 3
                        ? "lg:flex lg:flex-col lg:items-center lg:justify-between lg:py-1"
                        : "lg:hidden"
                    } ${
                      fullDarkMode
                        ? "border-[#60A5FA]/70 bg-[#0B1633]"
                        : "border-[#071127]/55 bg-white"
                    }`}
                  >
                    <span className="size-1.5 rounded-full bg-[#2563EB]" />
                    <span
                      className={`h-1.5 w-[2px] rounded-full ${
                        fullDarkMode ? "bg-[#60A5FA]/60" : "bg-[#071127]/45"
                      }`}
                    />
                  </span>

                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    onMouseEnter={() => setFocusedIndex(idx)}
                    className={`glass-sheen group flex flex-1 flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 ${
                      fullDarkMode
                        ? isHighlighted
                          ? "border-[#60A5FA] bg-[#0B1328] shadow-[6px_6px_0_#2563EB]"
                          : "border-white/14 bg-[#0B1328] shadow-[0_14px_34px_rgba(2,6,23,0.45)] hover:border-[#60A5FA] hover:shadow-[6px_6px_0_#2563EB]"
                        : isHighlighted
                          ? "glass-sheen-light border-[#071127] bg-[#FFFDF9] shadow-[6px_6px_0_#2563EB]"
                          : "glass-sheen-light shadow-day-card border-[#071127]/12 bg-[#FFFDF9] hover:border-[#071127] hover:shadow-[6px_6px_0_#2563EB]"
                    }`}
                  >
                    {/* Visual schematic header */}
                    <div
                      className={`relative h-48 overflow-hidden border-b ${
                        fullDarkMode ? "border-white/10" : "border-[#071127]/10"
                      }`}
                    >
                      <ProjectPreviewArt project={project} />
                    </div>

                    {/* Card body */}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white"
                          style={{ backgroundColor: project.accent }}
                        >
                          {project.category}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                            fullDarkMode
                              ? "bg-[#111D3B] text-[#67E8F9]"
                              : "bg-[#EFF6FF] text-[#1D4ED8]"
                          }`}
                        >
                          {project.impactBadge}
                        </span>
                      </div>

                      <h3
                        className={`font-display mt-4 text-xl font-bold leading-snug tracking-tight ${
                          fullDarkMode ? "text-white" : "text-[#071127]"
                        }`}
                      >
                        {project.shortTitle}
                      </h3>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          fullDarkMode ? "text-[#94A3B8]" : "text-[#64748B]"
                        }`}
                      >
                        {project.role}
                      </p>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          fullDarkMode ? "text-[#CBD5E1]" : "text-[#475569]"
                        }`}
                      >
                        {project.desc}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-medium ${
                              fullDarkMode
                                ? "border-white/12 bg-white/[0.06] text-[#E2E8F0]"
                                : "border-[#071127]/10 bg-[#F1F5F9] text-[#1E293B]"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 4 && (
                          <span
                            className={`rounded-md border px-2 py-1 font-mono text-[10px] ${
                              fullDarkMode
                                ? "border-white/10 bg-white/[0.03] text-[#94A3B8]"
                                : "border-[#071127]/10 bg-[#F8FAFC] text-[#64748B]"
                            }`}
                          >
                            +{project.stack.length - 4}
                          </span>
                        )}
                      </div>

                      <div
                        className={`mt-auto flex items-center justify-between border-t pt-5 ${
                          fullDarkMode ? "border-white/10" : "border-[#071127]/8"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => openProjectModal(project)}
                          className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                            fullDarkMode
                              ? "text-[#60A5FA] hover:text-[#93C5FD]"
                              : "text-[#2563EB] hover:text-[#1D4ED8]"
                          }`}
                        >
                          <span>{t.projects.viewDetail}</span>
                          <ArrowRight
                            size={15}
                            className="transition-transform group-hover:translate-x-1"
                            aria-hidden
                          />
                        </button>

                        <div className="flex items-center gap-3">
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1 text-xs font-semibold ${
                                fullDarkMode
                                  ? "text-[#67E8F9] hover:text-white"
                                  : "text-[#0284C7] hover:text-[#071127]"
                              }`}
                            >
                              <ExternalLink size={13} aria-hidden /> Live
                            </a>
                          )}
                          {project.repoUrl ? (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1 text-xs font-semibold ${
                                fullDarkMode
                                  ? "text-[#CBD5E1] hover:text-white"
                                  : "text-[#475569] hover:text-[#071127]"
                              }`}
                            >
                              <FaGithub size={14} aria-hidden /> Repo
                            </a>
                          ) : (
                            !project.demoUrl && (
                              <span
                                className={`font-mono text-[10px] ${
                                  fullDarkMode ? "text-[#64748B]" : "text-[#64748B]"
                                }`}
                              >
                                {String(idx + 1).padStart(2, "0")} · {t.projects.unitLabel}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                </div>
              )
            })}
          </AnimatePresence>
        </div>

        {/* Bachtiar-inspired "CONNECT & DISCOVER MORE" pill bar */}
        <div
          className={`glass-sheen mt-14 flex flex-col items-center justify-between gap-4 overflow-hidden rounded-2xl border p-5 sm:flex-row sm:px-7 ${
            fullDarkMode
              ? "border-[#9AB3FF]/18 bg-[#0B1328]/88"
              : "glass-sheen-light shadow-day-card-sm border-[#071127]/11 bg-[#FFFDF9]"
          }`}
        >
          <p
            className={`font-mono text-[11px] font-bold uppercase tracking-[0.2em] ${
              fullDarkMode ? "text-[#93C5FD]" : "text-[#2563EB]"
            }`}
          >
            {t.projects.connectHeading}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {[
              { label: "GitHub @anhrxf", href: profile.github, icon: FaGithub, ext: true },
              {
                label: "Instagram @anhrxf_",
                href: profile.instagram,
                icon: FaInstagram,
                ext: true,
              },
              {
                label: "WhatsApp",
                href: `https://wa.me/62${profile.phone.slice(1)}`,
                icon: SiWhatsapp,
                ext: true,
              },
              { label: "Email", href: `mailto:${profile.email}`, icon: Mail, ext: false },
            ].map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.ext ? "_blank" : undefined}
                  rel={item.ext ? "noopener noreferrer" : undefined}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all hover:-translate-y-0.5 ${
                    fullDarkMode
                      ? "border-white/14 bg-white/[0.06] text-white hover:border-[#60A5FA] hover:bg-[#2563EB]/25"
                      : "border-[#071127]/14 bg-[#F8FAFC] text-[#071127] hover:border-[#2563EB] hover:bg-[#EFF4FF]"
                  }`}
                >
                  <Icon size={13} aria-hidden />
                  <span>{item.label}</span>
                </a>
              )
            })}
          </div>
        </div>
      </div>

      {/* Accessible Tabbed Project Detail Modal — portaled to document.body so SectionRevealStage transforms never clip or trap fixed positioning */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => onSelectProject(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden overscroll-contain bg-[#050510]/72 p-4 backdrop-blur-md sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 14 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex max-h-[min(88svh,780px)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#071127] bg-[#FFFDF9] text-[#071127] shadow-[8px_8px_0_#2563EB]"
                >
                  <div className="relative h-44 shrink-0 border-b border-[#071127]/10 sm:h-52">
                    <ProjectPreviewArt project={selectedProject} inModal />
                    <button
                      type="button"
                      onClick={() => onSelectProject(null)}
                      aria-label="Tutup detail proyek"
                      className="absolute right-3 top-3 grid size-9 cursor-pointer place-items-center rounded-full bg-[#050510]/75 text-white backdrop-blur-md transition-colors hover:bg-[#050510] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <X size={17} aria-hidden />
                    </button>
                  </div>

                  <div className="scroll-theme-light min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white"
                    style={{ backgroundColor: selectedProject.accent }}
                  >
                    {selectedProject.category}
                  </span>
                  <span className="rounded-full bg-[#EFF6FF] px-3 py-1 font-mono text-[10px] font-bold text-[#1D4ED8]">
                    {selectedProject.impactBadge}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display mt-4 text-2xl font-bold leading-tight text-[#071127]"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#64748B]">
                  {localizedSelectedProject?.role}
                </p>

                {/* Modal segmented tabs */}
                <div
                  role="tablist"
                  aria-label="Informasi detail proyek"
                  className="mt-5 inline-flex rounded-full border border-[#071127]/12 bg-[#F1F5F9] p-1"
                >
                  {(
                    [
                      ["summary", t.projects.tabSummary],
                      ["stack", t.projects.tabStack],
                    ] as const
                  ).map(([id, label]) => {
                    const active = modalTab === id
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setModalTab(id)}
                        className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? "bg-white text-[#071127] shadow-sm"
                            : "text-[#64748B] hover:text-[#071127]"
                        }`}
                      >
                        {label}
                      </button>
                    )
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {modalTab === "summary" ? (
                    <motion.div
                      key="summary"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                      className="mt-5"
                    >
                      <p className="text-sm leading-7 text-[#334155]">
                        {localizedSelectedProject?.desc}
                      </p>
                      <div className="mt-5 rounded-xl border border-[#071127]/10 bg-[#F8FAFC] p-4">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                          {t.projects.highlights}
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {localizedSelectedProject?.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                            >
                              <CheckCircle2
                                size={15}
                                className="mt-0.5 shrink-0 text-[#2563EB]"
                                aria-hidden
                              />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="stack"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                      className="mt-5 space-y-5"
                    >
                      <div>
                        <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
                          {t.projects.stack}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[#071127]/12 bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-medium text-[#071127]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#071127]/10 bg-[#EFF6FF]/60 p-4">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                          {t.projects.statusRole}
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-[#1E293B]">
                          {localizedSelectedProject?.role}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-[#071127]/10 pt-5">
                  <Link
                    href={`/proyek/${selectedProject.id}`}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#071127] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                  >
                    {t.projects.caseStudy} <ArrowUpRight size={14} aria-hidden />
                  </Link>
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                    >
                      {t.projects.liveDemo} <ExternalLink size={14} aria-hidden />
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#071127]/18 px-5 py-2 text-sm font-semibold text-[#071127] hover:bg-[#F1F5F9]"
                    >
                      <FaGithub size={14} aria-hidden /> {t.projects.sourceCode}
                    </a>
                  )}
                </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   Contact Form + Local Guestbook (Eka Wahyu 2-col layout + adapts to fullDarkMode)
   ────────────────────────────────────────────────────────────────────────── */
export function ContactAndGuestbookSection({
  fullDarkMode,
}: {
  fullDarkMode: boolean
}) {
  const { t } = useLanguage()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [contactTrap, setContactTrap] = useState("")
  const [contactSending, setContactSending] = useState(false)
  const [contactNotice, setContactNotice] = useState("")

  const [gbName, setGbName] = useState("")
  const [gbMessage, setGbMessage] = useState("")
  const [gbTrap, setGbTrap] = useState("")
  const [gbSending, setGbSending] = useState(false)
  const [gbError, setGbError] = useState("")
  const [gbMode, setGbMode] = useState<"local" | "live">("local")
  const [liveEntries, setLiveEntries] = useState<GuestbookEntry[]>([])

  const rawEntries = useSyncExternalStore(
    subscribeGuestbook,
    getGuestbookSnapshot,
    () => EMPTY_SNAPSHOT
  )
  const localEntries = parseGuestbookEntries(rawEntries)
  const entries = gbMode === "live" ? liveEntries : localEntries

  useEffect(() => {
    let cancelled = false
    fetch("/api/guestbook")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: { mode?: "live" | "local"; entries?: GuestbookEntry[] } | null
        ) => {
          if (cancelled || !data) return
          if (data.mode === "live" && Array.isArray(data.entries)) {
            setGbMode("live")
            setLiveEntries(data.entries)
          }
        }
      )
      .catch(() => {
        // Fallback seamlessly to local browser storage
      })
    return () => {
      cancelled = true
    }
  }, [])

  const saveEntries = (next: GuestbookEntry[]) => {
    try {
      window.localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(next))
      guestbookListeners.forEach((listener) => listener())
    } catch {
      // Ignore storage quota errors
    }
  }

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setContactNotice(t.contact.missingContact)
      return
    }
    setContactSending(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website: contactTrap,
        }),
      })
      const data = (await res.json().catch(() => null)) as {
        mode?: "live" | "mailto"
        error?: string
      } | null

      if (!res.ok) {
        setContactNotice(data?.error || "Gagal mengirim pesan. Coba lagi.")
        return
      }

      if (data?.mode === "live") {
        setName("")
        setEmail("")
        setMessage("")
        setContactNotice(t.contact.sentLive)
        return
      }
    } catch {
      // Network/offline fallback to mailto below
    } finally {
      setContactSending(false)
    }

    const subject = encodeURIComponent(`Halo Anhar — dari ${name.trim()}`)
    const body = encodeURIComponent(
      `Nama: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setContactNotice(t.contact.sentMailto)
  }

  const handleGuestbookSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!gbName.trim() || !gbMessage.trim()) {
      setGbError(t.contact.missingGuestbook)
      return
    }
    setGbSending(true)
    setGbError("")

    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: gbName.trim(),
          message: gbMessage.trim(),
          website: gbTrap,
        }),
      })
      const data = (await res.json().catch(() => null)) as {
        mode?: "live" | "local" | "spam-dropped"
        entry?: GuestbookEntry
        error?: string
      } | null

      if (!res.ok) {
        setGbError(data?.error || "Gagal mengirim catatan.")
        return
      }

      if (data?.mode === "live" && data.entry) {
        setGbMode("live")
        setLiveEntries((prev) => [data.entry!, ...prev])
        setGbName("")
        setGbMessage("")
        return
      }
    } catch {
      // Fallback to localStorage seamlessly
    } finally {
      setGbSending(false)
    }

    const entry: GuestbookEntry = {
      id: `${Date.now()}`,
      name: gbName.trim().slice(0, 40),
      message: gbMessage.trim().slice(0, 240),
      createdAt: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      color: AVATAR_COLORS[localEntries.length % AVATAR_COLORS.length],
    }
    saveEntries([entry, ...localEntries])
    setGbName("")
    setGbMessage("")
  }

  const socialCards = [
    {
      label: "Gmail",
      detail: profile.email,
      href: `mailto:${profile.email}`,
      icon: SiGmail,
      external: false,
    },
    {
      label: "WhatsApp",
      detail: profile.phone,
      href: `https://wa.me/62${profile.phone.slice(1)}`,
      icon: SiWhatsapp,
      external: true,
    },
    {
      label: "GitHub",
      detail: "@anhrxf",
      href: profile.github,
      icon: FaGithub,
      external: true,
    },
    {
      label: "Instagram",
      detail: "@anhrxf_",
      href: profile.instagram,
      icon: FaInstagram,
      external: true,
    },
  ]

  const cardClass = fullDarkMode
    ? "glass-sheen overflow-hidden border-[#9AB3FF]/18 bg-[#0B1328]/92 text-[#F4F7FF] shadow-[0_18px_42px_rgba(2,6,23,0.5)]"
    : "glass-sheen glass-sheen-light overflow-hidden shadow-day-card border-[#071127]/12 bg-[#FFFDF9] text-[#071127]"

  const inputClass = fullDarkMode
    ? "border-white/14 bg-[#070D1E] text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:bg-[#091228] focus:ring-[#3B82F6]/25"
    : "border-[#071127]/15 bg-[#F8FAFC] text-[#071127] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]/20"

  const contactRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress: footerWaveProgress } = useScroll({
    target: contactRef,
    offset: ["end end", "end start"],
  })
  const waveBackX = useTransform(footerWaveProgress, [0, 1], ["-3%", "3%"])
  const waveFrontX = useTransform(footerWaveProgress, [0, 1], ["2.5%", "-2.5%"])

  return (
    <section
      id="kontak"
      ref={contactRef}
      className={`relative scroll-mt-20 px-6 pb-32 pt-8 transition-colors duration-500 md:px-10 md:pb-40 ${
        fullDarkMode ? "text-[#F4F7FF]" : "text-[#071127]"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <p
            className={`font-display mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] ${
              fullDarkMode ? "text-[#60A5FA]" : "text-[#2563EB]"
            }`}
          >
            <span className="h-px w-6 bg-[#2563EB]" aria-hidden />
            {t.contact.eyebrow}
          </p>
          <h2
            className={`font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl md:text-5xl ${
              fullDarkMode ? "text-white" : "text-[#071127]"
            }`}
          >
            {t.contact.title}{" "}
            <span
              className={`font-serif-i font-normal ${
                fullDarkMode ? "text-[#93C5FD]" : "text-[#2563EB]"
              }`}
            >
              {t.contact.titleAccent}
            </span>
          </h2>
          <p
            className={`mt-3 max-w-xl text-sm leading-7 ${
              fullDarkMode ? "text-[#9AA8C7]" : "text-[#475569]"
            }`}
          >
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Card: Contact Form + Find Me */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${cardClass}`}
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span
                  className={`grid size-9 place-items-center rounded-xl ${
                    fullDarkMode
                      ? "bg-[#2563EB]/20 text-[#93C5FD]"
                      : "bg-[#EFF4FF] text-[#2563EB]"
                  }`}
                >
                  <Mail size={17} aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">{t.contact.formTitle}</h3>
                  <p
                    className={`text-xs ${
                      fullDarkMode ? "text-[#94A3B8]" : "text-[#64748B]"
                    }`}
                  >
                    {t.contact.formSub}
                  </p>
                </div>
              </div>

              <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={contactTrap}
                  onChange={(e) => setContactTrap(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className={`mb-1.5 block text-xs font-semibold ${
                        fullDarkMode ? "text-[#CBD5E1]" : "text-[#334155]"
                      }`}
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className={`min-h-[44px] w-full rounded-xl border px-3.5 text-sm focus:outline-none focus:ring-2 ${inputClass}`}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className={`mb-1.5 block text-xs font-semibold ${
                        fullDarkMode ? "text-[#CBD5E1]" : "text-[#334155]"
                      }`}
                    >
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      className={`min-h-[44px] w-full rounded-xl border px-3.5 text-sm focus:outline-none focus:ring-2 ${inputClass}`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className={`mb-1.5 block text-xs font-semibold ${
                      fullDarkMode ? "text-[#CBD5E1]" : "text-[#334155]"
                    }`}
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className={`w-full resize-none rounded-xl border p-3.5 text-sm focus:outline-none focus:ring-2 ${inputClass}`}
                  />
                </div>

                {contactNotice && (
                  <p
                    className={`text-xs font-medium ${
                      fullDarkMode ? "text-[#93C5FD]" : "text-[#2563EB]"
                    }`}
                    role="status"
                  >
                    {contactNotice}
                  </p>
                )}

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={contactSending}
                    className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(37,99,235,0.3)] transition-transform hover:-translate-y-0.5 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Send size={15} aria-hidden />
                    <span>{contactSending ? t.contact.sendingBtn : t.contact.sendBtn}</span>
                  </button>
                  {profile.cvUrl && (
                    <a
                      href={profile.cvUrl}
                      download
                      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold ${
                        fullDarkMode
                          ? "border-white/18 bg-white/8 text-white hover:bg-white/14"
                          : "border-[#071127]/18 bg-white text-[#071127] hover:bg-[#F1F5F9]"
                      }`}
                    >
                      <Download size={15} aria-hidden /> CV
                    </a>
                  )}
                </div>
              </form>
            </div>

            <div
              className={`mt-8 border-t pt-6 ${
                fullDarkMode ? "border-white/10" : "border-[#071127]/10"
              }`}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                  Find Me
                </p>
                <div className="flex items-center gap-2">
                  <CopyValueButton
                    value={profile.email}
                    label="Salin Email"
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                      fullDarkMode
                        ? "border-white/12 bg-[#070D1E] text-[#CBD5E1] hover:border-[#60A5FA] hover:text-white"
                        : "border-[#071127]/12 bg-[#F8FAFC] text-[#334155] hover:border-[#2563EB] hover:text-[#071127]"
                    }`}
                  />
                  <CopyValueButton
                    value={profile.phone}
                    label="Salin WA"
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                      fullDarkMode
                        ? "border-white/12 bg-[#070D1E] text-[#CBD5E1] hover:border-[#60A5FA] hover:text-white"
                        : "border-[#071127]/12 bg-[#F8FAFC] text-[#334155] hover:border-[#2563EB] hover:text-[#071127]"
                    }`}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {socialCards.map((s) => {
                  const Icon = s.icon
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.external ? "_blank" : undefined}
                      rel={s.external ? "noopener noreferrer" : undefined}
                      className={`group flex min-w-0 items-center gap-3 rounded-xl border p-3 transition-all ${
                        fullDarkMode
                          ? "border-white/10 bg-[#070D1E] hover:border-[#3B82F6] hover:bg-[#0D1633]"
                          : "border-[#071127]/10 bg-[#F8FAFC] hover:border-[#2563EB] hover:bg-white"
                      }`}
                    >
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-lg transition-colors group-hover:bg-[#2563EB] group-hover:text-white ${
                          fullDarkMode
                            ? "bg-[#2563EB]/20 text-[#93C5FD]"
                            : "bg-[#EFF4FF] text-[#2563EB]"
                        }`}
                      >
                        <Icon size={16} aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold">{s.label}</span>
                        <span
                          className={`block truncate text-[11px] ${
                            fullDarkMode ? "text-[#94A3B8]" : "text-[#64748B]"
                          }`}
                        >
                          {s.detail}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="ml-auto shrink-0 text-[#94A3B8] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB]"
                        aria-hidden
                      />
                    </a>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Card: Interactive Guestbook */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className={`flex flex-col rounded-2xl border p-6 sm:p-8 ${cardClass}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`grid size-9 place-items-center rounded-xl ${
                    fullDarkMode
                      ? "bg-[#4F46E5]/25 text-[#A5B4FC]"
                      : "bg-[#EEF2FF] text-[#4F46E5]"
                  }`}
                >
                  <MessageSquare size={17} aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">{t.contact.guestbookTitle}</h3>
                  <p
                    className={`text-xs ${
                      fullDarkMode ? "text-[#94A3B8]" : "text-[#64748B]"
                    }`}
                  >
                    {gbMode === "live"
                      ? t.contact.guestbookLiveSub
                      : t.contact.guestbookLocalSub}
                  </p>
                </div>
              </div>
              <span
                className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                  fullDarkMode
                    ? "bg-[#2563EB]/20 text-[#93C5FD]"
                    : "bg-[#EFF4FF] text-[#2563EB]"
                }`}
              >
                {entries.length} {t.contact.notesCount}
              </span>
            </div>

            <form onSubmit={handleGuestbookSubmit} className="mt-6 space-y-3">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={gbTrap}
                onChange={(e) => setGbTrap(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <input
                id="guestbook-name"
                name="guestbookName"
                type="text"
                aria-label="Nama untuk buku tamu"
                value={gbName}
                onChange={(e) => setGbName(e.target.value)}
                placeholder={t.contact.guestbookNamePlaceholder}
                maxLength={40}
                className={`min-h-[42px] w-full rounded-xl border px-3.5 text-sm focus:outline-none focus:ring-2 ${inputClass}`}
              />
              <div className="flex gap-2">
                <input
                  id="guestbook-message"
                  name="guestbookMessage"
                  type="text"
                  aria-label="Pesan untuk buku tamu"
                  value={gbMessage}
                  onChange={(e) => setGbMessage(e.target.value)}
                  placeholder={t.contact.guestbookMsgPlaceholder}
                  maxLength={240}
                  className={`min-h-[42px] flex-1 rounded-xl border px-3.5 text-sm focus:outline-none focus:ring-2 ${inputClass}`}
                />
                <button
                  type="submit"
                  disabled={gbSending}
                  className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center rounded-xl px-4 text-xs font-semibold text-white transition-colors disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    fullDarkMode
                      ? "bg-[#2563EB] hover:bg-[#3B82F6]"
                      : "bg-[#071127] hover:bg-[#2563EB]"
                  }`}
                >
                  {gbSending ? "..." : t.contact.sendNote}
                </button>
              </div>
              {gbError && (
                <p className="text-xs font-medium text-[#EF4444]" role="alert">
                  {gbError}
                </p>
              )}
            </form>

            <div
              className={`mt-6 max-h-[300px] flex-1 space-y-3 overflow-y-auto pr-1.5 ${
                fullDarkMode ? "scroll-theme-dark" : "scroll-theme-light"
              }`}
            >
              {entries.length === 0 ? (
                <div
                  className={`flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-12 text-center ${
                    fullDarkMode
                      ? "border-white/15 bg-[#070D1E]"
                      : "border-[#071127]/16 bg-[#F8FAFC]"
                  }`}
                >
                  <MessageSquare size={22} className="text-[#94A3B8]" aria-hidden />
                  <p
                    className={`mt-3 text-sm font-semibold ${
                      fullDarkMode ? "text-[#E2E8F0]" : "text-[#334155]"
                    }`}
                  >
                    {t.contact.emptyTitle}
                  </p>
                  <p
                    className={`mt-1 max-w-xs text-xs leading-relaxed ${
                      fullDarkMode ? "text-[#94A3B8]" : "text-[#64748B]"
                    }`}
                  >
                    {t.contact.emptySub}
                  </p>
                </div>
              ) : (
                entries.map((entry) => (
                  <div
                    key={entry.id}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                      fullDarkMode
                        ? "border-white/10 bg-[#070D1E]"
                        : "border-[#071127]/10 bg-[#F8FAFC]"
                    }`}
                  >
                    <span
                      className="grid size-9 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white"
                      style={{ backgroundColor: entry.color }}
                      aria-hidden
                    >
                      {entry.name.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-bold">{entry.name}</p>
                        <span className="shrink-0 font-mono text-[10px] text-[#64748B]">
                          {entry.createdAt}
                        </span>
                      </div>
                      <p
                        className={`mt-1 break-words text-xs leading-relaxed ${
                          fullDarkMode ? "text-[#CBD5E1]" : "text-[#334155]"
                        }`}
                      >
                        {entry.message}
                      </p>
                    </div>
                    {gbMode === "local" && (
                      <button
                        type="button"
                        onClick={() =>
                          saveEntries(localEntries.filter((item) => item.id !== entry.id))
                        }
                        aria-label={`Hapus catatan dari ${entry.name}`}
                        className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-lg text-[#94A3B8] transition-colors hover:bg-[#FEE2E2] hover:text-[#DC2626]"
                      >
                        <Trash2 size={13} aria-hidden />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Layered parallax wave divider bridging smoothly into EditorialFooter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-[2px] z-10 w-full overflow-hidden leading-none"
      >
        <motion.svg
          viewBox="0 0 1440 84"
          fill="none"
          preserveAspectRatio="none"
          style={reduceMotion ? undefined : { x: waveBackX }}
          className="absolute -left-[6%] bottom-0 block h-14 w-[112%] will-change-transform md:h-20"
        >
          <path
            d="M0 32C280 78 560 4 860 36C1120 64 1280 14 1440 40V84H0V32Z"
            fill="#1D4ED8"
            fillOpacity={fullDarkMode ? "0.2" : "0.14"}
          />
        </motion.svg>
        <motion.svg
          viewBox="0 0 1440 76"
          fill="none"
          preserveAspectRatio="none"
          style={reduceMotion ? undefined : { x: waveFrontX }}
          className="relative -left-[5%] block h-12 w-[110%] will-change-transform md:h-16"
        >
          <path
            d="M0 36C240 78 480 0 720 30C960 60 1200 12 1440 42V76H0V36Z"
            fill="#050510"
          />
        </motion.svg>
      </div>
    </section>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   Midnight Editorial Footer (Bachtiar typography + Juan wave cap + Eka simplicity)
   ────────────────────────────────────────────────────────────────────────── */
export function EditorialFooter() {
  const { t } = useLanguage()
  return (
    <footer className="relative bg-[#050510] text-[#F4F7FF]">
      <div className="mx-auto max-w-6xl px-6 pb-12 pt-10 md:px-10 md:pt-14">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#60A5FA]">
              {t.footer.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              {t.footer.headingLead}{" "}
              <span className="font-serif-i bg-gradient-to-r from-[#60A5FA] via-[#818CF8] to-[#22D3EE] bg-clip-text font-normal text-transparent">
                {t.footer.headingAccent}
              </span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9AA8C7]">
              {t.footer.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#071127] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              <Mail size={15} aria-hidden /> {t.footer.emailBtn}
            </a>
            <CopyValueButton
              value={profile.email}
              label={t.about.copyEmail}
              copiedLabel={t.about.copiedEmail}
              className="min-h-[44px] rounded-full border border-[#9AB3FF]/25 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/14"
            />
            <a
              href={`https://wa.me/62${profile.phone.slice(1)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#9AB3FF]/25 bg-white/8 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              <SiWhatsapp size={15} aria-hidden /> {t.footer.waBtn}
            </a>
            <Link
              href="/arcade"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#60A5FA]/35 bg-[#2563EB]/20 px-5 py-2.5 text-sm font-semibold text-[#BFDBFE] transition-colors hover:bg-[#2563EB]/35 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              <Gamepad2 size={15} aria-hidden /> Arcade
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#64748B]">
            Next.js · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}

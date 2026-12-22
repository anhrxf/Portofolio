"use client"

import { useEffect, useRef, useState } from "react"
import { MotionConfig } from "framer-motion"
import {
  AboutSection,
  HeroSection,
  IntentQuickStrip,
  RoleMarquee,
  SkillsAndJourneySection,
} from "@/components/dark-sections"
import {
  ContactAndGuestbookSection,
  EditorialFooter,
  ProjectsSection,
} from "@/components/light-sections"
import {
  ChapterDivider,
  HorizonTransitionBand,
  SectionCurtainOverlay,
  SectionRevealStage,
  type CurtainState,
} from "@/components/section-transitions"
import {
  NAV_ITEMS,
  PortfolioNav,
  ScrollThermometer,
} from "@/components/portfolio-nav"
import { BackToTopButton, CommandPalette } from "@/components/interactive-ui"
import type { Project, ProjectCategory } from "@/lib/data"

const SECTION_META: Record<
  string,
  { code: string; label: string; sub: string }
> = {
  beranda: { code: "00", label: "Home", sub: "Hero & Interaktif" },
  tentang: { code: "01", label: "About", sub: "Profil & Pendekatan" },
  keahlian: {
    code: "02",
    label: "Perjalanan & Keahlian",
    sub: "6 Chapter · 41 Tools",
  },
  proyek: {
    code: "03",
    label: "Selected Projects",
    sub: "11 Karya Terkurasi",
  },
  kontak: { code: "04", label: "Contact", sub: "Kolaborasi & Buku Tamu" },
}

export default function Page() {
  const [activeSection, setActiveSection] = useState<string>("beranda")
  const [enteredLightCanvas, setEnteredLightCanvas] = useState<boolean>(false)
  const [fullDarkMode, setFullDarkMode] = useState<boolean>(false)
  const [commandOpen, setCommandOpen] = useState<boolean>(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeProjectFilter, setActiveProjectFilter] = useState<
    "Semua" | ProjectCategory
  >("Semua")
  const [curtain, setCurtain] = useState<CurtainState>(null)
  const curtainJumpRef = useRef<number | null>(null)
  const curtainClearRef = useRef<number | null>(null)

  const handleJumpSection = (id: string) => {
    const meta = SECTION_META[id]
    const targetEl = document.getElementById(id)
    if (!meta || !targetEl) return

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReduced) {
      targetEl.scrollIntoView({ behavior: "auto" })
      return
    }

    if (curtainJumpRef.current !== null)
      window.clearTimeout(curtainJumpRef.current)
    if (curtainClearRef.current !== null)
      window.clearTimeout(curtainClearRef.current)

    setCurtain((prev) => ({
      id,
      code: meta.code,
      label: meta.label,
      sub: meta.sub,
      tick: (prev?.tick ?? 0) + 1,
    }))

    // Jump instantly while viewport is fully veiled behind the architectural curtain
    curtainJumpRef.current = window.setTimeout(() => {
      const el = document.getElementById(id)
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY
        window.scrollTo({ top: Math.max(0, y), behavior: "instant" })
      }
      curtainJumpRef.current = null
    }, 310)

    curtainClearRef.current = window.setTimeout(() => {
      setCurtain(null)
      curtainClearRef.current = null
    }, 900)
  }

  useEffect(() => {
    return () => {
      if (curtainJumpRef.current !== null)
        window.clearTimeout(curtainJumpRef.current)
      if (curtainClearRef.current !== null)
        window.clearTimeout(curtainClearRef.current)
    }
  }, [])

  useEffect(() => {
    let rafId = 0

    const updateScrollState = () => {
      rafId = 0
      const scrollY = window.scrollY

      const anchor = scrollY + window.innerHeight * 0.32
      let current: string = NAV_ITEMS[0].id
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= anchor) {
          current = item.id
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current))

      const proyekEl = document.getElementById("proyek")
      const footerEl = document.querySelector("footer")
      const navMidY = scrollY + 60
      const enteredLight = proyekEl ? navMidY >= proyekEl.offsetTop - 90 : false
      const enteredFooter = footerEl ? navMidY >= footerEl.offsetTop : false
      const nextLightZone = enteredLight && !enteredFooter
      setEnteredLightCanvas((prev) =>
        prev === nextLightZone ? prev : nextLightZone
      )
    }

    const scheduleUpdate = () => {
      if (rafId !== 0) return
      rafId = window.requestAnimationFrame(updateScrollState)
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }

    updateScrollState()
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate, { passive: true })
    window.addEventListener("keydown", onKeyDown)
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  const isLightZone = enteredLightCanvas && !fullDarkMode

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050510] text-[#F4F7FF]">
        <PortfolioNav
          activeSection={activeSection}
          isLightZone={isLightZone}
          fullDarkMode={fullDarkMode}
          onToggleFullDark={() => setFullDarkMode((prev) => !prev)}
          onOpenCommand={() => setCommandOpen(true)}
          onJumpSection={handleJumpSection}
        />
        <SectionCurtainOverlay curtain={curtain} />
        <ScrollThermometer
          activeSection={activeSection}
          isLightZone={isLightZone}
        />
        <BackToTopButton
          isLightZone={isLightZone}
        />
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          fullDarkMode={fullDarkMode}
          onToggleFullDark={() => setFullDarkMode((prev) => !prev)}
          onOpenProject={(project) => setSelectedProject(project)}
          onJumpSection={handleJumpSection}
        />

        <main>
          <HeroSection />
          <RoleMarquee />
          <div className="topo-dark">
            <ChapterDivider
              from="00"
              to="01"
              label="Tentang Saya"
              sub="Profil & Pendekatan"
              tone="dark"
            />
            <SectionRevealStage>
              <AboutSection />
            </SectionRevealStage>
            <ChapterDivider
              from="01"
              to="02"
              label="Perjalanan & Keahlian"
              sub="6 Chapter · 41 Tools"
              tone="dark"
            />
            <SectionRevealStage>
              <SkillsAndJourneySection />
            </SectionRevealStage>
            <IntentQuickStrip
              onSelectFilter={(filter) => {
                setActiveProjectFilter(filter)
                handleJumpSection("proyek")
              }}
            />
          </div>
          <HorizonTransitionBand fullDarkMode={fullDarkMode} />
          <div className={fullDarkMode ? "topo-dark" : "topo-light"}>
            <SectionRevealStage>
              <ProjectsSection
                fullDarkMode={fullDarkMode}
                activeFilter={activeProjectFilter}
                onFilterChange={setActiveProjectFilter}
                selectedProject={selectedProject}
                onSelectProject={setSelectedProject}
              />
            </SectionRevealStage>
            <ChapterDivider
              from="03"
              to="04"
              label="Mari Terhubung"
              sub="Kolaborasi & Buku Tamu"
              tone={fullDarkMode ? "dark" : "light"}
            />
            <SectionRevealStage>
              <ContactAndGuestbookSection fullDarkMode={fullDarkMode} />
            </SectionRevealStage>
          </div>
        </main>

        <EditorialFooter />
      </div>
    </MotionConfig>
  )
}

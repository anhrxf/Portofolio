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
  SectionJumpIndicator,
} from "@/components/section-transitions"
import {
  NAV_ITEMS,
  PortfolioNav,
  ScrollThermometer,
} from "@/components/portfolio-nav"
import { BackToTopButton, CommandPalette } from "@/components/interactive-ui"
import type { Project, ProjectCategory } from "@/lib/data"

const SECTION_META: Record<string, { code: string; label: string }> = {
  beranda: { code: "00", label: "Home" },
  tentang: { code: "01", label: "About" },
  keahlian: { code: "02", label: "Perjalanan & Keahlian" },
  proyek: { code: "03", label: "Selected Projects" },
  kontak: { code: "04", label: "Contact" },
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
  const [jumpNotice, setJumpNotice] = useState<{
    id: string
    code: string
    label: string
    tick: number
  } | null>(null)
  const jumpTimerRef = useRef<number | null>(null)

  const handleJumpSection = (id: string) => {
    const meta = SECTION_META[id]
    if (!meta) return
    setJumpNotice((prev) => ({
      id,
      code: meta.code,
      label: meta.label,
      tick: (prev?.tick ?? 0) + 1,
    }))
    if (jumpTimerRef.current !== null) window.clearTimeout(jumpTimerRef.current)
    jumpTimerRef.current = window.setTimeout(() => {
      setJumpNotice(null)
      jumpTimerRef.current = null
    }, 950)
  }

  useEffect(() => {
    return () => {
      if (jumpTimerRef.current !== null) window.clearTimeout(jumpTimerRef.current)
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
        <SectionJumpIndicator notice={jumpNotice} />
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
        />

        <main>
          <HeroSection />
          <RoleMarquee />
          <div className="topo-dark">
            <ChapterDivider from="00" to="01" label="Tentang Saya" tone="dark" />
            <AboutSection />
            <ChapterDivider
              from="01"
              to="02"
              label="Perjalanan & Keahlian"
              tone="dark"
            />
            <SkillsAndJourneySection />
            <IntentQuickStrip
              onSelectFilter={(filter) => {
                setActiveProjectFilter(filter)
                handleJumpSection("proyek")
              }}
            />
          </div>
          <HorizonTransitionBand fullDarkMode={fullDarkMode} />
          <div className={fullDarkMode ? "topo-dark" : "topo-light"}>
            <ProjectsSection
              fullDarkMode={fullDarkMode}
              activeFilter={activeProjectFilter}
              onFilterChange={setActiveProjectFilter}
              selectedProject={selectedProject}
              onSelectProject={setSelectedProject}
            />
            <ChapterDivider
              from="03"
              to="04"
              label="Mari Terhubung"
              tone={fullDarkMode ? "dark" : "light"}
            />
            <ContactAndGuestbookSection fullDarkMode={fullDarkMode} />
          </div>
        </main>

        <EditorialFooter />
      </div>
    </MotionConfig>
  )
}

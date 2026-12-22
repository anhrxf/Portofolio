"use client"

import { useEffect, useState } from "react"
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
  ThemeTransitionBand,
} from "@/components/light-sections"
import {
  NAV_ITEMS,
  PortfolioNav,
  ScrollThermometer,
} from "@/components/portfolio-nav"
import { BackToTopButton, CommandPalette } from "@/components/interactive-ui"
import type { Project, ProjectCategory } from "@/lib/data"

export default function Page() {
  const [activeSection, setActiveSection] = useState<string>("beranda")
  const [enteredLightCanvas, setEnteredLightCanvas] = useState<boolean>(false)
  const [fullDarkMode, setFullDarkMode] = useState<boolean>(false)
  const [commandOpen, setCommandOpen] = useState<boolean>(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeProjectFilter, setActiveProjectFilter] = useState<
    "Semua" | ProjectCategory
  >("Semua")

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
        />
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
            <AboutSection />
            <div className="mx-auto max-w-6xl px-6 md:px-10">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-[#9AB3FF]/20 to-transparent" />
            </div>
            <SkillsAndJourneySection />
            <IntentQuickStrip onSelectFilter={setActiveProjectFilter} />
          </div>
          <ThemeTransitionBand fullDarkMode={fullDarkMode} />
          <div className={fullDarkMode ? "topo-dark" : "topo-light"}>
            <ProjectsSection
              fullDarkMode={fullDarkMode}
              activeFilter={activeProjectFilter}
              onFilterChange={setActiveProjectFilter}
              selectedProject={selectedProject}
              onSelectProject={setSelectedProject}
            />
            <ContactAndGuestbookSection fullDarkMode={fullDarkMode} />
          </div>
        </main>

        <EditorialFooter />
      </div>
    </MotionConfig>
  )
}

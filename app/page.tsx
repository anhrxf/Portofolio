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
  type ThemeMode,
} from "@/components/portfolio-nav"
import { BackToTopButton, CommandPalette } from "@/components/interactive-ui"
import { useLanguage } from "@/lib/i18n"
import {
  journeyMilestones,
  projects,
  softwareTools,
  type Project,
  type ProjectCategory,
} from "@/lib/data"

const THEME_ORDER: ThemeMode[] = [
  "night-to-day",
  "day-to-night",
  "full-dark",
  "full-light",
]

const THEME_STORAGE_KEY = "anhar-portfolio-theme"

const VALID_FILTERS: Array<"Semua" | ProjectCategory> = [
  "Semua",
  "Web App",
  "Backend & QA",
  "UI & Frontend",
  "Mobile",
]

const JOURNEY_SUB = `${journeyMilestones.length} Chapter · ${softwareTools.length} Tools`
const PROJECTS_SUB = `${projects.length} Karya Terkurasi`

const SECTION_META: Record<
  string,
  { code: string; label: string; sub: string }
> = {
  beranda: { code: "00", label: "Home", sub: "Hero & Interaktif" },
  tentang: { code: "01", label: "About", sub: "Profil & Pendekatan" },
  keahlian: {
    code: "02",
    label: "Perjalanan & Keahlian",
    sub: JOURNEY_SUB,
  },
  proyek: {
    code: "03",
    label: "Selected Projects",
    sub: PROJECTS_SUB,
  },
  kontak: { code: "04", label: "Contact", sub: "Kolaborasi & Buku Tamu" },
}

export default function Page() {
  const { t } = useLanguage()
  const [activeSection, setActiveSection] = useState<string>("beranda")
  const [zonePosition, setZonePosition] = useState<"top" | "bottom" | "footer">(
    "top"
  )
  const [themeMode, setThemeMode] = useState<ThemeMode>("night-to-day")
  const [commandOpen, setCommandOpen] = useState<boolean>(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeProjectFilter, setActiveProjectFilter] = useState<
    "Semua" | ProjectCategory
  >("Semua")
  const [curtain, setCurtain] = useState<CurtainState>(null)
  const curtainJumpRef = useRef<number | null>(null)
  const curtainClearRef = useRef<number | null>(null)

  const handleCycleTheme = () => {
    setThemeMode((prev) => {
      const idx = THEME_ORDER.indexOf(prev)
      const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length]
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next)
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }

  const handleSetThemeMode = (mode: ThemeMode) => {
    setThemeMode(mode)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode)
    } catch {
      // Ignore storage errors
    }
  }

  const handleProjectFilterChange = (filter: "Semua" | ProjectCategory) => {
    setActiveProjectFilter(filter)
    try {
      const url = new URL(window.location.href)
      if (filter === "Semua") {
        url.searchParams.delete("kategori")
      } else {
        url.searchParams.set("kategori", filter)
      }
      window.history.replaceState(null, "", url.pathname + url.search + url.hash)
    } catch {
      // Ignore history API errors
    }
  }

  // Hydrate saved theme mode & URL project filter cleanly on client mount
  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
      if (savedTheme && THEME_ORDER.includes(savedTheme as ThemeMode)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setThemeMode(savedTheme as ThemeMode)
      }
      const params = new URLSearchParams(window.location.search)
      const cat = params.get("kategori")
      if (cat && VALID_FILTERS.includes(cat as "Semua" | ProjectCategory)) {
        setActiveProjectFilter(cat as "Semua" | ProjectCategory)
      }
    } catch {
      // Ignore storage/URL errors
    }
  }, [])

  const journeySub = `${journeyMilestones.length} ${t.dividers.chaptersUnit} · ${softwareTools.length} ${t.dividers.toolsUnit}`
  const projectsSub = `${projects.length} ${t.dividers.curatedWorksUnit}`

  const handleJumpSection = (id: string) => {
    const localizedMeta: Record<string, { code: string; label: string; sub: string }> = {
      ...SECTION_META,
      beranda: { code: "00", label: t.nav.beranda, sub: "Hero" },
      tentang: { code: "01", label: t.dividers.toAboutLabel, sub: t.dividers.toAboutSub },
      keahlian: { code: "02", label: t.dividers.toSkillsLabel, sub: journeySub },
      proyek: { code: "03", label: t.nav.proyek, sub: projectsSub },
      kontak: { code: "04", label: t.dividers.toContactLabel, sub: t.dividers.toContactSub },
    }
    const meta = localizedMeta[id]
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

    curtainJumpRef.current = window.setTimeout(() => {
      const el = document.getElementById(id)
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY
        const offset = id === "beranda" ? 0 : 64
        window.scrollTo({ top: Math.max(0, y - offset), behavior: "instant" })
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

      // Use getBoundingClientRect() instead of offsetTop because SectionRevealStage
      // applies CSS transforms (will-change-transform) that reset offsetParent.
      const anchorY = window.innerHeight * 0.32
      let current: string = NAV_ITEMS[0].id
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= anchorY) {
          current = item.id
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current))

      const proyekEl = document.getElementById("proyek")
      const footerEl = document.querySelector("footer")
      const navMidY = 60
      const enteredBottom = proyekEl
        ? proyekEl.getBoundingClientRect().top <= navMidY + 90
        : false
      const enteredFooter = footerEl
        ? footerEl.getBoundingClientRect().top <= navMidY
        : false
      const nextZone: "top" | "bottom" | "footer" = enteredFooter
        ? "footer"
        : enteredBottom
          ? "bottom"
          : "top"
      setZonePosition((prev) => (prev === nextZone ? prev : nextZone))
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

  // Polarity mapping across all 4 theme modes:
  // - night-to-day: Top Dark  -> Bottom Light
  // - day-to-night: Top Light -> Bottom Dark (Sunrise morning to Midnight!)
  // - full-dark:    Top Dark  -> Bottom Dark
  // - full-light:   Top Light -> Bottom Light
  const isTopLight =
    themeMode === "day-to-night" || themeMode === "full-light"
  const isBottomDark = themeMode === "day-to-night" || themeMode === "full-dark"
  const isLightZone =
    zonePosition === "footer"
      ? false
      : zonePosition === "top"
        ? isTopLight
        : !isBottomDark

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-screen transition-colors duration-500 ${
          isTopLight
            ? "bg-[#FAF7F2] text-[#071127]"
            : "bg-[#050510] text-[#F4F7FF]"
        }`}
      >
        <PortfolioNav
          activeSection={activeSection}
          isLightZone={isLightZone}
          themeMode={themeMode}
          hidden={selectedProject !== null}
          onCycleTheme={handleCycleTheme}
          onOpenCommand={() => setCommandOpen(true)}
          onJumpSection={handleJumpSection}
        />
        <SectionCurtainOverlay curtain={curtain} />
        <ScrollThermometer
          activeSection={activeSection}
          isLightZone={isLightZone}
        />
        <BackToTopButton isLightZone={isLightZone} />
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          themeMode={themeMode}
          onSetThemeMode={handleSetThemeMode}
          onOpenProject={(project) => setSelectedProject(project)}
          onJumpSection={handleJumpSection}
        />

        <main>
          <HeroSection isLight={isTopLight} onJumpSection={handleJumpSection} />
          <RoleMarquee isLight={isTopLight} />
          <div
            className={
              themeMode === "full-light"
                ? "topo-light"
                : isTopLight
                  ? "topo-sunrise"
                  : "topo-dark"
            }
          >
            <ChapterDivider
              from="00"
              to="01"
              label={t.dividers.toAboutLabel}
              sub={t.dividers.toAboutSub}
              tone={isTopLight ? "light" : "dark"}
            />
            <SectionRevealStage>
              <AboutSection
                isLight={isTopLight}
                onJumpSection={handleJumpSection}
              />
            </SectionRevealStage>
            <ChapterDivider
              from="01"
              to="02"
              label={t.dividers.toSkillsLabel}
              sub={journeySub}
              tone={isTopLight ? "light" : "dark"}
            />
            <SectionRevealStage>
              <SkillsAndJourneySection isLight={isTopLight} />
            </SectionRevealStage>
            <IntentQuickStrip
              isLight={isTopLight}
              onSelectFilter={(filter) => {
                handleProjectFilterChange(filter)
                handleJumpSection("proyek")
              }}
            />
          </div>
          <HorizonTransitionBand themeMode={themeMode} />
          <div className={isBottomDark ? "topo-dark" : "topo-light"}>
            <SectionRevealStage>
              <ProjectsSection
                fullDarkMode={isBottomDark}
                activeFilter={activeProjectFilter}
                onFilterChange={handleProjectFilterChange}
                selectedProject={selectedProject}
                onSelectProject={setSelectedProject}
              />
            </SectionRevealStage>
            <ChapterDivider
              from="03"
              to="04"
              label={t.dividers.toContactLabel}
              sub={t.dividers.toContactSub}
              tone={isBottomDark ? "dark" : "light"}
            />
            <SectionRevealStage>
              <ContactAndGuestbookSection fullDarkMode={isBottomDark} />
            </SectionRevealStage>
          </div>
        </main>

        <EditorialFooter />
      </div>
    </MotionConfig>
  )
}

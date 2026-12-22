"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Layers,
  Sparkles,
} from "lucide-react"
import { FaGithub } from "react-icons/fa"
import { profile, type Project } from "@/lib/data"
import { useLanguage } from "@/lib/i18n"

export function CaseStudyView({
  project,
  index,
  total,
  prevProject,
  nextProject,
}: {
  project: Project
  index: number
  total: number
  prevProject: Project | null
  nextProject: Project | null
}) {
  const { lang, toggleLang, t } = useLanguage()
  const [slideIdx, setSlideIdx] = useState(0)

  const shots = project.screenshots ?? []
  const hasRealGallery = shots.length > 0

  const handlePrev = () => {
    setSlideIdx((prev) => (prev - 1 + shots.length) % shots.length)
  }

  const handleNext = () => {
    setSlideIdx((prev) => (prev + 1) % shots.length)
  }

  return (
    <div className="topo-dark min-h-screen text-[#F4F7FF]">
      {/* Sticky minimal header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050510]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <Link
            href="/#proyek"
            className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-[#E2E8F0] transition-colors hover:border-[#60A5FA]/50 hover:text-white"
          >
            <ArrowLeft size={14} aria-hidden />
            <span>{t.caseStudy.backToPortfolio}</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-[11px] font-semibold tracking-[0.18em] text-[#93C5FD] sm:inline">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Ganti bahasa Indonesia / Inggris"
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/16 bg-white/[0.06] px-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#E2E8F0] transition-colors hover:border-[#60A5FA]/60 hover:text-white"
            >
              <Globe size={13} aria-hidden />
              <span>{lang === "id" ? "ID" : "EN"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8 md:py-16">
        {/* Eyebrow & Hero */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
              style={{
                borderColor: `${project.accent}55`,
                backgroundColor: `${project.accent}1a`,
                color: "#E2E8F0",
              }}
            >
              <Sparkles size={11} style={{ color: project.accent }} aria-hidden />
              {project.category}
            </span>
            <span className="rounded-full border border-white/14 bg-white/[0.05] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
              {project.impactBadge}
            </span>
          </div>

          <h1 className="font-display mt-5 text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[#CBD5E1] sm:text-lg">
            {project.desc}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.4)] transition-transform hover:-translate-y-0.5"
              >
                {t.caseStudy.liveDemo} <ExternalLink size={15} aria-hidden />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/18 bg-white/[0.06] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/12"
              >
                <FaGithub size={15} aria-hidden /> {t.caseStudy.repo}
              </a>
            )}
          </div>
        </div>

        {/* Gallery / Preview Frame */}
        <section className="glass-night glass-sheen mb-10 overflow-hidden rounded-3xl p-4 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#93C5FD]">
              {t.caseStudy.screenshots}
            </h2>
            {hasRealGallery && shots.length > 1 && (
              <span className="font-mono text-[11px] text-[#94A3B8]">
                {slideIdx + 1} / {shots.length}
              </span>
            )}
          </div>

          {hasRealGallery ? (
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#050814]">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={shots[slideIdx].src}
                  alt={shots[slideIdx].caption}
                  fill
                  sizes="(max-width: 1024px) 96vw, 960px"
                  className="object-cover"
                />
              </div>
              {shots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t.projects.prevSlide}
                    className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#050510]/75 text-white backdrop-blur-md transition-colors hover:bg-[#2563EB]"
                  >
                    <ChevronLeft size={18} aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t.projects.nextSlide}
                    className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#050510]/75 text-white backdrop-blur-md transition-colors hover:bg-[#2563EB]"
                  >
                    <ChevronRight size={18} aria-hidden />
                  </button>
                </>
              )}
              <p className="border-t border-white/10 bg-[#070D1E] px-4 py-3 text-xs text-[#CBD5E1]">
                {shots[slideIdx].caption}
              </p>
            </div>
          ) : (
            <div
              className="relative flex aspect-[16/7] w-full flex-col items-center justify-center rounded-2xl border border-white/12 p-8 text-center"
              style={{
                background: `radial-gradient(ellipse 75% 65% at 50% 30%, ${project.accent}38, transparent 70%), linear-gradient(145deg, #071024 0%, #050814 100%)`,
              }}
            >
              <Layers
                size={34}
                style={{ color: project.accent }}
                aria-hidden
              />
              <p className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                {project.shortTitle}
              </p>
              <p className="mt-1 font-mono text-xs text-[#93C5FD]">
                {project.role}
              </p>
              <p className="mt-4 max-w-lg text-xs leading-relaxed text-[#94A3B8]">
                {t.caseStudy.readyForRealShot}
              </p>
            </div>
          )}
        </section>

        {/* Meta strip */}
        <section className="mb-10 grid gap-4 sm:grid-cols-3">
          <div className="glass-night glass-sheen rounded-2xl p-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
              {t.caseStudy.role}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              {project.role}
            </p>
          </div>
          <div className="glass-night glass-sheen rounded-2xl p-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
              {t.caseStudy.category}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              {project.category}
            </p>
          </div>
          <div className="glass-night glass-sheen rounded-2xl p-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
              Owner
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              {profile.name}
            </p>
          </div>
        </section>

        {/* Highlights + Tech Stack */}
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <section className="glass-night glass-sheen rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              {t.caseStudy.highlights}
            </h2>
            <ul className="mt-5 space-y-3.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#CBD5E1]"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0"
                    style={{ color: project.accent }}
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="glass-night glass-sheen rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              {t.caseStudy.techStack}
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#9AB3FF]/22 bg-white/[0.06] px-3 py-1.5 font-mono text-xs font-medium text-[#E2E8F0]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Navigasi proyek"
          className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/proyek/${prevProject.id}`}
              className="glass-night glass-sheen group flex items-center gap-3 rounded-2xl p-5 transition-colors hover:border-[#60A5FA]/50"
            >
              <ArrowLeft
                size={18}
                className="shrink-0 text-[#93C5FD] transition-transform group-hover:-translate-x-1"
                aria-hidden
              />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                  {t.caseStudy.prevProject}
                </p>
                <p className="truncate text-sm font-bold text-white">
                  {prevProject.shortTitle}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/proyek/${nextProject.id}`}
              className="glass-night glass-sheen group flex items-center justify-end gap-3 rounded-2xl p-5 text-right transition-colors hover:border-[#60A5FA]/50"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                  {t.caseStudy.nextProject}
                </p>
                <p className="truncate text-sm font-bold text-white">
                  {nextProject.shortTitle}
                </p>
              </div>
              <ArrowRight
                size={18}
                className="shrink-0 text-[#93C5FD] transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>
    </div>
  )
}

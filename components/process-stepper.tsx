"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckCircle2, Code2, Compass, Layers, ShieldCheck } from "lucide-react"
import { processSteps } from "@/lib/data"
import { SpotlightCard } from "@/components/interactive-ui"

const STEP_ICONS = [Compass, Layers, Code2, ShieldCheck]

export function ProcessStepper() {
  const [activeId, setActiveId] = useState<string>(processSteps[0].id)
  const activeIndex = processSteps.findIndex((s) => s.id === activeId)
  const active = processSteps[activeIndex] ?? processSteps[0]
  const ActiveIcon = STEP_ICONS[activeIndex] ?? Compass

  return (
    <div className="mt-16">
      <div className="mb-7 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#60A5FA]">
            Workflow
          </p>
          <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Cara saya{" "}
            <span className="font-serif-i font-normal text-[#93C5FD]">bekerja</span>
          </h3>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-[#9AA8C7] md:text-right">
          Klik setiap tahap untuk melihat fokus proses, output utama, dan tools yang
          digunakan.
        </p>
      </div>

      {/* Interactive 4-step segmented selector */}
      <div
        role="tablist"
        aria-label="Tahap proses kerja"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
      >
        {processSteps.map((step, idx) => {
          const isActive = step.id === active.id
          const Icon = STEP_ICONS[idx] ?? Compass
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(step.id)}
              className={`relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
                isActive
                  ? "border-[#60A5FA]/60 text-white"
                  : "border-white/12 bg-white/[0.03] text-[#9AA8C7] hover:border-white/25 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="process-step-bg"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 -z-10 bg-gradient-to-br from-[#2563EB]/35 via-[#4F46E5]/25 to-[#0B142C]"
                />
              )}
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-lg border ${
                  isActive
                    ? "border-[#60A5FA]/40 bg-[#2563EB]/30 text-[#BFDBFE]"
                    : "border-white/10 bg-white/[0.04] text-[#64748B]"
                }`}
              >
                <Icon size={15} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] font-bold tracking-wider text-[#60A5FA]">
                  {step.step}
                </span>
                <span className="block truncate text-xs font-bold">{step.shortLabel}</span>
              </span>
            </button>
          )
        })}
      </div>

      {/* Animated step detail panel */}
      <SpotlightCard className="glass-night mt-4 rounded-2xl border border-[#9AB3FF]/20">
        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid gap-6 md:grid-cols-[1.25fr_0.75fr] md:items-center"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-[#2563EB]/20 text-[#93C5FD] ring-1 ring-[#3B82F6]/35">
                    <ActiveIcon size={19} aria-hidden />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
                      Tahap {active.step} / 04
                    </p>
                    <h4 className="font-display text-xl font-bold text-white">
                      {active.title}
                    </h4>
                  </div>
                </div>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#CBD5E1]">
                  {active.desc}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {active.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[#9AB3FF]/20 bg-[#050A18] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#67E8F9]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#060C1D]/90 p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#93C5FD]">
                  Output Utama
                </p>
                <ul className="mt-3 space-y-2.5">
                  {active.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#E2E8F0]"
                    >
                      <CheckCircle2
                        size={15}
                        className="shrink-0 text-[#38BDF8]"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </SpotlightCard>
    </div>
  )
}

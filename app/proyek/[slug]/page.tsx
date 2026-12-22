import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { profile, projects } from "@/lib/data"
import { CaseStudyView } from "@/components/case-study-view"

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.id === slug)
  if (!project) {
    return { title: "Proyek Tidak Ditemukan" }
  }

  return {
    title: project.shortTitle,
    description: project.desc,
    alternates: {
      canonical: `/proyek/${project.id}`,
    },
    openGraph: {
      title: `${project.title} — ${profile.name}`,
      description: project.desc,
      type: "article",
    },
  }
}

async function ProjectCaseStudyLoader({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const idx = projects.findIndex((item) => item.id === slug)
  if (idx === -1) notFound()

  const project = projects[idx]
  const prevProject = idx > 0 ? projects[idx - 1] : null
  const nextProject = idx < projects.length - 1 ? projects[idx + 1] : null

  return (
    <CaseStudyView
      project={project}
      index={idx}
      total={projects.length}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  )
}

function CaseStudyFallback() {
  return (
    <div className="topo-dark min-h-screen px-5 py-16 text-[#F4F7FF] sm:px-8">
      <div className="mx-auto max-w-5xl space-y-6 animate-pulse">
        <div className="h-8 w-44 rounded-full bg-white/10" />
        <div className="h-12 w-3/4 rounded-2xl bg-white/10" />
        <div className="h-64 w-full rounded-3xl bg-white/8" />
      </div>
    </div>
  )
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <Suspense fallback={<CaseStudyFallback />}>
      <ProjectCaseStudyLoader params={params} />
    </Suspense>
  )
}

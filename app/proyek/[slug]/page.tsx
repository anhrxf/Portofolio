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

export default async function ProjectCaseStudyPage({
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

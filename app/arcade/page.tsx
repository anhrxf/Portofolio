import type { Metadata } from "next"
import { PixelBugRunner } from "@/components/pixel-bug-runner"

export const metadata: Metadata = {
  title: "Arcade — Pixel Bug Runner",
  description:
    "Mainkan mini game retro Pixel Bug Runner dan raih peringkat teratas di leaderboard global portofolio M. Fadhil Anhar.",
  alternates: {
    canonical: "/arcade",
  },
}

export default function ArcadePage() {
  return <PixelBugRunner />
}

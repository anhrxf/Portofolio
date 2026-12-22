import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { Playfair_Display, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google"
import "./globals.css"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
})

export const viewport: Viewport = {
  viewportFit: "cover",
}

export const metadata: Metadata = {
  title: "M. Fadhil Anhar | Portfolio",
  description:
    "Portfolio pribadi M. Fadhil Anhar — mahasiswa Sistem Informasi yang merancang antarmuka dan membangun pengalaman web modern.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${spaceGrotesk.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#2563eb]/25 selection:text-[#071127]">
        {children}
      </body>
    </html>
  )
}

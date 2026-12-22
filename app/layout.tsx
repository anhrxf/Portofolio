import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { Playfair_Display, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google"
import { profile } from "@/lib/data"
import { SITE_URL } from "@/lib/site"
import { LanguageProvider } from "@/lib/i18n"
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
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050510" },
    { media: "(prefers-color-scheme: light)", color: "#FAF7F2" },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} | Portfolio`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Portfolio pribadi M. Fadhil Anhar — mahasiswa Sistem Informasi yang merancang antarmuka, membangun aplikasi web & mobile, serta melakukan pengujian kualitas sistem.",
  keywords: [
    "M. Fadhil Anhar",
    "Portfolio",
    "UI Design",
    "Web Developer",
    "Fullstack Developer",
    "Next.js",
    "Laravel",
    "Flutter",
    "QA Testing",
    "Sistem Informasi",
    "UMDP",
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: `${profile.name} — Portfolio`,
    title: `${profile.name} | Designer & Web Developer`,
    description:
      "Rekam jejak UI Design, Fullstack Web (Next.js, Laravel, Express), Flutter Mobile, AI/ML Integration, dan QA Testing.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Designer & Web Developer`,
    description:
      "Portfolio pribadi M. Fadhil Anhar — UI Design, Fullstack Web, Flutter, AI/ML & QA Testing.",
  },
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.shortName,
  jobTitle: profile.role,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  sameAs: [profile.github, profile.instagram],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Multi Data Palembang",
  },
  knowsAbout: [
    "UI/UX Design",
    "Web Development",
    "Next.js",
    "React",
    "TypeScript",
    "Laravel",
    "Flutter",
    "Supabase",
    "PyTorch",
    "Software Testing",
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${spaceGrotesk.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#2563eb]/25 selection:text-[#071127]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}

"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

export type Language = "id" | "en"

const LANG_STORAGE_KEY = "anhar-portfolio-lang"

type Dictionary = {
  nav: Record<"beranda" | "tentang" | "keahlian" | "proyek" | "kontak", string>
  hero: {
    welcome: string
    scrollCue: string
    viewProjects: string
    contact: string
  }
  about: {
    eyebrow: string
    greeting: string
    tagline: string
    exploreProjects: string
    copyEmail: string
    copiedEmail: string
    downloadCv: string
    flipHint: string
    backLabel: string
  }
  projects: {
    eyebrow: string
    title: string
    titleAccent: string
    subtitle: string
    allFilter: string
    viewDetail: string
    caseStudy: string
    liveDemo: string
    sourceCode: string
    highlights: string
    stack: string
    prevSlide: string
    nextSlide: string
    connectHeading: string
  }
  contact: {
    eyebrow: string
    title: string
    titleAccent: string
    subtitle: string
    formTitle: string
    formSub: string
    nameLabel: string
    emailLabel: string
    messageLabel: string
    sendBtn: string
    sendingBtn: string
    guestbookTitle: string
    guestbookLocalSub: string
    guestbookLiveSub: string
    notesCount: string
    sendNote: string
    emptyTitle: string
    emptySub: string
  }
  footer: {
    backToTop: string
    emailBtn: string
    waBtn: string
  }
  caseStudy: {
    backToPortfolio: string
    overview: string
    role: string
    category: string
    highlights: string
    techStack: string
    screenshots: string
    liveDemo: string
    repo: string
    prevProject: string
    nextProject: string
    readyForRealShot: string
  }
}

export const COPY: Record<Language, Dictionary> = {
  id: {
    nav: {
      beranda: "Home",
      tentang: "About",
      keahlian: "Skills",
      proyek: "Projects",
      kontak: "Contact",
    },
    hero: {
      welcome: "Welcome to my",
      scrollCue: "Scroll untuk mulai",
      viewProjects: "Lihat Proyek",
      contact: "Hubungi",
    },
    about: {
      eyebrow: "01 / About Me",
      greeting: "Halo, saya",
      tagline: "mempertemukan desain yang rapi dengan kode yang fungsional.",
      exploreProjects: "Jelajahi Proyek",
      copyEmail: "Salin Email",
      copiedEmail: "Email tersalin",
      downloadCv: "Unduh CV",
      flipHint: "Klik untuk balik",
      backLabel: "Profil Singkat",
    },
    projects: {
      eyebrow: "03 / Selected Works",
      title: "Proyek",
      titleAccent: "pilihan",
      subtitle:
        "Kumpulan proyek web, aplikasi mobile, sistem AI/ML, dan pengujian perangkat lunak yang pernah saya rancang dan kembangkan.",
      allFilter: "Semua",
      viewDetail: "Lihat Detail",
      caseStudy: "Baca Case Study",
      liveDemo: "Live Demo",
      sourceCode: "Kode Sumber",
      highlights: "Poin Utama",
      stack: "Teknologi",
      prevSlide: "Slide sebelumnya",
      nextSlide: "Slide berikutnya",
      connectHeading: "Connect & Discover More",
    },
    contact: {
      eyebrow: "04 / Contact",
      title: "Mari",
      titleAccent: "terhubung",
      subtitle:
        "Punya ide proyek, tawaran kolaborasi, atau kesempatan magang? Kirim pesan langsung atau tinggalkan sapaan di buku tamu.",
      formTitle: "Kirim Pesan",
      formSub: "Terkirim otomatis ke server jika aktif, atau via aplikasi email.",
      nameLabel: "Nama",
      emailLabel: "Email",
      messageLabel: "Pesan",
      sendBtn: "Kirim Pesan",
      sendingBtn: "Mengirim...",
      guestbookTitle: "Buku Tamu",
      guestbookLocalSub: "Tersimpan lokal di browser ini.",
      guestbookLiveSub: "Terhubung langsung ke Supabase (live).",
      notesCount: "Catatan",
      sendNote: "Kirim",
      emptyTitle: "Belum ada catatan",
      emptySub: "Jadilah yang pertama meninggalkan sapaan singkat atau catatan ide.",
    },
    footer: {
      backToTop: "Kembali ke atas",
      emailBtn: "Email Saya",
      waBtn: "WhatsApp",
    },
    caseStudy: {
      backToPortfolio: "Kembali ke Portofolio",
      overview: "Ringkasan Proyek",
      role: "Peran",
      category: "Kategori",
      highlights: "Poin Utama & Kontribusi",
      techStack: "Teknologi yang Digunakan",
      screenshots: "Pratinjau & Galeri",
      liveDemo: "Kunjungi Live Demo",
      repo: "Lihat Kode Sumber",
      prevProject: "Proyek Sebelumnya",
      nextProject: "Proyek Berikutnya",
      readyForRealShot:
        "Menampilkan skematik visual. Tambahkan gambar ke public/projects/ dan daftarkan di field screenshots pada lib/data.ts untuk galeri asli.",
    },
  },
  en: {
    nav: {
      beranda: "Home",
      tentang: "About",
      keahlian: "Skills",
      proyek: "Projects",
      kontak: "Contact",
    },
    hero: {
      welcome: "Welcome to my",
      scrollCue: "Scroll to begin",
      viewProjects: "View Projects",
      contact: "Get in Touch",
    },
    about: {
      eyebrow: "01 / About Me",
      greeting: "Hi, I'm",
      tagline: "blending clean interface design with dependable code.",
      exploreProjects: "Explore Projects",
      copyEmail: "Copy Email",
      copiedEmail: "Email copied",
      downloadCv: "Download CV",
      flipHint: "Click to flip",
      backLabel: "Quick Profile",
    },
    projects: {
      eyebrow: "03 / Selected Works",
      title: "Selected",
      titleAccent: "projects",
      subtitle:
        "A curated collection of web apps, mobile builds, AI/ML integrations, and software testing work I designed and engineered.",
      allFilter: "All",
      viewDetail: "View Details",
      caseStudy: "Read Case Study",
      liveDemo: "Live Demo",
      sourceCode: "Source Code",
      highlights: "Key Highlights",
      stack: "Tech Stack",
      prevSlide: "Previous slide",
      nextSlide: "Next slide",
      connectHeading: "Connect & Discover More",
    },
    contact: {
      eyebrow: "04 / Contact",
      title: "Let's",
      titleAccent: "connect",
      subtitle:
        "Have a project idea, collaboration, or internship opportunity? Send a direct message or leave a quick note in the guestbook.",
      formTitle: "Send a Message",
      formSub: "Delivered via server endpoint when configured, or email draft.",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      sendBtn: "Send Message",
      sendingBtn: "Sending...",
      guestbookTitle: "Guestbook",
      guestbookLocalSub: "Saved locally in this browser.",
      guestbookLiveSub: "Synced live with Supabase.",
      notesCount: "Notes",
      sendNote: "Post",
      emptyTitle: "No notes yet",
      emptySub: "Be the first to leave a quick greeting or project thought.",
    },
    footer: {
      backToTop: "Back to top",
      emailBtn: "Email Me",
      waBtn: "WhatsApp",
    },
    caseStudy: {
      backToPortfolio: "Back to Portfolio",
      overview: "Project Overview",
      role: "Role",
      category: "Category",
      highlights: "Key Highlights & Contributions",
      techStack: "Tech Stack",
      screenshots: "Preview & Gallery",
      liveDemo: "Open Live Demo",
      repo: "View Source Code",
      prevProject: "Previous Project",
      nextProject: "Next Project",
      readyForRealShot:
        "Showing schematic preview. Drop real captures in public/projects/ and register them under screenshots in lib/data.ts for a photo gallery.",
    },
  },
}

type LanguageContextValue = {
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "id",
  setLang: () => {},
  toggleLang: () => {},
  t: COPY.id,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("id")

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
      if (saved === "id" || saved === "en") {
        // Hydrate client preference after mount to prevent SSR mismatch
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLangState(saved)
        document.documentElement.lang = saved
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  const setLang = (next: Language) => {
    setLangState(next)
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next)
      document.documentElement.lang = next
    } catch {
      // Ignore storage errors
    }
  }

  const toggleLang = () => setLang(lang === "id" ? "en" : "id")

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLang, t: COPY[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}

export type Profile = {
  name: string
  shortName: string
  role: string
  studyFocus: string
  availability: string
  email: string
  phone: string
  github: string
  instagram: string
  photo: string
  heroCutout: string
  heroCutoutBlink: string
  heroCutoutSmile: string
  heroCutoutWink: string
  heroCutoutCool: string
  heroCutoutThink: string
  heroCutoutExcited: string
  heroCutoutSurprised: string
  cvUrl?: string
}

export const profile: Profile = {
  name: "M. Fadhil Anhar",
  shortName: "Anhar",
  role: "Designer & Web Developer",
  studyFocus: "Sistem Informasi",
  availability: "Terbuka untuk kolaborasi & magang",
  email: "mfadhilanhar@gmail.com",
  phone: "0895393859635",
  github: "https://github.com/anhrxf",
  instagram: "https://www.instagram.com/anhrxf_/",
  photo: "/foto-anhar.jpg",
  heroCutout: "/hero-character-cutout.png",
  heroCutoutBlink: "/hero-character-blink.png",
  heroCutoutSmile: "/hero-character-smile.png",
  heroCutoutWink: "/hero-character-wink.png",
  heroCutoutCool: "/hero-character-cool.png",
  heroCutoutThink: "/hero-character-think.png",
  heroCutoutExcited: "/hero-character-excited.png",
  heroCutoutSurprised: "/hero-character-surprised.png",
  // Isi setelah CV siap, misalnya "/cv-anhar.pdf" (simpan file di public/).
}

export type HeroPhrase = {
  verb: string
  accent: string
}

export const heroPhrases: HeroPhrase[] = [
  { verb: "MERANCANG", accent: "antarmuka." },
  { verb: "MEMBANGUN", accent: "aplikasi web." },
  { verb: "MENGUJI", accent: "kualitas sistem." },
]

export type ProjectCategory =
  | "Web App"
  | "Backend & QA"
  | "UI & Frontend"
  | "Mobile"

export type ProjectScreenshot = {
  src: string
  caption: string
}

export type Project = {
  id: string
  title: string
  shortTitle: string
  role: string
  category: ProjectCategory
  accent: string
  impactBadge: string
  desc: string
  highlights: string[]
  stack: string[]
  image?: string
  imageAlt?: string
  screenshots?: ProjectScreenshot[]
  demoUrl?: string
  repoUrl?: string
}

export type SkillGroup = {
  name: string
  subtitle: string
  desc: string
  outputFocus: string
  items: string[]
  accent: string
}

export type ProcessStep = {
  id: string
  step: string
  title: string
  shortLabel: string
  desc: string
  deliverables: string[]
  tools: string[]
}

export type ToolKey =
  | "figma"
  | "canva"
  | "shadcn"
  | "framer"
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "vite"
  | "reactrouter"
  | "axios"
  | "leaflet"
  | "recharts"
  | "flutter"
  | "dart"
  | "pwa"
  | "laravel"
  | "php"
  | "nodejs"
  | "express"
  | "flask"
  | "prisma"
  | "supabase"
  | "mongodb"
  | "mysql"
  | "sqlite"
  | "jwt"
  | "s3"
  | "python"
  | "pytorch"
  | "gemini"
  | "mql5"
  | "jest"
  | "phpunit"
  | "docker"
  | "vercel"
  | "git"
  | "ooxml"
  | "jspdf"
  | "word"

export type SoftwareTool = {
  key: ToolKey
  name: string
  group: string
  color: string
}

export type JourneyItem = {
  chapter: string
  tag: string
  title: string
  context: string
  summary: string
  metrics: { label: string; value: string }[]
  details: string[]
}

export type IntentShortcut = {
  id: string
  label: string
  sub: string
  filter: "Semua" | ProjectCategory
  accent: string
}

// Semua data proyek bersumber dari informasi asli & repo publik GitHub milik Anhar.
export const projects: Project[] = [
  {
    id: "swms",
    title: "SWMS — Smart Waste Management System",
    shortTitle: "SWMS",
    role: "Fullstack Developer · Technical Coding Test Bilcode Technology",
    category: "Web App",
    accent: "#0D9488",
    impactBadge: "49 PHPUnit Pass",
    desc: "Sistem pengelolaan sampah cerdas dengan web admin & warga berbasis Laravel, aplikasi mobile Flutter, serta microservice Computer Vision Python (PyTorch MobileNetV3 Small) untuk klasifikasi sampah otomatis.",
    highlights: [
      "Autentikasi berbasis role (Admin & Warga) dengan Sanctum",
      "Microservice ML Python (/predict) berbasis PyTorch MobileNetV3",
      "Dockerized & dilengkapi 49 automated test PHPUnit lulus",
    ],
    stack: [
      "Laravel 11/13",
      "Python 3.12",
      "PyTorch",
      "Flutter",
      "Sanctum",
      "AWS S3",
      "Docker",
      "PHPUnit",
    ],
    screenshots: [
      {
        src: "/projects/swms.jpg",
        caption:
          "Mockup konsep SWMS — dashboard admin/warga Laravel dan pratinjau pemindai klasifikasi sampah AI (PyTorch MobileNetV3).",
      },
    ],
    repoUrl: "https://github.com/anhrxf/project-SWMS",
  },
  {
    id: "rapilaporan",
    title: "RapiLaporan — DOCX Format Checker",
    shortTitle: "RapiLaporan",
    role: "Fullstack Web Developer · Aplikasi Web Produktivitas",
    category: "Web App",
    accent: "#2563EB",
    impactBadge: "Live · OOXML & AI",
    desc: "Aplikasi Next.js untuk mengaudit dan memperbaiki format dokumen akademik .docx secara deterministik langsung pada struktur OOXML, lengkap dengan pratinjau before/after, ekspor PDF, dan asisten AI Gemini.",
    highlights: [
      "Audit margin, font, spasi, heading, tabel & daftar pustaka",
      "Perbaikan otomatis OOXML dengan undo/redo & ekspor PDF",
      "Integrasi Gemini API untuk parafrase, audit & tanya sidang",
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind v4",
      "JSZip",
      "docx-preview",
      "jsPDF",
      "Recharts",
      "Gemini API",
    ],
    screenshots: [
      {
        src: "/projects/rapilaporan.png",
        caption:
          "Tangkapan layar asli RapiLaporan (ceklaporan.vercel.app) — halaman audit dan preset aturan format dokumen .docx.",
      },
    ],
    demoUrl: "https://ceklaporan.vercel.app",
    repoUrl: "https://github.com/anhrxf/docx-format-checker",
  },
  {
    id: "xauterminal",
    title: "XAU Terminal — AnalisaInvest",
    shortTitle: "XAU Terminal",
    role: "Fullstack & Algo Developer · Web Terminal + MT5 EA",
    category: "Web App",
    accent: "#D97706",
    impactBadge: "Live · MQL5 & Flask",
    desc: "Web terminal analisa XAUUSD yang terhubung langsung ke MetaTrader 5 desktop lokal melalui bridge EA MQL5 dan server Python Flask, lengkap dengan preset strategi dan eksekusi otomatis khusus akun demo.",
    highlights: [
      "Bridge data market & portofolio real-time dari MT5 (XauBridge.mq5)",
      "Preset Scalping (M15), Day Trade (H1) & Swing (H4) berbasis ATR",
      "Eksekusi demo-only (EksekusiXau.mq5) dengan batas rugi harian",
    ],
    stack: [
      "Node.js",
      "Python Flask",
      "MQL5",
      "MetaTrader 5",
      "JavaScript",
      "HTML/CSS",
      "Node Test",
    ],
    screenshots: [
      {
        src: "/projects/xauterminal.png",
        caption:
          "Tangkapan layar asli XAU Terminal (project-analisa-invest.vercel.app) — grafik candlestick XAUUSD dengan indikator EMA/SMA & kontrol EA demo.",
      },
    ],
    demoUrl: "https://project-analisa-invest.vercel.app",
    repoUrl: "https://github.com/anhrxf/project_AnalisaInvest",
  },
  {
    id: "ruangberdua",
    title: "Ruang Berdua — Private Couple App",
    shortTitle: "Ruang Berdua",
    role: "Fullstack & PWA Developer · Aplikasi Web Privat",
    category: "Mobile",
    accent: "#EC4899",
    impactBadge: "Live · PWA & Supabase",
    desc: "Aplikasi web privat (PWA) bergaya mobile dengan 5 tab utama dan kunci PIN yang berjalan offline via localStorage sekaligus mendukung sinkronisasi real-time lintas perangkat dengan Supabase dan Web Push.",
    highlights: [
      "10 fitur dalam 5 tab bawah (Home, Explore, Kenangan, Main, Rencana)",
      "Sinkronisasi real-time 2 HP via Supabase SSR & fallback localStorage",
      "Siap install ke layar utama HP (PWA) dengan notifikasi Web Push",
    ],
    stack: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Web Push",
      "PWA",
    ],
    screenshots: [
      {
        src: "/projects/ruangberdua.png",
        caption:
          "Tangkapan layar asli Ruang Berdua (ruang-berdua.vercel.app) — halaman autentikasi privat dengan sinkronisasi Supabase.",
      },
    ],
    demoUrl: "https://ruang-berdua.vercel.app",
    repoUrl: "https://github.com/anhrxf/ruang-berdua",
  },
  {
    id: "sahamvision",
    title: "SahamVision Pro",
    shortTitle: "SahamVision Pro",
    role: "Fullstack Web Developer · Platform Analisa Saham",
    category: "Web App",
    accent: "#059669",
    impactBadge: "Laravel · FinTech",
    desc: "Sistem analisa saham berbasis Laravel dan PHP 8.3 dengan dashboard eksekutif untuk memantau ticker IHSG, saham bluechip (BBCA, BBRI, BMRI, TLKM), hingga saham teknologi Amerika Serikat.",
    highlights: [
      "Dashboard eksekutif pemantauan IHSG & saham bluechip",
      "Arsitektur Laravel 13, Blade, Vite & PHPUnit",
      "Dukungan pengembangan lokal cepat & dokumentasi proyek lengkap",
    ],
    stack: ["Laravel 13", "PHP 8.3", "Blade", "Vite", "PHPUnit"],
    screenshots: [
      {
        src: "/projects/sahamvision.jpg",
        caption:
          "Mockup konsep SahamVision Pro — dashboard eksekutif IHSG, LQ45, dan watchlist saham bluechip berbasis Laravel.",
      },
    ],
    repoUrl: "https://github.com/anhrxf/Project_SahamVision",
  },
  {
    id: "sibanjir",
    title: "SiBanjir Palembang",
    shortTitle: "SiBanjir",
    role: "Proyek kelompok · Mata kuliah Rekayasa Perangkat Lunak",
    category: "Backend & QA",
    accent: "#1D4ED8",
    impactBadge: "59 Test Case",
    desc: "Platform pelaporan dan pemantauan banjir untuk BPBD Kota Palembang berbasis peta interaktif (Leaflet), rute aman, backend Express + Prisma ORM, serta dokumentasi pengujian menyeluruh.",
    highlights: [
      "59 test case terdokumentasi & 4 skenario end-to-end (Jest)",
      "Peta interaktif banjir, map picker laporan & navigasi rute aman",
      "REST API Express + TypeScript + Prisma ORM + JWT auth",
    ],
    stack: [
      "Next.js 15",
      "Leaflet",
      "Express",
      "TypeScript",
      "Prisma ORM",
      "JWT",
      "Jest",
      "Node.js",
    ],
    screenshots: [
      {
        src: "/projects/sibanjir.jpg",
        caption:
          "Mockup konsep SiBanjir Palembang — peta pemantauan banjir Sungai Musi, rute evakuasi aman, dan feed laporan insiden.",
      },
    ],
    repoUrl: "https://github.com/anhrxf/Project_SIBanjir_fe",
  },
  {
    id: "sipp",
    title: "SIPP — Sistem Informasi Pemesanan Pulang Pergi",
    shortTitle: "SIPP Travel",
    role: "Ketua tim & Backend Developer · Proyek Akhir PAW II",
    category: "Web App",
    accent: "#4F46E5",
    impactBadge: "QR E-Tiket",
    desc: "Aplikasi web pemesanan tiket travel antarkota tanpa konfirmasi manual. Mencakup pemilihan kursi, simulasi pembayaran, e-tiket QR Code, validasi driver, daftar tunggu otomatis, hingga dasbor admin.",
    highlights: [
      "E-tiket & validasi QR Code",
      "Pemilihan kursi & auto waitlist",
      "Dasbor admin & status driver",
    ],
    stack: [
      "Laravel 13",
      "PHP 8.3",
      "MongoDB",
      "Blade",
      "Tailwind CSS",
      "Alpine.js",
      "QR Code",
    ],
    repoUrl: "https://github.com/anhrxf/Project_SIPP",
  },
  {
    id: "sapakampus",
    title: "SapaKampus",
    shortTitle: "SapaKampus",
    role: "Proyek aplikasi web",
    category: "UI & Frontend",
    accent: "#06B6D4",
    impactBadge: "Live · Lokal",
    desc: "Aplikasi web untuk membantu mahasiswa berlatih menyusun pesan yang sopan kepada dosen, dilengkapi analisis struktur lokal, simulasi balasan 4 persona dosen fiktif, template akademik, dan panduan etika.",
    highlights: [
      "Analisis pesan lokal (tidak dikirim ke server luar)",
      "Simulasi balasan dari 4 persona dosen fiktif",
      "Template pesan akademik & panduan etika komunikasi",
    ],
    stack: ["React", "TypeScript", "Vite"],
    screenshots: [
      {
        src: "/projects/sapakampus.png",
        caption:
          "Tangkapan layar asli SapaKampus (project-sapa-kampus.vercel.app) — ruang simulasi penyusunan pesan sopan & analisis lokal.",
      },
    ],
    demoUrl: "https://project-sapa-kampus.vercel.app",
    repoUrl: "https://github.com/anhrxf/Project_SapaKampus",
  },
  {
    id: "jelajahpasar",
    title: "Jelajah Pasar Tradisional",
    shortTitle: "Jelajah Pasar",
    role: "Proyek aplikasi mobile · Flutter",
    category: "Mobile",
    accent: "#D97706",
    impactBadge: "Flutter Multi-OS",
    desc: "Aplikasi mobile lintas platform berbasis Flutter dan Dart untuk eksplorasi pasar tradisional, disusun dengan state management Provider, penyimpanan lokal, caching gambar, dan pemilih foto perangkat.",
    highlights: [
      "State management terstruktur menggunakan Provider",
      "Penyimpanan preferensi lokal & cached network image",
      "Integrasi image picker & struktur multi-platform Flutter",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Provider",
      "Shared Preferences",
      "Cached Network Image",
      "Image Picker",
    ],
    repoUrl: "https://github.com/anhrxf/Jelajah-Pasar-Tradisional",
  },
  {
    id: "katalogstreaming",
    title: "Katalog Streaming — Frontend",
    shortTitle: "Katalog Streaming",
    role: "Proyek frontend web · React + Vite",
    category: "UI & Frontend",
    accent: "#6366F1",
    impactBadge: "Live · SPA",
    desc: "Antarmuka web SPA (Single Page Application) untuk konsumsi API Katalog Streaming, dibangun dengan React, Vite, navigasi React Router, dan integrasi HTTP menggunakan Axios.",
    highlights: [
      "Arsitektur SPA responsif dengan React Router",
      "Koneksi proxy /api & konsumsi data via Axios",
      "Sudah ter-deploy live di Vercel",
    ],
    stack: ["React", "Vite", "Axios", "React Router", "JavaScript", "CSS"],
    screenshots: [
      {
        src: "/projects/katalogstreaming.png",
        caption:
          "Tangkapan layar asli Katalog Streaming (2428240158-frontend.vercel.app) — beranda SPA React + Vite + React Router.",
      },
    ],
    demoUrl: "https://2428240158-frontend.vercel.app",
    repoUrl: "https://github.com/anhrxf/2428240158-frontend",
  },
  {
    id: "kapalwisata",
    title: "REST API Kapal Wisata Sungai",
    shortTitle: "API Kapal Wisata",
    role: "Backend Developer · Proyek UTS PAW II (Topik 35)",
    category: "Backend & QA",
    accent: "#0891B2",
    impactBadge: "Express 5 · API",
    desc: "Layanan REST API Express 5 dan MongoDB untuk mengelola data operasional kapal wisata sungai dan dermaga, lengkap dengan seeding data awal, proteksi x-api-key, JWT, dan skrip pengujian Node.",
    highlights: [
      "Model relasional Kapal (/kapal) & Dermaga (/dermaga)",
      "Proteksi endpoint tulis dengan header x-api-key, JWT & bcrypt",
      "Dilengkapi seeding data & Node built-in test runner",
    ],
    stack: ["Express 5", "MongoDB", "Mongoose", "JWT", "bcrypt", "Node Test"],
    repoUrl: "https://github.com/anhrxf/UTS-PAW2-2428240158",
  },
]

export const intentShortcuts: IntentShortcut[] = [
  {
    id: "webapp",
    label: "Web & Fullstack",
    sub: "SWMS, RapiLaporan, XAU & +2",
    filter: "Web App",
    accent: "#4F46E5",
  },
  {
    id: "ui",
    label: "UI & Frontend",
    sub: "SapaKampus & Streaming UI",
    filter: "UI & Frontend",
    accent: "#06B6D4",
  },
  {
    id: "qa",
    label: "Backend & QA",
    sub: "SiBanjir & REST API",
    filter: "Backend & QA",
    accent: "#2563EB",
  },
  {
    id: "mobile",
    label: "Mobile & PWA",
    sub: "Ruang Berdua & Flutter",
    filter: "Mobile",
    accent: "#D97706",
  },
]

export const skills: SkillGroup[] = [
  {
    name: "Designer",
    subtitle: "UI & Interaction",
    desc: "Merancang antarmuka dan alur pengguna agar mudah dipahami: dari wireframe, prototype, sampai sistem visual yang konsisten.",
    outputFocus: "Wireframe, Prototype & Design System",
    items: ["UI Design", "Wireframing", "Prototyping", "Design System", "Figma", "Canva"],
    accent: "#3B82F6",
  },
  {
    name: "Frontend & Web",
    subtitle: "React · Next.js · Motion",
    desc: "Membangun antarmuka web responsif dan interaktif dengan animasi halus, peta interaktif, visualisasi data, dan komponen aksesibel.",
    outputFocus: "Web App Responsif & Interaktif",
    items: [
      "HTML & CSS",
      "JavaScript & TypeScript",
      "React & Next.js",
      "Tailwind CSS",
      "Vite & React Router",
      "Axios",
      "Framer Motion",
      "shadcn/ui",
      "Leaflet",
      "Recharts",
    ],
    accent: "#06B6D4",
  },
  {
    name: "Backend & Database",
    subtitle: "REST API · Auth · ORM",
    desc: "Merancang layanan backend, autentikasi berbasis role/token, manajemen berkas, serta skema basis data relasional maupun NoSQL.",
    outputFocus: "REST API, Auth & Arsitektur Data",
    items: [
      "Laravel 11/13",
      "PHP 8.3",
      "Node.js",
      "Express.js",
      "Python Flask",
      "Prisma ORM",
      "Supabase (SSR & Realtime)",
      "MongoDB & Mongoose",
      "MySQL & SQLite",
      "JWT & Sanctum",
      "Multer & AWS S3",
    ],
    accent: "#4F46E5",
  },
  {
    name: "Mobile & PWA",
    subtitle: "Flutter · PWA · Web Push",
    desc: "Mengembangkan aplikasi mobile lintas platform dengan Flutter serta Progressive Web App real-time yang bisa dipasang langsung di perangkat.",
    outputFocus: "Aplikasi Flutter & PWA Real-Time",
    items: [
      "Flutter",
      "Dart",
      "Provider",
      "Shared Preferences",
      "Cached Network Image",
      "Image Picker",
      "PWA",
      "Web Push",
    ],
    accent: "#38BDF8",
  },
  {
    name: "AI, ML, Algo & Dokumen",
    subtitle: "Python · MQL5 · OOXML",
    desc: "Mengintegrasikan model computer vision, layanan LLM, otomasi trading MetaTrader 5 (akun demo), serta pengolahan otomatis dokumen akademik.",
    outputFocus: "ML, Algo MT5, AI & Mesin .docx",
    items: [
      "Python 3.12",
      "PyTorch (MobileNetV3)",
      "Computer Vision API",
      "Gemini API",
      "MQL5 / MetaTrader 5",
      "OOXML / .docx (JSZip)",
      "docx-preview",
      "jsPDF",
    ],
    accent: "#818CF8",
  },
  {
    name: "Testing, DevOps & Workflow",
    subtitle: "QA · Deploy · Dokumentasi",
    desc: "Menjaga kualitas aplikasi lewat pengujian otomatis, regression test, kontainerisasi, deployment cloud, dan dokumentasi teknis yang rapi.",
    outputFocus: "Test Suite, Deployment & Proposal",
    items: [
      "Jest",
      "PHPUnit",
      "Node Test Runner",
      "Regression Testing",
      "Docker",
      "Vercel",
      "Git & GitHub",
      "Microsoft Word",
    ],
    accent: "#10B981",
  },
]

export const processSteps: ProcessStep[] = [
  {
    id: "riset",
    step: "01",
    title: "Memahami Masalah & Alur",
    shortLabel: "Riset & Alur",
    desc: "Memetakan kebutuhan pengguna, aktor sistem, serta skenario utama sebelum mulai menggambar antarmuka atau menulis kode.",
    deliverables: ["Pemetaan kebutuhan", "Daftar fitur prioritas", "User flow dasar"],
    tools: ["MS Word", "Figma"],
  },
  {
    id: "desain",
    step: "02",
    title: "Wireframe & Antarmuka",
    shortLabel: "UI Design",
    desc: "Menyusun tata letak bersih, hierarki tipografi, kontras warna, serta komponen yang konsisten agar antarmuka mudah digunakan.",
    deliverables: ["Wireframe & mockup", "Prototype interaktif", "Komponen visual"],
    tools: ["Figma", "Canva"],
  },
  {
    id: "dev",
    step: "03",
    title: "Implementasi & Integrasi",
    shortLabel: "Build App",
    desc: "Mewujudkan desain ke web atau aplikasi mobile yang responsif, modular, serta terhubung dengan REST API, database, maupun layanan AI/ML.",
    deliverables: ["Web / mobile responsif", "REST API & skema DB", "Integrasi AI & storage"],
    tools: ["Next.js", "Laravel", "Express", "Flutter", "Python"],
  },
  {
    id: "uji",
    step: "04",
    title: "Pengujian & Deployment",
    shortLabel: "QA & Deploy",
    desc: "Menjalankan pengujian otomatis, audit responsif lintas layar, kontainerisasi, hingga deployment ke cloud agar siap digunakan.",
    deliverables: ["Test case & unit test", "Regression check", "Build & deploy produksi"],
    tools: ["Jest", "PHPUnit", "Docker", "Vercel"],
  },
]

export const primaryRoleTags = [
  "UI Design",
  "Frontend Web",
  "Fullstack Developer",
  "Backend & REST API",
  "Mobile (Flutter)",
  "AI & ML Integration",
  "QA & Testing",
]

export const softSkills = [
  "Kolaborasi Tim",
  "Kepemimpinan Proyek",
  "Komunikasi Teknis",
  "Problem Solving",
  "Dokumentasi Terstruktur",
]

export const softwareTools: SoftwareTool[] = [
  { key: "figma", name: "Figma", group: "UI Design", color: "#38BDF8" },
  { key: "canva", name: "Canva", group: "Visual", color: "#2DD4BF" },
  { key: "shadcn", name: "shadcn/ui", group: "UI System", color: "#E2E8F0" },
  { key: "framer", name: "Framer Motion", group: "Motion", color: "#F472B6" },
  { key: "react", name: "React", group: "Frontend", color: "#61DAFB" },
  { key: "nextjs", name: "Next.js", group: "Framework", color: "#E2E8F0" },
  { key: "typescript", name: "TypeScript", group: "Language", color: "#3B82F6" },
  { key: "tailwind", name: "Tailwind CSS", group: "Styling", color: "#22D3EE" },
  { key: "vite", name: "Vite", group: "Build Tool", color: "#A78BFA" },
  { key: "reactrouter", name: "React Router", group: "Frontend", color: "#F87171" },
  { key: "axios", name: "Axios", group: "HTTP Client", color: "#818CF8" },
  { key: "leaflet", name: "Leaflet", group: "Maps", color: "#4ADE80" },
  { key: "recharts", name: "Recharts", group: "Data Viz", color: "#38BDF8" },
  { key: "flutter", name: "Flutter", group: "Mobile", color: "#38BDF8" },
  { key: "dart", name: "Dart", group: "Mobile", color: "#0EA5E9" },
  { key: "pwa", name: "PWA & Web Push", group: "Mobile", color: "#A78BFA" },
  { key: "laravel", name: "Laravel 11/13", group: "Backend", color: "#F87171" },
  { key: "php", name: "PHP 8.3", group: "Backend", color: "#818CF8" },
  { key: "nodejs", name: "Node.js", group: "Runtime", color: "#4ADE80" },
  { key: "express", name: "Express.js", group: "Backend", color: "#CBD5E1" },
  { key: "flask", name: "Flask", group: "Backend", color: "#E2E8F0" },
  { key: "prisma", name: "Prisma ORM", group: "Database", color: "#2DD4BF" },
  { key: "supabase", name: "Supabase", group: "Database", color: "#3ECF8E" },
  { key: "mongodb", name: "MongoDB", group: "Database", color: "#34D399" },
  { key: "mysql", name: "MySQL", group: "Database", color: "#60A5FA" },
  { key: "sqlite", name: "SQLite", group: "Database", color: "#93C5FD" },
  { key: "jwt", name: "JWT & Sanctum", group: "Auth", color: "#FBBF24" },
  { key: "s3", name: "AWS S3", group: "Storage", color: "#FB923C" },
  { key: "python", name: "Python 3.12", group: "AI & ML", color: "#FACC15" },
  { key: "pytorch", name: "PyTorch", group: "AI & ML", color: "#F97316" },
  { key: "gemini", name: "Gemini API", group: "AI & ML", color: "#60A5FA" },
  { key: "mql5", name: "MQL5 / MT5", group: "Algo & Quant", color: "#F59E0B" },
  { key: "jest", name: "Jest", group: "Testing", color: "#FB7185" },
  { key: "phpunit", name: "PHPUnit", group: "Testing", color: "#818CF8" },
  { key: "docker", name: "Docker", group: "DevOps", color: "#38BDF8" },
  { key: "vercel", name: "Vercel", group: "Deploy", color: "#F1F5F9" },
  { key: "git", name: "Git & GitHub", group: "VCS", color: "#F87171" },
  { key: "ooxml", name: "OOXML / .docx", group: "Docs", color: "#60A5FA" },
  { key: "jspdf", name: "jsPDF", group: "Docs", color: "#FB7185" },
  { key: "word", name: "MS Word", group: "Docs", color: "#60A5FA" },
]

export const journeyMilestones: JourneyItem[] = [
  {
    chapter: "CH-01",
    tag: "SMK · 2021–2024",
    title: "SMKN 2 Palembang — Jurusan DPIB",
    context: "Desain Pemodelan & Informasi Bangunan",
    summary:
      "Berawal dari dunia gambar teknik, tata ruang, dan pemodelan bangunan. Di sinilah kepekaan pada grid, proporsi visual, dan ketelitian detail terbentuk sebelum beralih ke software.",
    metrics: [
      { label: "Sekolah", value: "SMKN 2 PLG" },
      { label: "Periode", value: "2021–2024" },
    ],
    details: [
      "Belajar membaca dan menyusun gambar kerja yang rapi, terstruktur, dan mudah dipahami orang lain.",
      "Pola pikir struktural dari desain bangunan menjadi bekal utama saat merancang wireframe dan layout UI digital.",
    ],
  },
  {
    chapter: "CH-02",
    tag: "PKL SMK",
    title: "Praktik Kerja Lapangan — PT Malta Satya Utama",
    context: "Pengalaman Industri Pertama",
    summary:
      "Menjalani PKL di lingkungan kerja nyata saat masa SMK — melatih disiplin waktu, komunikasi lintas tim, dan tanggung jawab terhadap deadline pekerjaan.",
    metrics: [
      { label: "Peran", value: "Peserta PKL" },
      { label: "Kota", value: "Palembang" },
    ],
    details: [
      "Pengalaman pertama beradaptasi dengan standar kerja profesional dan koordinasi harian bersama mentor lapangan.",
      "Membentuk kebiasaan mendokumentasikan pekerjaan dengan rapi sebelum diserahkan.",
    ],
  },
  {
    chapter: "CH-03",
    tag: "Kuliah · Aktif",
    title: "S1 Sistem Informasi — UMDP",
    context: "Angkatan 2024 · Semester 5",
    summary:
      "Universitas Multi Data Palembang. Mendalami analisis sistem, UI/UX design, rekayasa perangkat lunak, pemrograman web fullstack, dan pengujian kualitas aplikasi.",
    metrics: [
      { label: "Semester", value: "Semester 5" },
      { label: "Angkatan", value: "2024" },
    ],
    details: [
      "Aktif menjadi ketua tim & backend developer pada proyek mata kuliah seperti SiBanjir Palembang (59 test case) dan SIPP Travel (e-tiket QR Code).",
      "Menggabungkan kepekaan desain dari DPIB dengan arsitektur web dan basis data.",
    ],
  },
  {
    chapter: "CH-04",
    tag: "Worker · Aktif",
    title: "Worker / Joki Project — Bilcode Technology",
    context: "Freelance · Project Contributor",
    summary:
      "Menangani pengerjaan berbagai proyek web, REST API, dan sistem custom di Bilcode Technology — mulai dari perancangan antarmuka hingga kode siap pakai dan lolos pengujian.",
    metrics: [
      { label: "Peran", value: "Worker / Dev" },
      { label: "Status", value: "Aktif" },
    ],
    details: [
      "Menyelesaikan proyek fullstack sesuai brief dan deadline ketat dari klien maupun tim (termasuk technical coding test SWMS: 49 PHPUnit pass).",
      "Terbiasa menerjemahkan kebutuhan yang masih abstrak menjadi fitur yang berfungsi stabil dan rapi.",
    ],
  },
  {
    chapter: "CH-05",
    tag: "Magang · KP",
    title: "Fullstack Web Developer — CV Garuda Sriwijaya Cutting",
    context: "Kerja Praktik · Sep – Nov 2026 · Palembang",
    summary:
      "Menjalani Kerja Praktik sebagai Fullstack Web Developer di Palembang — terlibat langsung dalam pengembangan dan integrasi aplikasi web untuk kebutuhan operasional perusahaan.",
    metrics: [
      { label: "Periode", value: "Sep–Nov 2026" },
      { label: "Posisi", value: "Fullstack KP" },
    ],
    details: [
      "Mengembangkan fitur frontend dan backend secara menyeluruh sesuai kebutuhan alur kerja bisnis CV Garuda Sriwijaya Cutting.",
      "Berkolaborasi langsung untuk memastikan antarmuka nyaman dipakai dan fitur berjalan stabil di lingkungan nyata.",
    ],
  },
  {
    chapter: "CH-06",
    tag: "Karya Live",
    title: "Eksplorasi Mandiri: AI, FinTech & Arcade",
    context: "RapiLaporan · XAU Terminal · Ruang Berdua",
    summary:
      "Di luar kuliah, magang, dan Bilcode, aktif merilis proyek live sendiri — mulai dari audit dokumen berbasis Gemini AI, web terminal trading MT5, PWA privat, hingga mini game retro.",
    metrics: [
      { label: "Proyek", value: "11 Karya" },
      { label: "Live Web", value: "4+ App" },
    ],
    details: [
      "RapiLaporan (OOXML + Gemini AI), XAU Terminal (bridge MT5 demo), Ruang Berdua (PWA Supabase), dan SahamVision Pro.",
      "Juga meracik mini game retro Pixel Bug Runner (/arcade) dengan leaderboard Supabase.",
    ],
  },
]

export const marqueeRoles = [
  "DPIB → SISTEM INFORMASI",
  "UMDP SEMESTER 5",
  "BILCODE TECHNOLOGY",
  "CV GARUDA SRIWIJAYA CUTTING",
  "PALEMBANG · ID",
  "PT MALTA SATYA UTAMA",
  "TRADING & AI LAB",
  "PIXEL BUG RUNNER",
]

export const allTechItems = softwareTools.map((t) => t.name)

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
  heroAvatar: string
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
  heroAvatar: "/hero-avatar.jpg",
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
  | "laravel"
  | "php"
  | "nodejs"
  | "express"
  | "prisma"
  | "mongodb"
  | "mysql"
  | "sqlite"
  | "jwt"
  | "s3"
  | "python"
  | "pytorch"
  | "gemini"
  | "jest"
  | "phpunit"
  | "docker"
  | "vercel"
  | "git"
  | "ooxml"
  | "jspdf"
  | "cpp"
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
    demoUrl: "https://ceklaporan.vercel.app",
    repoUrl: "https://github.com/anhrxf/docx-format-checker",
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
    sub: "SWMS, RapiLaporan & SIPP",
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
    label: "Mobile App",
    sub: "Flutter & Dart",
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
      "Prisma ORM",
      "MongoDB & Mongoose",
      "MySQL & SQLite",
      "JWT & Sanctum",
      "Multer & AWS S3",
    ],
    accent: "#4F46E5",
  },
  {
    name: "Mobile Development",
    subtitle: "Flutter · Cross-Platform",
    desc: "Mengembangkan aplikasi mobile lintas platform dengan state management terstruktur, penyimpanan lokal, caching gambar, dan kamera.",
    outputFocus: "Aplikasi Flutter Multi-Platform",
    items: [
      "Flutter",
      "Dart",
      "Provider",
      "Shared Preferences",
      "Cached Network Image",
      "Image Picker",
    ],
    accent: "#38BDF8",
  },
  {
    name: "AI, ML & Dokumen",
    subtitle: "Python · Vision · OOXML",
    desc: "Mengintegrasikan model computer vision, layanan LLM untuk audit dan asisten cerdas, serta pengolahan otomatis dokumen akademik.",
    outputFocus: "ML Microservice, AI & Mesin .docx",
    items: [
      "Python 3.12",
      "PyTorch (MobileNetV3)",
      "Computer Vision API",
      "Gemini API",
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
      "C++",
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
    shortLabel: "Build Web",
    desc: "Mewujudkan desain ke kode yang rapi, responsif di mobile maupun desktop, serta terhubung dengan logika backend bila diperlukan.",
    deliverables: ["UI responsif", "Arsitektur modular", "Integrasi backend/DB"],
    tools: ["React", "Next.js", "TypeScript", "Laravel 13"],
  },
  {
    id: "uji",
    step: "04",
    title: "Pengujian & Penyempurnaan",
    shortLabel: "QA & Polish",
    desc: "Menjalankan skenario uji fungsional, mengecek detail tampilan di berbagai ukuran layar, dan merapikan interaksi hingga nyaman dipakai.",
    deliverables: ["Test case & E2E", "Unit test report", "Audit responsif & UX"],
    tools: ["Jest", "Node.js", "DevTools"],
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
  { key: "laravel", name: "Laravel 11/13", group: "Backend", color: "#F87171" },
  { key: "php", name: "PHP 8.3", group: "Backend", color: "#818CF8" },
  { key: "nodejs", name: "Node.js", group: "Runtime", color: "#4ADE80" },
  { key: "express", name: "Express.js", group: "Backend", color: "#CBD5E1" },
  { key: "prisma", name: "Prisma ORM", group: "Database", color: "#2DD4BF" },
  { key: "mongodb", name: "MongoDB", group: "Database", color: "#34D399" },
  { key: "mysql", name: "MySQL", group: "Database", color: "#60A5FA" },
  { key: "sqlite", name: "SQLite", group: "Database", color: "#93C5FD" },
  { key: "jwt", name: "JWT & Sanctum", group: "Auth", color: "#FBBF24" },
  { key: "s3", name: "AWS S3", group: "Storage", color: "#FB923C" },
  { key: "python", name: "Python 3.12", group: "AI & ML", color: "#FACC15" },
  { key: "pytorch", name: "PyTorch", group: "AI & ML", color: "#F97316" },
  { key: "gemini", name: "Gemini API", group: "AI & ML", color: "#60A5FA" },
  { key: "jest", name: "Jest", group: "Testing", color: "#FB7185" },
  { key: "phpunit", name: "PHPUnit", group: "Testing", color: "#818CF8" },
  { key: "docker", name: "Docker", group: "DevOps", color: "#38BDF8" },
  { key: "vercel", name: "Vercel", group: "Deploy", color: "#F1F5F9" },
  { key: "git", name: "Git & GitHub", group: "VCS", color: "#F87171" },
  { key: "ooxml", name: "OOXML / .docx", group: "Docs", color: "#60A5FA" },
  { key: "jspdf", name: "jsPDF", group: "Docs", color: "#FB7185" },
  { key: "cpp", name: "C++", group: "Language", color: "#60A5FA" },
  { key: "word", name: "MS Word", group: "Docs", color: "#60A5FA" },
]

export const journeyMilestones: JourneyItem[] = [
  {
    chapter: "CH-01",
    tag: "Studi",
    title: "Mahasiswa Sistem Informasi",
    context: "Fokus UI Design & Web Development",
    summary:
      "Mempelajari pertemuan antara analisis sistem, perancangan antarmuka berbasis pengguna, dan rekayasa aplikasi web.",
    metrics: [
      { label: "Bidang", value: "SI" },
      { label: "Fokus", value: "UI × Web" },
    ],
    details: [
      "Merangkai kebutuhan pengguna menjadi wireframe, alur interaksi, dan design system konsisten.",
      "Menerjemahkan rancangan menjadi halaman web responsif dengan HTML, CSS, TypeScript, dan React.",
    ],
  },
  {
    chapter: "CH-02",
    tag: "RPL",
    title: "Pengujian & Kualitas — SiBanjir",
    context: "Proyek kelompok BPBD Kota Palembang",
    summary:
      "Menyusun test plan 59 test case, 4 skenario end-to-end, dan laporan unit test berbasis Node.js & Jest.",
    metrics: [
      { label: "Test Case", value: "59" },
      { label: "E2E Flow", value: "4" },
    ],
    details: [
      "Memusatkan alur pelaporan banjir warga agar lebih mudah diterima dan ditindaklanjuti.",
      "Mendokumentasikan kasus uji fungsional, skenario end-to-end, serta laporan unit test dengan Jest.",
    ],
  },
  {
    chapter: "CH-03",
    tag: "PAW II",
    title: "Ketua Tim & Backend — SIPP",
    context: "Proyek Akhir Pengembangan Aplikasi Web II",
    summary:
      "Memimpin tim dalam merancang arsitektur pemesanan tiket travel antarkota dengan Laravel 13, MongoDB, dan e-tiket QR Code.",
    metrics: [
      { label: "Peran", value: "Lead + BE" },
      { label: "Stack", value: "Laravel 13" },
    ],
    details: [
      "Merancang fitur pemilihan kursi, simulasi pembayaran, dan penerbitan e-tiket QR Code.",
      "Menambahkan validasi tiket & status perjalanan driver, daftar tunggu otomatis, serta dasbor admin.",
    ],
  },
  {
    chapter: "CH-04",
    tag: "Web App",
    title: "Eksplorasi Frontend — SapaKampus",
    context: "React · TypeScript · Vite",
    summary:
      "Membangun alat bantu komunikasi mahasiswa–dosen dengan analisis struktur lokal, template, dan panduan etika.",
    metrics: [
      { label: "Engine", value: "Lokal" },
      { label: "Stack", value: "React + TS" },
    ],
    details: [
      "Analisis struktur pesan berbasis aturan lokal tanpa mengirim teks pengguna ke server eksternal.",
      "Dilengkapi saran diksi sopan, template berbagai keperluan akademik, dan panduan etika komunikasi.",
    ],
  },
]

export const marqueeRoles = [
  "UI/UX DESIGN",
  "WEB DEVELOPMENT",
  "FLUTTER & DART",
  "LARAVEL & EXPRESS",
  "NEXT.JS & REACT",
  "AI & PYTORCH",
  "DOCKER & VERCEL",
  "TESTING & QA",
  "SISTEM INFORMASI",
]

export const allTechItems = softwareTools.map((t) => t.name)

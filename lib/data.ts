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

export type ProjectCategory = "Web App" | "Backend & QA" | "UI & Frontend"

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
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "laravel"
  | "php"
  | "mongodb"
  | "nodejs"
  | "jest"
  | "vite"
  | "canva"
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

// Semua data proyek bersumber dari informasi asli milik Anhar.
export const projects: Project[] = [
  {
    id: "sibanjir",
    title: "SiBanjir",
    shortTitle: "SiBanjir",
    role: "Proyek kelompok · Mata kuliah Rekayasa Perangkat Lunak",
    category: "Backend & QA",
    accent: "#2563EB",
    impactBadge: "59 Test Case",
    desc: "Sistem pelaporan banjir untuk BPBD Kota Palembang agar laporan warga masuk ke satu platform terpusat dan mudah ditindaklanjuti. Dilengkapi dokumentasi pengujian menyeluruh.",
    highlights: ["59 test case terdokumentasi", "4 skenario end-to-end", "Unit test report dengan Jest"],
    stack: ["Node.js", "Jest", "Test Plan", "Unit Test"],
  },
  {
    id: "sipp",
    title: "SIPP — Sistem Informasi Pemesanan Pulang Pergi",
    shortTitle: "SIPP Travel",
    role: "Ketua tim & Backend Developer · Proyek Akhir PAW II",
    category: "Web App",
    accent: "#4F46E5",
    impactBadge: "QR E-Tiket",
    desc: "Proposal aplikasi web pemesanan tiket travel antarkota tanpa konfirmasi manual. Mencakup pemilihan kursi, simulasi pembayaran, e-tiket QR Code, validasi driver, daftar tunggu otomatis, hingga dasbor admin.",
    highlights: ["E-tiket & validasi QR Code", "Pemilihan kursi & auto waitlist", "Dasbor admin & status driver"],
    stack: ["Laravel 13", "PHP 8.3", "MongoDB", "Blade", "Tailwind CSS", "Alpine.js", "QR Code"],
  },
  {
    id: "sapakampus",
    title: "SapaKampus",
    shortTitle: "SapaKampus",
    role: "Proyek aplikasi web",
    category: "UI & Frontend",
    accent: "#06B6D4",
    impactBadge: "Analisis Lokal",
    desc: "Aplikasi web untuk membantu mahasiswa berlatih menyusun pesan yang sopan kepada dosen, dilengkapi analisis struktur pesan lokal, saran diksi, template akademik, dan panduan etika komunikasi.",
    highlights: ["Analisis pesan berbasis aturan lokal", "Saran diksi & template akademik", "Panduan etika komunikasi dosen"],
    stack: ["React", "TypeScript", "Vite"],
  },
]

export const intentShortcuts: IntentShortcut[] = [
  {
    id: "ui",
    label: "UI & Frontend",
    sub: "Antarmuka & interaksi web",
    filter: "UI & Frontend",
    accent: "#06B6D4",
  },
  {
    id: "webapp",
    label: "Web & Fullstack",
    sub: "Sistem informasi & backend",
    filter: "Web App",
    accent: "#4F46E5",
  },
  {
    id: "qa",
    label: "Backend & QA",
    sub: "Test plan & unit testing",
    filter: "Backend & QA",
    accent: "#2563EB",
  },
  {
    id: "all",
    label: "Lihat Semua",
    sub: "Jelajahi seluruh karya",
    filter: "Semua",
    accent: "#0EA5E9",
  },
]

export const skills: SkillGroup[] = [
  {
    name: "Designer",
    subtitle: "UI & Interaction",
    desc: "Merancang antarmuka dan alur pengguna agar mudah dipahami: dari wireframe, prototype, sampai sistem visual yang konsisten.",
    outputFocus: "Wireframe, Prototype & Design System",
    items: ["UI Design", "Wireframing", "Prototyping", "Design System", "Figma"],
    accent: "#3B82F6",
  },
  {
    name: "Web Developer",
    subtitle: "Frontend & Fullstack",
    desc: "Membangun website responsif dari desain sampai berjalan mulus di browser, dengan kode yang rapi, terstruktur, dan mudah dirawat.",
    outputFocus: "Antarmuka Responsif & Web App",
    items: ["HTML & CSS", "JavaScript & TypeScript", "React & Next.js", "Tailwind CSS"],
    accent: "#4F46E5",
  },
  {
    name: "Tools & Produktivitas",
    subtitle: "Workflow & Docs",
    desc: "Terbiasa menggunakan tools dokumen dan visual untuk menyusun proposal teknis, test plan, presentasi, dan aset komunikasi proyek.",
    outputFocus: "Proposal, Test Plan & Materi Visual",
    items: ["Microsoft Word", "Canva", "Dokumentasi QA", "Presentasi Visual"],
    accent: "#06B6D4",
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
  "Wireframing",
  "Prototyping",
  "Web Development",
  "Backend Developer",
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
  { key: "react", name: "React", group: "Frontend", color: "#61DAFB" },
  { key: "nextjs", name: "Next.js", group: "Framework", color: "#E2E8F0" },
  { key: "typescript", name: "TypeScript", group: "Language", color: "#3B82F6" },
  { key: "tailwind", name: "Tailwind CSS", group: "Styling", color: "#22D3EE" },
  { key: "vite", name: "Vite", group: "Build Tool", color: "#A78BFA" },
  { key: "laravel", name: "Laravel 13", group: "Backend", color: "#F87171" },
  { key: "php", name: "PHP 8.3", group: "Backend", color: "#818CF8" },
  { key: "mongodb", name: "MongoDB", group: "Database", color: "#34D399" },
  { key: "nodejs", name: "Node.js", group: "Runtime", color: "#4ADE80" },
  { key: "jest", name: "Jest", group: "Testing", color: "#FB7185" },
  { key: "canva", name: "Canva", group: "Visual", color: "#2DD4BF" },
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
  "DESIGN SYSTEMS",
  "PROTOTYPING",
  "NEXT.JS & REACT",
  "TAILWIND CSS",
  "TESTING & QA",
  "SISTEM INFORMASI",
]

export const allTechItems = softwareTools.map((t) => t.name)

"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import type {
  JourneyItem,
  ProcessStep,
  Project,
  SkillGroup,
} from "@/lib/data"

export type Language = "id" | "en"

const LANG_STORAGE_KEY = "anhar-portfolio-lang"

type Dictionary = {
  nav: Record<"beranda" | "tentang" | "keahlian" | "proyek" | "kontak", string>
  dividers: {
    toAboutLabel: string
    toAboutSub: string
    toSkillsLabel: string
    toContactLabel: string
    toContactSub: string
    horizonDusk: string
    horizonWorks: string
    curatedWorksUnit: string
    chaptersUnit: string
    toolsUnit: string
  }
  hero: {
    welcome: string
    scrollCue: string
    viewProjects: string
    contact: string
    hoverBubble: string
  }
  intent: {
    eyebrow: string
    heading: string
    subtitle: string
  }
  about: {
    eyebrow: string
    greeting: string
    tagline: string
    availability: string
    bio1Start: string
    bio1End: string
    bio2: string
    exploreProjects: string
    copyEmail: string
    copiedEmail: string
    downloadCv: string
    flipHint: string
    backLabel: string
    backRows: [string, string][]
    summaryItems: [string, string][]
  }
  skills: {
    eyebrow: string
    title: string
    titleAccent: string
    subtitle: string
    primaryRoles: string
    activeFocus: string
    projectsCountLabel: string
    activeFocusSub: string
    approachLabel: string
    toolsEyebrow: string
    toolsSubtitle: string
    allFilter: string
    processEyebrow: string
    processTitle: string
    processAccent: string
    deliverablesLabel: string
    toolsUsedLabel: string
    stepPrefix: string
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
    tabSummary: string
    tabStack: string
    statusRole: string
    prevSlide: string
    nextSlide: string
    connectHeading: string
    unitLabel: string
    emptyTitle: string
    emptySub: string
  }
  contact: {
    eyebrow: string
    title: string
    titleAccent: string
    subtitle: string
    formTitle: string
    formSub: string
    nameLabel: string
    namePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    sendBtn: string
    sendingBtn: string
    findMe: string
    guestbookTitle: string
    guestbookLocalSub: string
    guestbookLiveSub: string
    guestbookNamePlaceholder: string
    guestbookMsgPlaceholder: string
    notesCount: string
    sendNote: string
    emptyTitle: string
    emptySub: string
    missingContact: string
    sentLive: string
    sentMailto: string
    missingGuestbook: string
  }
  footer: {
    eyebrow: string
    headingLead: string
    headingAccent: string
    subtitle: string
    emailBtn: string
    waBtn: string
  }
  caseStudy: {
    backToPortfolio: string
    role: string
    category: string
    highlights: string
    techStack: string
    screenshots: string
    liveDemo: string
    repo: string
    prevProject: string
    nextProject: string
  }
}

export const COPY: Record<Language, Dictionary> = {
  id: {
    nav: {
      beranda: "Beranda",
      tentang: "Tentang",
      keahlian: "Keahlian",
      proyek: "Proyek",
      kontak: "Kontak",
    },
    dividers: {
      toAboutLabel: "Tentang Saya",
      toAboutSub: "Profil & Pendekatan",
      toSkillsLabel: "Perjalanan & Keahlian",
      toContactLabel: "Mari Terhubung",
      toContactSub: "Kolaborasi & Buku Tamu",
      horizonDusk: "03 · Senja menuju Karya Malam",
      horizonWorks: "03 · Memasuki Karya Pilihan",
      curatedWorksUnit: "Karya Terkurasi",
      chaptersUnit: "Chapter",
      toolsUnit: "Tools",
    },
    hero: {
      welcome: "Selamat datang di",
      scrollCue: "Scroll untuk mulai",
      viewProjects: "Lihat Proyek",
      contact: "Hubungi",
      hoverBubble: "Klik untuk sapa",
    },
    intent: {
      eyebrow: "Akses Cepat",
      heading: "Sedang mencari karya di bidang apa?",
      subtitle: "Pilih kategori untuk langsung memfilter bagian proyek.",
    },
    about: {
      eyebrow: "01 / Tentang Saya",
      greeting: "Halo, saya",
      tagline: "mempertemukan desain yang rapi dengan kode yang fungsional.",
      availability: "Terbuka untuk kolaborasi & magang",
      bio1Start: "Saya mahasiswa",
      bio1End:
        "yang tertarik pada proses merancang pengalaman pengguna sejak tahap wireframe dan desain antarmuka, hingga membangunnya menjadi aplikasi web responsif serta memastikan kualitasnya melalui pengujian terstruktur.",
      bio2: "Terbiasa berkolaborasi dalam proyek tim — baik sebagai desainer, backend developer, maupun penyusun dokumentasi teknis dan test plan.",
      exploreProjects: "Jelajahi Proyek",
      copyEmail: "Salin Email",
      copiedEmail: "Email tersalin",
      downloadCv: "Unduh CV",
      flipHint: "Klik untuk balik",
      backLabel: "Profil Singkat",
      backRows: [
        ["Peran utama", "UI Design & Web Development"],
        ["Pendekatan", "User-centered & teruji"],
        ["Kolaborasi", "Terbuka untuk kolaborasi & magang"],
      ],
      summaryItems: [
        ["Nama Lengkap", "M. Fadhil Anhar"],
        ["Fokus Studi", "Sistem Informasi"],
        ["Bidang Utama", "UI Design · Web Dev · Testing"],
      ],
    },
    skills: {
      eyebrow: "02 / Perjalanan & Keahlian",
      title: "Perjalanan &",
      titleAccent: "keahlian",
      subtitle:
        "Rekam jejak dari desain antarmuka, fullstack web, aplikasi mobile Flutter, hingga integrasi AI/ML dan pengujian otomatis.",
      primaryRoles: "Peran Utama",
      activeFocus: "Fokus Aktif",
      projectsCountLabel: "Proyek",
      activeFocusSub: "Design, Fullstack, Mobile, AI & QA",
      approachLabel: "Pendekatan",
      toolsEyebrow: "Tech Stack & Tools",
      toolsSubtitle: "Filter teknologi berdasarkan bidang keahlian.",
      allFilter: "Semua",
      processEyebrow: "Alur Kerja",
      processTitle: "Cara saya",
      processAccent: "mengerjakan proyek",
      deliverablesLabel: "Output Utama",
      toolsUsedLabel: "Tools Pendukung",
      stepPrefix: "Langkah",
    },
    projects: {
      eyebrow: "03 / Karya Pilihan",
      title: "Karya &",
      titleAccent: "eksperimen",
      subtitle:
        "Proyek yang memadukan perancangan antarmuka, rekayasa web, dan pengujian terstruktur.",
      allFilter: "Semua",
      viewDetail: "Lihat Detail",
      caseStudy: "Baca Case Study",
      liveDemo: "Live Demo",
      sourceCode: "Kode Sumber",
      highlights: "Poin Utama",
      stack: "Teknologi",
      tabSummary: "Ringkasan",
      tabStack: "Tech Stack",
      statusRole: "Status & Peran",
      prevSlide: "Slide sebelumnya",
      nextSlide: "Slide berikutnya",
      connectHeading: "Terhubung & Jelajahi Lebih Lanjut",
      unitLabel: "Proyek",
      emptyTitle: "Belum ada proyek di kategori ini",
      emptySub: "Coba pilih kategori lain.",
    },
    contact: {
      eyebrow: "04 / Kontak",
      title: "Mari",
      titleAccent: "terhubung",
      subtitle:
        "Terbuka untuk diskusi, kolaborasi proyek, atau kesempatan belajar baru di bidang desain dan pengembangan web.",
      formTitle: "Kirim Pesan",
      formSub: "Terkirim otomatis ke server jika aktif, atau via aplikasi email.",
      nameLabel: "Nama Anda",
      namePlaceholder: "Contoh: Budi",
      emailLabel: "Email Anda",
      emailPlaceholder: "nama@email.com",
      messageLabel: "Pesan",
      messagePlaceholder:
        "Ceritakan ide proyek atau topik yang ingin didiskusikan...",
      sendBtn: "Kirim Pesan",
      sendingBtn: "Mengirim...",
      findMe: "Temukan Saya",
      guestbookTitle: "Buku Tamu",
      guestbookLocalSub: "Tersimpan lokal di browser ini.",
      guestbookLiveSub: "Terhubung langsung ke Supabase (live).",
      guestbookNamePlaceholder: "Nama kamu",
      guestbookMsgPlaceholder: "Tulis sapaan atau kesan singkat...",
      notesCount: "Catatan",
      sendNote: "Kirim",
      emptyTitle: "Belum ada catatan di browser ini",
      emptySub:
        "Jadilah yang pertama meninggalkan sapaan singkat atau catatan ide.",
      missingContact: "Lengkapi nama, email, dan pesan terlebih dahulu.",
      sentLive: "Pesan berhasil terkirim! Terima kasih sudah menghubungi.",
      sentMailto:
        "Membuka aplikasi email kamu dengan draf pesan yang sudah terisi.",
      missingGuestbook: "Isi nama dan pesan singkat kamu.",
    },
    footer: {
      eyebrow: "Terbuka untuk kolaborasi",
      headingLead: "LET'S",
      headingAccent: "work",
      subtitle:
        "Punya ide menarik atau ingin berdiskusi seputar UI design dan web development? Jangan ragu untuk menyapa.",
      emailBtn: "Email Saya",
      waBtn: "WhatsApp",
    },
    caseStudy: {
      backToPortfolio: "Kembali ke Portofolio",
      role: "Peran",
      category: "Kategori",
      highlights: "Poin Utama & Kontribusi",
      techStack: "Teknologi yang Digunakan",
      screenshots: "Pratinjau & Galeri",
      liveDemo: "Kunjungi Live Demo",
      repo: "Lihat Kode Sumber",
      prevProject: "Proyek Sebelumnya",
      nextProject: "Proyek Berikutnya",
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
    dividers: {
      toAboutLabel: "About Me",
      toAboutSub: "Profile & Approach",
      toSkillsLabel: "Journey & Skills",
      toContactLabel: "Let's Connect",
      toContactSub: "Collaboration & Guestbook",
      horizonDusk: "03 · Dusk into Midnight Works",
      horizonWorks: "03 · Entering Selected Works",
      curatedWorksUnit: "Curated Projects",
      chaptersUnit: "Chapters",
      toolsUnit: "Tools",
    },
    hero: {
      welcome: "Welcome to my",
      scrollCue: "Scroll to begin",
      viewProjects: "View Projects",
      contact: "Get in Touch",
      hoverBubble: "Click to say hi",
    },
    intent: {
      eyebrow: "Quick Access",
      heading: "What kind of work are you looking for?",
      subtitle: "Pick a category to jump straight to filtered projects.",
    },
    about: {
      eyebrow: "01 / About Me",
      greeting: "Hi, I'm",
      tagline: "bringing clean interface design together with reliable code.",
      availability: "Open to collaboration & internships",
      bio1Start: "I'm an",
      bio1End:
        "student passionate about crafting user experiences from wireframes and interface design through responsive web development and structured software testing.",
      bio2: "Experienced collaborating on team projects — as a designer, backend developer, and author of technical documentation and test plans.",
      exploreProjects: "Explore Projects",
      copyEmail: "Copy Email",
      copiedEmail: "Email copied",
      downloadCv: "Download CV",
      flipHint: "Click to flip",
      backLabel: "Quick Profile",
      backRows: [
        ["Primary role", "UI Design & Web Development"],
        ["Approach", "User-centered & well-tested"],
        ["Availability", "Open to collaboration & internships"],
      ],
      summaryItems: [
        ["Full Name", "M. Fadhil Anhar"],
        ["Major", "Information Systems"],
        ["Core Focus", "UI Design · Web Dev · Testing"],
      ],
    },
    skills: {
      eyebrow: "02 / Journey & Skills",
      title: "Journey &",
      titleAccent: "skills",
      subtitle:
        "A track record spanning interface design, fullstack web, Flutter mobile apps, AI/ML integration, and automated testing.",
      primaryRoles: "Primary Roles",
      activeFocus: "Active Focus",
      projectsCountLabel: "Projects",
      activeFocusSub: "Design, Fullstack, Mobile, AI & QA",
      approachLabel: "Mindset",
      toolsEyebrow: "Tech Stack & Tools",
      toolsSubtitle: "Filter tools by engineering domain.",
      allFilter: "All",
      processEyebrow: "Workflow",
      processTitle: "How I",
      processAccent: "build projects",
      deliverablesLabel: "Key Deliverables",
      toolsUsedLabel: "Supporting Tools",
      stepPrefix: "Step",
    },
    projects: {
      eyebrow: "03 / Selected Works",
      title: "Projects &",
      titleAccent: "experiments",
      subtitle:
        "Work combining thoughtful interface design, modern web engineering, and structured QA testing.",
      allFilter: "All",
      viewDetail: "View Details",
      caseStudy: "Read Case Study",
      liveDemo: "Live Demo",
      sourceCode: "Source Code",
      highlights: "Key Highlights",
      stack: "Tech Stack",
      tabSummary: "Overview",
      tabStack: "Tech Stack",
      statusRole: "Status & Role",
      prevSlide: "Previous slide",
      nextSlide: "Next slide",
      connectHeading: "Connect & Discover More",
      unitLabel: "Project",
      emptyTitle: "No projects in this category yet",
      emptySub: "Try choosing another category.",
    },
    contact: {
      eyebrow: "04 / Contact",
      title: "Let's",
      titleAccent: "connect",
      subtitle:
        "Open to discussions, project collaborations, or new learning opportunities in UI design and web development.",
      formTitle: "Send a Message",
      formSub: "Delivered to the server when configured, or via email draft.",
      nameLabel: "Your Name",
      namePlaceholder: "Example: Alex",
      emailLabel: "Your Email",
      emailPlaceholder: "name@email.com",
      messageLabel: "Message",
      messagePlaceholder:
        "Tell me about your project idea or what you'd like to discuss...",
      sendBtn: "Send Message",
      sendingBtn: "Sending...",
      findMe: "Find Me",
      guestbookTitle: "Guestbook",
      guestbookLocalSub: "Saved locally in this browser.",
      guestbookLiveSub: "Connected live to Supabase.",
      guestbookNamePlaceholder: "Your name",
      guestbookMsgPlaceholder: "Leave a quick greeting or note...",
      notesCount: "Notes",
      sendNote: "Post",
      emptyTitle: "No notes in this browser yet",
      emptySub: "Be the first to leave a quick greeting or idea.",
      missingContact: "Please fill in your name, email, and message first.",
      sentLive: "Message sent! Thank you for reaching out.",
      sentMailto: "Opening your email client with a pre-filled draft.",
      missingGuestbook: "Please enter your name and a short message.",
    },
    footer: {
      eyebrow: "Open for collaboration",
      headingLead: "LET'S",
      headingAccent: "work",
      subtitle:
        "Have an interesting idea or want to chat about UI design and web development? Feel free to say hello.",
      emailBtn: "Email Me",
      waBtn: "WhatsApp",
    },
    caseStudy: {
      backToPortfolio: "Back to Portfolio",
      role: "Role",
      category: "Category",
      highlights: "Key Highlights & Contributions",
      techStack: "Tech Stack",
      screenshots: "Preview & Gallery",
      liveDemo: "Open Live Demo",
      repo: "View Source Code",
      prevProject: "Previous Project",
      nextProject: "Next Project",
    },
  },
}

const PROJECT_EN: Record<
  string,
  Pick<Project, "role" | "desc" | "highlights">
> = {
  swms: {
    role: "Fullstack Developer · Technical Coding Test, Bilcode Technology",
    desc: "Smart waste management platform combining a Laravel admin & resident portal, Flutter mobile app, and a Python Computer Vision microservice (PyTorch MobileNetV3 Small) for automatic waste classification.",
    highlights: [
      "Role-based authentication (Admin & Resident) with Sanctum",
      "Python ML microservice (/predict) powered by PyTorch MobileNetV3",
      "Dockerized setup with 49 passing PHPUnit automated tests",
    ],
  },
  rapilaporan: {
    role: "Fullstack Web Developer · Productivity Web App",
    desc: "Next.js app that audits and deterministically fixes academic .docx formatting directly inside OOXML, complete with before/after preview, PDF export, and a Gemini AI assistant.",
    highlights: [
      "Audits margins, fonts, spacing, headings, tables & references",
      "Automated OOXML fixes with undo/redo & PDF export",
      "Gemini API integration for paraphrasing, checks & thesis prep",
    ],
  },
  xauterminal: {
    role: "Fullstack & Algo Developer · Web Terminal + MT5 EA",
    desc: "XAUUSD analysis web terminal connected to local desktop MetaTrader 5 via an MQL5 EA bridge and Python Flask server, with strategy presets and demo-only automated execution.",
    highlights: [
      "Real-time market & portfolio bridge from MT5 (XauBridge.mq5)",
      "ATR-based Scalping (M15), Day Trade (H1) & Swing (H4) presets",
      "Demo-only execution (EksekusiXau.mq5) with daily loss guard",
    ],
  },
  ruangberdua: {
    role: "Fullstack & PWA Developer · Private Web App",
    desc: "Mobile-first private PWA featuring 5 bottom tabs and PIN lock, running offline with localStorage while supporting real-time cross-device sync via Supabase and Web Push.",
    highlights: [
      "10 features across 5 bottom tabs (Home, Explore, Memories, Play, Plans)",
      "Real-time 2-device sync via Supabase SSR & localStorage fallback",
      "Installable home-screen PWA with Web Push notifications",
    ],
  },
  sahamvision: {
    role: "Fullstack Web Developer · Stock Analysis Platform",
    desc: "Laravel & PHP 8.3 equity analytics platform with an executive dashboard tracking IHSG tickers, Indonesian bluechip stocks (BBCA, BBRI, BMRI, TLKM), and US tech stocks.",
    highlights: [
      "Executive dashboard monitoring IHSG & bluechip equities",
      "Laravel 13, Blade, Vite & PHPUnit architecture",
      "Fast local dev workflow with complete project docs",
    ],
  },
  sibanjir: {
    role: "Team Project · Software Engineering Course",
    desc: "Flood reporting and monitoring platform for BPBD Palembang featuring interactive Leaflet maps, safe-route navigation, an Express + Prisma ORM backend, and comprehensive QA testing.",
    highlights: [
      "59 documented test cases & 4 end-to-end scenarios (Jest)",
      "Interactive flood map, report pin picker & safe routing",
      "Express + TypeScript + Prisma ORM + JWT REST API",
    ],
  },
  sipp: {
    role: "Team Lead & Backend Developer · PAW II Final Project",
    desc: "Intercity travel booking web app eliminating manual confirmation — covering seat selection, simulated payment, QR Code e-tickets, driver validation, auto waitlist, and admin dashboard.",
    highlights: [
      "QR Code e-tickets & instant driver validation",
      "Interactive seat selection & automatic waitlist",
      "Admin operations dashboard & driver status tracking",
    ],
  },
  sapakampus: {
    role: "Web Application Project",
    desc: "Web app helping students practice polite academic messages to lecturers with local structure analysis, reply simulations from 4 fictional lecturer personas, templates, and etiquette guides.",
    highlights: [
      "Local message analysis (never sent to external servers)",
      "Simulated replies from 4 fictional lecturer personas",
      "Ready-to-use academic templates & communication guides",
    ],
  },
  jelajahpasar: {
    role: "Mobile Application Project · Flutter",
    desc: "Cross-platform Flutter & Dart app for exploring traditional markets, architected with Provider state management, local storage, image caching, and device photo picker.",
    highlights: [
      "Structured state management using Provider",
      "Local preferences storage & cached network images",
      "Image picker integration & multi-platform Flutter layout",
    ],
  },
  katalogstreaming: {
    role: "Frontend Web Project · React + Vite",
    desc: "Responsive Single Page Application (SPA) consuming a Streaming Catalog API, built with React, Vite, React Router navigation, and Axios HTTP integration.",
    highlights: [
      "Responsive SPA architecture with React Router",
      "Proxy /api integration & data fetching via Axios",
      "Deployed live on Vercel",
    ],
  },
  kapalwisata: {
    role: "Backend Developer · PAW II Midterm Project (Topic 35)",
    desc: "Express 5 and MongoDB REST API managing river tour boat and pier operations, complete with data seeding, x-api-key & JWT write protection, and Node test scripts.",
    highlights: [
      "Relational Boat (/kapal) & Pier (/dermaga) data models",
      "Protected write endpoints with x-api-key, JWT & bcrypt",
      "Built-in data seeding & Node test runner suite",
    ],
  },
}

const JOURNEY_EN: Record<
  string,
  Pick<JourneyItem, "tag" | "title" | "summary" | "details">
> = {
  "CH-01": {
    tag: "Study",
    title: "Information Systems Student — UMDP",
    summary:
      "Building strong foundations in systems analysis, UI design, software engineering, web programming, and databases.",
    details: [
      "Translating user needs into wireframes, interaction flows, and consistent design systems.",
      "Turning visual designs into responsive web interfaces and structured backend services.",
    ],
  },
  "CH-02": {
    tag: "SE",
    title: "Flood Map & QA — SiBanjir",
    summary:
      "Built a map-based flood reporting platform (Next.js 15 & Leaflet), Express + Prisma API, plus 59 test cases & 4 E2E flows (Jest).",
    details: [
      "Public & resident dashboards featuring flood visualization, report map picker, and safe routing.",
      "TypeScript backend (Express, Prisma ORM, JWT, Multer) paired with test documentation and Jest reports.",
    ],
  },
  "CH-03": {
    tag: "PAW II",
    title: "Backend & Lead — SIPP & REST API",
    summary:
      "Led the team building a QR Code travel booking system (SIPP) and engineered a River Boat REST API protected with x-api-key & JWT.",
    details: [
      "SIPP: seat selection, payment simulation, QR e-tickets, driver validation, auto waitlist & admin dashboard.",
      "River Boat API: Boat & Pier relations, bcrypt/JWT auth, seeding, and Node Test Runner checks.",
    ],
  },
  "CH-04": {
    tag: "Frontend",
    title: "Live Web Apps — SapaKampus & Streaming UI",
    summary:
      "Shipped two frontend apps to Vercel: an academic message etiquette trainer (SapaKampus) and a React Router + Axios Streaming Catalog SPA.",
    details: [
      "SapaKampus analyzes messages locally without sending text to a server, with 4 lecturer personas & templates.",
      "Streaming Catalog built as a clean SPA using React, Vite, Axios, and React Router.",
    ],
  },
  "CH-05": {
    tag: "Mobile & PWA",
    title: "Jelajah Pasar & Ruang Berdua",
    summary:
      "Built a cross-platform Flutter mobile app and a private PWA (Ruang Berdua) with Supabase real-time sync and Web Push notifications.",
    details: [
      "Jelajah Pasar: Flutter/Dart with Provider, Shared Preferences, Cached Network Image & Image Picker.",
      "Ruang Berdua (ruang-berdua.vercel.app): Next.js 14 PWA with 5 mobile tabs, PIN lock & Supabase SSR sync.",
    ],
  },
  "CH-06": {
    tag: "AI, ML & FinTech",
    title: "SWMS, RapiLaporan, XAU & SahamVision",
    summary:
      "Integrated ML & LLMs (SWMS, RapiLaporan) and built fintech tools: MT5 web terminal bridge (XAU Terminal) and equity dashboard (SahamVision Pro).",
    details: [
      "SWMS (Bilcode Test): Laravel, Flutter, PyTorch MobileNetV3, Docker & AWS S3. RapiLaporan: OOXML .docx audit + Gemini AI.",
      "XAU Terminal (Node + Flask + MQL5/MT5 demo EA) and SahamVision Pro (Laravel 13 IHSG & bluechip dashboard).",
    ],
  },
}

const SKILL_EN: Record<
  string,
  Pick<SkillGroup, "name" | "desc" | "outputFocus">
> = {
  Designer: {
    name: "Designer",
    desc: "Designing clear, intuitive interfaces and user flows: from wireframes and prototypes to consistent visual systems.",
    outputFocus: "Wireframes, Prototypes & Design Systems",
  },
  "Frontend & Web": {
    name: "Frontend & Web",
    desc: "Building responsive, interactive web interfaces with smooth motion, interactive maps, data charts, and accessible UI.",
    outputFocus: "Responsive & Interactive Web Apps",
  },
  "Backend & Database": {
    name: "Backend & Database",
    desc: "Architecting backend APIs, role/token authentication, file storage, and relational or NoSQL database schemas.",
    outputFocus: "REST APIs, Auth & Data Architecture",
  },
  "Mobile & PWA": {
    name: "Mobile & PWA",
    desc: "Developing cross-platform Flutter apps and installable real-time Progressive Web Apps.",
    outputFocus: "Flutter Apps & Real-Time PWAs",
  },
  "AI, ML, Algo & Dokumen": {
    name: "AI, ML, Algo & Docs",
    desc: "Integrating computer vision models, LLMs, MetaTrader 5 demo automation, and deterministic document pipelines.",
    outputFocus: "ML, MT5 Algo, AI & .docx Engines",
  },
  "Testing, DevOps & Workflow": {
    name: "Testing, DevOps & Workflow",
    desc: "Ensuring software reliability with automated tests, regression checks, containerization, cloud deploys, and clean docs.",
    outputFocus: "Test Suites, Deployments & Proposals",
  },
}

const PROCESS_EN: Record<
  string,
  Pick<ProcessStep, "title" | "shortLabel" | "desc" | "deliverables">
> = {
  riset: {
    title: "Understand Problem & Flow",
    shortLabel: "Research",
    desc: "Mapping user goals, system actors, and core scenarios before drawing screens or writing code.",
    deliverables: ["Requirement mapping", "Priority feature list", "Core user flow"],
  },
  desain: {
    title: "Wireframes & Interface",
    shortLabel: "UI Design",
    desc: "Shaping clean layouts, typographic hierarchy, color contrast, and reusable components for effortless usability.",
    deliverables: ["Wireframes & mockups", "Interactive prototype", "Visual components"],
  },
  dev: {
    title: "Implementation & Integration",
    shortLabel: "Build App",
    desc: "Translating designs into modular, responsive web or mobile apps connected to REST APIs, databases, and AI/ML services.",
    deliverables: ["Responsive web / mobile", "REST API & DB schema", "AI & storage integration"],
  },
  uji: {
    title: "Testing & Deployment",
    shortLabel: "QA & Deploy",
    desc: "Running automated tests, responsive audits across devices, containerization, and cloud deployment ready for real users.",
    deliverables: ["Test cases & unit tests", "Regression checks", "Production build & deploy"],
  },
}

export const HERO_MESSAGES_EN: Record<string, string[]> = {
  wink: [
    "Just dropping by to browse? Take your time.",
    "Got a cool idea? Let's chat.",
  ],
  cool: [
    "Clean visuals matter, clean code matters too.",
    "It's usually the small details that stand out.",
  ],
  think: [
    "Hmm, what should we build next?",
    "Looking for inspiration or a collaborator?",
  ],
  excited: [
    "Awesome! Let's build something genuinely useful.",
    "If it clicks, let's ship it together.",
  ],
  surprised: [
    "Whoa — didn't expect a click there!",
    "Easy, you almost knocked the glasses off.",
  ],
}

export function getLocalizedProject(project: Project, lang: Language): Project {
  if (lang === "id") return project
  const en = PROJECT_EN[project.id]
  return en ? { ...project, ...en } : project
}

export function getLocalizedJourney(item: JourneyItem, lang: Language): JourneyItem {
  if (lang === "id") return item
  const en = JOURNEY_EN[item.chapter]
  return en ? { ...item, ...en } : item
}

export function getLocalizedSkill(skill: SkillGroup, lang: Language): SkillGroup {
  if (lang === "id") return skill
  const en = SKILL_EN[skill.name]
  return en ? { ...skill, ...en } : skill
}

export function getLocalizedProcess(step: ProcessStep, lang: Language): ProcessStep {
  if (lang === "id") return step
  const en = PROCESS_EN[step.id]
  return en ? { ...step, ...en } : step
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

// =====================================================================
//  PORTFOLIO DATA — saari editable cheezein isi file mein hain.
//  (Naam, resume, experience, skills, Android apps, projects, links)
// =====================================================================

export const personalInfo = {
  name: "Dawood Waheed",
  initials: "DW",
  title: "Android & Full Stack Developer",
  roles: ["Android Developer", "Full Stack Developer", "AI Integrator", "Business Software Engineer"],
  location: "Rawalpindi, Pakistan",
  email: "rcnc.devdawood@gmail.com",
  phone: "",

  // RESUME: PDF ko /public folder mein rakhein aur yahan uska naam likhein (case-sensitive!)
  resume: "/Cv.pdf",

  bio: "I build native Android apps, full-stack web platforms and business software — from AI-powered Play Store apps to accounting suites for marts, pharmacies and electrical businesses.",

  about: [
    "I'm a versatile developer working across Android, web, backend systems and AI integration. I build end-to-end products that are fast, scalable and genuinely useful for the people running them.",
    "On mobile, I ship native Android apps in Kotlin and Jetpack Compose using MVVM/MVI, Coroutines, Flow and Dependency Injection — including AI-powered apps I developed and shipped to Google Play. I also build cross-platform apps with React Native.",
    "On the web, I work with React, Next.js, Node.js and REST APIs on top of PostgreSQL, MySQL, MongoDB and Firebase, designing clean data models and secure architectures.",
    "I specialise in accounting and business software: POS, inventory, purchase, sales, ledgers and reporting for marts, pharmaceutical businesses and electrical solution providers.",
    "Currently I'm working as an Android Developer at Raccoon Tech (since August 2026). Before that I worked at O3 Interfaces (Jan – Jul 2026), building enterprise mobile banking features for United Bank Limited (UBL).",
  ],

  socialLinks: {
    github: "https://github.com/rcncdev-dawood",
    linkedin: "http://www.linkedin.com/in/dawood-waheed-17247725b",
    twitter: "",
    // Google Play developer page ka link (agar ho) — khali chhorein to button nahi dikhega
    playStore: "",
  },
};

// Hero ke counters
export const stats = [
  { value: 3, suffix: "", label: "Android apps built" },
  { value: 2, suffix: "", label: "Live on Play Store" },
  { value: 1, suffix: "+", label: "Years experience" },
];

export const skillGroups = [
  {
    title: "Android & Mobile",
    icon: "smartphone",
    items: ["Kotlin", "Jetpack Compose", "MVVM / MVI", "Coroutines & Flow", "Hilt / DI", "Room", "Retrofit", "React Native", "Play Console"],
  },
  {
    title: "Frontend",
    icon: "layout",
    items: ["Next.js", "React", "Redux (State Management)", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend & Data",
    icon: "database",
    items: ["Node.js", "Express.js", "REST APIs", "WebSockets", "PostgreSQL", "MySQL", "MongoDB", "Firebase"],
  },
  {
    title: "AI & Automation",
    icon: "sparkles",
    items: ["LLM Integration", "AI Chatbots", "Automation Agents"],
  },
];

// Skill bars
export const skills = [
  { name: "Android / Kotlin", level: 90 },
  { name: "Jetpack Compose", level: 88 },
  { name: "Next.js / React", level: 90 },
  { name: "Node.js / Express", level: 86 },
  { name: "PostgreSQL / MySQL", level: 86 },
  { name: "AI / LLM Integration", level: 82 },
];

// Accounting software specialization
export const specializations = [
  {
    icon: "store",
    title: "Marts & Retail",
    text: "Barcode POS, multi-counter billing, stock control, supplier purchases and daily profit reports for marts and superstores.",
  },
  {
    icon: "pill",
    title: "Pharmaceutical",
    text: "Pharmacy & distribution accounting with batch and expiry tracking, distributor ledgers, returns and stock valuation.",
  },
  {
    icon: "zap",
    title: "Electrical Solutions",
    text: "Inventory for cables, fittings and equipment, quotations, project invoicing, contractor credit and receivables.",
  },
];

export const accountingModules = [
  "General Ledger",
  "Chart of Accounts",
  "Journal Entries",
  "POS Billing",
  "Inventory & Stock",
  "Purchase Invoices",
  "Sales & Quotations",
  "Payables / Receivables",
  "Audit Log",
  "Roles & Permissions",
  "Financial Reports",
];

export const experience = [
  {
    company: "Raccoon Tech",
    position: "Android Developer",
    period: "Aug 2026 — Present",
    current: true,
    description:
      "Building and maintaining native Android applications with Kotlin and Jetpack Compose. Working on clean architecture (MVVM/MVI), API integrations, performance optimisation and shipping production releases.",
    tags: ["Kotlin", "Jetpack Compose", "MVVM", "Coroutines", "Flow"],
  },
  {
    company: "O3 Interfaces",
    position: "Android Developer — UBL Digital Banking",
    period: "Jan 2026 — Jul 2026",
    description:
      "Developed enterprise-grade Android features for United Bank Limited (UBL). Worked with Kotlin, Jetpack Compose, MVVM/MVI, Coroutines, Flow and Dependency Injection to deliver secure, scalable fintech features — API integrations, state management, performance and code quality, following banking security standards.",
    tags: ["Fintech", "Kotlin", "Compose", "MVI", "DI"],
  },
  {
    company: "Al Shams Tech",
    position: "Full Stack Developer",
    period: "Mar 2024 — Feb 2026",
    description:
      "Led development of EduTrack LMS. Architected a hybrid Firebase + PostgreSQL data layer, real-time communication with WebSockets, push notifications via FCM and role-based access control across web and mobile.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Firebase", "WebSockets"],
  },
];

export const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Arid Agriculture University",
    year: "2025",
  },
];

// =====================================================================
//  MERI ANDROID APPS (Google Play)
//  - status: "live" | "testing" (internal testing, abhi public nahi) | "development"
//  - playStore: Play Store ka link, e.g.
//      "https://play.google.com/store/apps/details?id=com.yourcompany.app"
//  - icon: (optional) app icon ka path, file /public/ mein rakhein,
//      e.g. "/animal.png". Khali ho to design wala icon dikhega.
//  - Nayi app add karni ho to neeche wala koi block copy karke paste karein.
// =====================================================================
export const androidApps = [
  {
    name: "AI Cleaner",
    tagline: "Smart storage & junk cleaner",
    description:
      "Finds duplicate photos, large files, cache and junk using smart detection, then frees storage safely so the phone stays fast.",
    status: "live",
    playStore: "https://play.google.com/store/apps/details?id=com.appssouls.cleaner.junk.storage.duplicate.file.photos.delete",
    icon: "/cleaner.png",
    glyph: "sparkles",
    accent: "#00b7d7",
    tags: ["Kotlin", "Compose", "Storage APIs", "ML"],
  },
  {
    name: "Animal Ringtone AI",
    tagline: "AI-curated animal sounds & ringtones",
    description:
      "A huge library of realistic animal sounds you can preview and set as ringtone, alarm or notification tone in one tap — with AI-powered recommendations.",
    status: "live",
    playStore: "https://play.google.com/store/apps/details?id=com.appssouls.animals.sounds.games.wallpapers.world",
    icon: "/animal.png",
    glyph: "paw",
    accent: "#f5a524",
    tags: ["Kotlin", "Compose", "Media Player", "AI"],
  },
  {
    name: "Calorie Counter AI",
    tagline: "Snap your meal, get the calories",
    description:
      "Track meals by photo or text. AI estimates calories and macros, while daily goals, history and progress charts keep you on track.",
    status: "testing",
    playStore: "",
    icon: "/calorie.png",
    glyph: "flame",
    accent: "#22c55e",
    tags: ["Kotlin", "Compose", "Vision AI", "Room"],
  }
  
];

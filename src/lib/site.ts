/**
 * Konfigurasi situs terpusat.
 * Ganti nilai di sini sekali, kepakai di SEO, nav, hero, section, dll.
 * Jangan taruh secret di file ini — pakai environment variable.
 */
export const site = {
  name: "Renaldy Ariel",
  // Positioning statement — first impression 3 detik.
  role: "Full-Stack Developer",
  location: "Bandung, Indonesia",
  // Versi teks polos buat metadata/OG (versi ber-highlight ada di komponen Hero).
  tagline:
    "I build web apps end to end — pixel-perfect front-ends wired to solid back-ends. Caffeine in, clean code out, shipped fast from Bandung.",
  description:
    "Portfolio Renaldy Ariel — Full-Stack Developer dari Bandung. Case study, tulisan teknis, dan cara saya membangun produk web end to end.",
  // Dipakai untuk metadataBase & URL absolut (OG image, sitemap).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  locale: "en_US",
  email: "hello@renaldy.dev",
  github: "renaldyarl",
} as const;

export type NavLink = { href: string; label: string };

// Ransom-note menu hero P5R — kini one-page scroll: semua anchor ke section.
// Urutan = indeks 01..04 yang tampil di hero & side rail.
export const navLinks: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export type SocialLink = { href: string; label: string };

// Dipakai di hero (GitHub/LinkedIn) & section Contact (semuanya).
export const socials: SocialLink[] = [
  { href: "https://github.com/renaldyarl", label: "GitHub" },
  { href: "https://www.linkedin.com/in/renaldy-ariel-santoso", label: "LinkedIn" },
  { href: "https://x.com/friday_jumat", label: "Twitter / X" },
  { href: "https://instagram.com/renaldyarl_", label: "Instagram" },
];

/* ============================================================
   KONTEN SECTION (About / Skills / Projects)
   ============================================================ */

// About — kartu statistik. `count` numeric dianimasikan naik; tanpa
// `count` (mis. simbol ∞) ditampilkan apa adanya.
export type Stat = { big: string; count?: number; suffix?: string; cap: string };

export const stats: Stat[] = [
  { big: "3+", count: 3, suffix: "+", cap: "Years Shipping" },
  { big: "15+", count: 15, suffix: "+", cap: "Projects Delivered" },
  { big: "12", count: 12, cap: "Stacks Wielded" },
  { big: "∞", cap: "Cups Of Coffee" },
];

export const bio = {
  lead: "I turn messy problems into clean, shippable products — living in the gap between **design** and **engineering**.",
  paragraphs: [
    "Full-stack developer based in Bandung. I build web apps end-to-end — from database schema to the last micro-interaction — and I’m pixel-obsessed on the front, pragmatic and test-driven on the back.",
    "Three years shipping real software. I care about fast load times, honest UX, and code the next person can actually read.",
  ],
} as const;

// Skills
export type SkillGroup = { title: string; chips: string[] };

export const skillGroups: SkillGroup[] = [
  { title: "Frontend",     chips: ["React", "Vue", "Next.js", "TypeScript"] },
  { title: "Backend",      chips: ["NestJS", "Laravel", "FastAPI", "Rust", "Express"] },
  { title: "Database",     chips: ["PostgreSQL", "MySQL", "SQLite", "Supabase", "Firebase"] },
  { title: "Cloud & Tools", chips: ["Docker", "AWS", "GCP", "Cloudflare", "Figma", "Claude"] },
];

export type Gauge = { name: string; exp: number };

export const gauges: Gauge[] = [
  { name: "React",      exp: 95 },
  { name: "TypeScript", exp: 90 },
  { name: "Node.js",    exp: 92 },
  { name: "PostgreSQL", exp: 82 },
];

// Projects — kartu case-file.
export type Project = {
  num: string;
  title: string;
  blurb: string;
  tags: string[];
  href: string;
  repoFront?: string;
  repoBack?: string;
};

export const projects: Project[] = [
  {
    num: "01",
    title: "SmartSkin",
    blurb:
      "Real-time monitoring dashboard for sensor-embedded mannequin skins inside armored military vehicles — built to measure and visualize soldier safety data from an IoT layer.",
    tags: ["React", "NestJS", "PostgreSQL", "Docker"],
    href: "https://ss.stas-rg.com/",
    repoFront: "https://github.com/renaldyarl/SmartSkin-Frontend",
    repoBack: "https://github.com/renaldyarl/SmartSkin-Backend",
  },
  {
    num: "02",
    title: "AquaSmart",
    blurb:
      "Water quality monitoring platform for aquaculture & lake toxicity — tracks pH, DO, temperature, and 5 other parameters in real-time via MQTT sensors with automated risk classification.",
    tags: ["Laravel", "Alpine.js", "MySQL", "MQTT", "Docker"],
    href: "#",
    repoFront: "https://github.com/CoE-STAS-RG/aquaculture-dan-toksisitas-danau-mod",
  },
  {
    num: "03",
    title: "Orbit Commerce",
    blurb:
      "Headless e-commerce platform with a sub-second checkout, custom CMS, and Stripe-powered payments.",
    tags: ["Next.js", "Stripe", "Postgres"],
    href: "#",
  },
  {
    num: "04",
    title: "Pulse Chat",
    blurb:
      "End-to-end encrypted messaging with presence, typing indicators, and offline-first sync.",
    tags: ["Node", "Socket.io", "Redis"],
    href: "#",
  },
];

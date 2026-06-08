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
  { big: "5+", count: 5, suffix: "+", cap: "Years Shipping" },
  { big: "40+", count: 40, suffix: "+", cap: "Projects Delivered" },
  { big: "12", count: 12, cap: "Stacks Wielded" },
  { big: "∞", cap: "Cups Of Coffee" },
];

export const bio = {
  lead: "I turn messy problems into clean, shippable products — living in the gap between **design** and **engineering**.",
  paragraphs: [
    "Full-stack developer based in Bandung. I build web apps end-to-end — from database schema to the last micro-interaction — and I’m pixel-obsessed on the front, pragmatic and test-driven on the back.",
    "Five years shipping real software. I care about fast load times, honest UX, and code the next person can actually read.",
  ],
} as const;

// Skills — grup chip + gauge "EXP" ala game.
export type SkillGroup = { title: string; chips: string[] };

export const skillGroups: SkillGroup[] = [
  { title: "Frontend", chips: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "Vue"] },
  { title: "Backend", chips: ["Node.js", "Express", "Python", "PostgreSQL", "Redis", "GraphQL"] },
  { title: "Tools & Cloud", chips: ["Docker", "AWS", "Git", "CI / CD", "Figma", "Vite"] },
];

export type Gauge = { name: string; exp: number };

export const gauges: Gauge[] = [
  { name: "React", exp: 95 },
  { name: "TypeScript", exp: 90 },
  { name: "Node.js", exp: 88 },
  { name: "PostgreSQL", exp: 82 },
];

// Projects — kartu case-file.
export type Project = {
  num: string;
  title: string;
  blurb: string;
  tags: string[];
  href: string;
};

export const projects: Project[] = [
  {
    num: "01",
    title: "Nebula Dash",
    blurb:
      "Realtime analytics dashboard streaming thousands of events a second into live charts — without dropping a frame.",
    tags: ["React", "WebSocket", "D3"],
    href: "#",
  },
  {
    num: "02",
    title: "Orbit Commerce",
    blurb:
      "Headless e-commerce platform with a sub-second checkout, custom CMS, and Stripe-powered payments.",
    tags: ["Next.js", "Stripe", "Postgres"],
    href: "#",
  },
  {
    num: "03",
    title: "Pulse Chat",
    blurb:
      "End-to-end encrypted messaging with presence, typing indicators, and offline-first sync.",
    tags: ["Node", "Socket.io", "Redis"],
    href: "#",
  },
];

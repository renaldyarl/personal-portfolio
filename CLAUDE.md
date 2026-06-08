# Portofolio Developer — Project Context

Personal portfolio website. Fokus utama: **personal branding** sebagai developer.
Pesan inti yang harus tersampaikan: *ini gw, ini cara gw mikir, ini yang bisa gw bikin.*

## Goal

- Bukan sekadar daftar project — tunjukin narasi, bukti kemampuan, dan kepribadian.
- Mudah ditemukan (SEO) dan enak dibagikan (Open Graph).
- Project ditampilkan sebagai **case study**, bukan thumbnail doang.

## Stack

Default (boleh diganti — kalau diganti, update bagian ini):
- Framework: **Next.js** (App Router)
- Styling: **Tailwind CSS**
- Konten/blog: **MDX**
- Deploy: **Vercel**

Alternatif kalau mau lebih ringan & content-first: **Astro + Tailwind**.

## Design direction

Vibe: **maximalist bergaya Persona 5 (P5R)** — bold, agresif, punya signature kuat.
(Diadopsi dari design handoff Claude Design, menggantikan arah minimalis awal.)
- **Palet:** merah `#e60012` (accent), hitam `#0d0d0d`, off-white `#f5f5f5`. **Dark-only.**
- **Font:** Anton (judul), Oswald (UI/label), Arsenal (body). Dipasang via `next/font`.
- **Mekanik skew −12°** khas P5R: bungkus `.skew`, teks di `<span>` di-counter-skew
  biar tetap tegak. Slab clip-path diagonal + halftone, box-shadow offset, sticker miring.
- Motion: staggered reveal dramatis pas load (CSS animation, base = state terlihat
  → tanpa JS / reduced-motion tetap tampil penuh). Hormati `prefers-reduced-motion`.
- Token warna & skew pakai CSS variable di `globals.css` (gampang diganti satu tempat).
- Mobile-first / fully responsive.

## Struktur halaman

- **Landing** — first impression 3 detik. Nama + positioning statement (1 kalimat),
  CTA jelas, 2–3 featured project langsung kelihatan.
- **About** — cerita singkat (kenapa ngoding, fokus di mana), foto, tech stack.
  Tunjukin kepribadian, jangan kaku.
- **Projects** — INTI situs. List + filter by tech. Tiap project punya halaman detail.
- **Project detail (case study)** — format: Problem → Peran → Stack → Hasil →
  link Demo + Repo.
- **Blog** — artikel teknis. Penting buat branding + SEO. Pakai MDX.
- **Contact** — form/email + link GitHub, LinkedIn, X. Tombol download CV.

## Fitur global

- SEO + Open Graph meta di tiap halaman (judul, deskripsi, OG image).
- ~~Dark/light toggle~~ — situs **dark-only** sesuai desain P5R (toggle di-drop).
- GitHub integration: tarik pinned repos / contribution graph via GitHub API.
- Analytics ringan & privacy-friendly (Plausible atau Umami).
- Download CV (PDF).
- Sitemap.xml + robots.txt.

## Coding standards

- TypeScript, strict mode.
- Komponen kecil & reusable; hindari file raksasa.
- Accessibility: semantic HTML, alt text, kontras warna cukup (WCAG AA),
  keyboard-navigable.
- Performance: optimasi gambar (next/image), lazy load di bawah fold, target Lighthouse 90+.
- Konten copy default pakai bahasa Indonesia (casual-profesional), kecuali diminta lain.

## JANGAN

- Jangan pakai animasi berlebihan atau efek yang ganggu keterbacaan.
- Jangan hardcode warna — pakai design token / CSS variable biar dark mode konsisten.
- Jangan taruh secret (API key, token) di repo. Pakai environment variable.
- Jangan bikin halaman placeholder kosong tanpa konten/struktur jelas.

## Cara mulai

Saran urutan kerja kalau mau dibangun dari nol:
1. Scaffold project + setup Tailwind, dark mode, layout dasar + nav.
2. Bikin design token (warna, font, spacing) + accent color.
3. Halaman Landing → About → Projects (list) → Project detail → Blog → Contact.
4. Pasang SEO/OG, GitHub integration, analytics.
5. Polish: responsive check, accessibility audit, Lighthouse.

# Design Brief — Portofolio Developer (Gaya Persona 5 Royal)

Brief ini buat ngarahin desain visual portofolio. Tujuannya: tampilan **bold, kinetic, high-contrast**
ala Persona 5 Royal, tapi tetap fungsional & enak dibaca.

> Aturan emas: **chaos di hero/header/aksen, kalem di body.**
> Bagian baca-panjang (deskripsi project, artikel blog) harus tenang & rapi. Energi visualnya
> dilepas di judul, navigasi, tombol, dan transisi — bukan di paragraf.

---

## 1. Palet warna

Palet 3 warna, fixed (TIDAK ikut dark/light mode — selalu sama).

| Token        | Hex       | Pakai untuk                                  |
|--------------|-----------|----------------------------------------------|
| `red`        | `#E60012` | Aksen utama, fill tombol, bidang dinamis, shadow keras |
| `black`      | `#0D0D0D` | Background utama, teks di atas merah/putih    |
| `white`      | `#F5F5F5` | Teks utama di atas hitam, bidang kontras      |

Aturan kontras:
- Teks panjang: putih di atas hitam, atau hitam di atas putih. JANGAN teks merah panjang di atas hitam (capek dibaca).
- Merah dipakai buat fill, bidang, dan aksen — bukan buat body text.
- Pertahankan rasio kontras WCAG AA (4.5:1) buat semua teks.

---

## 2. Tipografi

Semua dari Google Fonts (gratis, gampang di-load):

| Peran        | Font            | Treatment                                            |
|--------------|-----------------|------------------------------------------------------|
| Judul/Hero   | `Anton`         | UPPERCASE, line-height ~0.9, hard shadow merah `5px 5px 0 #E60012` |
| Label/UI     | `Oswald` (600/700) | UPPERCASE, letter-spacing 1–2px (nav, tombol, tag)  |
| Body/Teks    | `Arsenal`       | Normal case, line-height 1.5–1.7, buat paragraf & deskripsi |

Catatan:
- Logo/wordmark yang super "robek" (ala teks P5R) bikin sebagai **SVG terpisah**, jangan paksain pakai font.
- Skala heading kira-kira: H1 56–72px, H2 32–40px, H3 22–26px, body 16–17px.

---

## 3. Mekanik visual khas (ini yang bikin "Persona")

1. **Skew (miring).** Tombol, tag, nav, header kartu pakai `transform: skewX(-12deg)`.
   Teks di dalamnya di-counter-skew (`skewX(12deg)`) biar tetap lurus & kebaca.
2. **Clip-path tajam.** Bidang background & potongan dekoratif pakai `clip-path: polygon(...)`
   buat tepi sobek/segitiga. Hindari sudut rounded yang lembut.
3. **Hard shadow solid.** Bayangan = offset warna pekat, BUKAN blur.
   Teks: `text-shadow: 5px 5px 0 #E60012`. Kartu: `box-shadow: 6px 6px 0 #E60012`.
4. **Layering ala stiker.** Elemen ditempel miring & numpuk, sebagian di-`rotate()` 5–10deg.
   Bikin kesan kolase potongan kertas.
5. **Halftone.** Titik komik di pojok via `radial-gradient` + `background-size` kecil (±9px),
   dipotong pakai `clip-path`. Pakai hemat, sebagai aksen.
6. **Asimetri & diagonal.** Tata letak jangan simetris kaku. Bidang merah/hitam dipasang diagonal
   sebagai backdrop dinamis.

---

## 4. Komponen

- **Nav item:** pill skew, border putih 2px, teks Oswald uppercase. Item aktif = fill merah.
- **Tombol primary:** fill merah, teks hitam, skew, uppercase, ada panah `↗`. Hover: naik 3px.
- **Tombol secondary:** transparan, border putih/hitam 2px, teks kontras, skew.
- **Eyebrow tag:** kotak kecil skew (mis. "PORTOFOLIO // 2026") di atas judul.
- **Sticker badge:** kotak putih, border hitam, di-rotate -8deg, teks merah (mis. "OPEN TO WORK").
- **Project card:** background hitam, header strip merah yang di-skew (mis. "PROJECT 01"),
  judul Anton, deskripsi Arsenal, tag-tag tech ber-border merah, plus hard shadow merah.
- **Section header:** judul gede Anton + garis/bidang merah diagonal sebagai pembatas antar section.

---

## 5. Penerapan per halaman

- **Hero:** energi visual maksimal. Bidang merah/hitam diagonal, halftone, judul gede + hard shadow,
  eyebrow, 2 tombol skew, sticker. (Lihat referensi mockup yang udah dibuat.)
- **About:** masih bergaya, tapi lebih tenang. Foto bisa dikasih frame skew/clip-path.
  Teks cerita pakai Arsenal, rapi & kebaca.
- **Projects (list):** grid project card. Filter by tech berupa tag-tag skew yang bisa di-toggle.
- **Project detail (case study):** header bergaya (judul + bidang merah), tapi isi case study
  (Problem → Peran → Stack → Hasil) pakai layout tenang & teks Arsenal.
- **Blog:** daftar artikel boleh bergaya, tapi halaman baca artikel HARUS kalem —
  body text Arsenal, background polos, aksen merah cuma di judul & link.
- **Contact:** form + link sosial bergaya skew. Tombol kirim = tombol primary merah.

---

## 6. Motion

- Gaya gerak: cepat & nyentak ("snap"), bukan smooth lambat. Easing tajam (mis. ease-out cepat).
- Scroll-reveal: elemen masuk dengan slide + sedikit skew yang settle.
- Hover: tombol/kartu naik dikit + bisa geser bayangan hard-shadow.
- WAJIB: bungkus semua animasi dalam `@media (prefers-reduced-motion: no-preference)`
  biar yang sensitif gerakan tetap nyaman.

---

## 7. Aksesibilitas & larangan

- Jaga kontras teks (AA minimum). Jangan andelin warna doang buat nyampein info.
- Body text selalu tegak (gak di-skew) & di atas background solid.
- Jangan over-animate; jangan bikin teks penting susah dibaca demi gaya.
- Tetap keyboard-navigable, ada alt text, fokus state kelihatan.

---

## 8. Catatan aset (penting — IP)

Bikin **aset orisinal yang terinspirasi** gaya Persona 5 Royal. JANGAN pakai logo Persona,
karakter game (Joker dkk), atau rip UI dari game-nya. Gaya visual (warna, bentuk serong,
tipografi bold) bebas dipakai; aset spesifik game itu milik Atlus/Sega.

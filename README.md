# ✨ Portofolio — Rifa Andiani Meilawati Yulianto

Website portofolio pribadi yang dibangun dengan **Next.js 14**, **Tailwind CSS**, dan **Framer Motion**. Tema dark elegan (ungu–emas), penuh animasi, interaktif, dan sepenuhnya responsif. Dilengkapi **galeri sertifikat PDF** yang bisa dipreview langsung di halaman.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-ff0080)

---

## 🎯 Fitur

- 🎨 **Desain mewah** — dark mode, glassmorphism, gradient ungu–emas, tekstur grain
- ✨ **Animasi halus** — reveal saat scroll, parallax aurora, custom cursor, kartu foto 3D, preloader
- 📱 **Responsif** — rapi di HP, tablet, dan desktop
- 📜 **Galeri Sertifikat PDF** — klik kartu → preview PDF langsung, bisa download / buka tab baru
- 🧭 **Navigasi pintar** — navbar menyorot section aktif, menu mobile, progress bar scroll
- ⚡ **Cepat** — static site, siap deploy ke Vercel

---

## 🚀 Menjalankan di komputer

```bash
npm install       # install dependency (sekali saja)
npm run dev       # jalankan mode development → buka http://localhost:3000
```

Build untuk produksi:

```bash
npm run build
npm run start
```

---

## ✍️ Cara edit konten (gampang!)

Semua teks ada di folder **`lib/`** — tidak perlu ngoprek komponen.

| Mau ubah apa | Edit file |
|---|---|
| Nama, profil, skill, pendidikan, kontak, statistik | `lib/data.ts` |
| Daftar sertifikat | `lib/certificates.ts` |

---

## 📄 Cara menambah sertifikat (PDF)

1. **Taruh file PDF** ke folder `public/certificates/`
   Contoh: `public/certificates/revou.pdf`
2. **Buka `lib/certificates.ts`** dan isi field `file` dengan path-nya:

   ```ts
   {
     title: "Intro to Data Analytics",
     issuer: "RevoU",
     year: "2026",
     file: "/certificates/revou.pdf",   // ← diisi di sini
   },
   ```
3. Simpan. Kartu sertifikat otomatis bisa diklik dan PDF-nya tampil. ✅

> Mau tambah sertifikat baru? Cukup copy satu blok `{ ... }` di array lalu ubah isinya.
> Path selalu diawali `/certificates/` (jangan tulis `public/`).

---

## 🖼️ Cara menambah foto profil

1. Taruh foto di `public/images/profile.jpg`
2. Pastikan `photo: "/images/profile.jpg"` di `lib/data.ts` (sudah default).
3. Kalau tidak ada foto, otomatis tampil inisial **RA** yang elegan.

---

## ☁️ Deploy gratis ke Vercel

1. Push project ini ke GitHub (sudah dilakukan).
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih repo ini.
3. Klik **Deploy**. Selesai — dapat link publik otomatis. 🎉

---

## 🗂️ Struktur folder

```
cv-rifa/
├── app/
│   ├── layout.tsx        # layout utama + font + metadata
│   ├── page.tsx          # susunan section
│   └── globals.css       # tema & utility CSS
├── components/           # semua komponen UI (Hero, Skills, dll)
├── lib/
│   ├── data.ts           # ← konten utama
│   └── certificates.ts   # ← daftar sertifikat PDF
└── public/
    ├── certificates/     # ← taruh file PDF di sini
    └── images/           # ← taruh foto di sini
```

---

Dibuat dengan ❤️ menggunakan Next.js.

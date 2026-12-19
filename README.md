# KUB Dollyverse — Company Profile & Headless CMS

![Next.js](https://img.shields.io/badge/Next.js-16.4-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.3-149ECA?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?logo=tailwindcss&logoColor=white)
![Sanity CMS](https://img.shields.io/badge/Sanity_Studio-Embedded_%2Fstudio-F03E2F?logo=sanity&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-8A63FF)

> **"Dari Kampung Dolly, untuk Cerita Baru."**  
> Website profil usaha, katalog sablon custom, portofolio kegiatan, dan informasi pelatihan wirausaha kreatif **KUB Dollyverse** (Kelompok Usaha Bersama pemuda RW 12 Kelurahan Putat Jaya, Surabaya) yang terintegrasi dengan **Sanity Headless CMS**.

![KUB Dollyverse Mockup Showcase](./public/mockups/00-mockup-showcase-dollyverse.png)

---

## Sekilas Tentang KUB Dollyverse

**KUB Dollyverse** adalah kelompok usaha bersama beranggotakan **10 pemuda aktif RW 12 Putat Jaya, Surabaya** yang bergerak di bidang ekonomi kreatif:
- **Sablon Digital (DTF & Sublimasi)** dengan kapasitas produksi hingga **200+ kaos/hari** (melayani custom mulai dari **1 pcs** tanpa minimum order).
- **Sablon Manual (*Screen Printing*)** untuk pesanan seragam komunitas, instansi, sekolah, dan event berjumlah besar.
- **Custom Merchandise & Souvenir** (mug, tote bag canvas/drill, tumbler, lanyard, topi, pin).
- **Pelatihan Wirausaha Sablon** bagi warga, pelajar, dan instansi di dua lokasi workshop terpadu: **Balai RW 12 Putat Jaya** dan **Eks-Wisma Barbara Lantai 3**.

Website ini dirancang sebagai etalase digital interaktif sekaligus pintu konsultasi & pemesanan langsung melalui **WhatsApp** (tanpa keranjang/checkout yang rumit), dilengkapi dashboard **Sanity Studio (`/studio`)** agar admin dapat memperbarui produk, galeri, maupun statistik usaha tanpa menyentuh kode.

---

## Multi-Page UI & CMS Showcase

![KUB Dollyverse Multi-Page Overview](./public/mockups/00-mockup-grid-overview.png)

---

## Fitur Utama

### 1. Website Publik Interaktif
- **Hero Showcase & Video Profil Modal:** Komposisi hero bertema identitas ungu Dollyverse (`#8A63FF` & `#4A3C9E`) dengan indeks layanan cepat dan popup lightbox video profil.
- **Cerita & Kolase Maskot Dollyverse:** Seksi narasi pemberdayaan warga dilengkapi animasi *stat counter* (`10 anggota tim`, `2 pusat produksi`, `200+ kaos/hari`) serta kolase foto workshop dan maskot ikonik Sura-Buaya Dollyverse.
- **Katalog Produk Custom (Carousel & Halaman Katalog):** Kartu produk bergaya *neo-bordered hard shadow* dengan pesan konsultasi WhatsApp otomatis sesuai produk yang dipilih.
- **Bento Grid Portofolio dengan *Glassmorphism Hover Reveal*:** Galeri asimetris yang menampilkan foto jernih secara default, memunculkan kartu kaca (*backdrop-blur*) berisi detail cerita saat di-hover, dan membuka **Lightbox** penuh saat diklik.
- **Halaman Khusus Pelatihan (`/pelatihan`):** Informasi kurikulum 4 tahap, fasilitas workshop, dan pilihan paket kelas reguler maupun instansi.
- **2-Column Sticky FAQ & Adaptive Navbar:** Navigasi otomatis menyesuaikan kontras logo dan tombol pada halaman berlatar terang maupun gelap (*navy*).

### 2. Embedded Sanity Studio (`/studio`)
- **Satu Repositori Terpadu:** Dashboard admin Sanity berjalan langsung di route `/studio` dalam aplikasi Next.js yang sama.
- **3 Skema Konten Utama:**
  - `product` — Kelola nama produk, slug, kategori (*Sablon Digital*, *Merchandise*, *Sablon Manual*), harga, label harga, badge (*Best Seller*), status *featured*, foto produk, dan template pesan WhatsApp.
  - `gallery` — Kelola foto dokumentasi produksi, bazar, dan pelatihan beserta urutan tampil & *alt text*.
  - `settings` — Kelola headline/sub-headline hero, gambar mockup hero, angka statistik usaha, dan nomor WhatsApp utama.
- **Smart Fallback & ISR (`revalidate = 60`):** Apabila dataset Sanity baru/kosong, website otomatis menampilkan data & aset lokal bawaan sehingga tampilan tidak pernah kosong. Setiap perubahan yang di-*publish* di Studio otomatis memperbarui halaman publik dalam <= 60 detik.

---

## Arsitektur Sistem & Tech Stack

```text
Pengunjung Website
        │
        ▼
Next.js App Router + Tailwind CSS + Framer Motion
        │
        ▼  (GROQ Query + ISR 60s)
Sanity Content Lake (Cloud API & Image CDN)
        ▲
        │  (CRUD Konten & Upload Aset)
Sanity Studio (/studio) ──► Admin KUB Dollyverse
```

| Kategori | Teknologi |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, JavaScript) |
| **UI & Styling** | React 19, Tailwind CSS 3.4, Google Fonts (*Montserrat* & *Plus Jakarta Sans*) |
| **Animasi & Ikon** | Framer Motion, Lucide React |
| **Headless CMS** | Sanity v6 (`next-sanity`, `@sanity/image-url`, `@sanity/vision`) |
| **Deployment Target** | Vercel (recommended) / Node-compatible Next.js Hosting |

---

## Daftar Rute Halaman

| Rute | Halaman | Deskripsi |
| :--- | :--- | :--- |
| `/` | **Beranda** | Hero, Marquee, Cerita & Maskot, Kenapa Dollyverse (`01`–`06`), Carousel Produk, Layanan, Bento Portofolio, FAQ, & CTA. |
| `/produk` | **Katalog Produk** | Daftar lengkap produk sablon & merchandise dari Sanity CMS (dengan fallback katalog lokal) + tombol *Tanya Harga* ke WhatsApp. |
| `/layanan` | **Layanan Custom** | Detail layanan kaos satuan, seragam komunitas/instansi, alur pemesanan, dan kapasitas produksi. |
| `/pelatihan` | **Pelatihan Sablon** | Kurikulum pelatihan 4 tahap, keunggulan praktik 80%, dan pilihan kelas reguler maupun instansi. |
| `/tentang` | **Tentang Kami** | Profil lengkap KUB Dollyverse, ciri khas usaha, *timeline* perjalanan sejak 2023, serta daftar mitra pendukung. |
| `/kontak` | **Kontak & Lokasi** | Informasi 2 lokasi workshop (Balai RW 12 & Eks-Wisma Barbara Lt. 3), jam operasional, sosial media, dan tombol chat langsung. |
| `/studio` | **Sanity Studio** | Dashboard CMS khusus admin untuk mengelola produk, galeri, dan pengaturan profil. |

---

## Struktur Direktori

```text
WEB-CMS-D/
├── public/                     # Aset statis (logo, maskot, foto produk, galeri, & mockup preview)
│   └── mockups/                # Gambar showcase mockup untuk dokumentasi
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── kontak/             # Halaman Kontak & Lokasi (/kontak)
│   │   ├── layanan/            # Halaman Layanan (/layanan)
│   │   ├── pelatihan/          # Halaman Pelatihan Sablon (/pelatihan)
│   │   ├── produk/             # Halaman Katalog Produk (/produk)
│   │   ├── studio/[[...tool]]/ # Embedded Sanity Studio (/studio)
│   │   ├── tentang/            # Halaman Tentang Kami (/tentang)
│   │   ├── globals.css         # Global Tailwind directives & CSS variables
│   │   ├── layout.jsx          # Root layout & konfigurasi Google Fonts
│   │   └── page.jsx            # Halaman Beranda utama (ISR 60s)
│   ├── components/
│   │   ├── home/               # Seksi beranda (Hero, Marquee, AboutTeaser, WhyUs, FeaturedProducts, ServiceCards, BentoGallery, FAQ, ClosingCta)
│   │   ├── layout/             # Navbar adaptif, MobileMenu, Footer 5 kolom, FloatingWhatsApp
│   │   ├── shared/             # Lightbox gambar, StatCounter animasi, Timeline
│   │   └── ui/                 # Komponen reusable (Button, Badge, Card, SectionHeading)
│   ├── data/                   # Data lokal & fallback (products.js, services.js, timeline.js, contact.js)
│   ├── hooks/                  # Custom React hooks (useScrollPosition, useReducedMotion)
│   └── sanity/
│       ├── schemas/            # Definisi schema Sanity (product.js, gallery.js, settings.js)
│       ├── client.js           # Konfigurasi Sanity client & image URL builder
│       └── sanity.config.js    # Konfigurasi embedded Sanity Studio
├── jsconfig.json               # Konfigurasi path alias (@/* -> ./src/*)
├── next.config.js              # Whitelist domain gambar cdn.sanity.io
├── tailwind.config.js          # Token palet warna Dollyverse & animasi marquee
└── package.json
```

---

## Cara Menjalankan di Lokal (Step-by-Step)

### 1. Clone Repositori & Install Dependencies
```bash
git clone https://github.com/sayyeone/dollyverse-cms.git
cd dollyverse-cms
npm install
```

### 2. Siapkan Environment Variables
Buat file `.env.local` di root folder project:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=0bcsfsmi
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```
*(Ganti `NEXT_PUBLIC_SANITY_PROJECT_ID` apabila menggunakan project Sanity Anda sendiri).*

### 3. Daftarkan CORS Origin di Sanity Dashboard
Agar browser diizinkan mengambil data dan login ke `/studio`:
1. Buka [sanity.io/manage](https://www.sanity.io/manage) dan pilih project Sanity Anda.
2. Masuk ke menu **API** → **CORS origins** → klik **+ Add CORS origin**.
3. Isi Origin dengan `http://localhost:3000` dan centang **Allow credentials**, lalu klik **Save**.

### 4. Jalankan Development Server
```bash
npm run dev
```
- Buka **[http://localhost:3000](http://localhost:3000)** untuk melihat website publik.
- Buka **[http://localhost:3000/studio](http://localhost:3000/studio)** untuk masuk ke dashboard admin Sanity CMS.

---

## Panduan Deploy ke Vercel

1. Push repositori ini ke GitHub, lalu import project di [Vercel Dashboard](https://vercel.com/new).
2. Tambahkan **Environment Variables** berikut pada pengaturan project Vercel:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = `0bcsfsmi`
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
   - `NEXT_PUBLIC_SANITY_API_VERSION` = `2024-01-01`
3. Klik **Deploy** dan tunggu hingga URL produksi aktif (misal `https://dollyverse-cms.vercel.app`).
4. Tambahkan URL Vercel tersebut ke **Sanity Manage → API → CORS origins** dengan opsi **Allow credentials** dicentang agar `/studio` dapat diakses langsung di domain live.

---

© KUB Dollyverse — RW 12 Putat Jaya, Kec. Sawahan, Surabaya.

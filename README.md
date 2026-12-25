# KUB Dollyverse — Company Profile, 3D Custom Studio & Headless CMS

![Next.js](https://img.shields.io/badge/Next.js-16.4-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.3-149ECA?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?logo=tailwindcss&logoColor=white)
![Sanity CMS](https://img.shields.io/badge/Sanity_Studio-Embedded_%2Fstudio-F03E2F?logo=sanity&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-8A63FF)

> **"Dari Kampung Dolly, untuk Cerita Baru."**  
> Website profil usaha, katalog e-commerce sablon & merchandise custom, **Studio Mockup 3D Interaktif**, portofolio kegiatan, serta informasi pelatihan wirausaha kreatif **KUB Dollyverse** (Kelompok Usaha Bersama pemuda RW 12 Kelurahan Putat Jaya, Surabaya) yang terintegrasi dengan **Sanity Headless CMS**.

![KUB Dollyverse Mockup Showcase](./public/mockups/00-mockup-showcase-dollyverse.png)

---

## Sekilas Tentang KUB Dollyverse

**KUB Dollyverse** adalah kelompok usaha bersama beranggotakan **10 pemuda aktif RW 12 Putat Jaya, Surabaya** yang mentransformasi kawasan eks-lokalisasi Dolly melalui sektor ekonomi kreatif:
- **Sablon Kaos & Seragam Kelompok (Min. 10 Pcs):** Melayani kaos custom, polo shirt, hoodie, dan jersey full-print menggunakan teknik **DTF, Sublimasi, serta Sablon Manual (*Screen Printing*)** dengan kapasitas produksi hingga **200+ kaos/hari**.
- **Custom Merchandise & Souvenir:** Cetak mug keramik, tumbler stainless vacuum, tote bag kanvas/drill, lanyard ID card 2 sisi, dan topi custom untuk kebutuhan komunitas, sekolah, kampus, seminar kit, maupun instansi.
- **Pelatihan Wirausaha Sablon:** Program edukasi praktik langsung (80% praktik, 20% teori) bersertifikat di dua pusat produksi terpadu: **Balai RW 12 Putat Jaya** dan **Sentra UKM Eks-Wisma Barbara Lantai 3**.

Website ini dirancang sebagai etalase digital interaktif dengan identitas visual **Ungu Dollyverse & Ornamen Batik Kawung / Mega Mendung**, dilengkapi fitur **simulasi desain 3D langsung di browser**, kalkulator estimasi pesanan otomatis ke **WhatsApp**, serta dashboard **Sanity Studio (`/studio`)** untuk pengelolaan konten mandiri.

---

## Multi-Page UI, 3D Studio & CMS Showcase

![KUB Dollyverse Multi-Page Overview](./public/mockups/00-mockup-grid-overview.png)

---

## Fitur Utama

### 1. Studio Mockup 3D Interaktif (`/layanan`)
- **Live 3D Garment Preview (Kaos Depan/Belakang & Tote Bag Kanvas):** Menggunakan teknik *alpha-mask fabric tinting* & *multiply folds* sehingga lipatan kain 3D asli tetap tampak realistis pada seluruh pilihan warna (*Putih, Hitam, Navy, Ungu Dolly, Cream, Maroon, Sage*).
- **Upload, Drag & Transformasi Desain Real-Time:** Pengunjung dapat mengunggah file desain (`PNG`, `JPG`, `SVG`, `WebP`), menggeser posisi langsung di area cetak, mengatur ukuran (`30%–120%`) & rotasi (`-45°` hingga `45°`), serta menambahkan teks custom dengan palet warna instan.
- **3D Perspective Tilt & Ekspor PNG:** Efek kemiringan perspektif 3D mengikuti kursor, disertai fitur **Unduh Mockup (`.png`)** berbasis HTML5 Canvas untuk dilampirkan langsung ke chat WhatsApp.

### 2. Katalog Filter & Halaman Detail Produk E-Commerce (`/produk` & `/produk/[slug]`)
- **Pencarian Real-Time & Filter Kategori Dinamis:** Pencarian instan dan filter kategori (*Semua*, *Apparel*, *Drinkware*, *Bags*, *Accessories*) dengan penghitung jumlah produk otomatis.
- **9 Produk Katalog Lengkap dengan Foto Studio & Lifestyle (*In-Use*):**
  - *Apparel (Min. 10 pcs):* Kaos Custom (mulai Rp65.000), Polo Shirt Custom (mulai Rp85.000), Jersey Custom (mulai Rp105.000), Hoodie Custom (mulai Rp155.000).
  - *Drinkware, Bags & Accessories:* Lanyard Custom (mulai Rp14.500), Mug Custom (mulai Rp23.500), Tote Bag Custom (mulai Rp24.500), Topi Custom (mulai Rp35.000), Tumbler Custom (mulai Rp45.000).
- **Halaman Detail Produk 3 Kolom (`/produk/[slug]`):**
  - **Galeri Foto Zoomable + Lightbox:** *Hover-to-zoom magnifier* mengikuti posisi kursor serta mode *Fullscreen Lightbox* dengan navigasi foto *prev/next* dan kontrol *zoom*.
  - **Kalkulator Jumlah & Catatan Pesanan:** Stepper kuantitas otomatis mengikuti minimal pemesanan tiap produk, catatan warna/ukuran opsional, kalkulasi estimasi subtotal *real-time*, tombol **Pesan Sekarang** & **Konsultasi Desain** ke WhatsApp, serta fitur **Bagikan** (*Native Web Share API* & menu sosial media).

### 3. Pengalaman Beranda, Pelatihan, Tentang Kami & Kontak
- **Hero Showcase & Identitas Batik Seragam:** Banner sub-halaman konsisten menggunakan komponen terpusat `PageHeader` dengan ornamen Batik Kawung & Mega Mendung kiri-kanan.
- **Bento Portofolio *Glassmorphism Hover Reveal*:** Galeri kegiatan produksi, bazar UMKM, dan pelatihan dengan efek kartu kaca (*backdrop-blur*) serta modal *Lightbox*.
- **Timeline Perjalanan & Carousel Mitra Pendukung (`/tentang`):** Jejak langkah KUB Dollyverse sejak inisiasi warga tahun 2023 serta slider 2-halaman mitra pendukung (*Kelurahan Putat Jaya, Kecamatan Sawahan, Disnaker Surabaya, Kemensos RI, Universitas di Surabaya*) berikon 3D.
- **Peta Interaktif 2 Lokasi Workshop (`/kontak`):** Embed *Google Maps* interaktif untuk Balai RW 12 Putat Jaya & Eks-Wisma Barbara Lt. 3, terhubung ke Instagram `@dollyverse_official`, YouTube `Dollyverse Official`, Shopee `DollyMart`, dan WhatsApp resmi.

### 4. Embedded Sanity Studio (`/studio`)
- **Satu Repositori Terpadu:** Dashboard admin Sanity berjalan langsung di route `/studio` dalam aplikasi Next.js yang sama.
- **3 Skema Konten Utama:** `product` (katalog produk), `gallery` (dokumentasi portofolio), dan `settings` (konfigurasi hero, statistik usaha, & kontak).
- **Smart Fallback & ISR (`revalidate = 60`):** Menyediakan fallback katalog & aset lokal otomatis apabila dataset Sanity kosong, serta memperbarui halaman publik secara berkala tanpa *rebuild* manual.

---

## Arsitektur Sistem & Tech Stack

```text
Pengunjung Website
        │
        ▼
Next.js 16 App Router + React 19 + Tailwind CSS + Framer Motion
        ├──► HTML5 Canvas & CSS Mask 3D Mockup Studio (/layanan)
        ├──► Static / SSG E-Commerce Catalog & Detail (/produk/[slug])
        │
        ▼  (GROQ Query + ISR 60s + Local Smart Fallback)
Sanity Content Lake (Cloud API & Image CDN)
        ▲
        │  (CRUD Konten & Upload Aset)
Sanity Studio (/studio) ──► Admin KUB Dollyverse
```

| Kategori | Teknologi |
| :--- | :--- |
| **Framework** | Next.js 16.4 (App Router, Turbopack, SSG & ISR) |
| **UI & Styling** | React 19, Tailwind CSS 3.4, Google Fonts (*Montserrat* & *Plus Jakarta Sans*) |
| **3D Mockup & Grafis** | CSS Masking + Multiply Shading, HTML5 Canvas PNG Exporter |
| **Animasi & Ikon** | Framer Motion, Lucide React, Custom 3D Clay & Batik Ornaments |
| **Headless CMS** | Sanity v6 (`next-sanity`, `@sanity/image-url`, `@sanity/vision`) |
| **Deployment** | Vercel (`https://dollyverse-cms.vercel.app`) |

---

## Daftar Rute Halaman

| Rute | Halaman | Deskripsi |
| :--- | :--- | :--- |
| `/` | **Beranda** | Hero + Video Profil, Marquee, Cerita & Maskot, Kenapa Dollyverse (`01`–`06`), Carousel Produk, Layanan, Bento Portofolio, FAQ, & CTA. |
| `/produk` | **Katalog Produk** | Pencarian instan, filter kategori, dan kartu katalog 9 produk custom dengan tombol *Detail* & *Pesan WA*. |
| `/produk/[slug]` | **Detail Produk** | Halaman detail 3 kolom (galeri *hover-zoom* & *lightbox*, spesifikasi bahan/ukuran, kalkulator subtotal, catatan pesanan, & fitur *Bagikan*). |
| `/layanan` | **Custom & 3D Studio** | Studio Mockup 3D interaktif (Kaos Depan/Belakang & Tote Bag), 4 Langkah Mudah Memesan berikon 3D, dan rincian layanan sablon/merchandise. |
| `/pelatihan` | **Pelatihan Sablon** | Kurikulum pelatihan 4 tahap, fasilitas workshop Pemkot Surabaya, dan pilihan paket kelas reguler maupun instansi. |
| `/tentang` | **Tentang Kami** | Profil usaha, filosofi nama/logo/maskot, *timeline* perjalanan, serta *carousel* Mitra & Dukungan berornamen Batik & Mega Mendung. |
| `/kontak` | **Kontak & Lokasi** | *Google Maps* interaktif 2 pusat produksi, kanal resmi media sosial & Shopee *DollyMart*, serta konsultasi langsung WhatsApp. |
| `/studio` | **Sanity Studio** | Dashboard CMS khusus admin untuk mengelola produk, galeri, dan pengaturan profil. |

---

## Struktur Direktori

```text
WEB-CMS-D/
├── public/                     # Aset statis (logo, maskot, batik/mega mendung, foto studio & in-use produk, render 3D kaos/totebag)
│   └── mockups/                # Gambar showcase multi-window untuk dokumentasi README
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── kontak/             # Halaman Kontak & Peta Interaktif (/kontak)
│   │   ├── layanan/            # Halaman Custom & Studio Mockup 3D (/layanan)
│   │   ├── pelatihan/          # Halaman Pelatihan Wirausaha Sablon (/pelatihan)
│   │   ├── produk/             # Halaman Katalog (/produk) & Detail Produk SSG (/produk/[slug])
│   │   ├── studio/[[...tool]]/ # Embedded Sanity Studio (/studio)
│   │   ├── tentang/            # Halaman Tentang Kami, Timeline & Carousel Mitra (/tentang)
│   │   ├── globals.css         # Global Tailwind directives & utilitas animasi
│   │   ├── icon.png            # Favicon maskot KUB Dollyverse
│   │   ├── layout.jsx          # Root layout & konfigurasi Google Fonts
│   │   └── page.jsx            # Halaman Beranda utama (ISR 60s)
│   ├── components/
│   │   ├── home/               # Seksi beranda (Hero, Marquee, AboutTeaser, WhyUs, FeaturedProducts, ServiceCards, BentoGallery, FAQ, ClosingCta)
│   │   ├── layout/             # Navbar adaptif SSR-safe, MobileMenu, Footer, FloatingWhatsApp
│   │   ├── services/           # CustomMockupStudio (3D Kaos & Tote Bag live customizer + PNG export)
│   │   ├── shared/             # Lightbox gambar, StatCounter animasi, Timeline
│   │   └── ui/                 # PageHeader seragam, HeaderAccent batik, Button, Badge, Card, SectionHeading
│   ├── data/                   # Data katalog & fallback lokal (products.js, services.js, timeline.js, contact.js)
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

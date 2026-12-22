// src/data/services.js

export const services = [
  {
    id: 'kaos-seragam',
    icon: 'Shirt',
    title: 'Sablon Kaos & Seragam (Min. 10 Pcs)',
    description: 'Pemesanan kelompok untuk kaos komunitas, kaos kelas, panitia event, polo, hoodie, hingga jersey tim.',
    detail: [
      'Minimal pemesanan kelompok 10 pcs (harga makin hemat untuk partai besar)',
      'Pilihan teknik DTF full color, sublimasi jersey, hingga sablon manual',
      'Bahan cotton combed 24s/30s, lacoste, fleece, hingga dryfit (ukuran S–3XL)',
      'Bantuan layout desain siap cetak (gratis untuk pesanan ≥ 24 pcs)',
      'Estimasi pengerjaan 3–7 hari kerja, siap kirim ke seluruh Indonesia',
    ],
    waText: 'Halo Dollyverse, saya ingin konsultasi pesanan kaos/seragam custom (minimal 10 pcs). Bisa bantu saya?',
  },
  {
    id: 'custom-merchandise',
    icon: 'Package',
    title: 'Custom Merchandise & Souvenir',
    description: 'Cetak merchandise dan seminar kit custom untuk kebutuhan instansi, acara kampus, komunitas, maupun hadiah.',
    detail: [
      'Pilihan produk: tote bag kanvas/drill, mug keramik, tumbler stainless, lanyard, dan topi',
      'Hasil cetak sublimasi & DTF tajam, rapi, dan tahan lama',
      'Cocok untuk paket seminar kit, souvenir wisuda, dan branding perusahaan',
      'Bisa konsultasi kombinasi paket sesuai anggaran acara',
      'Pengecekan kualitas sebelum pengemasan dan pengiriman',
    ],
    waText: 'Halo Dollyverse, saya ingin tanya pemesanan custom merchandise/souvenir. Bisa bantu saya?',
  },
]

export const orderSteps = [
  { step: '01', iconSrc: '/hubungi.png', title: 'Hubungi Kami', desc: 'Chat WhatsApp atau kunjungi langsung lokasi kami.' },
  { step: '02', iconSrc: '/buat-desain.png', title: 'Kirim Desain', desc: 'Kirim file desain atau minta bantuan desainer kami.' },
  { step: '03', iconSrc: '/bayar.png', title: 'Konfirmasi & Bayar', desc: 'Setujui proof desain dan lakukan pembayaran DP.' },
  { step: '04', iconSrc: '/pengiriman.png', title: 'Produksi & Kirim', desc: 'Pesanan diproduksi dan dikirim ke alamat kamu.' },
]

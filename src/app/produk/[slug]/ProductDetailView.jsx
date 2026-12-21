'use client';

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  X,
  MessageCircle,
  Minus,
  Plus,
  MapPin,
  Truck,
  Clock,
  CheckCircle2,
  Share2,
  Check,
  ShieldCheck,
  ArrowLeft,
  PencilLine,
} from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { buildWaUrl } from '@/data/contact'

function formatRupiah(n) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
}

export default function ProductDetailView({ product, relatedProducts = [] }) {
  const gallery = product.gallery?.length ? product.gallery : [product.imageSrc]
  const minQty = product.minQty || 1

  const [activeImage, setActiveImage] = useState(gallery[0])
  const [activeTab, setActiveTab] = useState('detail')
  const [qty, setQty] = useState(minQty)
  const [note, setNote] = useState('')
  const [showNoteInput, setShowNoteInput] = useState(false)
  const [copied, setCopied] = useState(false)

  // Shopee / Tokopedia style hover zoom & fullscreen lightbox zoom
  const [isHoverZooming, setIsHoverZooming] = useState(false)
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 })
  const [isFullscreenZoom, setIsFullscreenZoom] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(2)

  useEffect(() => {
    if (!isFullscreenZoom) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsFullscreenZoom(false)
        setZoomLevel(2)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isFullscreenZoom])

  const handleImageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100))
    setZoomOrigin({ x, y })
  }

  const handleQtyChange = (nextVal) => {
    const parsed = parseInt(nextVal, 10)
    if (Number.isNaN(parsed)) {
      setQty(minQty)
      return
    }
    setQty(Math.max(minQty, Math.min(5000, parsed)))
  }

  const subtotal = product.price * qty

  const orderWaMessage = [
    `Halo KUB Dollyverse, saya ingin pesan *${product.name}*.`,
    `• Jumlah: ${qty} ${product.unit || 'pcs'}`,
    `• Estimasi awal: ${formatRupiah(subtotal)}`,
    note.trim() ? `• Catatan desain/ukuran: ${note.trim()}` : null,
    `Mohon info detail harga dan proses pemesanannya ya!`,
  ]
    .filter(Boolean)
    .join('\n')

  const consultWaMessage = `Halo KUB Dollyverse, saya ingin konsultasi desain dan bahan untuk produk *${product.name}*.`

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="pt-20 md:pt-24 pb-16 bg-white text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* ================= BREADCRUMB (TOKOPEDIA-STYLE) ================= */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-gray-500 py-4 border-b border-gray-100 mb-6"
        >
          <Link href="/" className="hover:text-indigo transition-colors">
            Beranda
          </Link>
          <ChevronRight size={14} className="text-gray-300 shrink-0" />
          <Link href="/produk" className="hover:text-indigo transition-colors">
            Produk
          </Link>
          <ChevronRight size={14} className="text-gray-300 shrink-0" />
          <Link href="/produk" className="text-indigo font-medium hover:underline">
            {product.category}
          </Link>
          <ChevronRight size={14} className="text-gray-300 shrink-0" />
          <span className="text-ink font-semibold truncate max-w-[200px] sm:max-w-md">
            {product.name}
          </span>
        </nav>

        {/* ================= MAIN 3-COLUMN E-COMMERCE LAYOUT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">
          {/* ================= COL 1: STICKY IMAGE GALLERY & ZOOM (lg:col-span-4) ================= */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-3.5">
            {/* Main Zoomable Image */}
            <div
              onMouseEnter={() => setIsHoverZooming(true)}
              onMouseLeave={() => setIsHoverZooming(false)}
              onMouseMove={handleImageMouseMove}
              onClick={() => {
                setIsFullscreenZoom(true)
                setZoomLevel(2)
              }}
              className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#FAF9FF] border border-purple-100 shadow-xs cursor-zoom-in group"
            >
              <img
                src={activeImage}
                alt={product.imageAlt || product.name}
                style={{
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  transform: isHoverZooming ? 'scale(2.25)' : 'scale(1)',
                }}
                className="w-full h-full object-cover transition-transform duration-150 ease-out will-change-transform select-none"
              />

              {product.badge && (
                <div className="absolute top-3 left-3 z-10 pointer-events-none">
                  <Badge>{product.badge}</Badge>
                </div>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setIsFullscreenZoom(true)
                  setZoomLevel(2)
                }}
                className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink/80 hover:bg-indigo text-white text-xs font-heading font-semibold backdrop-blur-md shadow-md transition-colors"
              >
                <Maximize2 size={13} />
                <span>Perbesar</span>
              </button>
            </div>

            {/* Thumbnail Strip */}
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-2.5">
                {gallery.map((imgSrc, idx) => {
                  const isSelected = activeImage === imgSrc
                  return (
                    <button
                      key={`${imgSrc}-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(imgSrc)}
                      aria-label={`Lihat foto ${idx + 1}`}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        isSelected
                          ? 'border-[#8A63FF] ring-2 ring-[#8A63FF]/25'
                          : 'border-gray-200 hover:border-indigo/50 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${product.name} tampilan ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  )
                })}
              </div>
            )}

            {/* Zoom Helper Note */}
            <p className="text-[11px] text-gray-400 flex items-center gap-1.5 px-0.5">
              <ZoomIn size={13} className="text-[#8A63FF] shrink-0" />
              <span>Arahkan kursor pada foto untuk zoom detail, atau klik untuk layar penuh.</span>
            </p>
          </div>

          {/* ================= COL 2: PRODUCT DETAIL, TABS, STORE & SHIPPING (lg:col-span-5) ================= */}
          <div className="lg:col-span-5 space-y-6">
            {/* Title & Price Header */}
            <div className="space-y-2.5 pb-5 border-b border-gray-100">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#ECE7FE] text-indigo font-heading font-bold text-[11px] uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="text-xs text-gray-400">
                  Min. Pemesanan: <strong className="text-navy">{minQty} {product.unit || 'pcs'}</strong>
                </span>
              </div>

              <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy leading-snug">
                {product.name}
              </h1>

              <div className="pt-1">
                <div className="text-xs text-gray-400">{product.priceLabel || 'Mulai dari'}</div>
                <div className="font-heading font-black text-3xl text-ink mt-0.5">
                  {formatRupiah(product.price)}
                  <span className="text-sm font-sans font-medium text-gray-400 ml-1">
                    / {product.unit || 'pcs'}
                  </span>
                </div>
              </div>
            </div>

            {/* Tabs: Detail Produk | Info Penting */}
            <div>
              <div className="flex items-center gap-6 border-b border-gray-200 mb-5">
                <button
                  type="button"
                  onClick={() => setActiveTab('detail')}
                  className={`pb-3 text-sm font-heading font-bold border-b-2 transition-colors ${
                    activeTab === 'detail'
                      ? 'border-[#8A63FF] text-indigo'
                      : 'border-transparent text-gray-400 hover:text-ink'
                  }`}
                >
                  Detail Produk
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('info')}
                  className={`pb-3 text-sm font-heading font-bold border-b-2 transition-colors ${
                    activeTab === 'info'
                      ? 'border-[#8A63FF] text-indigo'
                      : 'border-transparent text-gray-400 hover:text-ink'
                  }`}
                >
                  Info Penting
                </button>
              </div>

              {activeTab === 'detail' ? (
                <div className="space-y-5 text-sm">
                  {/* Structured Tokopedia-style Key-Value Spec List */}
                  <dl className="space-y-2 text-xs sm:text-sm">
                    <div className="flex gap-2">
                      <dt className="text-gray-400 w-32 shrink-0">Kondisi</dt>
                      <dd className="text-ink font-medium">Baru (Custom Made)</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-gray-400 w-32 shrink-0">Min. Pemesanan</dt>
                      <dd className="text-ink font-medium">{product.specs?.minOrder || `${minQty} pcs`}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-gray-400 w-32 shrink-0">Kategori</dt>
                      <dd className="text-indigo font-semibold">{product.category}</dd>
                    </div>
                    {product.specs?.material && (
                      <div className="flex gap-2">
                        <dt className="text-gray-400 w-32 shrink-0">Bahan</dt>
                        <dd className="text-ink font-medium">{product.specs.material}</dd>
                      </div>
                    )}
                    {product.specs?.method && (
                      <div className="flex gap-2">
                        <dt className="text-gray-400 w-32 shrink-0">Teknik Cetak</dt>
                        <dd className="text-ink font-medium">{product.specs.method}</dd>
                      </div>
                    )}
                    {product.specs?.sizes && (
                      <div className="flex gap-2">
                        <dt className="text-gray-400 w-32 shrink-0">Ukuran</dt>
                        <dd className="text-ink font-medium">{product.specs.sizes}</dd>
                      </div>
                    )}
                  </dl>

                  {/* Product Description */}
                  <p className="text-gray-600 font-sans leading-relaxed pt-1">
                    {product.description}
                  </p>

                  {/* Highlights Checklist */}
                  {product.highlights?.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <h3 className="font-heading font-bold text-navy text-sm">
                        Keunggulan Produk
                      </h3>
                      <ul className="space-y-2">
                        {product.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-gray-600 text-xs sm:text-sm">
                            <CheckCircle2 size={16} className="text-[#8A63FF] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
                  <div className="p-4 rounded-2xl bg-[#FAF9FF] border border-purple-100 space-y-1.5">
                    <h4 className="font-heading font-bold text-navy">Ketentuan File Desain</h4>
                    <p>
                      Kirim desain dalam format PNG resolusi tinggi (background transparan), PDF, CDR, atau AI. Belum punya desain? Tim kami siap bantu menyusun layoutnya gratis untuk pesanan kelompok.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FAF9FF] border border-purple-100 space-y-1.5">
                    <h4 className="font-heading font-bold text-navy">Alur Pembayaran & Produksi</h4>
                    <p>
                      Setelah mockup desain disetujui melalui WhatsApp, produksi dimulai setelah konfirmasi DP. Estimasi selesai {product.specs?.estimate || '3 – 5 hari kerja'} tergantung jumlah pesanan.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FAF9FF] border border-purple-100 space-y-1.5">
                    <h4 className="font-heading font-bold text-navy">Harga Grosir & Instansi</h4>
                    <p>
                      Pemesanan dalam jumlah besar untuk acara kampus, komunitas, atau seragam instansi mendapatkan penawaran harga khusus yang lebih hemat.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Store / Seller Identity Card (Tokopedia-style) */}
            <div className="py-5 border-y border-gray-100 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-12 h-12 rounded-full bg-[#FAF9FF] border border-purple-200 flex items-center justify-center p-1.5 shrink-0">
                  <img
                    src="/mascot-1.png"
                    alt="KUB Dollyverse"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={15} className="text-[#8A63FF] shrink-0" />
                    <span className="font-heading font-bold text-navy text-sm truncate">
                      KUB Dollyverse Official
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    RW 12 Putat Jaya, Surabaya · Workshop Resmi
                  </p>
                </div>
              </div>

              <Link
                href="/tentang"
                className="shrink-0 px-4 py-1.5 rounded-lg border border-indigo text-indigo hover:bg-indigo hover:text-white font-heading font-bold text-xs transition-colors"
              >
                Lihat Profil
              </Link>
            </div>

            {/* Pengiriman Section (Tokopedia-style) */}
            <div className="space-y-3">
              <h3 className="font-heading font-bold text-navy text-sm">
                Pengiriman & Pengambilan
              </h3>
              <div className="space-y-2.5 text-xs sm:text-sm text-gray-600">
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-indigo shrink-0 mt-0.5" />
                  <span>
                    Dikirim dari <strong className="text-navy">Putat Jaya, Kec. Sawahan, Surabaya</strong>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Truck size={16} className="text-indigo shrink-0 mt-0.5" />
                  <span>
                    Melayani pengiriman ke seluruh Indonesia atau ambil langsung di workshop Balai RW 12.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock size={16} className="text-indigo shrink-0 mt-0.5" />
                  <span>
                    Estimasi pengerjaan <strong className="text-navy">{product.specs?.estimate || '3 – 5 hari kerja'}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ================= COL 3: STICKY ORDER & QUANTITY CARD (lg:col-span-3) ================= */}
          <div className="lg:col-span-3 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-purple-200/80 bg-white shadow-sm p-5 space-y-4">
              <h2 className="font-heading font-extrabold text-navy text-base">
                Atur jumlah dan catatan
              </h2>

              {/* Mini Product Summary */}
              <div className="flex items-center gap-3 pb-3.5 border-b border-gray-100">
                <img
                  src={product.imageSrc}
                  alt={product.name}
                  className="w-12 h-12 rounded-xl object-cover border border-purple-100 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-heading font-bold text-xs text-navy truncate">
                    {product.name}
                  </p>
                  <p className="text-[11px] text-gray-400">
                    {formatRupiah(product.price)} / {product.unit || 'pcs'}
                  </p>
                </div>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center rounded-xl border border-gray-200 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handleQtyChange(qty - 1)}
                    disabled={qty <= minQty}
                    aria-label="Kurangi jumlah"
                    className="w-9 h-9 flex items-center justify-center text-indigo hover:bg-lilac/50 disabled:text-gray-300 disabled:hover:bg-transparent transition-colors"
                  >
                    <Minus size={15} />
                  </button>
                  <input
                    type="number"
                    min={minQty}
                    max={5000}
                    value={qty}
                    onChange={(e) => handleQtyChange(e.target.value)}
                    aria-label="Jumlah pesanan"
                    className="w-14 text-center text-sm font-heading font-bold text-ink focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleQtyChange(qty + 1)}
                    aria-label="Tambah jumlah"
                    className="w-9 h-9 flex items-center justify-center text-indigo hover:bg-lilac/50 transition-colors"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <span className="text-xs text-gray-500">
                  Min. <strong className="text-navy">{minQty} {product.unit || 'pcs'}</strong>
                </span>
              </div>

              {/* Optional Note Toggle */}
              <div>
                {!showNoteInput ? (
                  <button
                    type="button"
                    onClick={() => setShowNoteInput(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-indigo hover:underline"
                  >
                    <PencilLine size={13} />
                    <span>Tambah Catatan (Ukuran / Warna)</span>
                  </button>
                ) : (
                  <div className="space-y-1.5">
                    <textarea
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Contoh: Warna hitam, ukuran M (5) L (5), sablon depan belakang"
                      className="w-full rounded-xl border border-purple-200 px-3 py-2 text-xs text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8A63FF]/35 focus:border-[#8A63FF]"
                    />
                  </div>
                )}
              </div>

              {/* Subtotal */}
              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Estimasi Subtotal</span>
                  <span className="font-heading font-black text-lg text-navy">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 mt-1">
                  Harga final menyesuaikan desain & jumlah (grosir lebih hemat).
                </p>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="space-y-2.5 pt-1">
                <a
                  href={buildWaUrl(orderWaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo to-[#8A63FF] hover:from-navy hover:to-indigo text-white font-heading font-bold text-sm shadow-md shadow-[#8A63FF]/25 transition-all"
                >
                  <MessageCircle size={17} />
                  <span>Pesan Sekarang</span>
                </a>

                <a
                  href={buildWaUrl(consultWaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border-2 border-indigo text-indigo hover:bg-[#FAF9FF] font-heading font-bold text-sm transition-colors"
                >
                  <span>Konsultasi Desain</span>
                </a>
              </div>

              {/* Utility Row: Share & Back */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-heading font-bold text-gray-500">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 hover:text-indigo transition-colors"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-green-600" />
                      <span className="text-green-600">Link Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Share2 size={14} />
                      <span>Bagikan</span>
                    </>
                  )}
                </button>

                <Link
                  href="/produk"
                  className="inline-flex items-center gap-1 hover:text-indigo transition-colors"
                >
                  <ArrowLeft size={14} />
                  <span>Semua Produk</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ================= RELATED PRODUCTS ("PRODUK LAINNYA") ================= */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-black text-xl sm:text-2xl text-navy">
                Produk Lainnya dari KUB Dollyverse
              </h2>
              <Link
                href="/produk"
                className="text-xs sm:text-sm font-heading font-bold text-indigo hover:underline"
              >
                Lihat Semua
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/produk/${item.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-purple-100 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-square overflow-hidden bg-lilac/30">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt || item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5 sm:p-4 flex flex-col flex-1">
                    <span className="text-[10px] font-heading font-bold text-[#8A63FF] uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="font-heading font-bold text-navy text-sm sm:text-base mt-0.5 group-hover:text-indigo transition-colors">
                      {item.name}
                    </h3>
                    <div className="mt-auto pt-2 font-heading font-extrabold text-ink text-sm sm:text-base">
                      <span className="text-[11px] font-medium text-gray-400 mr-1">Mulai</span>
                      {formatRupiah(item.price)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ================= FULLSCREEN INTERACTIVE ZOOM VIEWER ================= */}
      <AnimatePresence>
        {isFullscreenZoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setIsFullscreenZoom(false)
              setZoomLevel(2)
            }}
            className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-4"
          >
            {/* Top Controls Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl flex items-center justify-between gap-3 mb-4 text-white"
            >
              <div className="min-w-0">
                <p className="font-heading font-bold text-sm sm:text-base truncate">
                  {product.name}
                </p>
                <p className="text-xs text-white/60">
                  Gerakkan kursor atau gunakan tombol zoom ({Math.round(zoomLevel * 100)}%)
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(1, +(z - 0.4).toFixed(1)))}
                  aria-label="Perkecil zoom"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <ZoomOut size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel(1)}
                  aria-label="Reset zoom"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <RotateCcw size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(3, +(z + 0.4).toFixed(1)))}
                  aria-label="Perbesar zoom"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <ZoomIn size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsFullscreenZoom(false)
                    setZoomLevel(2)
                  }}
                  aria-label="Tutup mode zoom"
                  className="p-2 rounded-full bg-[#8A63FF] hover:bg-indigo text-white transition-colors ml-1"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Interactive Zoomable Canvas */}
            <div
              onClick={(e) => {
                e.stopPropagation()
                setZoomLevel((z) => (z > 1.2 ? 1 : 2.2))
              }}
              onMouseMove={handleImageMouseMove}
              className={`relative w-full max-w-3xl aspect-square sm:aspect-[4/3] max-h-[78vh] rounded-2xl overflow-hidden bg-ink border border-white/15 ${
                zoomLevel > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <img
                src={activeImage}
                alt={product.imageAlt || product.name}
                style={{
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  transform: `scale(${zoomLevel})`,
                }}
                className="w-full h-full object-contain transition-transform duration-150 ease-out will-change-transform select-none"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

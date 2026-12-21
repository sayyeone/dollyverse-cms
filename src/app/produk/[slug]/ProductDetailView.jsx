'use client';

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
  X,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  Check,
  ArrowLeft,
  ArrowRight,
  PencilLine,
  Copy,
  Send,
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

  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = gallery[activeIndex] || gallery[0]
  const [qty, setQty] = useState(minQty)
  const [note, setNote] = useState('')
  const [showNoteInput, setShowNoteInput] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showShareMenu, setShowShareMenu] = useState(false)

  // Shopee / Tokopedia style hover zoom & fullscreen lightbox viewer
  const [isHoverZooming, setIsHoverZooming] = useState(false)
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 })
  const [isFullscreenZoom, setIsFullscreenZoom] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(1)

  const handlePrevImage = (e) => {
    if (e) e.stopPropagation()
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
    setZoomLevel(1)
  }

  const handleNextImage = (e) => {
    if (e) e.stopPropagation()
    setActiveIndex((prev) => (prev + 1) % gallery.length)
    setZoomLevel(1)
  }

  const toggleBrowserFullscreen = async (e) => {
    e.stopPropagation()
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      // ignore if browser blocks fullscreen API
    }
  }

  const openLightbox = () => {
    setZoomLevel(1)
    setIsFullscreenZoom(true)
  }

  const closeLightbox = () => {
    setIsFullscreenZoom(false)
    setZoomLevel(1)
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    }
  }

  useEffect(() => {
    if (!isFullscreenZoom) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox()
      } else if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
        setZoomLevel(1)
      } else if (e.key === 'ArrowRight' && gallery.length > 1) {
        setActiveIndex((prev) => (prev + 1) % gallery.length)
        setZoomLevel(1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isFullscreenZoom, gallery.length])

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

  const getShareData = () => {
    const url = typeof window !== 'undefined' ? window.location.href : ''
    const text = `Cek ${product.name} dari KUB Dollyverse Surabaya (Mulai ${formatRupiah(product.price)})`
    return { title: `${product.name} — KUB Dollyverse`, text, url }
  }

  const handleShare = async () => {
    const shareData = getShareData()
    // Use native OS share sheet on mobile / supported browsers (WA, IG, Telegram, etc.)
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData)
        return
      } catch (err) {
        if (err?.name === 'AbortError') return
      }
    }
    // Fallback on desktop: toggle quick share popover (WA, Telegram, Facebook, X, Copy Link)
    setShowShareMenu((prev) => !prev)
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => {
        setCopied(false)
        setShowShareMenu(false)
      }, 1500)
    } catch {
      // ignore clipboard errors
    }
  }

  const shareData = getShareData()
  const shareChannels = [
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${shareData.text}\n${shareData.url}`)}`,
      color: 'hover:bg-emerald-50 hover:text-emerald-700',
    },
    {
      label: 'Telegram',
      href: `https://t.me/share/url?url=${encodeURIComponent(shareData.url)}&text=${encodeURIComponent(shareData.text)}`,
      color: 'hover:bg-sky-50 hover:text-sky-700',
    },
    {
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareData.url)}`,
      color: 'hover:bg-blue-50 hover:text-blue-700',
    },
    {
      label: 'X (Twitter)',
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.text)}&url=${encodeURIComponent(shareData.url)}`,
      color: 'hover:bg-gray-100 hover:text-ink',
    },
  ]

  return (
    <div className="pt-20 md:pt-24 pb-16 bg-white text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* ================= BREADCRUMB ================= */}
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
              onClick={openLightbox}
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
                  openLightbox()
                }}
                className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink/80 hover:bg-indigo text-white text-xs font-heading font-semibold backdrop-blur-md shadow-md transition-colors"
              >
                <Maximize2 size={13} />
                <span>Perbesar</span>
              </button>
            </div>

            {/* Thumbnail Strip — Flex-wrapped to match exact count without empty slots */}
            {gallery.length > 1 && (
              <div className="flex flex-wrap items-center gap-2.5">
                {gallery.map((imgSrc, idx) => {
                  const isSelected = activeIndex === idx
                  return (
                    <button
                      key={`${imgSrc}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Lihat foto ${idx + 1}`}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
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
          </div>

          {/* ================= COL 2: PRODUCT DETAIL (lg:col-span-5) ================= */}
          <div className="lg:col-span-5 space-y-6">
            {/* Title & Price Header — Clear Hierarchy: Larger Title, Distinct Price */}
            <div className="space-y-3 pb-5 border-b border-gray-100">
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-[34px] text-navy leading-tight tracking-tight">
                {product.name}
              </h1>

              <div>
                <div className="text-xs font-sans text-gray-400">
                  {product.priceLabel || 'Mulai dari'}
                </div>
                <div className="font-heading font-bold text-xl sm:text-2xl text-indigo leading-tight mt-0.5">
                  {formatRupiah(product.price)}
                  <span className="text-sm font-sans font-normal text-gray-400 ml-1.5">
                    / {product.unit || 'pcs'}
                  </span>
                </div>
              </div>
            </div>

            {/* Detail Produk Section */}
            <div className="space-y-5">
              <div className="border-b border-gray-200">
                <h2 className="inline-block pb-3 text-sm font-heading font-bold text-indigo border-b-2 border-[#8A63FF]">
                  Detail Produk
                </h2>
              </div>

              {/* Clean Key-Value Spec List */}
              <dl className="space-y-2.5 text-xs sm:text-sm">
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
                {product.specs?.sizes && (
                  <div className="flex gap-2">
                    <dt className="text-gray-400 w-32 shrink-0">Ukuran</dt>
                    <dd className="text-ink font-medium">{product.specs.sizes}</dd>
                  </div>
                )}
              </dl>

              {/* Product Description (includes printing method & production estimate) */}
              <div className="space-y-3 text-gray-600 font-sans text-sm leading-relaxed pt-1">
                <p>{product.description}</p>
                {(product.specs?.method || product.specs?.estimate) && (
                  <p>
                    {product.specs?.method && (
                      <>
                        Dikerjakan menggunakan teknik cetak{' '}
                        <strong className="font-semibold text-navy">{product.specs.method}</strong>
                      </>
                    )}
                    {product.specs?.method && product.specs?.estimate && ' '}
                    {product.specs?.estimate && (
                      <>
                        dengan estimasi pengerjaan{' '}
                        <strong className="font-semibold text-navy">{product.specs.estimate}</strong>.
                      </>
                    )}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ================= COL 3: STICKY ORDER & QUANTITY CARD (lg:col-span-3) ================= */}
          <div className="lg:col-span-3 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-purple-200/80 bg-white shadow-sm p-5 space-y-4">
              <h2 className="font-heading font-bold text-navy text-base">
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
                  <p className="font-heading font-semibold text-xs text-navy truncate">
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
                  <span className="font-heading font-extrabold text-lg text-navy">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 mt-1">
                  Harga final menyesuaikan desain & jumlah (grosir lebih hemat).
                </p>
              </div>

              {/* Primary & Secondary CTAs — Side-by-side on mobile/tablet without overflow, stacked on desktop sidebar */}
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-2.5 pt-1">
                <a
                  href={buildWaUrl(orderWaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-w-0 inline-flex items-center justify-center gap-1.5 py-2.5 sm:py-3 px-2.5 sm:px-4 rounded-xl bg-gradient-to-r from-indigo to-[#8A63FF] hover:from-navy hover:to-indigo text-white font-heading font-bold text-[11px] sm:text-sm text-center leading-tight shadow-md shadow-[#8A63FF]/25 transition-all"
                >
                  <MessageCircle size={14} className="shrink-0 hidden min-[380px]:inline" />
                  <span>Pesan Sekarang</span>
                </a>

                <a
                  href={buildWaUrl(consultWaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-w-0 inline-flex items-center justify-center gap-1.5 py-2.5 sm:py-3 px-2.5 sm:px-4 rounded-xl border-2 border-indigo text-indigo hover:bg-[#FAF9FF] font-heading font-bold text-[11px] sm:text-sm text-center leading-tight transition-colors"
                >
                  <span>Konsultasi Desain</span>
                </a>
              </div>

              {/* Utility Row: Share (Native Web Share + Desktop Popover) & Back */}
              <div className="relative pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-heading font-bold text-gray-500">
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

                {/* Desktop Quick Share Popover */}
                <AnimatePresence>
                  {showShareMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 bottom-10 z-30 w-52 rounded-2xl bg-white border border-purple-100 shadow-xl p-2 space-y-0.5 font-sans"
                    >
                      <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-gray-100 mb-1">
                        <span className="text-[11px] font-heading font-bold text-navy uppercase tracking-wider">
                          Bagikan Produk
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowShareMenu(false)}
                          aria-label="Tutup menu bagikan"
                          className="text-gray-400 hover:text-ink"
                        >
                          <X size={13} />
                        </button>
                      </div>

                      {shareChannels.map((channel) => (
                        <a
                          key={channel.label}
                          href={channel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setShowShareMenu(false)}
                          className={`flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium text-gray-700 transition-colors ${channel.color}`}
                        >
                          <Send size={13} className="shrink-0 opacity-70" />
                          <span>{channel.label}</span>
                        </a>
                      ))}

                      <button
                        type="button"
                        onClick={handleCopyLink}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium text-gray-700 hover:bg-[#FAF9FF] hover:text-indigo transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check size={13} className="text-green-600 shrink-0" />
                            <span className="text-green-600 font-semibold">Link Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} className="shrink-0 opacity-70" />
                            <span>Salin Link</span>
                          </>
                        )}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* ================= RELATED PRODUCTS ("PRODUK LAINNYA") ================= */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-lg sm:text-xl text-navy">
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
                    <h3 className="font-heading font-semibold text-navy text-sm sm:text-base mt-0.5 group-hover:text-indigo transition-colors">
                      {item.name}
                    </h3>
                    <div className="mt-auto pt-2 font-heading font-extrabold text-indigo text-sm sm:text-base">
                      <span className="text-[11px] font-normal text-gray-400 mr-1">Mulai</span>
                      {formatRupiah(item.price)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ================= FULLSCREEN GALLERY LIGHTBOX VIEWER ================= */}
      <AnimatePresence>
        {isFullscreenZoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-8"
          >
            {/* Top-left Image Counter (e.g. 1 / 3) */}
            <div className="fixed top-4 left-4 sm:top-5 sm:left-6 z-20 text-white/90 font-sans text-xs sm:text-sm font-medium select-none">
              {activeIndex + 1} / {gallery.length}
            </div>

            {/* Top-right Minimal Toolbar (Zoom, Fullscreen, Close) */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="fixed top-3 right-3 sm:top-4 sm:right-5 z-20 flex items-center gap-1.5 text-white"
            >
              <button
                type="button"
                onClick={() => setZoomLevel((z) => (z > 1 ? 1 : 2))}
                aria-label={zoomLevel > 1 ? 'Perkecil gambar' : 'Perbesar gambar'}
                title={zoomLevel > 1 ? 'Reset Zoom (100%)' : 'Zoom (200%)'}
                className="p-2.5 rounded-full hover:bg-white/15 text-white/90 hover:text-white transition-colors"
              >
                {zoomLevel > 1 ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
              </button>
              <button
                type="button"
                onClick={toggleBrowserFullscreen}
                aria-label="Layar penuh"
                title="Layar penuh"
                className="p-2.5 rounded-full hover:bg-white/15 text-white/90 hover:text-white transition-colors"
              >
                <Maximize2 size={18} />
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup lightbox"
                title="Tutup (Esc)"
                className="p-2.5 rounded-full hover:bg-white/15 text-white/90 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Left / Right Navigation Arrows */}
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="Foto sebelumnya"
                  className="fixed left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/35 hover:bg-black/60 text-white transition-colors"
                >
                  <ArrowLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="Foto berikutnya"
                  className="fixed right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/35 hover:bg-black/60 text-white transition-colors"
                >
                  <ArrowRight size={22} />
                </button>
              </>
            )}

            {/* Centered Full-View Image Frame (opens at 100% clean view, click to toggle zoom) */}
            <motion.div
              key={activeImage}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => {
                e.stopPropagation()
                setZoomLevel((z) => (z > 1 ? 1 : 2))
              }}
              onMouseMove={handleImageMouseMove}
              className={`relative max-w-[90vw] max-h-[85vh] overflow-hidden rounded-xl shadow-2xl flex items-center justify-center ${
                zoomLevel > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <img
                src={activeImage}
                alt={`${product.name} (${activeIndex + 1} dari ${gallery.length})`}
                style={{
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  transform: `scale(${zoomLevel})`,
                }}
                className="max-w-[88vw] max-h-[84vh] w-auto h-auto object-contain transition-transform duration-200 ease-out will-change-transform select-none"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

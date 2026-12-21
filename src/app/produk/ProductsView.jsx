'use client';

import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  X,
  MessageCircle,
  LayoutGrid,
  Shirt,
  Coffee,
  ShoppingBag,
  Tag,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  Maximize2,
  Layers,
  Clock,
  Package,
  Ruler,
  Sparkles,
} from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import Badge from '@/components/ui/Badge'
import HeaderAccent from '@/components/ui/HeaderAccent'
import { products as defaultProducts, productCategories } from '@/data/products'
import { buildWaUrl } from '@/data/contact'
import { urlFor } from '@/sanity/client'

function formatRupiah(n) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
}

const defaultImages = {
  'kaos-custom': '/product-kaos.jpg',
  'polo-shirt': '/product-polo.jpg',
  hoodie: '/product-hoodie.jpg',
  jersey: '/product-jersey.jpg',
  mug: '/product-mug.jpg',
  'tote-bag': '/product-totebag.jpg',
  tumbler: '/product-tumbler.jpg',
  lanyard: '/product-lanyard.jpg',
  topi: '/product-topi.jpg',
}

const categoryIcons = {
  semua: LayoutGrid,
  Apparel: Shirt,
  Drinkware: Coffee,
  Bags: ShoppingBag,
  Accessories: Tag,
}

function mapSanityCategory(rawCat) {
  if (!rawCat) return 'Accessories'
  const lower = rawCat.toLowerCase()
  if (lower.includes('kaos') || lower.includes('sablon') || lower.includes('apparel') || lower.includes('baju') || lower.includes('hoodie') || lower.includes('polo') || lower.includes('jersey')) {
    return 'Apparel'
  }
  if (lower.includes('mug') || lower.includes('tumbler') || lower.includes('drink')) {
    return 'Drinkware'
  }
  if (lower.includes('bag') || lower.includes('tas') || lower.includes('tote')) {
    return 'Bags'
  }
  return 'Accessories'
}

export default function ProductsView({ sanityProducts = [] }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('semua')
  const [selectedProduct, setSelectedProduct] = useState(null)

  // Shopee-style zoom states inside detail modal
  const [isHoverZooming, setIsHoverZooming] = useState(false)
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 })
  const [isFullscreenZoom, setIsFullscreenZoom] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(1.8)

  const hasSanity = sanityProducts && sanityProducts.length > 0

  const items = useMemo(() => {
    if (hasSanity) {
      return sanityProducts.map((p) => {
        const matchedDefault = defaultProducts.find(
          (d) => d.slug === p.slug?.current || d.name.toLowerCase() === p.name?.toLowerCase()
        )
        return {
          id: p._id,
          name: p.name,
          category: mapSanityCategory(p.category || matchedDefault?.category),
          description:
            p.description ||
            matchedDefault?.description ||
            'Produk custom berkualitas dari KUB Dollyverse Surabaya dengan hasil cetak tajam dan tahan lama.',
          price: p.price || matchedDefault?.price || 55000,
          priceLabel: p.priceLabel || 'Mulai dari',
          badge: p.badge || null,
          imageSrc: p.image ? urlFor(p.image)?.url() : matchedDefault?.imageSrc || '/product-kaos.jpg',
          imageAlt: p.imageAlt || p.name,
          specs: matchedDefault?.specs || {
            material: 'Bahan pilihan berkualitas standar distro & merchandise',
            method: 'Sablon DTF / Sublimasi / Manual',
            minOrder: 'Konsultasikan jumlah pesanan via WhatsApp',
            estimate: '3 – 5 hari kerja',
            sizes: 'Tersedia berbagai ukuran & variasi',
          },
          highlights: matchedDefault?.highlights || [
            'Desain bebas custom sesuai identitas brand atau komunitas',
            'Hasil cetak tajam, rapi, dan awet digunakan',
            'Konsultasi desain gratis bersama tim KUB Dollyverse',
          ],
          waText: p.waText || `Halo Dollyverse, saya ingin pesan produk: ${p.name}. Bisa bantu saya?`,
        }
      })
    }

    return defaultProducts.map((p) => ({
      ...p,
      imageSrc: p.imageSrc || defaultImages[p.id] || '/product-kaos.jpg',
    }))
  }, [hasSanity, sanityProducts])

  // Compute category counts dynamically
  const categoryCounts = useMemo(() => {
    const counts = { semua: items.length }
    for (const item of items) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [items])

  // Filter items by active category + search query
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return items.filter((item) => {
      const matchCategory = activeCategory === 'semua' || item.category === activeCategory
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q))
      return matchCategory && matchSearch
    })
  }, [items, activeCategory, searchQuery])

  // Lock body scroll & handle Escape key when modal is open
  useEffect(() => {
    if (!selectedProduct) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isFullscreenZoom) {
          setIsFullscreenZoom(false)
          setZoomLevel(1.8)
        } else {
          setSelectedProduct(null)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProduct, isFullscreenZoom])

  const openDetailModal = (product) => {
    setSelectedProduct(product)
    setIsHoverZooming(false)
    setIsFullscreenZoom(false)
    setZoomLevel(1.8)
    setZoomOrigin({ x: 50, y: 50 })
  }

  const closeDetailModal = () => {
    setIsFullscreenZoom(false)
    setIsHoverZooming(false)
    setSelectedProduct(null)
  }

  const handleImageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100))
    setZoomOrigin({ x, y })
  }

  return (
    <>
      {/* ================= PAGE HEADER WITH BATIK ACCENTS ================= */}
      <div className="pt-28 md:pt-36 pb-16 md:pb-20 bg-navy relative overflow-hidden">
        <HeaderAccent />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              title="Custom Sesukamu, Mulai 10 Pcs"
              subtitle="Pilih produk, cek detail spesifikasi, lalu chat WhatsApp — kami siap bantu wujudkan desainmu."
              light
            />
          </motion.div>
        </div>
      </div>

      {/* ================= CATALOG SECTION ================= */}
      <div className="py-12 md:py-16 bg-[#FAF9FF] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          {/* Search Bar & Category Filter Pills */}
          <div className="mb-10 space-y-5">
            {/* Search Input */}
            <div className="relative max-w-xl">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo/60 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari tumbler, mug, tote bag, kaos, lanyard..."
                aria-label="Cari produk custom"
                className="w-full pl-11 pr-11 py-3.5 rounded-full bg-white border border-purple-200/80 text-sm text-ink placeholder:text-gray-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#8A63FF]/40 focus:border-[#8A63FF] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-indigo hover:bg-lilac/60 transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              {productCategories.map((cat) => {
                const Icon = categoryIcons[cat.id] || Tag
                const count = categoryCounts[cat.id] || 0
                const isActive = activeCategory === cat.id

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-heading font-bold transition-all duration-200 border ${
                      isActive
                        ? 'bg-navy text-white border-navy shadow-md shadow-indigo/15'
                        : 'bg-white text-ink/80 border-purple-200/80 hover:border-[#8A63FF] hover:text-indigo'
                    }`}
                  >
                    <Icon size={15} className={isActive ? 'text-[#C4B5FD]' : 'text-indigo/70'} />
                    <span>{cat.label}</span>
                    <span
                      className={`inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-full text-[11px] font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#ECE7FE] text-indigo'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Product Grid or Empty State */}
          {filteredItems.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-3xl border border-purple-100 shadow-xs px-6">
              <div className="w-14 h-14 rounded-2xl bg-[#ECE7FE] text-indigo flex items-center justify-center mx-auto mb-4">
                <Search size={24} />
              </div>
              <h3 className="font-heading font-bold text-navy text-lg mb-1">
                Produk tidak ditemukan
              </h3>
              <p className="text-gray-500 text-sm max-w-md mx-auto mb-5">
                Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo; untuk melihat seluruh katalog KUB Dollyverse.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setActiveCategory('semua')
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo hover:bg-navy text-white text-sm font-heading font-bold transition-colors"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
              {filteredItems.map((product, i) => (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.25) }}
                  className="group bg-white rounded-3xl overflow-hidden border border-purple-100/90 shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:shadow-indigo/10 transition-all duration-300 flex flex-col"
                >
                  {/* Product Image (Clickable to open detail & zoom) */}
                  <div
                    onClick={() => openDetailModal(product)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        openDetailModal(product)
                      }
                    }}
                    aria-label={`Lihat detail dan zoom ${product.name}`}
                    className="relative aspect-[4/3] m-3 mb-0 rounded-2xl overflow-hidden bg-lilac/40 cursor-pointer"
                  >
                    <img
                      src={product.imageSrc}
                      alt={product.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {product.badge && (
                      <div className="absolute top-3 left-3 z-10">
                        <Badge>{product.badge}</Badge>
                      </div>
                    )}
                    {/* Subtle Zoom Hover Cue */}
                    <div className="absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-indigo shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200">
                      <ZoomIn size={17} />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 pt-4 flex flex-col gap-2 flex-1">
                    <span className="text-[11px] font-heading font-bold text-[#8A63FF] uppercase tracking-widest">
                      {product.category}
                    </span>
                    <h3
                      onClick={() => openDetailModal(product)}
                      className="font-heading font-extrabold text-navy text-lg leading-snug cursor-pointer group-hover:text-indigo transition-colors"
                    >
                      {product.name}
                    </h3>
                    <p className="text-gray-500 font-sans text-xs sm:text-sm leading-relaxed line-clamp-2">
                      {product.description}
                    </p>

                    <div className="mt-auto pt-3">
                      <div className="font-heading font-extrabold text-ink text-lg leading-none">
                        <span className="text-xs font-semibold text-gray-500 mr-1.5">Mulai</span>
                        {formatRupiah(product.price)}
                      </div>
                    </div>
                  </div>

                  {/* Dual Action Buttons: Detail & Pesan WA */}
                  <div className="px-5 pb-5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => openDetailModal(product)}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full border border-purple-200 bg-white text-navy font-heading font-bold text-xs sm:text-sm hover:border-indigo hover:text-indigo hover:bg-[#FAF9FF] transition-all duration-200"
                    >
                      <span>Detail</span>
                    </button>

                    <a
                      href={buildWaUrl(product.waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-gradient-to-r from-indigo to-[#8A63FF] hover:from-navy hover:to-indigo text-white font-heading font-bold text-xs sm:text-sm shadow-sm hover:shadow-md hover:shadow-[#8A63FF]/30 transition-all duration-200"
                    >
                      <MessageCircle size={15} />
                      <span>Pesan WA</span>
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ================= SHOPEE-STYLE PRODUCT DETAIL & ZOOM MODAL ================= */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDetailModal}
            className="fixed inset-0 z-50 bg-ink/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-purple-100 my-auto max-h-[92vh] flex flex-col"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeDetailModal}
                aria-label="Tutup detail produk"
                className="absolute top-3.5 right-3.5 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-navy hover:text-white text-ink shadow-md border border-gray-200 flex items-center justify-center transition-colors"
              >
                <X size={18} />
              </button>

              {/* Modal Body Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto">
                {/* LEFT COLUMN: SHOPEE-STYLE INTERACTIVE ZOOM IMAGE */}
                <div className="md:col-span-6 bg-[#F6F4FE] p-4 sm:p-6 flex flex-col justify-center gap-3">
                  <div
                    onMouseEnter={() => setIsHoverZooming(true)}
                    onMouseLeave={() => setIsHoverZooming(false)}
                    onMouseMove={handleImageMouseMove}
                    onClick={() => {
                      setIsFullscreenZoom(true)
                      setZoomLevel(2)
                    }}
                    className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white border border-purple-100 shadow-sm cursor-zoom-in group"
                  >
                    <img
                      src={selectedProduct.imageSrc}
                      alt={selectedProduct.imageAlt}
                      style={{
                        transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        transform: isHoverZooming ? 'scale(2.2)' : 'scale(1)',
                      }}
                      className="w-full h-full object-cover transition-transform duration-150 ease-out will-change-transform select-none"
                    />

                    {selectedProduct.badge && (
                      <div className="absolute top-3 left-3 z-10 pointer-events-none">
                        <Badge>{selectedProduct.badge}</Badge>
                      </div>
                    )}

                    {/* Floating Fullscreen Zoom Button */}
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

                  {/* Zoom Hint Strip */}
                  <div className="flex items-center justify-between text-[11px] sm:text-xs text-gray-500 px-1">
                    <span className="inline-flex items-center gap-1.5">
                      <ZoomIn size={14} className="text-[#8A63FF]" />
                      <span className="hidden sm:inline">Arahkan kursor pada foto untuk zoom detail</span>
                      <span className="sm:hidden">Ketuk foto untuk memperbesar detail</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsFullscreenZoom(true)
                        setZoomLevel(2)
                      }}
                      className="font-heading font-bold text-indigo hover:underline"
                    >
                      Mode Zoom
                    </button>
                  </div>
                </div>

                {/* RIGHT COLUMN: PRODUCT EXPLANATION & SPECS */}
                <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#ECE7FE] text-indigo font-heading font-bold text-[11px] uppercase tracking-wider mb-2">
                        {selectedProduct.category}
                      </span>
                      <h2 className="font-heading font-black text-2xl sm:text-3xl text-navy leading-tight pr-8">
                        {selectedProduct.name}
                      </h2>
                      <div className="mt-2.5 flex items-baseline gap-2">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                          {selectedProduct.priceLabel}
                        </span>
                        <span className="font-heading font-black text-2xl text-indigo">
                          {formatRupiah(selectedProduct.price)}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-600 font-sans text-sm leading-relaxed">
                      {selectedProduct.description}
                    </p>

                    {/* Specifications Grid */}
                    {selectedProduct.specs && (
                      <div className="rounded-2xl bg-[#FAF9FF] border border-purple-100 p-4 space-y-2.5">
                        <div className="font-heading font-bold text-xs uppercase tracking-wider text-indigo mb-1">
                          Spesifikasi Produk
                        </div>
                        <div className="grid grid-cols-1 gap-2 text-xs sm:text-sm">
                          <div className="flex items-start gap-2.5">
                            <Layers size={15} className="text-[#8A63FF] shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-navy">Bahan: </span>
                              <span className="text-gray-600">{selectedProduct.specs.material}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <Sparkles size={15} className="text-[#8A63FF] shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-navy">Teknik Cetak: </span>
                              <span className="text-gray-600">{selectedProduct.specs.method}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <Package size={15} className="text-[#8A63FF] shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-navy">Minimal Order: </span>
                              <span className="text-gray-600">{selectedProduct.specs.minOrder}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <Ruler size={15} className="text-[#8A63FF] shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-navy">Ukuran: </span>
                              <span className="text-gray-600">{selectedProduct.specs.sizes}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <Clock size={15} className="text-[#8A63FF] shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-navy">Estimasi: </span>
                              <span className="text-gray-600">{selectedProduct.specs.estimate}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Highlights */}
                    {selectedProduct.highlights && selectedProduct.highlights.length > 0 && (
                      <ul className="space-y-2">
                        {selectedProduct.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                            <CheckCircle2 size={16} className="text-[#8A63FF] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Modal Bottom CTA */}
                  <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-3">
                    <a
                      href={buildWaUrl(selectedProduct.waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo to-[#8A63FF] hover:from-navy hover:to-indigo text-white font-heading font-bold text-sm py-3.5 px-6 rounded-full shadow-lg shadow-[#8A63FF]/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      <MessageCircle size={17} />
                      <span>Pesan Sekarang</span>
                      <ArrowRight size={15} />
                    </a>

                    <button
                      type="button"
                      onClick={closeDetailModal}
                      className="w-full sm:w-auto px-5 py-3.5 rounded-full border border-gray-200 hover:border-indigo text-gray-600 hover:text-indigo font-heading font-bold text-sm transition-colors"
                    >
                      Tutup
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= FULLSCREEN INTERACTIVE ZOOM VIEWER (SHOPEE-STYLE) ================= */}
      <AnimatePresence>
        {selectedProduct && isFullscreenZoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setIsFullscreenZoom(false)
              setZoomLevel(1.8)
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
                  {selectedProduct.name}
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
                    setZoomLevel(1.8)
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
                src={selectedProduct.imageSrc}
                alt={selectedProduct.imageAlt}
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
    </>
  )
}

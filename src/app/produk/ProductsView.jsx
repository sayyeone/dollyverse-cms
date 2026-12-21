'use client';

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Search,
  X,
  MessageCircle,
  LayoutGrid,
  Shirt,
  Coffee,
  ShoppingBag,
  Tag,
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
  if (
    lower.includes('kaos') ||
    lower.includes('sablon') ||
    lower.includes('apparel') ||
    lower.includes('baju') ||
    lower.includes('hoodie') ||
    lower.includes('polo') ||
    lower.includes('jersey')
  ) {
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

  const hasSanity = sanityProducts && sanityProducts.length > 0

  const items = useMemo(() => {
    if (hasSanity) {
      return sanityProducts.map((p) => {
        const matchedDefault = defaultProducts.find(
          (d) => d.slug === p.slug?.current || d.name.toLowerCase() === p.name?.toLowerCase()
        )
        return {
          id: p._id,
          slug: p.slug?.current || matchedDefault?.slug || p._id,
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
          waText: p.waText || `Halo Dollyverse, saya ingin pesan produk: ${p.name}. Bisa bantu saya?`,
        }
      })
    }

    return defaultProducts.map((p) => ({
      ...p,
      imageSrc: p.imageSrc || defaultImages[p.id] || '/product-kaos.jpg',
    }))
  }, [hasSanity, sanityProducts])

  const categoryCounts = useMemo(() => {
    const counts = { semua: items.length }
    for (const item of items) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [items])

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
                  {/* Product Image -> Navigate to /produk/[slug] */}
                  <Link
                    href={`/produk/${product.slug}`}
                    className="relative aspect-[4/3] m-3 mb-0 rounded-2xl overflow-hidden bg-lilac/40 block"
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
                  </Link>

                  {/* Card Body */}
                  <div className="p-5 pt-4 flex flex-col gap-2 flex-1">
                    <span className="text-[11px] font-heading font-bold text-[#8A63FF] uppercase tracking-widest">
                      {product.category}
                    </span>
                    <Link href={`/produk/${product.slug}`}>
                      <h3 className="font-heading font-extrabold text-navy text-lg leading-snug group-hover:text-indigo transition-colors">
                        {product.name}
                      </h3>
                    </Link>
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

                  {/* Dual Action Buttons: Detail (/produk/[slug]) & Pesan WA */}
                  <div className="px-5 pb-5 grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/produk/${product.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full border border-purple-200 bg-white text-navy font-heading font-bold text-xs sm:text-sm hover:border-indigo hover:text-indigo hover:bg-[#FAF9FF] transition-all duration-200"
                    >
                      <span>Detail</span>
                    </Link>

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
    </>
  )
}

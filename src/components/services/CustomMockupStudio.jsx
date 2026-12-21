'use client';

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Shirt,
  ShoppingBag,
  Upload,
  Trash2,
  RotateCcw,
  Download,
  MessageCircle,
  Move,
  Type,
  Sparkles,
  AlignCenter,
  Minus,
  Plus,
} from 'lucide-react'
import { buildWaUrl } from '@/data/contact'

const PRODUCTS = {
  kaos: {
    id: 'kaos',
    label: 'Kaos Custom',
    minQty: 10,
    price: 55000,
    hasSides: true,
    colors: [
      { id: 'black', name: 'Hitam', hex: '#1B1B1F', isDark: true },
      { id: 'white', name: 'Putih', hex: '#F8F8FA', isDark: false },
      { id: 'navy', name: 'Navy', hex: '#1E2A4A', isDark: true },
      { id: 'purple', name: 'Ungu Dolly', hex: '#4A3C9E', isDark: true },
      { id: 'cream', name: 'Cream', hex: '#EFE8D8', isDark: false },
      { id: 'maroon', name: 'Maroon', hex: '#641E2B', isDark: true },
      { id: 'sage', name: 'Sage', hex: '#6D7E6A', isDark: true },
    ],
  },
  totebag: {
    id: 'totebag',
    label: 'Tote Bag Kanvas',
    minQty: 1,
    price: 24500,
    hasSides: false,
    colors: [
      { id: 'natural', name: 'Natural Cream', hex: '#EFE7D6', isDark: false },
      { id: 'black', name: 'Hitam', hex: '#1C1C21', isDark: true },
      { id: 'white', name: 'Putih', hex: '#F8F8FA', isDark: false },
      { id: 'navy', name: 'Navy', hex: '#1E2A4A', isDark: true },
    ],
  },
}

const DEFAULT_ART = {
  image: null,
  fileName: '',
  x: 0,
  y: 0,
  scale: 75,
  rotate: 0,
  text: '',
  textColor: '#FFFFFF',
}

function formatRupiah(n) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
}

function TshirtSvg({ fill, isDark, side }) {
  const stroke = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(20,24,42,0.14)'
  const collarShade = isDark ? 'rgba(0,0,0,0.45)' : 'rgba(20,24,42,0.10)'
  return (
    <svg
      viewBox="0 0 420 460"
      className="w-full h-full drop-shadow-[0_18px_32px_rgba(24,24,48,0.16)] select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="shirtSheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.09' : '0.45'} />
          <stop offset="55%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity={isDark ? '0.25' : '0.09'} />
        </linearGradient>
      </defs>

      {/* Main Garment Silhouette */}
      <path
        d="M150 42 C166 58 254 58 270 42 L316 56 L392 132 L344 188 L308 158 L308 424 C308 432 301 438 292 438 L128 438 C119 438 112 432 112 424 L112 158 L76 188 L28 132 L104 56 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Fabric Shading Overlay */}
      <path
        d="M150 42 C166 58 254 58 270 42 L316 56 L392 132 L344 188 L308 158 L308 424 C308 432 301 438 292 438 L128 438 C119 438 112 432 112 424 L112 158 L76 188 L28 132 L104 56 Z"
        fill="url(#shirtSheen)"
      />

      {/* Collar Detail (Front deeper scoop vs Back higher crew) */}
      {side === 'front' ? (
        <>
          <path
            d="M150 42 C166 86 254 86 270 42 C252 62 168 62 150 42 Z"
            fill={collarShade}
          />
          <path
            d="M144 45 C163 96 257 96 276 45"
            fill="none"
            stroke={stroke}
            strokeWidth="2"
          />
        </>
      ) : (
        <>
          <path
            d="M150 42 C172 64 248 64 270 42 C250 52 170 52 150 42 Z"
            fill={collarShade}
          />
          <path
            d="M146 44 C170 70 250 70 274 44"
            fill="none"
            stroke={stroke}
            strokeWidth="2"
          />
        </>
      )}

      {/* Sleeve & Hem Stitching Hints */}
      <path d="M112 158 L104 56" stroke={stroke} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.65" />
      <path d="M308 158 L316 56" stroke={stroke} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.65" />
      <line x1="114" y1="426" x2="306" y2="426" stroke={stroke} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.65" />
    </svg>
  )
}

function ToteBagSvg({ fill, isDark }) {
  const stroke = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(20,24,42,0.16)'
  return (
    <svg
      viewBox="0 0 420 460"
      className="w-full h-full drop-shadow-[0_18px_32px_rgba(24,24,48,0.16)] select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="toteSheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.08' : '0.42'} />
          <stop offset="60%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity={isDark ? '0.28' : '0.1'} />
        </linearGradient>
      </defs>

      {/* Straps */}
      <path
        d="M148 164 L148 92 C148 48 272 48 272 92 L272 164"
        fill="none"
        stroke={fill}
        strokeWidth="20"
        strokeLinecap="round"
      />
      <path
        d="M148 164 L148 92 C148 48 272 48 272 92 L272 164"
        fill="none"
        stroke={stroke}
        strokeWidth="2"
      />

      {/* Bag Body */}
      <path
        d="M92 156 L328 156 L320 422 C320 432 312 438 302 438 L118 438 C108 438 100 432 100 422 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M92 156 L328 156 L320 422 C320 432 312 438 302 438 L118 438 C108 438 100 432 100 422 Z"
        fill="url(#toteSheen)"
      />

      {/* Top Hem Stitch */}
      <line x1="96" y1="176" x2="324" y2="176" stroke={stroke} strokeWidth="1.4" strokeDasharray="4 3" opacity="0.7" />
    </svg>
  )
}

export default function CustomMockupStudio() {
  const [productType, setProductType] = useState('kaos')
  const [side, setSide] = useState('front')
  const [selectedColorId, setSelectedColorId] = useState('black')
  const [qty, setQty] = useState(10)
  const [showGuide, setShowGuide] = useState(true)
  const [isDownloading, setIsDownloading] = useState(false)

  // Separate artwork layers per product & side
  const [artworks, setArtworks] = useState({
    kaos_front: { ...DEFAULT_ART },
    kaos_back: { ...DEFAULT_ART },
    totebag_front: { ...DEFAULT_ART, textColor: '#2B215A' },
  })

  const fileInputRef = useRef(null)
  const dragState = useRef(null)
  const printAreaRef = useRef(null)

  const currentProduct = PRODUCTS[productType]
  const currentColor =
    currentProduct.colors.find((c) => c.id === selectedColorId) || currentProduct.colors[0]
  const artKey = `${productType}_${productType === 'kaos' ? side : 'front'}`
  const currentArt = artworks[artKey]

  const updateArt = (patch) => {
    setArtworks((prev) => ({
      ...prev,
      [artKey]: { ...prev[artKey], ...patch },
    }))
  }

  const handleProductSwitch = (nextType) => {
    setProductType(nextType)
    setSide('front')
    const nextProd = PRODUCTS[nextType]
    setSelectedColorId(nextProd.colors[0].id)
    setQty(nextProd.minQty)
  }

  const handleFileUpload = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (e) => {
      updateArt({
        image: e.target.result,
        fileName: file.name,
        x: 0,
        y: 0,
        scale: 78,
        rotate: 0,
      })
    }
    reader.readAsDataURL(file)
  }

  const handleUseSampleLogo = () => {
    updateArt({
      image: '/mascot-1.png',
      fileName: 'mascot-dollyverse.png',
      x: 0,
      y: 0,
      scale: 72,
      rotate: 0,
    })
  }

  // Pointer drag inside printable area
  const handlePointerDown = (e) => {
    if (!currentArt.image && !currentArt.text) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: currentArt.x,
      originY: currentArt.y,
    }
  }

  const handlePointerMove = (e) => {
    if (!dragState.current || !printAreaRef.current) return
    const rect = printAreaRef.current.getBoundingClientRect()
    const dx = ((e.clientX - dragState.current.startX) / rect.width) * 100
    const dy = ((e.clientY - dragState.current.startY) / rect.height) * 100
    const nextX = Math.max(-42, Math.min(42, Math.round(dragState.current.originX + dx)))
    const nextY = Math.max(-42, Math.min(42, Math.round(dragState.current.originY + dy)))
    updateArt({ x: nextX, y: nextY })
  }

  const handlePointerUp = () => {
    dragState.current = null
  }

  // Export clean PNG preview via HTML5 Canvas
  const handleDownloadMockup = async () => {
    setIsDownloading(true)
    try {
      const canvas = document.createElement('canvas')
      canvas.width = 900
      canvas.height = 980
      const ctx = canvas.getContext('2d')

      // Background
      ctx.fillStyle = '#F6F4FE'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw SVG garment onto canvas
      const isDark = currentColor.isDark
      const stroke = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(20,24,42,0.16)'
      const collarShade = isDark ? 'rgba(0,0,0,0.45)' : 'rgba(20,24,42,0.10)'

      const svgMarkup =
        productType === 'kaos'
          ? `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="920" viewBox="0 0 420 460">
              <path d="M150 42 C166 58 254 58 270 42 L316 56 L392 132 L344 188 L308 158 L308 424 C308 432 301 438 292 438 L128 438 C119 438 112 432 112 424 L112 158 L76 188 L28 132 L104 56 Z" fill="${currentColor.hex}" stroke="${stroke}" stroke-width="2"/>
              <path d="${
                side === 'front'
                  ? 'M150 42 C166 86 254 86 270 42 C252 62 168 62 150 42 Z'
                  : 'M150 42 C172 64 248 64 270 42 C250 52 170 52 150 42 Z'
              }" fill="${collarShade}"/>
            </svg>`
          : `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="920" viewBox="0 0 420 460">
              <path d="M148 164 L148 92 C148 48 272 48 272 92 L272 164" fill="none" stroke="${currentColor.hex}" stroke-width="20" stroke-linecap="round"/>
              <path d="M92 156 L328 156 L320 422 C320 432 312 438 302 438 L118 438 C108 438 100 432 100 422 Z" fill="${currentColor.hex}" stroke="${stroke}" stroke-width="2"/>
            </svg>`

      const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' })
      const svgUrl = URL.createObjectURL(svgBlob)
      await new Promise((resolve, reject) => {
        const img = new Image()
        img.onload = () => {
          ctx.drawImage(img, 30, 30, 840, 920)
          URL.revokeObjectURL(svgUrl)
          resolve()
        }
        img.onerror = reject
        img.src = svgUrl
      })

      // Printable box coordinates matching CSS overlay
      const box =
        productType === 'kaos'
          ? { left: 295, top: 275, width: 310, height: 390 }
          : { left: 270, top: 430, width: 360, height: 340 }

      const centerX = box.left + box.width / 2 + (currentArt.x / 100) * box.width
      const centerY = box.top + box.height / 2 + (currentArt.y / 100) * box.height

      if (currentArt.image) {
        await new Promise((resolve) => {
          const artImg = new Image()
          artImg.crossOrigin = 'anonymous'
          artImg.onload = () => {
            const maxDim = Math.min(box.width, box.height) * (currentArt.scale / 100)
            const ratio = Math.min(maxDim / artImg.width, maxDim / artImg.height)
            const drawW = artImg.width * ratio
            const drawH = artImg.height * ratio
            ctx.save()
            ctx.translate(centerX, centerY)
            ctx.rotate((currentArt.rotate * Math.PI) / 180)
            ctx.drawImage(artImg, -drawW / 2, -drawH / 2, drawW, drawH)
            ctx.restore()
            resolve()
          }
          artImg.onerror = resolve
          artImg.src = currentArt.image
        })
      }

      if (currentArt.text.trim()) {
        ctx.save()
        ctx.translate(centerX, centerY + (currentArt.image ? 110 : 0))
        ctx.rotate((currentArt.rotate * Math.PI) / 180)
        ctx.fillStyle = currentArt.textColor
        ctx.font = '800 32px Montserrat, sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(currentArt.text.trim(), 0, 0)
        ctx.restore()
      }

      // Subtle footer credit
      ctx.fillStyle = '#4A3C9E'
      ctx.font = '700 18px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(
        `Preview Mockup KUB Dollyverse · ${currentProduct.label} (${currentColor.name})`,
        canvas.width / 2,
        952
      )

      const link = document.createElement('a')
      link.download = `mockup-${productType}-${currentColor.id}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } finally {
      setIsDownloading(false)
    }
  }

  const subtotal = currentProduct.price * qty
  const hasFrontArt = Boolean(artworks.kaos_front.image || artworks.kaos_front.text.trim())
  const hasBackArt = Boolean(artworks.kaos_back.image || artworks.kaos_back.text.trim())

  const sidesSummary =
    productType === 'kaos'
      ? hasFrontArt && hasBackArt
        ? 'Depan & Belakang'
        : hasBackArt
        ? 'Belakang'
        : 'Depan'
      : 'Sisi Depan'

  const waMessage = [
    `Halo KUB Dollyverse, saya sudah buat preview mockup *${currentProduct.label}*:`,
    `• Warna: ${currentColor.name}`,
    `• Sisi Cetak: ${sidesSummary}`,
    `• Jumlah: ${qty} pcs`,
    `• Estimasi awal: ${formatRupiah(subtotal)}`,
    currentArt.text.trim() ? `• Teks desain: "${currentArt.text.trim()}"` : null,
    `Saya akan lampirkan gambar desain/mockupnya di chat ini ya!`,
  ]
    .filter(Boolean)
    .join('\n')

  return (
    <section
      id="studio-mockup"
      className="py-16 md:py-20 bg-[#FAF9FF] border-b border-purple-100"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <h2 className="font-heading font-black text-3xl sm:text-4xl xl:text-[42px] text-ink leading-[1.15]">
            Coba Mockup <span className="text-indigo">Desainmu</span>
          </h2>
          <p className="mt-2.5 font-sans text-gray-600 text-sm md:text-base">
            Upload logo atau gambar desainmu, atur posisi langsung di atas kaos atau tote bag, lalu unduh hasilnya dan kirim ke WhatsApp kami.
          </p>
        </div>

        {/* Main 2-Column Studio Card */}
        <div className="bg-white rounded-3xl border border-purple-200/80 shadow-lg shadow-indigo/5 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* ================= LEFT: LIVE MOCKUP CANVAS (lg:col-span-7) ================= */}
          <div className="lg:col-span-7 bg-[#F5F2FE] p-5 sm:p-8 flex flex-col justify-between gap-5 relative">
            {/* Top Bar: Product Switcher & Front/Back Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex p-1 rounded-full bg-white border border-purple-100 shadow-2xs">
                <button
                  type="button"
                  onClick={() => handleProductSwitch('kaos')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-heading font-bold transition-all ${
                    productType === 'kaos'
                      ? 'bg-navy text-white shadow-xs'
                      : 'text-gray-500 hover:text-indigo'
                  }`}
                >
                  <Shirt size={15} />
                  <span>Kaos Custom</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleProductSwitch('totebag')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-heading font-bold transition-all ${
                    productType === 'totebag'
                      ? 'bg-navy text-white shadow-xs'
                      : 'text-gray-500 hover:text-indigo'
                  }`}
                >
                  <ShoppingBag size={15} />
                  <span>Tote Bag</span>
                </button>
              </div>

              {currentProduct.hasSides && (
                <div className="inline-flex p-1 rounded-full bg-white border border-purple-100 shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setSide('front')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold transition-all ${
                      side === 'front'
                        ? 'bg-[#8A63FF] text-white'
                        : 'text-gray-500 hover:text-indigo'
                    }`}
                  >
                    Depan
                  </button>
                  <button
                    type="button"
                    onClick={() => setSide('back')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold transition-all ${
                      side === 'back'
                        ? 'bg-[#8A63FF] text-white'
                        : 'text-gray-500 hover:text-indigo'
                    }`}
                  >
                    Belakang
                  </button>
                </div>
              )}
            </div>

            {/* Garment Interactive Stage */}
            <div className="relative mx-auto w-full max-w-[400px] aspect-[420/460] flex items-center justify-center">
              {productType === 'kaos' ? (
                <TshirtSvg fill={currentColor.hex} isDark={currentColor.isDark} side={side} />
              ) : (
                <ToteBagSvg fill={currentColor.hex} isDark={currentColor.isDark} />
              )}

              {/* Interactive Printable Safe Area Overlay */}
              <div
                ref={printAreaRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`absolute flex flex-col items-center justify-center overflow-hidden touch-none ${
                  productType === 'kaos'
                    ? 'top-[25%] left-[31%] w-[38%] h-[44%]'
                    : 'top-[44%] left-[29%] w-[42%] h-[38%]'
                } ${
                  showGuide
                    ? `border border-dashed rounded-lg ${
                        currentColor.isDark ? 'border-white/35' : 'border-indigo/35'
                      }`
                    : ''
                } ${currentArt.image || currentArt.text ? 'cursor-grab active:cursor-grabbing' : ''}`}
              >
                {!currentArt.image && !currentArt.text ? (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex flex-col items-center justify-center gap-1.5 p-3 text-center transition-opacity hover:opacity-100 opacity-75 ${
                      currentColor.isDark ? 'text-white/80' : 'text-indigo/80'
                    }`}
                  >
                    <Upload size={20} />
                    <span className="text-[11px] font-heading font-bold leading-tight">
                      Klik untuk Upload Desain
                    </span>
                  </button>
                ) : (
                  <div
                    style={{
                      transform: `translate(${currentArt.x}%, ${currentArt.y}%) rotate(${currentArt.rotate}deg)`,
                    }}
                    className="flex flex-col items-center justify-center w-full h-full pointer-events-none select-none"
                  >
                    {currentArt.image && (
                      <img
                        src={currentArt.image}
                        alt="Preview desain custom"
                        style={{
                          width: `${currentArt.scale}%`,
                          maxHeight: '85%',
                        }}
                        className="object-contain pointer-events-none select-none"
                      />
                    )}
                    {currentArt.text.trim() && (
                      <span
                        style={{ color: currentArt.textColor }}
                        className="font-heading font-extrabold text-xs sm:text-sm text-center leading-tight mt-1 px-1 break-words max-w-full"
                      >
                        {currentArt.text}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Stage Hint & Guide Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <Move size={14} className="text-indigo" />
                <span>Geser desain langsung di area cetak untuk atur posisi</span>
              </span>
              <button
                type="button"
                onClick={() => setShowGuide((v) => !v)}
                className="font-heading font-bold text-indigo hover:underline"
              >
                {showGuide ? 'Sembunyikan Garis Area' : 'Tampilkan Garis Area'}
              </button>
            </div>
          </div>

          {/* ================= RIGHT: CONTROLS & ORDER PANEL (lg:col-span-5) ================= */}
          <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* 1. Upload Artwork */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="font-heading font-bold text-sm text-navy">
                    1. Upload Desain ({productType === 'kaos' ? (side === 'front' ? 'Depan' : 'Belakang') : 'Depan'})
                  </label>
                  <button
                    type="button"
                    onClick={handleUseSampleLogo}
                    className="inline-flex items-center gap-1 text-[11px] font-heading font-bold text-[#8A63FF] hover:text-indigo"
                  >
                    <Sparkles size={12} />
                    <span>Coba Logo Contoh</span>
                  </button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  onChange={(e) => handleFileUpload(e.target.files?.[0])}
                  className="hidden"
                />

                {!currentArt.image ? (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-4 px-4 rounded-2xl border-2 border-dashed border-purple-200 hover:border-[#8A63FF] bg-[#FAF9FF] hover:bg-[#F3EEFF] transition-colors flex flex-col items-center justify-center gap-1.5 text-center"
                  >
                    <Upload size={20} className="text-indigo" />
                    <span className="font-heading font-bold text-xs sm:text-sm text-navy">
                      Pilih File Gambar (PNG, JPG, SVG)
                    </span>
                    <span className="text-[11px] text-gray-400">
                      Disarankan PNG transparan agar hasil cetak maksimal
                    </span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#FAF9FF] border border-purple-200">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={currentArt.image}
                        alt="Thumbnail desain"
                        className="w-11 h-11 rounded-xl object-contain bg-white border border-purple-100 p-1 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-heading font-bold text-xs text-navy truncate">
                          {currentArt.fileName || 'desain-custom.png'}
                        </p>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="text-[11px] font-semibold text-indigo hover:underline"
                        >
                          Ganti gambar
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => updateArt({ image: null, fileName: '' })}
                      aria-label="Hapus gambar"
                      className="p-2 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors shrink-0"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}

                {/* Sliders for Scale & Rotate (shown when image or text exists) */}
                {(currentArt.image || currentArt.text) && (
                  <div className="p-3.5 rounded-2xl bg-[#FAF9FF] border border-purple-100 space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-navy">Ukuran Desain</span>
                        <span className="text-indigo font-bold">{currentArt.scale}%</span>
                      </div>
                      <input
                        type="range"
                        min={30}
                        max={120}
                        value={currentArt.scale}
                        onChange={(e) => updateArt({ scale: Number(e.target.value) })}
                        className="w-full accent-[#8A63FF]"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-navy">Rotasi</span>
                        <span className="text-indigo font-bold">{currentArt.rotate}°</span>
                      </div>
                      <input
                        type="range"
                        min={-45}
                        max={45}
                        value={currentArt.rotate}
                        onChange={(e) => updateArt({ rotate: Number(e.target.value) })}
                        className="w-full accent-[#8A63FF]"
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => updateArt({ x: 0, y: 0 })}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-purple-200 text-[11px] font-heading font-bold text-navy hover:border-indigo hover:text-indigo transition-colors"
                      >
                        <AlignCenter size={13} />
                        <span>Tengah Otomatis</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => updateArt({ x: 0, y: 0, scale: 75, rotate: 0 })}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-purple-200 text-[11px] font-heading font-bold text-gray-500 hover:border-indigo hover:text-indigo transition-colors"
                      >
                        <RotateCcw size={13} />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Optional Text Overlay */}
              <div className="space-y-2">
                <label className="font-heading font-bold text-sm text-navy flex items-center gap-1.5">
                  <Type size={15} className="text-indigo" />
                  <span>2. Tambah Teks (Opsional)</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={currentArt.text}
                    onChange={(e) => updateArt({ text: e.target.value })}
                    placeholder="Contoh: PANITIA EVENT 2026"
                    maxLength={40}
                    className="flex-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-xs sm:text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8A63FF]/35 focus:border-[#8A63FF]"
                  />
                  <input
                    type="color"
                    value={currentArt.textColor}
                    onChange={(e) => updateArt({ textColor: e.target.value })}
                    title="Pilih warna teks"
                    aria-label="Pilih warna teks"
                    className="w-10 h-10 rounded-xl border border-purple-200 p-1 cursor-pointer bg-white shrink-0"
                  />
                </div>
              </div>

              {/* 3. Color Swatches */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-sm text-navy">
                    3. Pilih Warna {productType === 'kaos' ? 'Kaos' : 'Tote Bag'}
                  </span>
                  <span className="text-xs font-semibold text-indigo">{currentColor.name}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {currentProduct.colors.map((c) => {
                    const active = c.id === currentColor.id
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSelectedColorId(c.id)
                          if (!currentArt.text) {
                            updateArt({ textColor: c.isDark ? '#FFFFFF' : '#1E1B3A' })
                          }
                        }}
                        title={c.name}
                        aria-label={`Warna ${c.name}`}
                        style={{ backgroundColor: c.hex }}
                        className={`w-8 h-8 rounded-full border transition-transform ${
                          active
                            ? 'ring-2 ring-offset-2 ring-[#8A63FF] scale-110 border-purple-300'
                            : 'border-gray-300 hover:scale-105'
                        }`}
                      />
                    )
                  })}
                </div>
              </div>

              {/* 4. Quantity & Estimate */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-gray-500">
                    Jumlah (Min. {currentProduct.minQty} pcs)
                  </div>
                  <div className="inline-flex items-center rounded-xl border border-gray-200 bg-white overflow-hidden mt-1.5">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(currentProduct.minQty, q - 1))}
                      disabled={qty <= currentProduct.minQty}
                      aria-label="Kurangi jumlah"
                      className="w-8 h-8 flex items-center justify-center text-indigo hover:bg-lilac/50 disabled:text-gray-300"
                    >
                      <Minus size={14} />
                    </button>
                    <input
                      type="number"
                      min={currentProduct.minQty}
                      max={5000}
                      value={qty}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10)
                        setQty(Number.isNaN(val) ? currentProduct.minQty : Math.max(currentProduct.minQty, val))
                      }}
                      aria-label="Jumlah pesanan"
                      className="w-12 text-center text-xs sm:text-sm font-heading font-bold text-ink focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Tambah jumlah"
                      className="w-8 h-8 flex items-center justify-center text-indigo hover:bg-lilac/50"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-gray-400">Estimasi Mulai</div>
                  <div className="font-heading font-black text-xl text-indigo">
                    {formatRupiah(subtotal)}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleDownloadMockup}
                disabled={isDownloading}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-indigo text-indigo hover:bg-[#FAF9FF] font-heading font-bold text-xs sm:text-sm transition-colors disabled:opacity-60"
              >
                <Download size={16} />
                <span>{isDownloading ? 'Menyimpan...' : 'Unduh Mockup'}</span>
              </button>

              <a
                href={buildWaUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo to-[#8A63FF] hover:from-navy hover:to-indigo text-white font-heading font-bold text-xs sm:text-sm shadow-md shadow-[#8A63FF]/25 transition-all"
              >
                <MessageCircle size={16} />
                <span>Pesan via WA</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

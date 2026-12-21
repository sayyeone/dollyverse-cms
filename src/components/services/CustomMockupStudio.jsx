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
  Box,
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
      { id: 'black', name: 'Hitam', hex: '#232328', isDark: true },
      { id: 'white', name: 'Putih', hex: '#F9F9FB', isDark: false },
      { id: 'navy', name: 'Navy', hex: '#223156', isDark: true },
      { id: 'purple', name: 'Ungu Dolly', hex: '#5443B3', isDark: true },
      { id: 'cream', name: 'Cream', hex: '#F0E8D8', isDark: false },
      { id: 'maroon', name: 'Maroon', hex: '#732232', isDark: true },
      { id: 'sage', name: 'Sage', hex: '#768973', isDark: true },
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
      { id: 'black', name: 'Hitam', hex: '#232328', isDark: true },
      { id: 'white', name: 'Putih', hex: '#F9F9FB', isDark: false },
      { id: 'navy', name: 'Navy', hex: '#223156', isDark: true },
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

/**
 * Photorealistic 3D T-Shirt layer using transparent studio ghost-mannequin render
 * + real-time CSS mask color tint + multiply fabric folds
 */
function RealisticTshirt3D({ color, side }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none pointer-events-none">
      {/* Grounded 3D floating floor shadow */}
      <div
        className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[56%] h-7 rounded-full blur-xl opacity-30"
        style={{ background: 'radial-gradient(ellipse at center, #1E1B3A 0%, transparent 72%)' }}
      />

      {/* Base Color Fill Masked to Exact 3D T-Shirt Silhouette */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{
          backgroundColor: color.hex,
          WebkitMaskImage: "url('/mockup-kaos-3d.png')",
          maskImage: "url('/mockup-kaos-3d.png')",
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      />

      {/* Real 3D Cotton Folds, Collar & Shadows Multiplied onto Color */}
      <img
        src="/mockup-kaos-3d.png"
        alt={`Mockup 3D Kaos ${side === 'front' ? 'Depan' : 'Belakang'}`}
        className="relative w-full h-full object-contain mix-blend-multiply drop-shadow-[0_20px_28px_rgba(24,20,54,0.22)]"
        draggable={false}
      />

      {/* Subtle 3D Specular Rim Highlight for Dark Fabrics */}
      {color.isDark && (
        <img
          src="/mockup-kaos-3d.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-contain mix-blend-screen opacity-[0.14]"
          draggable={false}
        />
      )}

      {/* Subtle Back-View Collar Indicator Badge when viewing Back */}
      {side === 'back' && (
        <span className="absolute top-[11%] left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-ink/70 text-white text-[10px] font-heading font-bold tracking-wider uppercase backdrop-blur-xs">
          Sisi Belakang
        </span>
      )}
    </div>
  )
}

/**
 * Photorealistic 3D Studio-Lit Canvas Tote Bag with woven texture,
 * 3D gusset depth, realistic curved straps, and soft floor shadow
 */
function RealisticToteBag3D({ color }) {
  const isDark = color.isDark
  const stroke = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(30,27,58,0.14)'

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none pointer-events-none">
      {/* Grounded 3D floating floor shadow */}
      <div
        className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[58%] h-8 rounded-full blur-xl opacity-35"
        style={{ background: 'radial-gradient(ellipse at center, #1E1B3A 0%, transparent 72%)' }}
      />

      <svg
        viewBox="0 0 460 500"
        className="w-full h-full drop-shadow-[0_22px_30px_rgba(24,20,54,0.22)]"
        aria-hidden="true"
      >
        <defs>
          {/* Woven canvas micro-texture */}
          <filter id="canvasWeave" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" result="noise" />
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
            <feComponentTransfer in="grayNoise" result="softNoise">
              <feFuncA type="linear" slope={isDark ? '0.09' : '0.07'} />
            </feComponentTransfer>
            <feComposite in="softNoise" in2="SourceGraphic" operator="in" />
          </filter>

          {/* 3D Cylindrical Front Volume Shading */}
          <linearGradient id="tote3dVolume" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000000" stopOpacity={isDark ? '0.32' : '0.16'} />
            <stop offset="16%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.10' : '0.28'} />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.06' : '0.18'} />
            <stop offset="84%" stopColor="#000000" stopOpacity={isDark ? '0.18' : '0.08'} />
            <stop offset="100%" stopColor="#000000" stopOpacity={isDark ? '0.42' : '0.22'} />
          </linearGradient>

          {/* Vertical Gravity Drape Shadow */}
          <linearGradient id="toteVerticalDrape" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" stopOpacity={isDark ? '0.22' : '0.11'} />
            <stop offset="14%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.08' : '0.22'} />
            <stop offset="76%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity={isDark ? '0.38' : '0.22'} />
          </linearGradient>

          {/* Soft 3D Corner Crease Highlight */}
          <radialGradient id="toteCenterGlow" cx="46%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.12' : '0.32'} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* Inner Bag Cavity Shadow */}
          <linearGradient id="bagInterior" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Back Strap (Recessed 3D Depth) */}
        <path
          d="M174 176 L174 96 C174 44 294 44 294 96 L294 176"
          fill="none"
          stroke={color.hex}
          strokeWidth="18"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M174 176 L174 96 C174 44 294 44 294 96 L294 176"
          fill="none"
          stroke="#000000"
          strokeWidth="18"
          strokeLinecap="round"
          opacity="0.22"
        />

        {/* Interior Mouth Opening */}
        <ellipse cx="230" cy="176" rx="116" ry="12" fill={color.hex} />
        <ellipse cx="230" cy="176" rx="116" ry="12" fill="url(#bagInterior)" />

        {/* Right 3D Side Gusset Depth Panel */}
        <path
          d="M342 176 L356 184 L344 434 C344 444 334 452 322 454 L330 438 Z"
          fill={color.hex}
        />
        <path
          d="M342 176 L356 184 L344 434 C344 444 334 452 322 454 L330 438 Z"
          fill="#000000"
          opacity={isDark ? '0.45' : '0.24'}
        />

        {/* Main 3D Front Bag Body */}
        <path
          d="M112 174 C162 182 298 182 346 174 L336 438 C335 450 326 458 314 458 L146 458 C134 458 125 450 124 438 Z"
          fill={color.hex}
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* 3D Lighting & Drape Overlays */}
        <path
          d="M112 174 C162 182 298 182 346 174 L336 438 C335 450 326 458 314 458 L146 458 C134 458 125 450 124 438 Z"
          fill="url(#tote3dVolume)"
        />
        <path
          d="M112 174 C162 182 298 182 346 174 L336 438 C335 450 326 458 314 458 L146 458 C134 458 125 450 124 438 Z"
          fill="url(#toteVerticalDrape)"
        />
        <path
          d="M112 174 C162 182 298 182 346 174 L336 438 C335 450 326 458 314 458 L146 458 C134 458 125 450 124 438 Z"
          fill="url(#toteCenterGlow)"
        />
        {/* Subtle Natural Woven Canvas Grain */}
        <path
          d="M112 174 C162 182 298 182 346 174 L336 438 C335 450 326 458 314 458 L146 458 C134 458 125 450 124 438 Z"
          fill="#808080"
          filter="url(#canvasWeave)"
        />

        {/* Soft Corner Folds */}
        <path
          d="M126 410 Q144 432 162 456"
          fill="none"
          stroke="#000000"
          strokeWidth="5"
          strokeLinecap="round"
          opacity={isDark ? '0.2' : '0.07'}
        />
        <path
          d="M332 410 Q314 432 296 456"
          fill="none"
          stroke="#000000"
          strokeWidth="5"
          strokeLinecap="round"
          opacity={isDark ? '0.22' : '0.08'}
        />

        {/* Top Rim Double Stitch */}
        <path
          d="M116 192 C164 200 296 200 342 192"
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* Front Strap with Realistic Stitch & Shadow */}
        <path
          d="M164 198 L164 106 C164 52 292 52 292 106 L292 198"
          fill="none"
          stroke="#000000"
          strokeWidth="22"
          strokeLinecap="round"
          opacity="0.14"
          transform="translate(3, 5)"
        />
        <path
          d="M164 198 L164 106 C164 52 292 52 292 106 L292 198"
          fill="none"
          stroke={color.hex}
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M164 198 L164 106 C164 52 292 52 292 106 L292 198"
          fill="none"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Strap Box-X Attachment Stitches */}
        <rect x="155" y="182" width="18" height="22" rx="2" fill="none" stroke={stroke} strokeWidth="1.2" strokeDasharray="2 2" />
        <rect x="283" y="182" width="18" height="22" rx="2" fill="none" stroke={stroke} strokeWidth="1.2" strokeDasharray="2 2" />
      </svg>
    </div>
  )
}

export default function CustomMockupStudio() {
  const [productType, setProductType] = useState('kaos')
  const [side, setSide] = useState('front')
  const [selectedColorId, setSelectedColorId] = useState('black')
  const [qty, setQty] = useState(10)
  const [showGuide, setShowGuide] = useState(true)
  const [enable3DTilt, setEnable3DTilt] = useState(true)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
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
    setTilt({ rotateX: 0, rotateY: 0 })
    const nextProd = PRODUCTS[nextType]
    setSelectedColorId(nextProd.colors[0].id)
    setQty(nextProd.minQty)
  }

  const handleStageMouseMove = (e) => {
    if (!enable3DTilt || dragState.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rotateX: Math.round(-ny * 18),
      rotateY: Math.round(nx * 22),
    })
  }

  const handleStageMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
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
    setTilt({ rotateX: 0, rotateY: 0 })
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

  // Export photorealistic 3D PNG mockup via HTML5 Canvas
  const handleDownloadMockup = async () => {
    setIsDownloading(true)
    try {
      const canvas = document.createElement('canvas')
      canvas.width = 960
      canvas.height = 1020
      const ctx = canvas.getContext('2d')

      // Soft studio backdrop
      const bgGrad = ctx.createRadialGradient(480, 440, 80, 480, 480, 620)
      bgGrad.addColorStop(0, '#FFFFFF')
      bgGrad.addColorStop(1, '#EFEAFE')
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      if (productType === 'kaos') {
        // Composite tinted 3D transparent t-shirt onto offscreen canvas
        await new Promise((resolve) => {
          const baseImg = new Image()
          baseImg.crossOrigin = 'anonymous'
          baseImg.onload = () => {
            const off = document.createElement('canvas')
            off.width = 880
            off.height = 880
            const octx = off.getContext('2d')
            octx.drawImage(baseImg, 0, 0, 880, 880)
            octx.globalCompositeOperation = 'source-atop'
            octx.fillStyle = currentColor.hex
            octx.fillRect(0, 0, 880, 880)
            octx.globalCompositeOperation = 'multiply'
            octx.drawImage(baseImg, 0, 0, 880, 880)
            ctx.drawImage(off, 40, 40, 880, 880)
            resolve()
          }
          baseImg.onerror = resolve
          baseImg.src = '/mockup-kaos-3d.png'
        })
      } else {
        // Draw 3D tote bag onto canvas
        const isDark = currentColor.isDark
        const stroke = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(30,27,58,0.16)'
        const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="900" viewBox="0 0 460 500">
          <defs>
            <linearGradient id="v" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#000" stop-opacity="0.24"/>
              <stop offset="22%" stop-color="#fff" stop-opacity="0.18"/>
              <stop offset="82%" stop-color="#000" stop-opacity="0.12"/>
              <stop offset="100%" stop-color="#000" stop-opacity="0.32"/>
            </linearGradient>
          </defs>
          <path d="M174 176 L174 96 C174 44 294 44 294 96 L294 176" fill="none" stroke="${currentColor.hex}" stroke-width="18" stroke-linecap="round" opacity="0.72"/>
          <path d="M112 174 C162 182 298 182 346 174 L336 438 C335 450 326 458 314 458 L146 458 C134 458 125 450 124 438 Z" fill="${currentColor.hex}" stroke="${stroke}" stroke-width="2"/>
          <path d="M112 174 C162 182 298 182 346 174 L336 438 C335 450 326 458 314 458 L146 458 C134 458 125 450 124 438 Z" fill="url(#v)"/>
          <path d="M164 198 L164 106 C164 52 292 52 292 106 L292 198" fill="none" stroke="${currentColor.hex}" stroke-width="20" stroke-linecap="round"/>
        </svg>`
        const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' })
        const svgUrl = URL.createObjectURL(svgBlob)
        await new Promise((resolve) => {
          const img = new Image()
          img.onload = () => {
            ctx.drawImage(img, 60, 20, 840, 900)
            URL.revokeObjectURL(svgUrl)
            resolve()
          }
          img.onerror = resolve
          img.src = svgUrl
        })
      }

      // Printable box coordinates matching CSS overlay
      const box =
        productType === 'kaos'
          ? { left: 318, top: 270, width: 324, height: 396 }
          : { left: 295, top: 430, width: 370, height: 350 }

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
            ctx.globalAlpha = 0.94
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
        ctx.translate(centerX, centerY + (currentArt.image ? 115 : 0))
        ctx.rotate((currentArt.rotate * Math.PI) / 180)
        ctx.fillStyle = currentArt.textColor
        ctx.font = '800 32px Montserrat, sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(currentArt.text.trim(), 0, 0)
        ctx.restore()
      }

      ctx.fillStyle = '#4A3C9E'
      ctx.font = '700 18px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(
        `Preview 3D Mockup KUB Dollyverse · ${currentProduct.label} (${currentColor.name})`,
        canvas.width / 2,
        984
      )

      const link = document.createElement('a')
      link.download = `mockup-3d-${productType}-${currentColor.id}.png`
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
    `Halo KUB Dollyverse, saya sudah buat preview mockup 3D *${currentProduct.label}*:`,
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
            Coba Mockup 3D <span className="text-indigo">Desainmu</span>
          </h2>
          <p className="mt-2.5 font-sans text-gray-600 text-sm md:text-base">
            Upload logo atau gambar desainmu, lihat pratinjau 3D realistis pada kaos atau tote bag, lalu unduh hasilnya dan kirim ke WhatsApp kami.
          </p>
        </div>

        {/* Main 2-Column Studio Card */}
        <div className="bg-white rounded-3xl border border-purple-200/80 shadow-lg shadow-indigo/5 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* ================= LEFT: LIVE 3D MOCKUP STAGE (lg:col-span-7) ================= */}
          <div
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
            className="lg:col-span-7 bg-gradient-to-b from-[#FAF8FF] via-[#F2EDFF] to-[#EAE2FF] p-5 sm:p-8 flex flex-col justify-between gap-5 relative overflow-hidden"
          >
            {/* Top Bar: Product Switcher, Front/Back & 3D Tilt Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 z-10">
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

              <div className="flex items-center gap-2">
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

                <button
                  type="button"
                  onClick={() => {
                    setEnable3DTilt((v) => !v)
                    setTilt({ rotateX: 0, rotateY: 0 })
                  }}
                  title="Aktifkan/matikan efek miring 3D saat kursor bergerak"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-bold border transition-all ${
                    enable3DTilt
                      ? 'bg-white border-[#8A63FF] text-indigo shadow-2xs'
                      : 'bg-white/60 border-purple-200 text-gray-400'
                  }`}
                >
                  <Box size={13} />
                  <span>3D {enable3DTilt ? 'ON' : 'OFF'}</span>
                </button>
              </div>
            </div>

            {/* 3D Perspective Garment Stage */}
            <div
              className="relative mx-auto w-full max-w-[440px] aspect-square flex items-center justify-center"
              style={{ perspective: '1100px' }}
            >
              <motion.div
                key={`${productType}-${side}`}
                initial={{ opacity: 0.7, rotateY: side === 'back' ? -25 : 25, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                  scale: 1,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 180,
                  damping: 22,
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full h-full flex items-center justify-center"
              >
                {productType === 'kaos' ? (
                  <RealisticTshirt3D color={currentColor} side={side} />
                ) : (
                  <RealisticToteBag3D color={currentColor} />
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
                      ? 'top-[25%] left-[31%] w-[38%] h-[46%]'
                      : 'top-[42%] left-[28%] w-[44%] h-[40%]'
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
                      className={`flex flex-col items-center justify-center gap-1.5 p-3 text-center transition-opacity hover:opacity-100 opacity-80 ${
                        currentColor.isDark ? 'text-white/85' : 'text-indigo/85'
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
                          className={`object-contain pointer-events-none select-none ${
                            !currentColor.isDark ? 'mix-blend-multiply opacity-95' : 'opacity-[0.94]'
                          }`}
                        />
                      )}
                      {currentArt.text.trim() && (
                        <span
                          style={{ color: currentArt.textColor }}
                          className="font-heading font-extrabold text-xs sm:text-sm text-center leading-tight mt-1 px-1 break-words max-w-full drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]"
                        >
                          {currentArt.text}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Bottom Stage Hint & Guide Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 z-10">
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
                      Disarankan PNG transparan agar menyatu rapi dengan kain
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

                {/* Sliders for Scale & Rotate */}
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

'use client';

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Trash2,
  Download,
  Minus,
  Plus,
} from 'lucide-react'
import { buildWaUrl } from '@/data/contact'

const PRODUCTS = {
  kaos: {
    id: 'kaos',
    label: 'Kaos Custom',
    watermark: 'TSHIRT',
    minQty: 10,
    price: 55000,
    hasSides: true,
    colors: [
      { id: 'white', name: 'Putih', hex: '#F9F9FB', isDark: false },
      { id: 'black', name: 'Hitam', hex: '#232328', isDark: true },
      { id: 'navy', name: 'Navy', hex: '#223156', isDark: true },
      { id: 'purple', name: 'Ungu Dolly', hex: '#5443B3', isDark: true },
      { id: 'cream', name: 'Cream', hex: '#F0E8D8', isDark: false },
      { id: 'maroon', name: 'Maroon', hex: '#732232', isDark: true },
      { id: 'sage', name: 'Sage', hex: '#768973', isDark: true },
    ],
  },
  totebag: {
    id: 'totebag',
    label: 'Tote Bag',
    watermark: 'TOTEBAG',
    minQty: 1,
    price: 24500,
    hasSides: false,
    colors: [
      { id: 'natural', name: 'Natural Cream', hex: '#EFE7D6', isDark: false },
      { id: 'white', name: 'Putih', hex: '#F9F9FB', isDark: false },
      { id: 'black', name: 'Hitam', hex: '#232328', isDark: true },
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
  textColor: '#1E1B3A',
}

function formatRupiah(n) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
}

function RealisticTshirt3D({ color, side }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none pointer-events-none">
      {/* Grounded 3D shadow */}
      <div
        className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[54%] h-7 rounded-full blur-xl opacity-25"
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
        className="relative w-full h-full object-contain mix-blend-multiply drop-shadow-[0_22px_30px_rgba(24,20,54,0.18)]"
        draggable={false}
      />

      {/* Specular Rim Highlight for Dark Fabrics */}
      {color.isDark && (
        <img
          src="/mockup-kaos-3d.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-contain mix-blend-screen opacity-[0.14]"
          draggable={false}
        />
      )}
    </div>
  )
}

function RealisticToteBag3D({ color }) {
  const isDark = color.isDark
  const stroke = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(30,27,58,0.14)'

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none pointer-events-none">
      <div
        className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[56%] h-8 rounded-full blur-xl opacity-30"
        style={{ background: 'radial-gradient(ellipse at center, #1E1B3A 0%, transparent 72%)' }}
      />

      <svg
        viewBox="0 0 460 500"
        className="w-full h-full drop-shadow-[0_22px_30px_rgba(24,20,54,0.2)]"
        aria-hidden="true"
      >
        <defs>
          <filter id="canvasWeave" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" result="noise" />
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
            <feComponentTransfer in="grayNoise" result="softNoise">
              <feFuncA type="linear" slope={isDark ? '0.09' : '0.07'} />
            </feComponentTransfer>
            <feComposite in="softNoise" in2="SourceGraphic" operator="in" />
          </filter>

          <linearGradient id="tote3dVolume" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000000" stopOpacity={isDark ? '0.32' : '0.16'} />
            <stop offset="16%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.10' : '0.28'} />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.06' : '0.18'} />
            <stop offset="84%" stopColor="#000000" stopOpacity={isDark ? '0.18' : '0.08'} />
            <stop offset="100%" stopColor="#000000" stopOpacity={isDark ? '0.42' : '0.22'} />
          </linearGradient>

          <linearGradient id="toteVerticalDrape" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" stopOpacity={isDark ? '0.22' : '0.11'} />
            <stop offset="14%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.08' : '0.22'} />
            <stop offset="76%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity={isDark ? '0.38' : '0.22'} />
          </linearGradient>

          <radialGradient id="toteCenterGlow" cx="46%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.12' : '0.32'} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="bagInterior" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
          </linearGradient>
        </defs>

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

        <ellipse cx="230" cy="176" rx="116" ry="12" fill={color.hex} />
        <ellipse cx="230" cy="176" rx="116" ry="12" fill="url(#bagInterior)" />

        <path
          d="M342 176 L356 184 L344 434 C344 444 334 452 322 454 L330 438 Z"
          fill={color.hex}
        />
        <path
          d="M342 176 L356 184 L344 434 C344 444 334 452 322 454 L330 438 Z"
          fill="#000000"
          opacity={isDark ? '0.45' : '0.24'}
        />

        <path
          d="M112 174 C162 182 298 182 346 174 L336 438 C335 450 326 458 314 458 L146 458 C134 458 125 450 124 438 Z"
          fill={color.hex}
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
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
        <path
          d="M112 174 C162 182 298 182 346 174 L336 438 C335 450 326 458 314 458 L146 458 C134 458 125 450 124 438 Z"
          fill="#808080"
          filter="url(#canvasWeave)"
        />

        <path
          d="M116 192 C164 200 296 200 342 192"
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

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
        <rect x="155" y="182" width="18" height="22" rx="2" fill="none" stroke={stroke} strokeWidth="1.2" strokeDasharray="2 2" />
        <rect x="283" y="182" width="18" height="22" rx="2" fill="none" stroke={stroke} strokeWidth="1.2" strokeDasharray="2 2" />
      </svg>
    </div>
  )
}

export default function CustomMockupStudio() {
  const [productType, setProductType] = useState('kaos')
  const [side, setSide] = useState('front')
  const [selectedColorId, setSelectedColorId] = useState('white')
  const [qty, setQty] = useState(10)
  const [isDraggingFile, setIsDraggingFile] = useState(false)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [isDownloading, setIsDownloading] = useState(false)

  const [artworks, setArtworks] = useState({
    kaos_front: { ...DEFAULT_ART },
    kaos_back: { ...DEFAULT_ART },
    totebag_front: { ...DEFAULT_ART },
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
    if (dragState.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rotateX: Math.round(-ny * 14),
      rotateY: Math.round(nx * 18),
    })
  }

  const handleStageMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  const handleFileUpload = (file) => {
    if (!file || !file.type.startsWith('image/')) return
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

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDraggingFile(false)
    const file = e.dataTransfer.files?.[0]
    handleFileUpload(file)
  }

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

  const handleDownloadMockup = async () => {
    setIsDownloading(true)
    try {
      const canvas = document.createElement('canvas')
      canvas.width = 960
      canvas.height = 1000
      const ctx = canvas.getContext('2d')

      ctx.fillStyle = '#EAE2FF'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      if (productType === 'kaos') {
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
        const isDark = currentColor.isDark
        const stroke = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(30,27,58,0.16)'
        const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="900" viewBox="0 0 460 500">
          <path d="M174 176 L174 96 C174 44 294 44 294 96 L294 176" fill="none" stroke="${currentColor.hex}" stroke-width="18" stroke-linecap="round" opacity="0.72"/>
          <path d="M112 174 C162 182 298 182 346 174 L336 438 C335 450 326 458 314 458 L146 458 C134 458 125 450 124 438 Z" fill="${currentColor.hex}" stroke="${stroke}" stroke-width="2"/>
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
      className="w-full grid grid-cols-1 lg:grid-cols-2 min-h-[620px] border-b border-gray-200/80"
    >
      {/* ================= LEFT HALF: FULL-BLEED 3D STAGE ================= */}
      <div
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        className="relative bg-[#E7DFFF] flex flex-col items-center justify-center px-6 py-12 sm:py-16 lg:py-20 overflow-hidden"
      >
        {/* Oversized Editorial Watermark Behind Garment */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <span className="font-heading font-black uppercase tracking-tight text-white/35 text-[24vw] lg:text-[13vw] leading-none whitespace-nowrap">
            {currentProduct.watermark}
          </span>
        </div>

        {/* 3D Perspective Garment */}
        <div
          className="relative z-10 w-full max-w-[440px] aspect-square flex items-center justify-center"
          style={{ perspective: '1100px' }}
        >
          <motion.div
            key={`${productType}-${side}`}
            initial={{ opacity: 0.75, rotateY: side === 'back' ? -20 : 20, scale: 0.97 }}
            animate={{
              opacity: 1,
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
              scale: 1,
            }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {productType === 'kaos' ? (
              <RealisticTshirt3D color={currentColor} side={side} />
            ) : (
              <RealisticToteBag3D color={currentColor} />
            )}

            {/* Printable Area Overlay */}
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
                currentArt.image || currentArt.text
                  ? 'cursor-grab active:cursor-grabbing'
                  : ''
              }`}
            >
              {(currentArt.image || currentArt.text) && (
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
                      className="font-heading font-extrabold text-xs sm:text-sm text-center leading-tight mt-1 px-1 break-words max-w-full"
                    >
                      {currentArt.text}
                    </span>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Minimal Stage Caption Pill */}
        <div className="relative z-10 mt-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/55 text-navy/80 text-[11px] font-heading font-bold uppercase tracking-widest">
            {currentArt.image || currentArt.text
              ? 'Geser desain untuk atur posisi'
              : `${currentProduct.label} · ${productType === 'kaos' ? (side === 'front' ? 'Depan' : 'Belakang') : 'Depan'}`}
          </span>
        </div>
      </div>

      {/* ================= RIGHT HALF: CLEAN EDITORIAL CONTROLS (NO NESTED BOXES) ================= */}
      <div className="bg-[#FAF9F5] flex items-center justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16">
        <div className="w-full max-w-md space-y-6">
          {/* Editorial Heading on the Right */}
          <div className="space-y-2.5">
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-ink leading-[1.12] tracking-tight">
              Coba Mockup <span className="text-indigo">Desainmu.</span>
            </h2>
            <p className="font-sans text-gray-600 text-sm leading-relaxed">
              Unggah desain atau logo pada kaos maupun tote bag di sebelah kiri, atur posisi serta warnanya, lalu lanjut pesan lewat WhatsApp.
            </p>
          </div>

          {/* Minimal Product & Side Row — Clean, Borderless */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200/80 pb-3">
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => handleProductSwitch('kaos')}
                className={`pb-1 text-sm font-heading font-bold transition-colors border-b-2 ${
                  productType === 'kaos'
                    ? 'border-indigo text-ink'
                    : 'border-transparent text-gray-400 hover:text-ink'
                }`}
              >
                Kaos Custom
              </button>
              <button
                type="button"
                onClick={() => handleProductSwitch('totebag')}
                className={`pb-1 text-sm font-heading font-bold transition-colors border-b-2 ${
                  productType === 'totebag'
                    ? 'border-indigo text-ink'
                    : 'border-transparent text-gray-400 hover:text-ink'
                }`}
              >
                Tote Bag
              </button>
            </div>

            {currentProduct.hasSides && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSide('front')}
                  className={`px-3 py-1 rounded-full text-xs font-heading font-bold transition-colors ${
                    side === 'front'
                      ? 'bg-indigo text-white'
                      : 'text-gray-500 hover:text-ink'
                  }`}
                >
                  Depan
                </button>
                <button
                  type="button"
                  onClick={() => setSide('back')}
                  className={`px-3 py-1 rounded-full text-xs font-heading font-bold transition-colors ${
                    side === 'back'
                      ? 'bg-indigo text-white'
                      : 'text-gray-500 hover:text-ink'
                  }`}
                >
                  Belakang
                </button>
              </div>
            )}
          </div>

          {/* Clean Dropzone (SyvoPrint-style) */}
          <div className="space-y-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={(e) => handleFileUpload(e.target.files?.[0])}
              className="hidden"
            />

            {!currentArt.image ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault()
                  setIsDraggingFile(true)
                }}
                onDragLeave={() => setIsDraggingFile(false)}
                onDrop={handleDrop}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    fileInputRef.current?.click()
                  }
                }}
                className={`w-full py-7 px-5 rounded-xl border border-dashed text-center cursor-pointer transition-colors ${
                  isDraggingFile
                    ? 'border-indigo bg-indigo/5'
                    : 'border-gray-300 bg-white/70 hover:border-indigo'
                }`}
              >
                <p className="font-heading font-bold text-sm text-ink">
                  Tarik & lepas desain {productType === 'kaos' ? (side === 'front' ? 'depan' : 'belakang') : ''} di sini
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  atau klik untuk <span className="text-indigo font-semibold underline">pilih file</span> (PNG, JPG, SVG)
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 py-2 border-b border-gray-200/80">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={currentArt.image}
                      alt="Desain terunggah"
                      className="w-10 h-10 rounded-lg object-contain bg-white p-1 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-heading font-bold text-xs text-ink truncate">
                        {currentArt.fileName || 'desain.png'}
                      </p>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-[11px] text-indigo font-semibold hover:underline"
                      >
                        Ganti file
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateArt({ image: null, fileName: '' })}
                    aria-label="Hapus gambar"
                    className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Minimal Inline Sliders */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-[11px] text-gray-500 mb-1">
                      <span>Ukuran</span>
                      <span className="font-semibold text-ink">{currentArt.scale}%</span>
                    </div>
                    <input
                      type="range"
                      min={30}
                      max={120}
                      value={currentArt.scale}
                      onChange={(e) => updateArt({ scale: Number(e.target.value) })}
                      className="w-full accent-indigo"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-gray-500 mb-1">
                      <span>Rotasi</span>
                      <span className="font-semibold text-ink">{currentArt.rotate}°</span>
                    </div>
                    <input
                      type="range"
                      min={-45}
                      max={45}
                      value={currentArt.rotate}
                      onChange={(e) => updateArt({ rotate: Number(e.target.value) })}
                      className="w-full accent-indigo"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <button
                    type="button"
                    onClick={() => updateArt({ x: 0, y: 0 })}
                    className="text-indigo font-semibold hover:underline"
                  >
                    Posisikan tengah
                  </button>
                  <button
                    type="button"
                    onClick={() => updateArt({ x: 0, y: 0, scale: 75, rotate: 0 })}
                    className="text-gray-400 hover:text-ink"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Color Swatches */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-heading font-bold uppercase tracking-wider text-gray-500">
                Warna
              </span>
              <span className="font-medium text-ink">{currentColor.name}</span>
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
                    className={`w-7 h-7 rounded-full border transition-transform ${
                      active
                        ? 'ring-2 ring-offset-2 ring-indigo scale-110 border-gray-300'
                        : 'border-gray-300 hover:scale-105'
                    }`}
                  />
                )
              })}
            </div>
          </div>

          {/* Optional Text Input */}
          <div className="flex items-center gap-2.5">
            <input
              type="text"
              value={currentArt.text}
              onChange={(e) => updateArt({ text: e.target.value })}
              placeholder="Tambah teks opsional di desain..."
              maxLength={40}
              className="flex-1 bg-transparent border-b border-gray-300 focus:border-indigo py-2 text-sm text-ink placeholder:text-gray-400 focus:outline-none transition-colors"
            />
            <input
              type="color"
              value={currentArt.textColor}
              onChange={(e) => updateArt({ textColor: e.target.value })}
              title="Warna teks"
              aria-label="Warna teks"
              className="w-7 h-7 rounded-full border border-gray-300 p-0.5 cursor-pointer bg-white shrink-0"
            />
          </div>

          {/* Quantity & Subtotal */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border-b border-gray-300">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(currentProduct.minQty, q - 1))}
                  disabled={qty <= currentProduct.minQty}
                  aria-label="Kurangi jumlah"
                  className="p-1.5 text-ink hover:text-indigo disabled:text-gray-300"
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
                  className="w-11 text-center text-sm font-heading font-bold bg-transparent text-ink focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Tambah jumlah"
                  className="p-1.5 text-ink hover:text-indigo"
                >
                  <Plus size={14} />
                </button>
              </div>
              <span className="text-xs text-gray-500">Min. {currentProduct.minQty} pcs</span>
            </div>

            <div className="text-right">
              <span className="text-xs text-gray-400 mr-1.5">Mulai</span>
              <span className="font-heading font-extrabold text-lg text-ink">
                {formatRupiah(subtotal)}
              </span>
            </div>
          </div>

          {/* Clean Pill Action Row */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
            <a
              href={buildWaUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:flex-1 text-center py-3 px-6 rounded-full bg-indigo hover:bg-navy text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Pesan via WhatsApp
            </a>

            <button
              type="button"
              onClick={handleDownloadMockup}
              disabled={isDownloading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 py-3 px-5 rounded-full border border-indigo text-indigo hover:bg-indigo/5 font-heading font-bold text-xs uppercase tracking-wider transition-colors disabled:opacity-50"
            >
              <Download size={14} />
              <span>{isDownloading ? 'Menyimpan...' : 'Unduh'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

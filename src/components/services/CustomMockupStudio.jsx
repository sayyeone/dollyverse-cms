'use client';

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Trash2, Download, Palette } from 'lucide-react'
import { buildWaUrl } from '@/data/contact'

const PRODUCTS = {
  kaos: {
    id: 'kaos',
    label: 'Kaos Custom',
    watermark: 'TSHIRT',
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
    hasSides: false,
    colors: [
      { id: 'natural', name: 'Natural Cream', hex: '#EFE7D6', isDark: false },
      { id: 'white', name: 'Putih', hex: '#F9F9FB', isDark: false },
      { id: 'black', name: 'Hitam', hex: '#232328', isDark: true },
      { id: 'navy', name: 'Navy', hex: '#223156', isDark: true },
    ],
  },
}

const TEXT_COLOR_PRESETS = [
  { name: 'Hitam', hex: '#18181B' },
  { name: 'Putih', hex: '#FFFFFF' },
  { name: 'Ungu', hex: '#5443B3' },
  { name: 'Kuning', hex: '#F5C518' },
  { name: 'Merah', hex: '#DC2626' },
  { name: 'Biru', hex: '#2563EB' },
]

const DEFAULT_ART = {
  image: null,
  fileName: '',
  x: 0,
  y: 0,
  scale: 75,
  rotate: 0,
  text: '',
  textColor: '#18181B',
}

/**
 * Shared Photorealistic 3D Garment Renderer (Kaos Front, Kaos Back, Tote Bag)
 * Uses transparent studio cutouts + live CSS mask tinting + multiply fabric folds
 */
function RealisticGarment3D({ imageSrc, alt, color }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none pointer-events-none">
      {/* Grounded 3D studio floor shadow */}
      <div
        className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[54%] h-7 rounded-full blur-xl opacity-25"
        style={{ background: 'radial-gradient(ellipse at center, #1E1B3A 0%, transparent 72%)' }}
      />

      {/* Base Color Fill Masked to Exact 3D Silhouette */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{
          backgroundColor: color.hex,
          WebkitMaskImage: `url('${imageSrc}')`,
          maskImage: `url('${imageSrc}')`,
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      />

      {/* Real 3D Fabric Folds, Texture & Shadows Multiplied onto Color */}
      <img
        src={imageSrc}
        alt={alt}
        className="relative w-full h-full object-contain mix-blend-multiply drop-shadow-[0_22px_30px_rgba(24,20,54,0.18)]"
        draggable={false}
      />

      {/* Specular Rim Highlight for Dark Fabrics */}
      {color.isDark && (
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-contain mix-blend-screen opacity-[0.14]"
          draggable={false}
        />
      )}
    </div>
  )
}

export default function CustomMockupStudio() {
  const [productType, setProductType] = useState('kaos')
  const [side, setSide] = useState('front')
  const [selectedColorId, setSelectedColorId] = useState('white')
  const [isDraggingFile, setIsDraggingFile] = useState(false)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [isDownloading, setIsDownloading] = useState(false)

  const [artworks, setArtworks] = useState({
    kaos_front: { ...DEFAULT_ART },
    kaos_back: { ...DEFAULT_ART },
    totebag_front: { ...DEFAULT_ART },
  })

  const fileInputRef = useRef(null)
  const customColorInputRef = useRef(null)
  const dragState = useRef(null)
  const printAreaRef = useRef(null)

  const currentProduct = PRODUCTS[productType]
  const currentColor =
    currentProduct.colors.find((c) => c.id === selectedColorId) || currentProduct.colors[0]
  const artKey = `${productType}_${productType === 'kaos' ? side : 'front'}`
  const currentArt = artworks[artKey]

  const activeGarmentSrc =
    productType === 'totebag'
      ? '/mockup-totebag-3d.png'
      : side === 'back'
      ? '/mockup-kaos-back-3d.png'
      : '/mockup-kaos-3d.png'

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
    // Reset input value so uploading the same file to another side always fires onChange
    if (fileInputRef.current) fileInputRef.current.value = ''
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
      canvas.height = 960
      const ctx = canvas.getContext('2d')

      ctx.fillStyle = '#E7DFFF'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Composite tinted 3D transparent garment (Kaos Front, Kaos Back, or Tote Bag)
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
        baseImg.src = activeGarmentSrc
      })

      const box =
        productType === 'kaos'
          ? { left: 310, top: 255, width: 340, height: 420 }
          : { left: 295, top: 430, width: 370, height: 360 }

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

      const sideSuffix = productType === 'kaos' ? `-${side}` : ''
      const link = document.createElement('a')
      link.download = `mockup-${productType}${sideSuffix}-${currentColor.id}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } finally {
      setIsDownloading(false)
    }
  }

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
    currentArt.text.trim() ? `• Teks desain: "${currentArt.text.trim()}"` : null,
    `Saya akan lampirkan gambar desain/mockupnya di chat ini ya!`,
  ]
    .filter(Boolean)
    .join('\n')

  return (
    <section
      id="studio-mockup"
      className="relative w-full lg:h-[118svh] border-b border-gray-200/80 bg-[#FAF9F5]"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 lg:sticky lg:top-[61px] lg:h-[calc(100svh-61px)] lg:overflow-hidden">
        {/* ================= LEFT HALF: VIEWPORT-LOCKED 3D STAGE ================= */}
        <div
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative bg-[#E7DFFF] flex flex-col items-center justify-center px-6 py-10 sm:py-12 lg:py-4 h-full overflow-hidden"
        >
          {/* Oversized Editorial Watermark Behind Garment */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span className="font-heading font-black uppercase tracking-tight text-white/35 text-[24vw] lg:text-[12.5vw] leading-none whitespace-nowrap">
              {currentProduct.watermark}
            </span>
          </div>

          {/* 3D Perspective Garment — Scales proportionally to laptop & monitor height */}
          <div
            className="relative z-10 w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[min(430px,56svh)] aspect-square flex items-center justify-center"
            style={{ perspective: '1100px' }}
          >
            <motion.div
              key={`${productType}-${side}`}
              initial={{ opacity: 0.75, rotateY: side === 'back' ? -22 : 22, scale: 0.97 }}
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
              <RealisticGarment3D
                imageSrc={activeGarmentSrc}
                alt={`Mockup 3D ${currentProduct.label} ${side === 'back' ? 'Belakang' : 'Depan'}`}
                color={currentColor}
              />

              {/* Printable Area Overlay */}
              <div
                ref={printAreaRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`absolute flex flex-col items-center justify-center overflow-hidden touch-none ${
                  productType === 'kaos'
                    ? 'top-[24%] left-[31%] w-[38%] h-[47%]'
                    : 'top-[46%] left-[29%] w-[42%] h-[39%]'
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
          <div className="relative z-10 mt-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/55 text-navy/80 text-[10px] sm:text-[11px] font-heading font-bold uppercase tracking-widest">
              {currentArt.image || currentArt.text
                ? 'Geser desain untuk atur posisi'
                : `${currentProduct.label} · ${productType === 'kaos' ? (side === 'front' ? 'Sisi Depan' : 'Sisi Belakang') : 'Sisi Depan'}`}
            </span>
          </div>
        </div>

        {/* ================= RIGHT HALF: COMPACT VIEWPORT-FITTED CONTROLS (ZERO INNER SCROLL) ================= */}
        <div className="bg-[#FAF9F5] flex items-center justify-center px-6 sm:px-12 lg:px-10 xl:px-16 2xl:px-20 py-10 lg:py-4 h-full">
          <div className="w-full max-w-lg space-y-3.5 xl:space-y-4 2xl:space-y-5 my-auto">
            {/* Editorial Heading */}
            <div className="space-y-1 xl:space-y-1.5">
              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-[clamp(1.65rem,2.4vw,2.75rem)] text-ink leading-[1.08] tracking-tight">
                Coba Mockup <span className="text-indigo">Desainmu.</span>
              </h2>
              <p className="font-sans text-gray-600 text-xs xl:text-sm leading-relaxed">
                Unggah desain atau logo di sebelah kiri, atur posisi serta warna, lalu lanjut pesan lewat WhatsApp.
              </p>
            </div>

            {/* Compact Product & Side Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200/80 pb-2">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => handleProductSwitch('kaos')}
                  className={`pb-0.5 text-xs sm:text-sm font-heading font-bold transition-colors border-b-2 ${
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
                  className={`pb-0.5 text-xs sm:text-sm font-heading font-bold transition-colors border-b-2 ${
                    productType === 'totebag'
                      ? 'border-indigo text-ink'
                      : 'border-transparent text-gray-400 hover:text-ink'
                  }`}
                >
                  Tote Bag
                </button>
              </div>

              {currentProduct.hasSides && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setSide('front')}
                    className={`px-3 py-1 rounded-full text-[11px] font-heading font-bold transition-colors ${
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
                    className={`px-3 py-1 rounded-full text-[11px] font-heading font-bold transition-colors ${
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

            {/* Compact Dropzone / Uploaded Controls (Matched Height so Layout Never Overflows) */}
            <div>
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
                  className={`w-full py-3.5 xl:py-5 px-4 rounded-xl border border-dashed text-center cursor-pointer transition-colors ${
                    isDraggingFile
                      ? 'border-indigo bg-indigo/5'
                      : 'border-gray-300 bg-white/75 hover:border-indigo'
                  }`}
                >
                  <p className="font-heading font-bold text-xs sm:text-sm text-ink">
                    Tarik & lepas desain {productType === 'kaos' ? (side === 'front' ? 'sisi depan' : 'sisi belakang') : 'tote bag'} di sini
                  </p>
                  <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5">
                    atau klik untuk <span className="text-indigo font-semibold underline">pilih file</span> (PNG, JPG, SVG)
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {/* Single Compact File + Quick Actions Row */}
                  <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-gray-200/80">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={currentArt.image}
                        alt="Desain terunggah"
                        className="w-8 h-8 rounded-md object-contain bg-white p-0.5 shrink-0 border border-gray-200/70"
                      />
                      <p className="font-heading font-bold text-xs text-ink truncate">
                        {currentArt.fileName || 'desain.png'}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0 text-[11px]">
                      <button
                        type="button"
                        onClick={() => updateArt({ x: 0, y: 0 })}
                        className="text-indigo font-semibold hover:underline"
                      >
                        Tengah
                      </button>
                      <button
                        type="button"
                        onClick={() => updateArt({ x: 0, y: 0, scale: 75, rotate: 0 })}
                        className="text-gray-400 hover:text-ink"
                      >
                        Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-indigo font-semibold hover:underline"
                      >
                        Ganti
                      </button>
                      <button
                        type="button"
                        onClick={() => updateArt({ image: null, fileName: '' })}
                        aria-label="Hapus gambar"
                        className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Compact 2-Col Sliders */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-[11px] text-gray-500 mb-0.5">
                        <span>Ukuran</span>
                        <span className="font-semibold text-ink">{currentArt.scale}%</span>
                      </div>
                      <input
                        type="range"
                        min={30}
                        max={120}
                        value={currentArt.scale}
                        onChange={(e) => updateArt({ scale: Number(e.target.value) })}
                        className="w-full h-1.5 accent-indigo cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-gray-500 mb-0.5">
                        <span>Rotasi</span>
                        <span className="font-semibold text-ink">{currentArt.rotate}°</span>
                      </div>
                      <input
                        type="range"
                        min={-45}
                        max={45}
                        value={currentArt.rotate}
                        onChange={(e) => updateArt({ rotate: Number(e.target.value) })}
                        className="w-full h-1.5 accent-indigo cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Compact Single-Row Garment Color Swatches */}
            <div className="flex flex-wrap items-center justify-between gap-2 py-0.5">
              <div className="text-[11px] font-heading font-bold uppercase tracking-wider text-gray-500">
                Warna {productType === 'kaos' ? 'Kaos' : 'Tas'}
                <span className="text-ink font-semibold normal-case tracking-normal ml-1.5">
                  · {currentColor.name}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {currentProduct.colors.map((c) => {
                  const active = c.id === currentColor.id
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSelectedColorId(c.id)
                        if (!currentArt.text) {
                          updateArt({ textColor: c.isDark ? '#FFFFFF' : '#18181B' })
                        }
                      }}
                      title={c.name}
                      aria-label={`Warna ${c.name}`}
                      style={{ backgroundColor: c.hex }}
                      className={`w-5 h-5 xl:w-6 xl:h-6 rounded-full border transition-transform ${
                        active
                          ? 'ring-2 ring-offset-1 ring-indigo scale-110 border-gray-300'
                          : 'border-gray-300 hover:scale-105'
                      }`}
                    />
                  )
                })}
              </div>
            </div>

            {/* Compact Single-Row Optional Text + Mini Text Color Palette */}
            <div className="flex items-center gap-2.5 border-b border-gray-300 focus-within:border-indigo pb-1.5 transition-colors">
              <input
                type="text"
                value={currentArt.text}
                onChange={(e) => updateArt({ text: e.target.value })}
                placeholder="Tambah teks opsional..."
                maxLength={40}
                className="flex-1 min-w-0 bg-transparent py-1 text-xs sm:text-sm text-ink placeholder:text-gray-400 focus:outline-none"
              />

              {/* Compact Inline Text Color Dots */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="hidden sm:inline text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400 mr-0.5">
                  Teks:
                </span>
                {TEXT_COLOR_PRESETS.slice(0, 5).map((tc) => {
                  const isSelected = currentArt.textColor.toLowerCase() === tc.hex.toLowerCase()
                  return (
                    <button
                      key={tc.hex}
                      type="button"
                      onClick={() => updateArt({ textColor: tc.hex })}
                      title={`Warna teks ${tc.name}`}
                      aria-label={`Warna teks ${tc.name}`}
                      style={{ backgroundColor: tc.hex }}
                      className={`w-4 h-4 rounded-full border transition-transform ${
                        isSelected
                          ? 'ring-1 ring-offset-1 ring-indigo scale-110 border-gray-400'
                          : 'border-gray-300 hover:scale-105'
                      }`}
                    />
                  )
                })}

                <button
                  type="button"
                  onClick={() => customColorInputRef.current?.click()}
                  title="Pilih warna teks lainnya"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-gray-300 hover:border-indigo bg-white text-[10px] font-heading font-bold text-ink transition-colors"
                >
                  <Palette size={10} className="text-indigo" />
                  <span>Lain</span>
                </button>
                <input
                  ref={customColorInputRef}
                  type="color"
                  value={currentArt.textColor}
                  onChange={(e) => updateArt({ textColor: e.target.value })}
                  aria-label="Pilih warna teks kustom"
                  className="sr-only"
                />
              </div>
            </div>

            {/* Clean Pill Action Row */}
            <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
              <a
                href={buildWaUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 text-center py-2.5 xl:py-3 px-5 rounded-full bg-indigo hover:bg-navy text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Pesan via WhatsApp
              </a>

              <button
                type="button"
                onClick={handleDownloadMockup}
                disabled={isDownloading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 py-2.5 xl:py-3 px-5 rounded-full border border-indigo text-indigo hover:bg-indigo/5 font-heading font-bold text-xs uppercase tracking-wider transition-colors disabled:opacity-50"
              >
                <Download size={14} />
                <span>{isDownloading ? 'Menyimpan...' : 'Unduh'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client';
// src/components/shared/Timeline.jsx
// Desktop (lg+): timeline zig-zag dengan garis tengah, pill tanggal gradien, dan kartu putih.
// Mobile (< lg): layout vertikal awal (garis kiri), memakai palet warna desktop.

import { motion } from 'framer-motion'
import { Sunrise, Handshake, Palette, Printer, Shirt, Sparkles } from 'lucide-react'

const iconMap = {
  Sunrise,
  Handshake,
  Palette,
  Printer,
  Shirt,
  Sparkles,
}

function DatePill({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo to-[#8A63FF] text-white font-heading font-semibold tracking-wide shadow-[0_4px_10px_-4px_rgba(138,99,255,0.45)] ${className}`}
    >
      {children}
    </span>
  )
}

function ItemTitle({ title, align = 'left', className = '' }) {
  return (
    <h3
      className={`font-heading font-bold text-indigo leading-snug ${
        align === 'right' ? 'text-right' : 'text-left'
      } ${className}`}
    >
      {title}
    </h3>
  )
}

function DescCard({ desc, Icon, align = 'left', compact = false, className = '' }) {
  return (
    <div
      className={`relative overflow-hidden bg-white rounded-xl border border-gray-100 shadow-[0_12px_30px_-14px_rgba(47,53,82,0.22)] ${className}`}
    >
      {Icon && (
        <div
          aria-hidden="true"
          className={`absolute top-1/2 -translate-y-1/2 ${
            compact ? 'w-14 h-14' : 'w-20 h-20'
          } rounded-full border-[1.5px] border-indigo flex items-center justify-center text-indigo opacity-[0.12] pointer-events-none ${
            align === 'right' ? 'left-4' : 'right-4'
          }`}
        >
          <Icon strokeWidth={1.2} className={compact ? 'w-8 h-8' : 'w-11 h-11'} />
        </div>
      )}
      <p
        className={`relative z-10 text-gray-500 text-sm leading-relaxed ${
          align === 'right' ? 'text-right' : 'text-left'
        }`}
      >
        {desc}
      </p>
    </div>
  )
}

export default function Timeline({ items }) {
  return (
    <>
      {/* ================= DESKTOP (lg+) — Zig-zag Center Timeline ================= */}
      <ol className="relative hidden lg:flex flex-col w-full mx-auto">
        {/* Center vertical line */}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gray-200"
        />

        {items.map((item, i) => {
          const Icon = iconMap[item.icon]
          const pillLeft = i % 2 === 0

          const pillSide = (
            <div className={`relative z-10 flex items-start ${pillLeft ? 'justify-end' : 'justify-start'}`}>
              <DatePill className="min-w-[112px] px-5 py-1.5 text-[13px] leading-tight">
                {item.year}
              </DatePill>
            </div>
          )

          const contentSide = (
            <div className="relative z-10 pt-0.5">
              <ItemTitle
                title={item.title}
                align={pillLeft ? 'left' : 'right'}
                className="text-xl"
              />
              <DescCard
                desc={item.desc}
                Icon={Icon}
                align={pillLeft ? 'left' : 'right'}
                className="mt-4 p-6"
              />
            </div>
          )

          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative grid grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] pb-12 last:pb-0"
            >
              {pillLeft ? pillSide : contentSide}

              {/* Center dot */}
              <div className="flex justify-center pt-1.5">
                <span className="relative z-10 w-4 h-4 rounded-full bg-[#8A63FF] ring-[5px] ring-[#8A63FF]/20" />
              </div>

              {pillLeft ? contentSide : pillSide}
            </motion.li>
          )
        })}
      </ol>

      {/* ================= MOBILE (< lg) — Original Left-Line Layout ================= */}
      <ol className="relative lg:hidden border-l-2 border-gray-200 flex flex-col gap-0">
        {items.map((item, i) => {
          const Icon = iconMap[item.icon]
          return (
            <li key={i} className="ml-6 pb-10 last:pb-0">
              {/* Dot */}
              <span className="absolute -left-[9px] mt-[3px] flex items-center justify-center w-4 h-4 rounded-full bg-[#8A63FF] ring-4 ring-[#8A63FF]/20" />

              {/* Year badge */}
              <DatePill className="mb-2.5 min-w-[82px] px-4 py-0.5 text-[11px] leading-snug">
                {item.year}
              </DatePill>

              <ItemTitle title={item.title} className="text-lg mb-2" />
              <DescCard desc={item.desc} Icon={Icon} compact className="p-4" />
            </li>
          )
        })}
      </ol>
    </>
  )
}

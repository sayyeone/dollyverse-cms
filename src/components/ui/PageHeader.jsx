'use client';

import { motion } from 'framer-motion'
import HeaderAccent from './HeaderAccent'

/**
 * PageHeader — Consistent subpage hero banner for Produk, Custom, Tentang Kami, and Kontak.
 * Centers title & subtitle cleanly between the left & right batik ornaments so text never overlaps.
 */
export default function PageHeader({ title, subtitle }) {
  return (
    <div className="pt-28 sm:pt-32 md:pt-36 pb-12 sm:pb-14 md:pb-16 min-h-[220px] sm:min-h-[250px] md:min-h-[272px] flex items-center bg-navy relative overflow-hidden">
      <HeaderAccent />
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-20 md:px-28 lg:px-36 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center"
        >
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl xl:text-[42px] leading-tight text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2.5 text-sm sm:text-base md:text-lg leading-relaxed text-white/75 max-w-2xl">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  )
}

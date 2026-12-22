'use client';

import { motion } from 'framer-motion'
import HeaderAccent from './HeaderAccent'

/**
 * PageHeader — Consistent subpage hero banner for Produk, Custom, Tentang Kami, and Kontak.
 * Keeps title & subtitle left-aligned while shifting the text block inward past the left batik flower.
 */
export default function PageHeader({ title, subtitle }) {
  return (
    <div className="pt-28 sm:pt-32 md:pt-36 pb-12 sm:pb-14 md:pb-16 min-h-[220px] sm:min-h-[250px] md:min-h-[268px] flex items-center bg-navy relative overflow-hidden">
      <HeaderAccent />
      <div className="relative z-10 w-full pl-6 pr-6 sm:pl-[25%] sm:pr-[22%] lg:pl-[25%] lg:pr-[24%] text-left">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-start max-w-2xl"
        >
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-[34px] xl:text-[38px] leading-tight text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-white/75 max-w-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  )
}

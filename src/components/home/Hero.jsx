'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { urlFor } from "@/sanity/client";

export default function Hero({ settings }) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const mockupImageSrc = settings?.heroMockupImage
    ? urlFor(settings.heroMockupImage)?.url()
    : "/mockup-2.png";

  const subheadline =
    settings?.heroSubheadline ||
    "Custom t-shirt, merchandise, dan pelatihan kreatif untuk mendukung ekonomi warga RW 12 Putat Jaya, Surabaya.";

  return (
    <section
      id="hero"
      className="relative min-h-[min(100svh,860px)] pt-20 sm:pt-24 pb-10 lg:pb-12 overflow-hidden bg-[#FAF9F5] text-ink flex flex-col justify-center"
      aria-label="Hero section"
    >
      {/* Ambient Blur Glow Gradients */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[85vw] h-[500px] bg-gradient-to-b from-[#8A63FF]/25 via-violet/15 to-transparent blur-3xl pointer-events-none z-0 rounded-full" />
      <div className="absolute top-1/3 right-10 w-80 sm:w-96 h-80 sm:h-96 bg-gold/15 blur-3xl pointer-events-none z-0 rounded-full" />

      {/* RESPONSIVE HERO CONTAINER — Aligned with Navbar max-w-7xl, proportional on 125%-150% scaled laptops */}
      <div className="relative z-10 max-w-7xl 2xl:max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 w-full flex-1 flex flex-col justify-center">
        
        {/* VERTICAL SERVICE INDEX (Top-right on xl+) */}
        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          aria-label="Layanan kami"
          className="hidden xl:flex absolute top-2 right-10 xl:right-12 flex-col z-30"
        >
          {[
            { label: "Custom T-Shirt", num: "01", href: "/layanan" },
            { label: "Merchandise", num: "02", href: "/produk" },
            { label: "Pelatihan Kreatif", num: "03", href: "/pelatihan" },
            { label: "Komunitas", num: "04", href: "/tentang" },
          ].map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className="group flex items-center justify-between gap-7 pl-3 py-1.5 border-l border-ink/20 hover:border-[#8A63FF] transition-colors duration-200"
            >
              <span className="font-heading font-semibold text-xs xl:text-[13px] text-ink/70 group-hover:text-ink transition-colors duration-200 whitespace-nowrap">
                {item.label}
              </span>
              <span className="font-mono text-[11px] text-ink/40 group-hover:text-ink transition-colors duration-200 tabular-nums">
                /{item.num}
              </span>
            </Link>
          ))}
        </motion.nav>

        {/* TOP DISPLAY WORDMARK: "KUB DOLLYVERSE." */}
        <div className="relative lg:absolute lg:top-1 xl:top-2 lg:left-10 xl:left-12 z-10 select-none pointer-events-none -rotate-2 origin-top-left mb-5 sm:mb-7 lg:mb-0">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading font-black text-ink tracking-tight text-[10vw] sm:text-[7.5vw] lg:text-[56px] xl:text-[64px] 2xl:text-[76px] leading-[0.94] uppercase text-left block"
          >
            <span>KUB</span>
            <br />
            <span>
              DOLLYVERSE<span className="text-[#8A63FF]">.</span>
            </span>
          </motion.h1>

          {/* Underline swoosh stroke */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="origin-left mt-1.5 ml-1 lg:ml-1.5 w-32 sm:w-44 md:w-52 lg:w-56 h-2 md:h-2.5 bg-[#8A63FF] rounded-full shadow-sm"
          />
        </div>

        {/* MAIN 2-COLUMN CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center flex-1 lg:pt-28 xl:pt-32 2xl:pt-36">
          {/* LEFT CONTENT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col gap-5 sm:gap-6 z-20"
          >
            <div className="space-y-3">
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-[36px] xl:text-[42px] 2xl:text-[48px] text-ink leading-[1.12]">
                Dari Kampung Dolly,
                <br />
                <span className="text-navy">untuk Cerita Baru.</span>
              </h2>
              <p className="text-gray-600 text-sm sm:text-[15px] xl:text-base leading-relaxed max-w-md">
                {subheadline}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/produk"
                className="inline-flex items-center justify-center gap-2.5 bg-[#8A63FF] hover:bg-[#784eed] text-white font-heading font-extrabold text-sm md:text-[15px] px-6 py-3 sm:px-7 sm:py-3.5 rounded-full shadow-lg hover:shadow-[#8A63FF]/30 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span>Lihat Produk</span>
                <ArrowRight size={18} />
              </Link>

              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="inline-flex items-center gap-2.5 group text-ink hover:text-indigo font-bold text-sm md:text-[15px] py-1.5 px-2 rounded-full transition-all"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-ink flex items-center justify-center bg-white/70 group-hover:bg-ink group-hover:text-white transition-all shadow-xs shrink-0">
                  <Play size={16} className="ml-0.5 fill-current" />
                </div>
                <span>Video Profil</span>
              </button>
            </div>
          </motion.div>

          {/* RIGHT SIDE T-SHIRT SHOWCASE */}
          <div className="lg:col-span-6 relative flex flex-col items-center lg:items-end justify-center min-h-[280px] sm:min-h-[340px] lg:min-h-[380px] mt-2 lg:-mt-6 xl:-mt-8 z-20">
            <div className="relative z-20 flex items-center justify-center lg:justify-end w-full">
              <motion.div
                initial={{ opacity: 0, y: -16, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative group"
              >
                <img
                  src={mockupImageSrc}
                  alt="Custom T-Shirt KUB Dollyverse"
                  className="w-[260px] sm:w-[370px] md:w-[430px] lg:w-[420px] xl:w-[480px] 2xl:w-[540px] max-w-full h-auto object-contain drop-shadow-[0_28px_46px_rgba(0,0,0,0.22)] transition-transform duration-300 group-hover:scale-105"
                />
              </motion.div>
            </div>

            {/* Bottom Right Floating Action Orb */}
            <Link
              href="/layanan"
              className="absolute -bottom-2 sm:-bottom-4 right-2 sm:right-6 lg:right-2 z-30 w-[88px] h-[88px] sm:w-24 sm:h-24 xl:w-28 xl:h-28 rounded-full bg-[#8A63FF] text-white font-heading font-black text-[10px] sm:text-xs p-2.5 sm:p-3.5 flex flex-col items-center justify-center text-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group border-4 border-white"
            >
              <span className="text-sm sm:text-base xl:text-lg group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                ↗
              </span>
              <span>Lihat Prosesnya?</span>
            </Link>
          </div>
        </div>
      </div>

      {/* VIDEO MODAL LIGHTBOX */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ink border border-white/10 rounded-3xl overflow-hidden max-w-3xl w-full p-4 sm:p-6 relative shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/70 hover:text-white p-2 rounded-full bg-white/10"
              >
                <X size={20} />
              </button>
              <h3 className="font-heading font-bold text-base sm:text-xl text-white mb-4 pr-8 flex items-center gap-2">
                <Sparkles className="text-[#8A63FF] shrink-0" size={20} />
                <span>Profil KUB Dollyverse Surabaya</span>
              </h3>
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black flex items-center justify-center border border-white/10">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title="Video Profil Dollyverse"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="text-white/60 text-xs sm:text-sm mt-4 text-center">
                Melihat langsung semangat pemuda RW 12 Putat Jaya merintis usaha
                sablon digital bernilai sosial.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

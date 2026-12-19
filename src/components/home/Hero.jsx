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
      className="relative min-h-[100svh] pt-24 sm:pt-28 pb-12 lg:pb-14 overflow-hidden bg-[#FAF9F5] text-ink flex flex-col justify-center"
      aria-label="Hero section"
    >
      {/* Ambient Blur Glow Gradients */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[85vw] h-[550px] bg-gradient-to-b from-[#8A63FF]/25 via-violet/15 to-transparent blur-3xl pointer-events-none z-0 rounded-full" />
      <div className="absolute top-1/3 right-10 w-80 sm:w-96 h-80 sm:h-96 bg-gold/15 blur-3xl pointer-events-none z-0 rounded-full" />

      {/* RESPONSIVE HERO CONTAINER — Wide on 1080p+, never clips on 1024px–1440px laptops or mobile */}
      <div className="relative z-10 max-w-[1440px] 2xl:max-w-[1620px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 w-full flex-1 flex flex-col justify-center">
        
        {/* VERTICAL SERVICE INDEX (Top-right inside responsive container on xl+) */}
        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          aria-label="Layanan kami"
          className="hidden xl:flex absolute top-6 right-12 xl:right-16 2xl:right-24 flex-col z-30"
        >
          {[
            { label: "Custom T-Shirt", num: "01", href: "/produk" },
            { label: "Merchandise", num: "02", href: "/produk" },
            { label: "Pelatihan Kreatif", num: "03", href: "/pelatihan" },
            { label: "Komunitas", num: "04", href: "/tentang" },
          ].map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className="group flex items-center justify-between gap-8 pl-3 py-2 border-l border-ink/20 hover:border-[#8A63FF] transition-colors duration-200"
            >
              <span className="font-heading font-semibold text-sm text-ink/70 group-hover:text-ink transition-colors duration-200 whitespace-nowrap">
                {item.label}
              </span>
              <span className="font-mono text-xs text-ink/40 group-hover:text-ink transition-colors duration-200 tabular-nums">
                /{item.num}
              </span>
            </Link>
          ))}
        </motion.nav>

        {/* TOP DISPLAY WORDMARK: "KUB DOLLYVERSE." */}
        <div className="relative lg:absolute lg:top-2 xl:top-4 lg:left-12 xl:left-16 z-10 select-none pointer-events-none -rotate-2 origin-top-left mb-6 sm:mb-8 lg:mb-0">
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading font-black text-ink tracking-tight text-[11.5vw] sm:text-[9vw] lg:text-[6.8vw] xl:text-[6.5vw] 2xl:text-[106px] leading-[0.95] uppercase text-left block"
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
            className="origin-left mt-2 ml-1 lg:ml-2 w-36 sm:w-52 md:w-64 lg:w-72 h-2.5 md:h-3.5 bg-[#8A63FF] rounded-full shadow-sm"
          />
        </div>

        {/* MAIN 2-COLUMN CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center flex-1 lg:pt-36 xl:pt-44">
          {/* LEFT CONTENT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 xl:col-span-5 flex flex-col gap-6 sm:gap-7 z-20"
          >
            <div className="space-y-3 sm:space-y-4">
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[44px] xl:text-[54px] 2xl:text-[62px] text-ink leading-[1.08]">
                Dari Kampung Dolly,
                <br />
                <span className="text-navy">untuk Cerita Baru.</span>
              </h2>
              <p className="text-gray-600 text-sm sm:text-base xl:text-lg leading-relaxed max-w-md lg:max-w-lg">
                {subheadline}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1">
              <Link
                href="/produk"
                className="inline-flex items-center justify-center gap-3 bg-[#8A63FF] hover:bg-[#784eed] text-white font-heading font-extrabold text-sm md:text-base xl:text-lg px-7 py-3.5 sm:px-8 sm:py-4 xl:px-10 xl:py-4.5 rounded-full shadow-lg hover:shadow-[#8A63FF]/30 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span>Lihat Produk</span>
                <ArrowRight size={20} />
              </Link>

              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="inline-flex items-center gap-3 group text-ink hover:text-indigo font-bold text-sm md:text-base xl:text-lg py-1.5 px-2.5 rounded-full transition-all"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 xl:w-15 xl:h-15 rounded-full border-2 border-ink flex items-center justify-center bg-white/70 group-hover:bg-ink group-hover:text-white transition-all shadow-xs shrink-0">
                  <Play size={18} className="ml-0.5 fill-current" />
                </div>
                <span>Video Profil</span>
              </button>
            </div>
          </motion.div>

          {/* RIGHT SIDE T-SHIRT SHOWCASE */}
          <div className="lg:col-span-6 xl:col-span-7 relative flex flex-col items-center lg:items-end justify-center min-h-[300px] sm:min-h-[380px] lg:min-h-[430px] mt-2 lg:-mt-8 xl:-mt-12 z-20">
            <div className="relative z-20 flex items-center justify-center lg:justify-end w-full">
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative group"
              >
                <img
                  src={mockupImageSrc}
                  alt="Custom T-Shirt KUB Dollyverse"
                  className="w-[290px] sm:w-[420px] md:w-[490px] lg:w-[470px] xl:w-[580px] 2xl:w-[680px] max-w-full h-auto object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.24)] transition-transform duration-300 group-hover:scale-105"
                />
              </motion.div>
            </div>

            {/* Bottom Right Floating Action Orb */}
            <Link
              href="/layanan"
              className="absolute -bottom-3 sm:-bottom-5 right-2 sm:right-6 lg:right-2 z-30 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-[#8A63FF] text-white font-heading font-black text-[11px] sm:text-xs md:text-sm p-3 sm:p-4 flex flex-col items-center justify-center text-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group border-4 border-white"
            >
              <span className="text-base sm:text-lg md:text-xl group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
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

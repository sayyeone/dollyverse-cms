'use client';

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import PageHeader from '@/components/ui/PageHeader'
import Timeline from '@/components/shared/Timeline'
import { timeline, partners } from '@/data/timeline'
import {
  Sparkles,
  ThumbsUp,
  Compass,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Landmark,
} from 'lucide-react'

const brandIdentity = [
  {
    icon: Sparkles,
    title: 'Dolly + Universe',
    desc: 'Semesta kreativitas yang lahir dari semangat transformasi Kampung Dolly menuju pusat ekonomi kreatif.',
  },
  {
    icon: ThumbsUp,
    title: 'Logo Jempol',
    desc: 'Melambangkan semangat perubahan positif dan komitmen menjaga kualitas pada setiap hasil cetak.',
  },
  {
    icon: Compass,
    title: 'Maskot Sura & Buaya',
    desc: 'Perpaduan ikon khas Surabaya sebagai tekad membangun usaha sablon komunitas yang membanggakan kota.',
  },
]

function PartnerCard({ partner, className = '' }) {
  const FooterIcon = partner.footerIcon === 'MapPin' ? MapPin : Calendar
  const circleBg =
    partner.iconBg ||
    'from-[#F6F1FF] to-[#E7DCFF] border-[#D6C4FF]/80 shadow-purple-200/60'

  return (
    <article
      className={`rounded-3xl border border-purple-100/90 bg-white p-6 shadow-[0_10px_30px_rgba(74,60,158,0.07)] hover:shadow-[0_14px_36px_rgba(74,60,158,0.13)] hover:border-purple-200 transition-all duration-300 flex flex-col justify-between ${className}`}
    >
      <div>
        {/* Top Row: Accent-Matched Circle Icon + Category Pill */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div
            className={`w-14 h-14 rounded-full bg-gradient-to-br border shadow-md flex items-center justify-center p-1.5 shrink-0 ${circleBg}`}
          >
            {partner.iconSrc ? (
              <img
                src={partner.iconSrc}
                alt={partner.name}
                className="w-11 h-11 object-contain drop-shadow-sm"
              />
            ) : (
              <Landmark size={26} className="text-indigo" />
            )}
          </div>

          {partner.badge && (
            <span className="px-3 py-1 rounded-full bg-[#F5F1FF] border border-purple-200/70 text-[11px] font-semibold text-navy/80 whitespace-nowrap">
              {partner.badge}
            </span>
          )}
        </div>

        {/* Title, Role & Description */}
        <h3 className="font-heading font-extrabold text-navy text-lg leading-snug">
          {partner.name}
        </h3>
        <p className="text-xs sm:text-[13px] font-semibold text-[#6C47E8] mt-1 mb-3">
          {partner.role}
        </p>
        <p className="font-sans text-xs sm:text-[13px] text-gray-600 leading-relaxed">
          {partner.desc}
        </p>
      </div>

      {/* Bottom Tag Pill */}
      {partner.footerTag && (
        <div className="pt-5 mt-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6F5FA] text-[11px] font-medium text-navy/80">
            <FooterIcon size={12} className="text-[#7C5CFC] shrink-0" />
            <span>{partner.footerTag}</span>
          </span>
        </div>
      )}
    </article>
  )
}

export default function AboutView() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [showAllPartners, setShowAllPartners] = useState(false)
  const sliderRef = useRef(null)

  const totalSlides = 2

  const scrollToSlide = (targetIdx) => {
    const clamped = Math.max(0, Math.min(totalSlides - 1, targetIdx))
    setActiveSlide(clamped)
    if (sliderRef.current) {
      const maxScroll = sliderRef.current.scrollWidth - sliderRef.current.clientWidth
      const targetLeft = totalSlides > 1 ? (maxScroll * clamped) / (totalSlides - 1) : 0
      sliderRef.current.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      })
    }
  }

  const handleSliderScroll = () => {
    if (!sliderRef.current) return
    const { scrollLeft, clientWidth, scrollWidth } = sliderRef.current
    const maxScroll = scrollWidth - clientWidth
    if (maxScroll <= 0) return
    const ratio = scrollLeft / maxScroll
    const idx = Math.round(ratio * (totalSlides - 1))
    setActiveSlide(Math.max(0, Math.min(totalSlides - 1, idx)))
  }

  return (
    <>
      {/* Page header */}
      <PageHeader
        title="Transformasi Kampung Dolly Lewat Kreativitas"
        subtitle="Cerita lengkap KUB Dollyverse — siapa kami, dari mana kami berasal, dan ke mana kami menuju."
      />

      <main className="bg-white overflow-x-hidden">
        {/* ================= DESKRIPSI USAHA (WITH SUBTLE BATIK & MEGA ACCENTS) ================= */}
        <section className="relative py-20 md:py-24 overflow-hidden">
          {/* Decorative Batik & Mega Mendung filling empty background corners */}
          <img
            src="/batik.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-20 -left-20 w-72 sm:w-80 h-auto object-contain opacity-[0.11] z-0"
          />
          <img
            src="/mega-1.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-12 right-4 w-52 sm:w-64 h-auto object-contain opacity-[0.22] z-0"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <SectionHeading
                  title="Mengenal KUB Dollyverse"
                  className="mb-6"
                />
                <div className="space-y-4 text-gray-600 leading-relaxed font-sans text-sm md:text-base">
                  <p>
                    KUB Dollyverse adalah kelompok usaha bersama beranggotakan <strong className="text-navy">10 orang pemuda</strong> dari RW 12 Kelurahan Putat Jaya, kawasan eks-lokalisasi Dolly, Kecamatan Sawahan, Surabaya.
                  </p>
                  <p>
                    Kami bergerak di bidang <strong className="text-navy">penjualan kaos berdesain otentik</strong>, jasa sablon kaos kelompok, merchandise acara (lanyard, mug, tumbler, tote bag, topi, pin), serta pelatihan keterampilan sablon bagi warga.
                  </p>
                  <p>
                    Dengan teknik <strong className="text-navy">DTF, sublimasi, dan sablon manual</strong>, kami beroperasi dari dua pusat produksi terpadu di Balai RW 12 dan eks-Wisma Barbara lantai 3.
                  </p>
                </div>
              </div>

              {/* Filosofi & Identitas Brand */}
              <div className="flex flex-col gap-4">
                {brandIdentity.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="p-5 rounded-2xl bg-lilac/40 border border-lilac hover:border-indigo/40 transition-colors flex items-start gap-4 backdrop-blur-[2px]">
                    <div className="w-10 h-10 rounded-xl bg-white text-indigo flex items-center justify-center shrink-0 shadow-xs">
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className="font-heading font-bold text-navy text-sm mb-1">{title}</div>
                      <div className="text-gray-500 font-sans text-xs leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="border-t border-lilac" />
        </div>

        {/* ================= TIMELINE (WITH SUBTLE MEGA MENDUNG ACCENTS) ================= */}
        <section className="relative py-20 md:py-24 bg-[#F8F7FC] overflow-hidden">
          <img
            src="/mega-2.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-10 -right-12 w-60 sm:w-72 h-auto object-contain opacity-[0.18] z-0"
          />
          <img
            src="/mega-1.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute bottom-8 -left-12 w-56 sm:w-64 h-auto object-contain opacity-[0.18] z-0"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
            {/* Mobile heading */}
            <SectionHeading
              title="Latar Belakang & Jejak Langkah"
              subtitle="Dari inisiasi warga hingga menjadi kelompok usaha sablon mandiri."
              className="mb-14 lg:hidden"
            />

            {/* Desktop heading — centered with ornament divider */}
            <div className="hidden lg:flex flex-col items-center text-center mb-20">
              <SectionHeading
                title="Latar Belakang & Jejak Langkah"
                subtitle="Dari inisiasi warga hingga menjadi kelompok usaha sablon mandiri."
                align="center"
              />
              <div aria-hidden="true" className="mt-6 flex items-center gap-2">
                <span className="w-14 h-px bg-[#8A63FF]/40" />
                <span className="w-5 h-5 rounded-full bg-[#8A63FF] ring-4 ring-[#8A63FF]/20 text-white flex items-center justify-center">
                  <ChevronDown size={12} strokeWidth={3} />
                </span>
                <span className="w-14 h-px bg-[#8A63FF]/40" />
              </div>
            </div>

            <div className="max-w-3xl lg:max-w-4xl xl:max-w-5xl lg:mx-auto lg:w-full">
              <Timeline items={timeline} />
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="border-t border-lilac" />
        </div>

        {/* ================= MITRA & DUKUNGAN (BATIK + MEGA MENDUNG + CAROUSEL) ================= */}
        <section className="relative py-20 md:py-28 bg-[#FDFCFF] overflow-hidden">
          {/* Top-right Kawung Batik Ornament */}
          <img
            src="/batik.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-16 -right-16 w-72 sm:w-96 h-auto object-contain opacity-[0.16] z-0"
          />

          {/* Bottom-left Kawung Batik Ornament */}
          <img
            src="/batik.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-20 -left-20 w-72 sm:w-96 h-auto object-contain opacity-[0.15] z-0"
          />

          {/* Left-edge Mega Mendung 2 Cloud */}
          <img
            src="/mega-2.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute bottom-24 -left-12 w-48 sm:w-60 h-auto object-contain opacity-35 z-0"
          />

          {/* Bottom Mega Mendung 1 Cloud */}
          <img
            src="/mega-1.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-10 left-[12%] sm:left-[15%] w-52 sm:w-64 h-auto object-contain opacity-35 z-0"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
            {/* Header Row with Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
              <SectionHeading
                title="Mitra & Dukungan"
                subtitle="Pihak-pihak yang telah mendukung perjalanan KUB Dollyverse."
              />

              {/* Right Navigation Controls */}
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowAllPartners((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading font-bold text-navy hover:text-indigo transition-colors"
                >
                  <span>{showAllPartners ? 'Tampilan Slide' : 'Lihat Semua Mitra'}</span>
                  <ArrowRight size={15} />
                </button>

                {!showAllPartners && (
                  <>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => scrollToSlide(activeSlide - 1)}
                        disabled={activeSlide === 0}
                        aria-label="Mitra sebelumnya"
                        className="w-10 h-10 rounded-full bg-[#F3EEFF] border border-purple-200/90 text-indigo flex items-center justify-center hover:bg-indigo hover:text-white disabled:opacity-40 disabled:hover:bg-[#F3EEFF] disabled:hover:text-indigo transition-all"
                      >
                        <ArrowLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToSlide(activeSlide + 1)}
                        disabled={activeSlide >= totalSlides - 1}
                        aria-label="Mitra berikutnya"
                        className="w-10 h-10 rounded-full bg-[#F3EEFF] border border-purple-200/90 text-indigo flex items-center justify-center hover:bg-indigo hover:text-white disabled:opacity-40 disabled:hover:bg-[#F3EEFF] disabled:hover:text-indigo transition-all"
                      >
                        <ArrowRight size={16} />
                      </button>
                    </div>

                    <span className="font-mono text-xs sm:text-sm text-gray-500 tabular-nums">
                      {String(activeSlide + 1).padStart(2, '0')} — {String(totalSlides).padStart(2, '0')}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Cards View: Horizontal Carousel (with right peek) OR Full Expanded Grid */}
            {showAllPartners ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {partners.map((partner) => (
                  <PartnerCard key={partner.name} partner={partner} />
                ))}
              </motion.div>
            ) : (
              <>
                <div
                  ref={sliderRef}
                  onScroll={handleSliderScroll}
                  className="flex gap-5 overflow-x-auto pb-6 pt-1 -mr-4 pr-8 md:-mr-8 md:pr-16 snap-x snap-mandatory scrollbar-none"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  {partners.map((partner) => (
                    <PartnerCard
                      key={partner.name}
                      partner={partner}
                      className="shrink-0 w-[272px] sm:w-[290px] md:w-[300px] snap-start"
                    />
                  ))}
                </div>

                {/* Bottom Dots, Progress Bar & Slide Counter */}
                <div className="mt-6 flex flex-col items-center gap-3">
                  {/* Pill Dots */}
                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalSlides }, (_, idx) => {
                      const isCurrent = idx === activeSlide
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => scrollToSlide(idx)}
                          aria-label={`Ke slide ${idx + 1} dari ${totalSlides}`}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            isCurrent
                              ? 'w-6 bg-[#7C5CFC]'
                              : 'w-2 bg-gray-300 hover:bg-purple-300'
                          }`}
                        />
                      )
                    })}
                  </div>

                  {/* Progress Track */}
                  <div className="w-36 h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${((activeSlide + 1) / totalSlides) * 100}%` }}
                      className="h-full bg-[#7C5CFC] rounded-full transition-all duration-300"
                    />
                  </div>

                  <span className="text-xs font-sans text-gray-500">
                    Slide {activeSlide + 1} dari {totalSlides}
                  </span>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </>
  )
}

'use client';

import { motion } from 'framer-motion'
import { MapPin, Camera, Play, MessageCircle, ExternalLink, Clock, Navigation } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import HeaderAccent from '@/components/ui/HeaderAccent'
import { locations, socials, marketplaces, buildWaUrl } from '@/data/contact'

const socialIcons = { Instagram: Camera, Youtube: Play, MessageCircle }

export default function ContactView() {
  return (
    <>
      {/* Page header */}
      <div className="pt-28 md:pt-36 pb-16 md:pb-20 bg-navy relative overflow-hidden">
        <HeaderAccent />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              title="Yuk, Ngobrol dengan Kami"
              subtitle="Kami senang mendengar cerita dan kebutuhanmu. Chat WhatsApp atau datang langsung ke workshop produksi kami di Surabaya."
              light
            />
          </motion.div>
        </div>
      </div>

      <main id="kontak" className="bg-white overflow-x-hidden">
        {/* Lokasi Produksi + Interactive Google Maps */}
        <section className="py-16 sm:py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            <SectionHeading
              title="Dua Pusat Produksi Terpadu"
              subtitle="Kunjungi langsung workshop sablon digital dan sentra pelatihan sablon manual KUB Dollyverse di Putat Jaya, Surabaya."
              className="mb-10 md:mb-12"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              {locations.map((loc, i) => (
                <motion.div
                  key={loc.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-3xl border border-lilac bg-white overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
                >
                  {/* Responsive Google Maps Embed */}
                  <div className="relative w-full h-60 sm:h-72 bg-lilac/40 border-b border-lilac/80">
                    <iframe
                      src={loc.mapsEmbed}
                      title={`Peta Lokasi ${loc.name}`}
                      className="absolute inset-0 w-full h-full border-0"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    {loc.badge && (
                      <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy/90 backdrop-blur-md text-white font-heading font-bold text-[11px] uppercase tracking-wider shadow-md">
                        <MapPin size={12} className="text-[#8A63FF]" />
                        {loc.badge}
                      </span>
                    )}
                  </div>

                  {/* Location Info */}
                  <div className="p-5 sm:p-6 md:p-7 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      <h3 className="font-heading font-extrabold text-navy text-lg sm:text-xl mb-2">
                        {loc.name}
                      </h3>
                      <p className="text-gray-600 font-sans text-sm leading-relaxed mb-3">
                        {loc.address}
                      </p>

                      {loc.hours && (
                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                          <Clock size={14} className="text-indigo shrink-0" />
                          <span>{loc.hours}</span>
                        </div>
                      )}

                      {/* Service tags */}
                      <div className="flex flex-wrap gap-2">
                        {loc.services.map((s) => (
                          <span
                            key={s}
                            className="text-xs font-semibold px-3 py-1 rounded-full bg-[#ECE7FE] text-indigo"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={loc.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo hover:bg-navy text-white text-xs sm:text-sm font-heading font-bold transition-colors shadow-xs"
                      >
                        <Navigation size={14} />
                        <span>Buka Rute di Google Maps</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Kontak & Sosial */}
        <section className="py-16 md:py-20 bg-lilac/30 border-t border-purple-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
              {/* Kanal Resmi & Marketplace */}
              <div>
                <SectionHeading
                  title="Kanal Resmi & Marketplace"
                  className="mb-6"
                />
                <div className="flex flex-col gap-3.5 sm:gap-4">
                  {socials
                    .filter((s) => s.id !== 'whatsapp')
                    .map((s) => {
                      const Icon = socialIcons[s.icon]
                      return (
                        <a
                          key={s.id}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-lilac hover:border-indigo/40 hover:shadow-md transition-all duration-200 group"
                        >
                          <div className="w-11 h-11 rounded-xl bg-indigo/10 flex items-center justify-center text-indigo shrink-0 group-hover:bg-indigo group-hover:text-white transition-colors duration-200">
                            <Icon size={20} />
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-navy text-sm">{s.label}</div>
                            <div className="text-gray-400 text-xs truncate">{s.handle}</div>
                          </div>
                          <ExternalLink size={14} className="ml-auto shrink-0 text-gray-300 group-hover:text-indigo transition-colors" />
                        </a>
                      )
                    })}

                  {marketplaces.map((m) => (
                    <a
                      key={m.id}
                      href={m.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-lilac hover:border-indigo/40 hover:shadow-md transition-all duration-200 group"
                    >
                      <div className="w-11 h-11 rounded-xl bg-indigo/10 flex items-center justify-center font-heading font-extrabold text-indigo text-sm shrink-0 group-hover:bg-indigo group-hover:text-white transition-colors">
                        {m.label.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-navy text-sm">{m.label}</div>
                        <div className="text-gray-400 text-xs truncate">Belanja online resmi KUB Dollyverse</div>
                      </div>
                      <ExternalLink size={14} className="ml-auto shrink-0 text-gray-300 group-hover:text-indigo transition-colors" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Direct WA CTA */}
              <div className="lg:pt-14">
                <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo to-[#8A63FF] text-white shadow-lg">
                  <h3 className="font-heading font-bold text-xl sm:text-2xl mb-2">Konsultasi Langsung via WhatsApp</h3>
                  <p className="text-white/85 text-sm mb-4 leading-relaxed">
                    Butuh estimasi harga, diskusi desain, atau jadwal pelatihan? Hubungi nomor resmi kami dan tim Dollyverse siap merespon dengan ramah.
                  </p>
                  <div className="text-white/90 font-mono text-sm font-semibold mb-6">
                    +62 897-3841-304 · Senin – Sabtu (09.00 – 17.00 WIB)
                  </div>
                  <a
                    id="kontak-wa-btn"
                    href={buildWaUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-white text-indigo font-heading font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-white/95 transition-colors shadow-sm"
                  >
                    <MessageCircle size={17} />
                    <span>Buka WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

'use client';

import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import HeaderAccent from '@/components/ui/HeaderAccent'
import Timeline from '@/components/shared/Timeline'
import { timeline, partners } from '@/data/timeline'
import { Sparkles, ThumbsUp, Compass, ChevronDown } from 'lucide-react'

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
];

export default function AboutView() {
  return (
    <>
      {/* Page header */}
      <div className="pt-28 md:pt-36 pb-16 md:pb-20 bg-navy relative overflow-hidden">
        <HeaderAccent />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              title="Transformasi Kampung Dolly Lewat Kreativitas"
              subtitle="Cerita lengkap KUB Dollyverse — siapa kami, dari mana kami berasal, dan ke mana kami menuju."
              light
            />
          </motion.div>
        </div>
      </div>

      <main className="bg-white">
        {/* Deskripsi Usaha */}
        <section className="py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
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
                  <div key={title} className="p-5 rounded-2xl bg-lilac/40 border border-lilac hover:border-indigo/40 transition-colors flex items-start gap-4">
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

        {/* Timeline */}
        <section className="py-20 md:py-24 bg-[#F8F7FC]">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            {/* Mobile heading (layout awal) */}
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

        {/* Mitra & Dukungan */}
        <section className="py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <SectionHeading
              title="Mitra & Dukungan"
              subtitle="Pihak-pihak yang telah mendukung perjalanan KUB Dollyverse."
              className="mb-12"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {partners.map((partner, idx) => {
                const name = typeof partner === 'string' ? partner : partner.name;
                const role = typeof partner === 'string' ? 'Mitra Pendukung' : partner.role;
                return (
                  <div
                    key={name || idx}
                    className="p-5 rounded-2xl border border-lilac bg-white shadow-xs hover:border-violet transition-colors flex flex-col justify-between"
                  >
                    <span className="font-heading font-bold text-navy text-sm">{name}</span>
                    <span className="text-xs text-gray-400 mt-2">{role}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

'use client';
// src/pages/Services.jsx
import { motion } from 'framer-motion'
import { Shirt, Package, CheckCircle2 } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import HeaderAccent from '@/components/ui/HeaderAccent'
import CustomMockupStudio from '@/components/services/CustomMockupStudio'
import { services, orderSteps } from '@/data/services'
import { buildWaUrl } from '@/data/contact'

const icons = { Shirt, Package }

export default function ServicesView() {
  return (
    <>
      

      {/* Page header */}
      <div className="pt-28 md:pt-36 pb-16 md:pb-20 bg-navy relative overflow-hidden">
        <HeaderAccent />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeading
              title="Layanan Custom Sablon & Merchandise"
              subtitle="Solusi cetak sablon pakaian dan merchandise custom untuk komunitas, sekolah, hingga instansi."
              light
            />
          </motion.div>
        </div>
      </div>

      <main className="bg-white">
        {/* Interactive Mockup Customizer Studio (Kaos & Tote Bag) */}
        <CustomMockupStudio />

        {/* Cara Pesan */}
        <section id="cara-pesan" className="py-20 md:py-24 bg-[#FAF9FF] border-b border-purple-100/80">
          <div className="max-w-6xl mx-auto px-4 md:px-8">
            {/* Centered Heading with Outward Flanking Sparkle Rays (same font style as Beranda) */}
            <div className="text-center mb-14 md:mb-16">
              <div className="inline-flex items-center justify-center gap-3 sm:gap-4">
                {/* Left 3-ray splash fanning outward to the left */}
                <svg
                  width="26"
                  height="30"
                  viewBox="0 0 26 30"
                  fill="none"
                  aria-hidden="true"
                  className="text-gold shrink-0"
                >
                  <path d="M22 10L11 4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  <path d="M20 15H6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  <path d="M22 20L11 26" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                </svg>

                <h2 className="font-heading font-black text-3xl sm:text-4xl xl:text-[42px] text-ink leading-[1.15]">
                  4 Langkah Mudah <span className="text-indigo">Memesan</span>
                </h2>

                {/* Right 3-ray splash fanning outward to the right */}
                <svg
                  width="26"
                  height="30"
                  viewBox="0 0 26 30"
                  fill="none"
                  aria-hidden="true"
                  className="text-gold shrink-0"
                >
                  <path d="M4 10L15 4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  <path d="M6 15H20" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  <path d="M4 20L15 26" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </div>

              <p className="mt-3 font-sans font-normal text-gray-600 text-sm md:text-base">
                Wujudkan produk custom-mu hanya dengan beberapa langkah.
              </p>
            </div>

            {/* 4 Horizontal Connected Steps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 relative">
              {orderSteps.map(({ step, iconSrc, title, desc }, i) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Connecting horizontal arrow to next step (desktop lg+) */}
                  {i < orderSteps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex items-center absolute top-10 left-[calc(50%+54px)] w-[calc(100%-84px)] z-0 pointer-events-none"
                    >
                      <div className="h-[1.5px] flex-1 bg-purple-200" />
                      <svg
                        width="8"
                        height="10"
                        viewBox="0 0 8 10"
                        fill="none"
                        className="text-purple-300 -ml-0.5 shrink-0"
                      >
                        <path
                          d="M1.5 1.5L6 5L1.5 8.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}

                  {/* Lavender Icon Box + Top-Right Purple Number Badge */}
                  <div className="relative z-10 w-20 h-20 rounded-2xl bg-[#EFEAFE] border border-purple-200/60 shadow-xs flex items-center justify-center mb-5">
                    <img
                      src={iconSrc}
                      alt={title}
                      className="w-12 h-12 object-contain"
                    />
                    <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-[#7C5CFC] text-white font-heading font-bold text-xs flex items-center justify-center shadow-sm">
                      {step}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-navy text-base sm:text-[17px] mb-1.5">
                    {title}
                  </h3>
                  <p className="text-gray-500 font-sans text-xs sm:text-sm leading-relaxed max-w-[220px]">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services detail */}
        <section className="py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-16">
            {services.map((service, i) => {
              const Icon = icons[service.icon]
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'lg:direction-rtl' : ''}`}
                >
                  {/* Icon panel */}
                  <div className={`p-6 sm:p-8 md:p-10 rounded-3xl bg-gradient-to-br from-indigo/10 to-violet/10 border border-indigo/20 flex flex-col items-start gap-4 ${i % 2 === 1 ? 'lg:order-last' : ''}`}>
                    <div className="w-16 h-16 rounded-2xl bg-indigo/10 flex items-center justify-center text-indigo">
                      <Icon size={32} />
                    </div>
                    <h2 className="font-heading font-extrabold text-navy text-2xl md:text-3xl leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-gray-500 leading-relaxed">{service.description}</p>
                    <a
                      href={buildWaUrl(service.waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 bg-gradient-to-r from-indigo to-violet text-white font-semibold px-6 py-3 rounded-xl hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
                    >
                      Tanya via WhatsApp
                    </a>
                  </div>

                  {/* Detail list */}
                  <ul className="flex flex-col gap-3">
                    {service.detail.map((item, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-violet mt-0.5 shrink-0" />
                        <span className="text-gray-600 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </section>
      </main>
    </>
  )
}


'use client';

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, ArrowRight } from 'lucide-react'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import MobileMenu from './MobileMenu'

const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/produk', label: 'Produk' },
  { href: '/layanan', label: 'Custom' },
  { href: '/pelatihan', label: 'Pelatihan' },
  { href: '/tentang', label: 'Tentang Kami' },
  { href: '/kontak', label: 'Kontak' },
]

export default function Navbar({ darkHero = false, activePath = '/' }) {
  const scrollY = useScrollPosition()
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const currentPath = pathname || activePath

  // Close menu on route change
  useEffect(() => setMenuOpen(false), [currentPath])

  const solid = scrollY > 20
  const useDarkTopStyle = !solid && darkHero

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          solid
            ? 'bg-white/95 backdrop-blur-md shadow-sm py-2.5 border-b border-gray-200/60'
            : darkHero
            ? 'bg-navy/80 backdrop-blur-md py-3 md:py-4 border-b border-white/10'
            : 'bg-transparent py-3.5 md:py-4'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded-lg"
            aria-label="KUB Dollyverse — Ke Beranda"
          >
            <img
              src="/logo-2.png"
              alt="Logo KUB Dollyverse"
              className={`h-8 sm:h-9 md:h-10 w-auto object-contain transition-all duration-200 group-hover:scale-105 ${
                useDarkTopStyle ? 'brightness-0 invert' : ''
              }`}
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className={`hidden lg:flex items-center gap-0.5 xl:gap-1 backdrop-blur-md px-2.5 xl:px-3 py-1.5 rounded-full border shadow-xs transition-colors ${
            useDarkTopStyle
              ? 'bg-white/10 border-white/15 text-white'
              : 'bg-white/85 border-gray-200/70 text-ink'
          }`}>
            {navLinks.map((link) => {
              const active = currentPath === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 xl:px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-200 ${
                    active
                      ? (useDarkTopStyle ? 'bg-white text-ink shadow-xs' : 'bg-ink text-white shadow-xs')
                      : (useDarkTopStyle ? 'text-white/80 hover:text-white hover:bg-white/10' : 'text-ink/80 hover:text-ink hover:bg-black/5')
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <Link
              href="/produk"
              className={`hidden sm:inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-full shadow-xs hover:shadow-md transition-all duration-200 ${
                useDarkTopStyle
                  ? 'bg-[#8A63FF] hover:bg-[#784eed] text-white'
                  : 'bg-ink hover:bg-navy text-white'
              }`}
            >
              <span>Pesan Custom</span>
              <ArrowRight size={14} />
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`lg:hidden p-2 rounded-xl transition-colors ${
                useDarkTopStyle ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-black/5'
              }`}
              aria-label="Buka menu navigasi"
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Drawer */}
      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={navLinks}
        currentPath={currentPath}
      />
    </>
  )
}

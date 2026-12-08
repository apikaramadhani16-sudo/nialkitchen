import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { STORE_CONFIG } from '../data/storeData'

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Pilihan Topping', href: '#topping' },
  { label: 'Cara Pemesanan', href: '#cara-pemesanan' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#EAE0D2]/80 bg-[#FAF6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          className="flex items-center gap-3 focus:outline-none"
          aria-label="NIAL KITCHEN Beranda"
        >
          <img
            src={STORE_CONFIG.logoImage}
            alt="Logo NIAL KITCHEN"
            className="h-10 w-10 rounded-full border border-[#E5D8C6] bg-white object-cover shadow-xs"
          />
          <span className="font-serif text-lg font-semibold tracking-wide text-[#3B2314] sm:text-xl">
            {STORE_CONFIG.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigasi Utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#6B4F3B] transition-colors hover:text-[#3B2314]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#pesan"
            className="inline-flex items-center gap-2 rounded-full bg-[#4A2B18] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#3A2010] active:scale-[0.98]"
          >
            <span>Pesan Sekarang</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5D8C6] bg-white text-[#3B2314] md:hidden"
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="border-t border-[#EAE0D2] bg-[#FAF6F0] px-4 py-4 md:hidden"
          aria-label="Navigasi Mobile"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#5A402E] transition-colors hover:bg-[#F1E8DA] hover:text-[#3B2314]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

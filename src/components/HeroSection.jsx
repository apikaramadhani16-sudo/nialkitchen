import { ArrowRight } from 'lucide-react'
import { STORE_CONFIG, formatRupiah } from '../data/storeData'

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF6F0] to-[#F7EFE4] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-6">
          <h1 className="font-serif text-4xl leading-[1.12] font-bold tracking-tight text-[#3B2314] sm:text-5xl lg:text-[54px]">
            Manisnya Buah Segar{' '}
            <span className="text-[#9E6B43]">dalam Setiap Gigitan!</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#6E5644] sm:text-[17px]">
            Nikmati kelezatan Pie Buah {STORE_CONFIG.name}, perpaduan kulit pie
            yang gurih dan renyah, vla lembut yang lumer, serta potongan buah
            segar pilihan di atasnya.
          </p>

          <div className="mt-7 inline-block rounded-2xl border border-[#EAE0D2] bg-white px-5 py-3.5 shadow-xs">
            <p className="text-xs font-medium text-[#8B7361]">
              Harga spesial per pie
            </p>
            <p className="mt-0.5 font-serif text-2xl font-bold text-[#3B2314]">
              {formatRupiah(STORE_CONFIG.pricePerPie)}{' '}
              <span className="font-sans text-sm font-normal text-[#8B7361]">
                / pie
              </span>
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#pesan"
              className="inline-flex items-center gap-2 rounded-full bg-[#4A2B18] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#3A2010] active:scale-[0.98]"
            >
              <span>Pesan Sekarang</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#tentang"
              className="inline-flex items-center justify-center rounded-full border border-[#E2D6C5] bg-white px-6 py-3.5 text-sm font-semibold text-[#4A2B18] shadow-xs transition-all hover:border-[#CBB89E] hover:bg-[#FDFBF7]"
            >
              Kenali Produk Kami
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <img
            src={STORE_CONFIG.heroPieImage}
            alt="Pie Buah Segar NIAL KITCHEN dengan topping buah anggur, kiwi, nanas, dan strawberry"
            className="w-full max-w-[520px] object-contain drop-shadow-[0_18px_28px_rgba(74,43,24,0.14)]"
          />
        </div>
      </div>
    </section>
  )
}

import { STORE_CONFIG, formatRupiah } from '../data/storeData'
import PlainAmpersandText from './PlainAmpersandText'

export default function Footer() {
  return (
    <footer className="bg-[#432818] text-[#EFE4D6]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={STORE_CONFIG.logoImage}
                alt="Logo NIAL KITCHEN"
                className="h-9 w-9 rounded-full bg-white object-cover"
              />
              <h3 className="font-serif text-lg font-semibold tracking-wide text-white">
                {STORE_CONFIG.name}
              </h3>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#D8C5B2]">
              Pie buah rumahan dengan kulit renyah, vla lembut, dan pilihan
              topping buah segar.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white">
              Navigasi Toko
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#D8C5B2]">
              <li>
                <a href="#tentang" className="transition-colors hover:text-white">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#topping" className="transition-colors hover:text-white">
                  Pilihan Topping
                </a>
              </li>
              <li>
                <a
                  href="#cara-pemesanan"
                  className="transition-colors hover:text-white"
                >
                  Cara Pemesanan
                </a>
              </li>
              <li>
                <a href="#pesan" className="transition-colors hover:text-white">
                  Pesan Pie Buah
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white">
              Informasi
            </h4>
            <p className="mt-3 text-xs leading-relaxed text-[#D8C5B2]">
              Topping buah maksimal {STORE_CONFIG.maxToppings} pilihan per pie.
              Harga tetap {formatRupiah(STORE_CONFIG.pricePerPie)} per pie,
              pilihan topping tidak dikenakan biaya tambahan.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white">
              <PlainAmpersandText text="Kontak & Alamat" />
            </h4>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#D8C5B2]">
              <li>
                WhatsApp:{' '}
                <a
                  href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white underline-offset-2 hover:underline"
                >
                  {STORE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li>
                TikTok:{' '}
                <a
                  href="https://www.tiktok.com/@moci_moly?lang=en-GB"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white underline-offset-2 hover:underline"
                >
                  Nial Kitchen
                </a>
              </li>
              <li>
                Instagram:{' '}
                <a
                  href="https://www.instagram.com/veri_prestyaningrum/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white underline-offset-2 hover:underline"
                >
                  NIAL KITCHEN
                </a>
              </li>
              <li>Alamat: {STORE_CONFIG.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#5A3925] pt-6 text-center text-xs text-[#C8B19B]">
          &copy; {new Date().getFullYear()} {STORE_CONFIG.name}. Pie buah renyah
          dengan vla lembut.
        </div>
      </div>
    </footer>
  )
}
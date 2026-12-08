import { ORDER_STEPS, STORE_CONFIG } from '../data/storeData'
import PlainAmpersandText from './PlainAmpersandText'

export default function HowToOrderSection() {
  return (
    <section id="cara-pemesanan" className="bg-[#FAF6F0] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl leading-tight font-bold text-[#3B2314] sm:text-4xl">
            Cara Pemesanan di {STORE_CONFIG.name}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6E5644] sm:text-base">
            Nikmati kemudahan pesan pie buah secara online langsung terhubung ke
            WhatsApp admin kami.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ORDER_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-3xl border border-[#EDE3D5] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF0E4] text-xs font-bold text-[#9E6B43]">
                {step.number}
              </span>
              <h3 className="mt-5 font-serif text-lg font-bold text-[#3B2314]">
                <PlainAmpersandText text={step.title} />
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#725B4A] sm:text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

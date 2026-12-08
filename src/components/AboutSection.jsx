import { ChefHat, Leaf, Sparkles } from 'lucide-react'
import { FEATURES, STORE_CONFIG } from '../data/storeData'

const ICON_MAP = {
  chefHat: ChefHat,
  sparkles: Sparkles,
  leaf: Leaf,
}

export default function AboutSection() {
  return (
    <section id="tentang" className="bg-[#FAF6F0] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl leading-tight font-bold text-[#3B2314] sm:text-4xl">
            Kenali Kelezatan Pie Buah {STORE_CONFIG.name}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6E5644] sm:text-base">
            Pie buah {STORE_CONFIG.name} merupakan camilan rumahan yang memadukan
            tekstur kulit pie yang renyah dengan vla lembut dan creamy. Setiap
            pie dilengkapi potongan buah pilihan yang memberikan perpaduan rasa
            manis, segar, dan nikmat.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.icon]
            return (
              <div
                key={feature.id}
                className="rounded-3xl border border-[#EDE3D5] bg-white p-7 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF0E4] text-[#9E6B43]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-lg font-bold text-[#3B2314]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#725B4A]">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import { TOPPINGS } from '../data/storeData'

export default function ToppingsSection() {
  return (
    <section id="topping" className="bg-[#FAF6F0] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl leading-tight font-bold text-[#3B2314] sm:text-4xl">
            Pilihan Topping Buah Segar
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6E5644] sm:text-base">
            Setiap pembelian pie buah dapat dilengkapi dengan maksimal 3 pilihan
            topping dari 4 jenis buah segar di bawah ini. Ada cita rasa yang pas
            untuk setiap selera!
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TOPPINGS.map((topping) => (
            <article
              key={topping.id}
              className="flex flex-col rounded-3xl border border-[#EDE3D5] bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-[#FAF6F0] p-4">
                <img
                  src={topping.image}
                  alt={topping.title}
                  className="max-h-full w-auto object-contain mix-blend-multiply"
                />
              </div>

              <h3 className="mt-5 font-serif text-lg font-bold text-[#3B2314]">
                {topping.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#725B4A] sm:text-sm">
                {topping.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

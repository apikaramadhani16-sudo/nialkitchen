import { useState } from 'react'
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Minus,
  Plus,
} from 'lucide-react'
import { STORE_CONFIG, TOPPINGS, formatRupiah } from '../data/storeData'

export default function OrderSection() {
  const [quantityInput, setQuantityInput] = useState('1')
  const [selectedToppings, setSelectedToppings] = useState([])
  const [customerName, setCustomerName] = useState('')
  const [notes, setNotes] = useState('')
  const [deliveryMethod, setDeliveryMethod] = useState('pickup')
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [copiedBca, setCopiedBca] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('')

  const parsedQuantity = parseInt(quantityInput, 10)
  const quantity = Number.isNaN(parsedQuantity) ? 0 : parsedQuantity
  const totalPrice = quantity * STORE_CONFIG.pricePerPie

  function handleQuantityChange(delta) {
    const base = quantity >= 1 ? quantity : 1
    const next = Math.max(1, base + delta)
    setQuantityInput(String(next))
    setErrorMessage('')
  }

  function handleQuantityInputChange(event) {
    const digitsOnly = event.target.value.replace(/\D/g, '').replace(/^0+/, '')
    setQuantityInput(digitsOnly)
    setErrorMessage('')
  }

  function handleQuantityBlur() {
    if (!quantityInput || quantity < 1) {
      setQuantityInput('1')
    }
  }

  function handleToggleTopping(toppingName) {
    setErrorMessage('')
    setSelectedToppings((prev) => {
      if (prev.includes(toppingName)) {
        return prev.filter((item) => item !== toppingName)
      }
      if (prev.length >= STORE_CONFIG.maxToppings) {
        return prev
      }
      return [...prev, toppingName]
    })
  }

  async function handleCopyAccount() {
    try {
      await navigator.clipboard.writeText(STORE_CONFIG.bcaAccountNumber)
      setCopiedBca(true)
      setTimeout(() => setCopiedBca(false), 2000)
    } catch {
      // Fallback selection if clipboard API is unavailable
      setCopiedBca(false)
    }
  }

  function buildWhatsappUrl() {
    const toppingText =
      selectedToppings.length > 0
        ? selectedToppings.join(', ')
        : 'Tidak memilih topping khusus'

    const deliveryLabel =
      deliveryMethod === 'pickup'
        ? 'Diambil Sendiri (Pickup)'
        : 'Diantar (Delivery)'

    const addressLabel =
      deliveryMethod === 'pickup'
        ? `Alamat Pengambilan: ${STORE_CONFIG.address}`
        : `Alamat Pengantaran: ${deliveryAddress.trim()}`

    const paymentLabel =
      paymentMethod === 'cash'
        ? 'Tunai saat pesanan diambil / diterima'
        : `Transfer Bank BCA (No. Rek: ${STORE_CONFIG.bcaAccountNumber})`

    const lines = [
      `Halo Admin *${STORE_CONFIG.name}*, saya ingin memesan Pie Buah:`,
      '',
      `*Nama Pemesan:* ${customerName.trim()}`,
      `*Jumlah Pie Buah:* ${quantity} pcs`,
      `*Pilihan Topping:* ${toppingText}`,
      `*Metode Pengiriman:* ${deliveryLabel}`,
      `*${addressLabel}*`,
      `*Metode Pembayaran:* ${paymentLabel}`,
      `*Total Harga:* ${formatRupiah(totalPrice)}`,
    ]

    if (notes.trim()) {
      lines.push(`*Catatan:* ${notes.trim()}`)
    }

    lines.push('', 'Mohon konfirmasinya, terima kasih!')

    const encoded = encodeURIComponent(lines.join('\n'))
    return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encoded}`
  }

  function handleSubmitOrder(event) {
    event.preventDefault()
    setErrorMessage('')

    if (quantity < 1) {
      setErrorMessage('Mohon masukkan jumlah pie buah minimal 1.')
      return
    }

    if (!customerName.trim()) {
      setErrorMessage('Mohon isi nama pemesan terlebih dahulu.')
      return
    }

    if (deliveryMethod === 'delivery' && !deliveryAddress.trim()) {
      setErrorMessage('Mohon lengkapi alamat lengkap tujuan pengantaran.')
      return
    }

    const url = buildWhatsappUrl()
    setLastWhatsappUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="pesan" className="bg-[#FAF6F0] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl leading-tight font-bold text-[#3B2314] sm:text-4xl">
            Pesan Pie Buah {STORE_CONFIG.name} Sekarang
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6E5644] sm:text-base">
            Pilih jumlah pie, topping, metode pengiriman, dan pembayaran. Detail
            pesanan akan otomatis dikirim ke WhatsApp admin.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-[#EAE0D2] bg-white shadow-[0_20px_50px_-24px_rgba(74,43,24,0.14)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Product Showcase Column */}
            <div className="flex flex-col justify-between border-b border-[#F0E8DC] bg-[#FFFEFC] p-7 sm:p-9 lg:col-span-5 lg:border-r lg:border-b-0">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#3B2314]">
                  Pie Buah
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#725B4A]">
                  Pie buah rumahan dengan kulit pie renyah, vla lembut, dan
                  topping buah segar pilihan.
                </p>
              </div>

              <div className="my-8 flex items-center justify-center py-4">
                <img
                  src={STORE_CONFIG.orderPieImage}
                  alt="Pie Buah NIAL KITCHEN"
                  className="max-h-60 w-full rounded-2xl object-contain"
                />
              </div>

              <ul className="space-y-2.5 text-xs text-[#6E5644] sm:text-sm">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#9E6B43]" />
                  <span>Kulit pie renyah, vla lembut</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#9E6B43]" />
                  <span>Buah segar pilihan setiap hari</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#9E6B43]" />
                  <span>Harga tetap, topping gratis hingga 3 pilihan</span>
                </li>
              </ul>
            </div>

            {/* Right Interactive Order Form Column */}
            <form
              onSubmit={handleSubmitOrder}
              className="space-y-6 p-7 sm:p-9 lg:col-span-7"
            >
              {/* Step 1: Quantity */}
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F5EAD9] text-[11px] font-bold text-[#9E6B43]">
                    1
                  </span>
                  <span className="text-sm font-semibold text-[#3B2314]">
                    Tentukan Jumlah Pie Buah
                  </span>
                </div>

                <div className="mt-3 inline-flex items-center rounded-2xl border border-[#EAE0D2] bg-[#FFFEFC] px-2 py-1.5 focus-within:border-[#4A2B18]">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="inline-flex h-8 w-9 items-center justify-center rounded-xl text-[#4A2B18] transition-colors hover:bg-[#FAF0E4] disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Kurangi jumlah pie"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={quantityInput}
                    onChange={handleQuantityInputChange}
                    onBlur={handleQuantityBlur}
                    aria-label="Jumlah pie buah"
                    className="w-20 rounded-lg bg-transparent py-1 text-center text-sm font-semibold text-[#3B2314] focus:bg-[#FAF6F0] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(1)}
                    className="inline-flex h-8 w-9 items-center justify-center rounded-xl text-[#4A2B18] transition-colors hover:bg-[#FAF0E4]"
                    aria-label="Tambah jumlah pie"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Step 2: Toppings */}
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F5EAD9] text-[11px] font-bold text-[#9E6B43]">
                    2
                  </span>
                  <span className="text-sm font-semibold text-[#3B2314]">
                    Pilih Topping Buah
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#3B2314]">
                    Pilih Topping Buah
                  </span>
                  <span className="rounded-full bg-[#F5EAD9] px-3 py-1 text-xs font-semibold text-[#9E6B43]">
                    {selectedToppings.length}/{STORE_CONFIG.maxToppings} dipilih
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#7B6554]">
                  Pilih maksimal {STORE_CONFIG.maxToppings} dari 4 topping.
                  Harga tetap {formatRupiah(STORE_CONFIG.pricePerPie)} per pie.
                </p>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {TOPPINGS.map((topping) => {
                    const isSelected = selectedToppings.includes(topping.name)
                    const isLimitReached =
                      !isSelected &&
                      selectedToppings.length >= STORE_CONFIG.maxToppings

                    return (
                      <button
                        key={topping.id}
                        type="button"
                        onClick={() => handleToggleTopping(topping.name)}
                        disabled={isLimitReached}
                        className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                          isSelected
                            ? 'border-[#4A2B18] bg-[#FAF6F0] shadow-xs'
                            : 'border-[#EAE0D2] bg-white hover:border-[#CBB89E]'
                        } ${
                          isLimitReached
                            ? 'cursor-not-allowed opacity-55'
                            : 'cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={topping.image}
                            alt={topping.name}
                            className="h-9 w-9 rounded-lg bg-[#FAF6F0] object-contain p-0.5 mix-blend-multiply"
                          />
                          <span className="text-sm font-medium text-[#3B2314]">
                            {topping.name}
                          </span>
                        </div>

                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                            isSelected
                              ? 'border-[#4A2B18] bg-[#4A2B18] text-white'
                              : 'border-[#D5C7B6] bg-white'
                          }`}
                        >
                          {isSelected && <Check className="h-3 w-3" />}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Customer Info Box */}
              <div className="space-y-3 rounded-2xl border border-[#EDE3D5] bg-[#FAF6F0] p-4">
                <p className="text-xs font-semibold text-[#3B2314]">
                  Data Pemesan
                </p>

                <div>
                  <label
                    htmlFor="customerName"
                    className="mb-1 block text-xs font-medium text-[#6E5644]"
                  >
                    Nama Pemesan <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value)
                      setErrorMessage('')
                    }}
                    placeholder="Masukkan nama lengkap Anda"
                    className="w-full rounded-xl border border-[#E2D6C5] bg-white px-3.5 py-2.5 text-sm text-[#3B2314] placeholder:text-[#A49181] focus:border-[#4A2B18] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="orderNotes"
                    className="mb-1 block text-xs font-medium text-[#6E5644]"
                  >
                    Catatan Pesanan (opsional)
                  </label>
                  <input
                    id="orderNotes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Diambil jam 4 sore"
                    className="w-full rounded-xl border border-[#E2D6C5] bg-white px-3.5 py-2.5 text-sm text-[#3B2314] placeholder:text-[#A49181] focus:border-[#4A2B18] focus:outline-none"
                  />
                </div>
              </div>

              {/* Delivery Method */}
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="deliveryMethod"
                    className="mb-1.5 block text-xs font-medium text-[#6E5644]"
                  >
                    Metode pengiriman
                  </label>
                  <div className="relative">
                    <select
                      id="deliveryMethod"
                      value={deliveryMethod}
                      onChange={(e) => {
                        setDeliveryMethod(e.target.value)
                        setErrorMessage('')
                      }}
                      className="w-full appearance-none rounded-2xl border border-[#E2D6C5] bg-white px-4 py-3 pr-10 text-sm font-medium text-[#3B2314] focus:border-[#4A2B18] focus:outline-none"
                    >
                      <option value="pickup">Diambil Sendiri (Pickup)</option>
                      <option value="delivery">Diantar (Delivery)</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#4A2B18]" />
                  </div>
                </div>

                {deliveryMethod === 'pickup' ? (
                  <div className="rounded-2xl border border-[#EDE3D5] bg-[#FAF6F0]/70 p-4">
                    <p className="text-xs font-semibold text-[#3B2314]">
                      Alamat pengambilan
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#6E5644]">
                      {STORE_CONFIG.address}
                    </p>
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="deliveryAddress"
                      className="mb-1.5 block text-xs font-medium text-[#6E5644]"
                    >
                      Alamat lengkap tujuan pengantaran{' '}
                      <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="deliveryAddress"
                      rows={3}
                      value={deliveryAddress}
                      onChange={(e) => {
                        setDeliveryAddress(e.target.value)
                        setErrorMessage('')
                      }}
                      placeholder="Jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota, provinsi"
                      className="w-full rounded-2xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm text-[#3B2314] placeholder:text-[#A49181] focus:border-[#4A2B18] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="paymentMethod"
                    className="mb-1.5 block text-xs font-medium text-[#6E5644]"
                  >
                    Metode pembayaran
                  </label>
                  <div className="relative">
                    <select
                      id="paymentMethod"
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full appearance-none rounded-2xl border border-[#E2D6C5] bg-white px-4 py-3 pr-10 text-sm font-medium text-[#3B2314] focus:border-[#4A2B18] focus:outline-none"
                    >
                      <option value="cash">Tunai (Cash)</option>
                      <option value="bca">Transfer Bank BCA</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#4A2B18]" />
                  </div>
                </div>

                {paymentMethod === 'cash' ? (
                  <div className="rounded-2xl border border-[#EDE3D5] bg-[#FAF6F0]/70 p-4">
                    <p className="text-xs leading-relaxed text-[#6E5644]">
                      Pembayaran tunai dilakukan saat pesanan diambil di lokasi
                      atau saat pesanan sudah sampai di alamat tujuan.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[#EDE3D5] bg-[#FAF6F0]/70 p-4">
                    <p className="text-xs font-medium text-[#6E5644]">
                      Transfer Bank BCA
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <span className="text-base font-bold tracking-wide text-[#3B2314]">
                        {STORE_CONFIG.bcaAccountNumber}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyAccount}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D9CBB8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#3B2314] transition-colors hover:bg-[#F5EAD9]"
                      >
                        {copiedBca ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" />
                            <span>Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin Nomor Rekening</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="mt-2.5 text-xs text-[#6E5644]">
                      Setelah pembayaran, kirimkan bukti transfer melalui
                      WhatsApp.
                    </p>
                  </div>
                )}
              </div>

              {/* Total Price & Submit */}
              <div className="border-t border-[#F0E8DC] pt-5">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#6E5644]">
                      Total harga
                    </p>
                    <p className="text-[11px] text-[#9A8573]">
                      Harga tidak berubah oleh pilihan topping
                    </p>
                  </div>
                  <p className="font-serif text-3xl font-bold text-[#3B2314]">
                    {formatRupiah(totalPrice)}
                  </p>
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                  >
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4A2B18] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#3A2010] active:scale-[0.99]"
                >
                  <span>Pesan Sekarang / Kirim ke WhatsApp</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="mt-2.5 text-center text-[11px] text-[#8B7361]">
                  Detail pesanan otomatis terisi dan WhatsApp admin akan
                  terbuka.
                </p>

                {lastWhatsappUrl && (
                  <div className="mt-4 flex flex-col items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-xs text-emerald-900 sm:flex-row">
                    <span>
                      Pesanan siap dikirim ke WhatsApp admin (
                      {STORE_CONFIG.whatsappDisplay}).
                    </span>
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-semibold underline hover:text-emerald-700"
                    >
                      <span>Buka WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

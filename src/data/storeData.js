export const STORE_CONFIG = {
  name: 'NIAL KITCHEN',
  pricePerPie: 3000,
  maxToppings: 3,
  whatsappNumber: '6288989815771',
  whatsappDisplay: '+62 889-8981-5771',
  address:
    'Jl. Kresno 44, RT 07 / RW 01, Polehan, Kec. Blimbing, Kota Malang, Jawa Timur, Indonesia',
  bcaAccountNumber: '3310782920',
  logoImage: '/images/logonial.png',
  heroPieImage: '/images/2piebuah.png',
  orderPieImage: '/images/piebuah2.jpeg',
}

export const TOPPINGS = [
  {
    id: 'anggur',
    name: 'Anggur',
    title: 'Potongan buah Anggur',
    image: '/images/anggur.png',
    description:
      'Manis segar dengan sensasi juicy saat digigit, pas banget berpadu dengan lembutnya vla dan renyahnya kulit pie.',
  },
  {
    id: 'kiwi',
    name: 'Kiwi',
    title: 'Potongan buah Kiwi',
    image: '/images/kiwi.jpg',
    description:
      'Perpaduan rasa asam segar dan manis ringan yang bikin setiap gigitan terasa lebih ringan dan nggak bikin enek.',
  },
  {
    id: 'nanas',
    name: 'Nanas',
    title: 'Potongan buah Nanas',
    image: '/images/nanas.jpg',
    description:
      'Manis-asam tropis yang segar dan harum, ngasih kejutan rasa yang bikin pie buah makin nagih.',
  },
  {
    id: 'strawberry',
    name: 'Strawberry',
    title: 'Potongan buah Strawberry',
    image: '/images/strawberry.jpg',
    description:
      'Segar dengan sentuhan asam manis yang pas, bikin rasa vla yang creamy terasa makin seimbang dan menggoda.',
  },
]

export const FEATURES = [
  {
    id: 'crust',
    icon: 'chefHat',
    title: 'Kulit Pie Gurih dan Renyah',
    description:
      'Dibuat dengan resep rumahan yang pas untuk menemani setiap gigitan yang lembut dan nikmat.',
  },
  {
    id: 'vla',
    icon: 'sparkles',
    title: 'Vla Lembut dan Lumer',
    description:
      'Isian vla lembut dibuat setiap hari dengan rasa manis yang pas dan tekstur yang memanjakan.',
  },
  {
    id: 'fruit',
    icon: 'leaf',
    title: 'Buah Segar Pilihan',
    description:
      'Buah segar pilihan untuk topping yang cantik, nikmat, dan menyegarkan.',
  },
]

export const ORDER_STEPS = [
  {
    number: '01',
    title: 'Pilih Jumlah & Topping',
    description:
      'Tentukan jumlah pie dan pilih hingga 3 topping buah favorit.',
  },
  {
    number: '02',
    title: 'Pilih Pengiriman & Pembayaran',
    description:
      'Pilih ambil sendiri atau diantarkan, lalu tentukan metode pembayaran.',
  },
  {
    number: '03',
    title: 'Konfirmasi via WhatsApp',
    description:
      'Detail pesanan otomatis tersusun dan langsung dikirim ke WhatsApp admin.',
  },
  {
    number: '04',
    title: 'Nikmati Pie Buah',
    description:
      'Admin akan menghubungi untuk konfirmasi dan informasi pesanan.',
  },
]

export function formatRupiah(amount) {
  return `Rp${new Intl.NumberFormat('id-ID').format(amount)}`
}

# NIAL KITCHEN — Website Pie Buah Segar

Website landing page dan pemesanan **Pie Buah NIAL KITCHEN** menggunakan **React**, **Vite**, dan **Tailwind CSS**, dengan pengiriman detail pesanan otomatis ke WhatsApp admin.

## Fitur Utama

- **Informasi Produk & Topping**: Menampilkan profil NIAL KITCHEN dan 4 pilihan potongan buah segar (`Anggur`, `Kiwi`, `Nanas`, `Strawberry`).
- **Form Pemesanan Interaktif**:
  - Atur jumlah pie buah (`Rp3.000 / pie`).
  - Pilih maksimal 3 dari 4 topping buah tanpa biaya tambahan.
  - Pilihan pengiriman: **Diambil Sendiri (Pickup)** di alamat toko atau **Diantar (Delivery)** dengan input alamat lengkap.
  - Pilihan pembayaran: **Tunai (Cash)** atau **Transfer Bank BCA** (`3310782920`) lengkap dengan tombol salin nomor rekening.
  - Otomatis menyusun pesan dan membuka WhatsApp admin (`+62 889-8981-5771`).

## Struktur Folder

```text
nial_kitchen/
├── public/
│   └── images/          # Aset gambar produk, topping, dan logo (logonial.png)
├── src/
│   ├── components/      # Komponen UI (Navbar, HeroSection, OrderSection, dll.)
│   ├── data/            # Konfigurasi toko dan data produk (storeData.js)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Cara Menjalankan

1. Install dependensi:
   ```powershell
   npm.cmd install
   ```
   *(Di Command Prompt / Git Bash dapat menggunakan `npm install`)*

2. Jalankan server pengembangan:
   ```powershell
   npm.cmd run dev
   ```

3. Build untuk produksi:
   ```powershell
   npm.cmd run build
   ```

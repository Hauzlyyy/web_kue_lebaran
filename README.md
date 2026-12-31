# Web Kue Lebaran — Modern Cookie Shop Demo

[Bahasa Indonesia](README.md) · [English](README.en.md) · [简体中文](README.zh-CN.md)

![Next.js](https://img.shields.io/badge/Next.js-16.4.5-7dd3fc?labelColor=0c4a6e) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-7dd3fc?labelColor=0c4a6e) ![React](https://img.shields.io/badge/React-19.3.0-7dd3fc?labelColor=0c4a6e) ![ESLint](https://img.shields.io/badge/ESLint-9.39.5-7dd3fc?labelColor=0c4a6e) ![License](https://img.shields.io/badge/License-MIT-7dd3fc?labelColor=0c4a6e) ![Status](https://img.shields.io/badge/Status-Portfolio%20demo-7dd3fc?labelColor=0c4a6e)

**Demo Kue** adalah proyek portofolio mahasiswa Informatika yang menyimulasikan pengalaman belanja kue Lebaran dari katalog hingga riwayat pesanan. Aplikasi ini berjalan di browser tanpa akun layanan, database, atau pembayaran nyata.

> A responsive cookie shop demo built with Next.js and TypeScript, featuring product catalogs, shopping cart, wishlist, simulated checkout, and local storage.

## Coba alur belanja

Cari **Nastar**, simpan ke wishlist, lalu masukkan dua toples ke keranjang. Subtotalnya **Rp170.000**. Muat ulang halaman untuk memeriksa bahwa keranjang tetap tersimpan. Lanjutkan ke checkout, isi alias fiktif, dan centang persetujuan simulasi. Setelah selesai, buka riwayat untuk melihat hasilnya.

| Bagian | Yang bisa dicoba |
| --- | --- |
| Katalog | Telusuri 10 produk dalam 3 kategori, cari berdasarkan nama, lalu urutkan menurut harga atau nama. |
| Keranjang dan wishlist | Simpan favorit, atur jumlah toples, hapus produk, dan lihat subtotal dalam rupiah. |
| Akun dan checkout | Coba daftar, masuk, keluar, dan checkout dengan alias 2–40 karakter setelah spasi di kedua ujung dihapus. |
| Riwayat dan admin | Lihat delapan hasil simulasi terbaru dan buka dashboard admin hanya baca. |
| Aksesibilitas | Gunakan keyboard, menu seluler, tautan lewati navigasi, dan preferensi pengurangan gerakan. |

## Teknologi dan struktur

Next.js App Router menangani rute. React dan TypeScript mengelola komponen serta data simulasi. Tampilan menggunakan CSS responsif. Pengujian memakai Node.js Test Runner dan Chrome headless.

```text
src/app/          Halaman, metadata, favicon, dan CSS
src/components/   Navigasi, katalog, formulir, dan komponen belanja
src/lib/          Data produk, validasi, subtotal, dan localStorage
public/media/     Penanda produk SVG
scripts/          Peluncur server lokal
tests/            Tes unit, browser, dan data uji sintetis
third-party/      Sumber ikon dan pemberitahuan lisensi
```

## Instalasi dan pengembangan

Gunakan Node.js 22.18 atau lebih baru, npm, dan Git. Tidak diperlukan berkas lingkungan atau API key.

```sh
git clone https://github.com/Hauzlyyy/web_kue_lebaran.git
cd web_kue_lebaran
npm ci
npm run dev
```

Buka `http://localhost:3000` di browser. Pastikan port 3000 tersedia. Hentikan server dengan Ctrl+C sebelum menjalankan build produksi.

### Build produksi lokal

```sh
npm run build
npm start
```

### Pengujian

Hentikan server sebelum membangun ulang. Tes browser menjalankan server lokal dan profil Chrome atau Chromium terpisah. Atur variabel `CHROME_BIN` ke lokasi executable browser jika tidak terdeteksi.

```sh
npm test
npm run typecheck
npm run lint
npm audit
npm run build
npm run test:browser
```

Untuk menguji aplikasi yang sudah berjalan di `http://localhost:3000`, jalankan `npm start` setelah build. Di terminal kedua, jalankan `npm run test:canonical`. Pengujian ini memeriksa identitas Demo Kue sebelum membuka halaman. Server tetap berjalan setelah tes selesai.

Kedua mode menyimpan laporan tes yang berhasil di `.qa/browser-<id>/report.json`. Git mengabaikan folder `.qa/`.

## Hasil QA

Pengujian lokal pada Windows dengan Node.js 24 dan Chrome headless. Hasil berikut berlaku untuk versi demo ini.

| Pemeriksaan | Hasil |
| --- | --- |
| Tes unit dan browser | 67/67 dan 59/59 lulus |
| Pemeriksaan tipe, ESLint, build produksi | Lulus, 24/24 halaman dihasilkan |
| Navigasi dan media | 21 halaman, 18 pengalihan, 10 SVG produk dan favicon terverifikasi |
| Regresi | Posisi gulir hasil dan riwayat, tombol Kembali serta validasi alias lulus |
| Tautan internal, aset, console, runtime | 0 tautan rusak, 0 aset hilang, 0 error console atau runtime |

Emulasi lebar layar mencakup 320, 375, 390, 430, 768, 1024, 1365, dan 1920 px. Pengujian ini belum mencakup perangkat fisik, Safari, atau Firefox.

## Batasan dan privasi

- Checkout tidak membuat pesanan, memproses pembayaran, atau mengirim barang. Semua harga, berat, dan stok merupakan data contoh.
- Status akun hanya berlaku dalam memori tab. Alias tidak disimpan atau dikirim. Gunakan nama fiktif.
- Keranjang, favorit, dan riwayat memakai `localStorage` pada browser yang sama. Jika penyimpanan diblokir, data hanya tersedia dalam memori. **Reset data demo** memerlukan konfirmasi.
- Kartu SVG adalah penanda netral untuk produk. Demo Kue tidak berafiliasi dengan merek toko tertentu.

## Lisensi dan pengembang

Kode aplikasi asli menggunakan [Lisensi MIT](LICENSE). Ikon Lucide dan bagian yang berasal dari Feather, serta Next.js, React, React DOM, dan dependensi lain, tetap tunduk pada lisensi masing-masing. Lihat [catatan aset](ASSET-CREDITS.md) dan [atribusi pihak ketiga](THIRD-PARTY-NOTICES.md).

**Ega Maulana Arda Saputra** · Mahasiswa Informatika · [GitHub @Hauzlyyy](https://github.com/Hauzlyyy)

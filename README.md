# PW Coffee — Website Menu (v3.6, tampilan 3D)

Website menu untuk **PW COFFEE** (Semarang): HTML + CSS + JavaScript biasa, tanpa framework dan tanpa build.

## Peran website ini

Website ini adalah **etalase menu dan info kafe**, bukan tempat memesan.

1. **Melihat menu** (3D + daftar lengkap) sebelum datang. Cocok untuk bio Instagram dan Google Maps.
2. **Cara pesan**: pesanan dilakukan di kafe lewat **QR meja IDEKU**, lalu bayar QRIS. Nomor meja dan pembayaran ditangani IDEKU dan langsung masuk ke kasir.
3. **Info kafe**: jam buka **10.00–23.00 WIB**, alamat, tombol Google Maps dan Instagram.

Website tidak memproses pesanan atau pembayaran, jadi tidak perlu server atau database.

## Isi folder

```
pw-coffee-v3/
├── index.html      → seluruh halaman (CSS, JS, dan data menu ada di dalamnya)
├── README.md       → file ini
└── img/            → foto cup, thumbnail, dan logo
```

> Folder `img/` **wajib ikut di-upload**. Kalau tidak, gambar tidak muncul.

## Fitur

- **Menu 3D** untuk Matcha Series, Ice Coffee, dan Non Coffee (21 rasa): satu layar penuh per minuman dengan cup asli PW Coffee, tulisan besar di belakang cup, bahan melayang berupa gambar realistis yang besar dan berlapis (depan kabur, tengah tajam, belakang samar: biji kopi, daun, cokelat, karamel, lemon, leci, krim, cipratan cairan, dan lainnya), es batu 3D, warna latar pekat, dan **latar berbeda sesuai karakter menu** (kebun zen untuk matcha, sarang madu untuk honey, daun palem untuk kelapa/aren, gelombang untuk sea salt, awan untuk vanilla cloud, matahari terbenam untuk thai tea, dan lainnya). Ganti rasa dengan panah, thumbnail, geser/tarik layar, atau tombol keyboard ← →.
- **Intro logo PW Coffee** saat web pertama kali dibuka (misalnya setelah scan QR): logo asli hitam putih, lalu layar terbuka menuju menu 3D. **Intro tidak menutup sendiri**: pengunjung harus menekan tombol "Lihat Menu". Muncul sekali per sesi. Untuk melihatnya lagi, tambahkan `?intro` di akhir alamat web.
- **Jam buka** di bagian Kunjungi Kami dibuat sederhana: lencana Sedang buka/tutup, jam buka dan tutup besar, bilah satu hari penuh, hitung mundur, dan tanda buka setiap hari.
- **Daftar menu lengkap** (53 item, 8 kategori): filter Semua/Minuman/Makanan, chip kategori, pencarian, tanda *Habis*.
- **Detail menu**: ketuk baris menu untuk melihat deskripsi, bahan, dan tingkat rasa. Tombol *Lihat di 3D* muncul untuk minuman yang punya adegan 3D.
- **Cara Pesan**: tiga langkah (scan QR di meja, pilih menu, bayar QRIS).
- Status **Buka/Tutup** otomatis (WIB).
- Semua harga dalam **K (000)**, ditulis kecil di daftar menu.
- Logo PW Coffee memakai versi **asli hitam putih** (`img/logo-pw-96.png`, `img/logo-pw-360.png`), tidak diubah warnanya.

## Foto menu

**Sudah memakai foto asli** (dari folder *Menu PW Coffee* di Google Drive, background dihapus):

| Menu di website | Foto |
|---|---|
| Ice Matcha Latte | Matcha Latte Cup with PW Coffee Branding |
| Matcha Caramel Milk | Iced Matcha Caramel Latte |
| Coconut Matcha Latte | Coconut Matcha Latte by PW Coffee |
| Matcha Honey Latte | PW Coffee Honey Matcha Latte |
| Coffee Latte | PW Coffee Iced Latte Product Shot |
| Brown Sugar | PW Coffee Brown Sugar Milk Delight |
| Butterscotch | Iced Butterscotch PW Coffee Product Shot |
| Vanilla Latte | Iced Vanilla Latte with PW Coffee Branding |
| Americano | Iced Americano PW Coffee Cup |
| Coconut Latte | Coconut Latte Product Showcase |
| Pandan Latte | Iced Pandan Latte Product Shot |
| Sea Salt Caramel | Caramel Iced Latte with PW Coffee Logo |
| Vanilla Cloud | Iced Caramel Latte with PW Coffee Logo |
| Creamy Aren | Creamy aren |
| Ice Chocolate | PW Coffee Iced Chocolate |
| Ice Thai Tea | Iced Thai Tea with PW Coffee Branding |

Kopi Tubruk dan Nasi Goreng Special juga memakai foto asli. Mulai v3.5, semua foto cup memakai foto yang sudah kamu hapus latarnya sendiri di Drive (file berawalan angka 1 sampai 20), dipasang apa adanya sesuai namanya, jadi tidak ada lagi tebakan.

**Dihapus di v3.3**: Matcha Palm Sugar, Ice Matcha Mint Milk, Matcha Tiramisu Creamy, Matcha Pink Strawberry.

**Dihapus di v3.5**: Beef Black Pepper Rice dan Beef BBQ Rice (tidak ada menu sapi). Mahkota dan semua gambar cipratan (splash) di belakang cup juga dihapus.

**Elemen melayang (v3.6)**: semua bahan di sekitar cup (biji kopi, daun matcha, lemon, leci, kelapa, karamel, madu, cokelat, vanila, dan lainnya) memakai foto asli dari Drive-mu. Latar putihnya dipotong otomatis jadi transparan dan hasilnya ada di `img/el/` (44 file). Mau ganti salah satu? Taruh PNG transparan dengan nama file yang sama di folder itu.

**Menu baru v3.4**: Es Teh (5K) dan Le Minerale (5K, foto botol asli tanpa logo PW Coffee). Foto asli juga sudah dipasang untuk Matcha Cocoa Brown, Lemon Tea, dan Lychee Tea, jadi semua menu 3D sekarang memakai foto asli. Deskripsi, bahan, dan tingkat rasa semua menu juga masih contoh.

## Cara mengubah isi

Semuanya ada di `index.html` (cari dengan Ctrl+F):

| Yang diubah | Cari |
|---|---|
| Harga, nama menu, ketersediaan (habis) | `const MENU` |
| Deskripsi, bahan, rasa | `const DETAIL` |
| Warna, kata raksasa, bahan melayang, gaya latar tiap rasa 3D | `const SCENE` |
| Jam buka | `OPEN` dan `CLOSE` |
| Teks Cara Pesan | `id="cara"` |

**Penting:** daftar menu dan harga di website dan di IDEKU harus sama. Setiap ada perubahan harga atau menu habis, ubah di keduanya.

### Mengganti / menukar foto

1. Siapkan foto cup **tanpa background** (PNG/WebP transparan, tinggi ±900 px).
2. Nama menu huruf kecil, spasi jadi `-`. Contoh: `Brown Sugar` → `brown-sugar`.
3. Simpan sebagai `img/cup-brown-sugar.webp` (besar) dan `img/th-brown-sugar.webp` (thumbnail, tinggi ±150 px). Untuk menukar dua menu, tukar nama file keduanya.
4. Push ulang.

## Deploy (sama seperti tugas CV)

1. Buat repository GitHub **Public**, upload `index.html`, `README.md`, dan folder `img/`.
2. Di Vercel: *Add New Project* → pilih repository tadi → *Deploy* (situs statis, tanpa pengaturan tambahan).

Update setelah ada perubahan:

```
git add .
git commit -m "update menu"
git push
```

## Catatan

- Font (Google Fonts) butuh internet; kalau gagal, tampilan memakai font cadangan.
- Animasi berkurang otomatis bila perangkat memakai pengaturan *reduce motion*.

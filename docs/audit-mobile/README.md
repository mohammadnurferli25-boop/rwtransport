# Audit mobile RW Transport · 25 Desember 2026

**Versi lokal** · Chrome dalam mode emulasi sentuh · 8 halaman · Indonesia dan Inggris

## Hasil per fitur

Skor fungsi menunjukkan persentase skenario yang lulus dalam setiap kelompok. Nilai 100 berarti seluruh pemeriksaan yang disebutkan lulus. Kemampuan membuka aplikasi eksternal dan keberhasilan transaksi belum diuji.

| Fitur | Skor / 100 | Pemeriksaan |
|---|---:|---|
| Tata letak | 100 | 80 kombinasi halaman, bahasa, dan ukuran layar. Tidak ada elemen yang terdeteksi melewati tepi kanan layar. |
| [Menu](drawer.png) | 100 | Buka dan tutup dengan sentuhan, lebar panel 50%, isi panel muat secara horizontal. |
| Bahasa | 100 | Tombol EN dan ID memperbarui bahasa dokumen pada semua ukuran, teks terjemahan tersedia. |
| Beranda | 100 | 3 mobil, 4 foto, tombol membuka katalog. |
| Katalog | 100 | 6 mobil awal, 21 setelah diperluas, dapat diringkas. Semua gambar armada tersedia. |
| Kategori dan pencarian | 100 | Semua kategori sesuai data, pencarian Toyota Agya, tanpa hasil dalam VIP, ditemukan dalam City Car, hapus pencarian. |
| Kalkulator | 100 | 37 tarif numerik × 2 durasi (1 dan 365 hari) × 3 mata uang × 2 bahasa. Juga diuji durasi kosong, nol, pecahan, 366, dan harga berdasarkan permintaan. |
| Mata uang | 100 | IDR, SGD dan MYR sesuai konfigurasi. Kurs adalah estimasi tetap per 11 Desember 2026. |
| Pemesanan | 100 | Pilihan dari kartu, pengisian otomatis dari kalkulator, pembatasan layanan, tautan lepas kunci dan penolakan tanggal lampau. |
| WhatsApp | 100 | URL tujuan, nama kendaraan, tanggal, durasi dan lokasi dengan karakter khusus. Pengujian berhenti sebelum pengiriman. |
| Testimoni | 100 | 8 foto awal, tampilkan 28 foto, dekode gambar, ringkas kembali. |
| FAQ | 100 | Delapan pertanyaan dibuka dan ditutup. |
| Kontak | 100 | Validasi tanggal dan pembuatan tautan WhatsApp dari formulir kontak. |
| Tentang dan privasi | 100 | Tampilan dua bahasa, tautan internal, pemeriksaan aksesibilitas otomatis. |

## Lighthouse mobile

Skor masing-masing kategori dari 100. Hasil pengukuran terakhir pada server lokal, satu kali per halaman. Klik nama halaman untuk melihat tangkapan layar 390 × 844.

| Halaman | Performa | Aksesibilitas | Praktik terbaik | SEO | LCP | TBT | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|
| [Beranda](index.png) | 96 | 100 | 100 | 100 | 2.6 s | 0 ms | 0 |
| [Armada](armada.png) | 100 | 100 | 100 | 100 | 1.5 s | 20 ms | 0 |
| [Pemesanan](booking.png) | 100 | 100 | 100 | 100 | 1.5 s | 10 ms | 0 |
| [Testimoni](testimoni.png) | 98 | 100 | 100 | 100 | 2.3 s | 0 ms | 0 |
| [Kontak](kontak.png) | 100 | 100 | 100 | 100 | 1.5 s | 20 ms | 0 |
| [FAQ](faq.png) | 100 | 100 | 100 | 100 | 1.1 s | 0 ms | 0 |
| [Tentang](tentang.png) | 100 | 100 | 100 | 100 | 1.1 s | 0 ms | 0 |
| [Privasi](privasi.png) | 100 | 100 | 100 | 100 | 1.1 s | 0 ms | 0 |

Rata-rata performa **99,25/100**. Tiga kategori lain masing-masing **100/100**. LCP mengukur waktu hingga elemen konten terbesar terlihat, TBT mengukur waktu pemblokiran interaksi, dan CLS mengukur pergeseran tata letak. [Data pengukuran](lighthouse.json).

## Perbaikan dan batas audit

- Beranda naik dari 78 ke 96. LCP turun dari 6,0 menjadi 2,6 detik. Banner ponsel memakai AVIF sekitar 69 KB dan foto galeri memiliki versi kecil. WebP tetap tersedia.
- Kontras label footer, hierarki judul Tentang, nama aksesibel ID/EN, area sentuh dan lebar menu diperbaiki. Pemeriksaan axe-core tidak menemukan pelanggaran pada delapan tampilan awal dan menu beranda yang dibuka.
- Pilihan lepas kunci dari tautan langsung sekarang memilih kendaraan yang mendukungnya. Pemeriksaan aset mencakup berkas srcset.
- Emulasi sentuh menggunakan 320 × 568, 360 × 800, 390 × 844, 430 × 932 dan 844 × 390. Pemeriksaan tata letak otomatis tidak mencakup semua kemungkinan tumpang tindih atau pembesaran teks.
- Skor performa dapat berubah. Armada sempat mencatat 80 sebelum pengukuran akhir 100. Server lokal tidak mengukur jaringan produksi, CDN, atau kondisi ponsel nyata.
- Prioritas berikutnya adalah menguji Safari iPhone dan Android kelas bawah dengan koneksi seluler, membuka WhatsApp dan Maps di perangkat nyata, serta mengukur ulang beranda dan galeri di produksi. Ketersediaan unit, akurasi harga bisnis, pembayaran, dan pengiriman pesan tidak dinilai.
- Untuk mengulang pemeriksaan dasar, jalankan `npm run build`, `npm run check`, lalu `node scripts/package-site.cjs`. Pengukuran Lighthouse dan simulasi sentuh dilakukan terpisah.

'use strict';
// Official RW Transport booking contact.
const WHATSAPP_NUMBER = '6287831700241';
// Reference snapshot, not live rates: 11 December 2026, batam.co.id/expats/sgd-to-idr/.
const EXCHANGE_RATES = { IDR: 1, SGD: 14223, MYR: 4446 };
// null = price awaiting confirmation; false = service unavailable. Prices are IDR/day.
const FLEET = [
 ['Toyota New Alphard','vip',3,false,null,'toyota-new-alphard.jpg',350,230],
 ['Toyota Innova Zenix G','mpv',3,600000,1200000,'toyota-innova-zenix-g.jpg',350,230],
 ['Toyota Innova Zenix Q','vip',3,1200000,1900000,'toyota-innova-zenix-q.jpg',350,230],
 ['Toyota Innova Reborn','mpv',3,600000,1200000,'toyota-innova-reborn.jpg',350,230],
 ['Toyota Innova Venturer','mpv',3,600000,1200000,'toyota-innova-venturer.jpg',350,230],
 ['Toyota Fortuner','suv',3,1200000,1900000,'toyota-fortuner.jpg',350,230],
 ['Toyota Raize','suv',2,300000,700000,'toyota-raize.jpg',350,230],
 ['Toyota Veloz','mpv',3,350000,850000,'toyota-veloz.jpg',350,230],
 ['Toyota Avanza','mpv',3,300000,700000,'toyota-avanza.jpg',350,230],
 ['Toyota Hiace Commuter','bus',null,false,1400000,'toyota-hiace-commuter.jpg',350,230],
 ['Toyota Hiace Premio','bus',null,false,2000000,'toyota-hiace-premio.jpg',350,230],
 ['Toyota Calya','mpv',3,300000,700000,'toyota-calya.jpg',350,230],
 ['Honda Brio','city',2,300000,700000,'honda-brio.jpg',350,230],
 ['Honda New HR-V','suv',2,600000,1000000,'honda-new-hrv.jpg',350,230],
 ['Mitsubishi Pajero Sport','suv',3,1200000,1900000,'mitsubishi-pajero-sport.jpg',350,230],
 ['Mitsubishi Xpander Sport','mpv',3,350000,850000,'mitsubishi-xpander-sport.jpg',350,230],
 ['Daihatsu Xenia','mpv',3,300000,700000,'daihatsu-xenia.jpg',350,230],
 ['Daihatsu Rocky','suv',2,300000,700000,'daihatsu-rocky.jpg',350,230],
 ['Hyundai Stargazer','mpv',3,300000,700000,'hyundai-stargazer.jpg',350,230],
 ['Bus Medium','bus',null,false,1700000,'bus-medium.jpg',350,230]
].map(([name,category,rows,self,driver,image,width,height],index)=>({id:index+1,name,category,rows,self,driver,image,width,height,manual:category==='bus'}));
const ICON_PATHS = {"arrow": "<path d=\"M5 12h14m-6-6 6 6-6 6\"/>", "up": "<path d=\"M12 19V5m-6 6 6-6 6 6\"/>", "check": "<path d=\"m5 12 4 4L19 6\"/>", "menu": "<path d=\"M4 6h16M4 12h16M4 18h16\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "pin": "<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>", "car": "<path d=\"m5 6-2 6v6h2v-2h14v2h2v-6l-2-6H5ZM3 12h18M7 9h10M6 14h1m10 0h1\"/>", "users": "<circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3 21v-3a6 6 0 0 1 12 0v3m2-16a3 3 0 0 1 0 6m2 10v-3a6 6 0 0 0-2-4\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "chat": "<path d=\"M21 11.5a8.4 8.4 0 0 1-9 8.5 9 9 0 0 1-4-.9L3 21l1.9-5a9 9 0 0 1-.9-4A8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5Z\"/>", "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M16 3v4M8 3v4M3 11h18\"/>", "settings": "<path d=\"M4 7h16M4 17h16\"/><circle cx=\"8\" cy=\"7\" r=\"2\"/><circle cx=\"16\" cy=\"17\" r=\"2\"/>"};
function icon(name){return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]}</svg>`;}
const COPY = {
  "id": {
    "featured": "ARMADA PILIHAN",
    "featuredTitle": "Armada untuk perjalanan Anda.",
    "viewAll": "Lihat semua 20 armada",
    "home": "Beranda",
    "fleet": "Armada",
    "services": "Layanan",
    "about": "Tentang kami",
    "contact": "Kontak",
    "language": "Bahasa",
    "headline": "Sewa mobil di Batam.\nSiap untuk rencana Anda.",
    "intro": "Dari perjalanan keluarga hingga kunjungan kerja. Pilih lepas kunci, dengan driver, atau antar-jemput bandara dan pelabuhan.",
    "explore": "Lihat pilihan armada",
    "heroCount": "20 pilihan armada",
    "heroOptions": "Lepas kunci / Dengan driver",
    "yourWay": "PERJALANAN, CARA ANDA",
    "serviceTitle": "Layanan sesuai kebutuhan perjalanan.",
    "self": "Lepas kunci",
    "driver": "Dengan driver",
    "selfDesc": "Atur perjalanan Anda sendiri. Tersedia pada armada pilihan, dengan transmisi matic.",
    "driverDesc": "Duduk nyaman. Paket sudah termasuk driver, parkir, BBM, dan air mineral.",
    "collection": "PILIHAN ARMADA",
    "fleetTitle": "Pilihan armada & harga sewa.",
    "currency": "Mata uang",
    "daily": "Harga per hari",
    "included": "Semua paket dengan driver termasuk parkir, BBM, dan air mineral.",
    "seatNote": "Jumlah baris mengikuti konfigurasi umum model; susunan kursi unit aktual perlu dikonfirmasi. Semua armada matic, kecuali Hiace dan bus (manual).",
    "rateSource": "Sumber kurs referensi",
    "aboutTitle": "Tentang RW Transport",
    "aboutText": "Kami menyediakan rental mobil untuk perjalanan pribadi, keluarga, bisnis, dan rombongan. Dari city car yang praktis, SUV yang lapang, hingga pilihan VIP dan bus, temukan kendaraan yang sesuai kebutuhan Anda.",
    "start": "MULAI PERJALANAN",
    "contactTitle": "Mari rencanakan perjalanan Anda.",
    "contactText": "Pilih armada, lalu konfirmasi tanggal, ketersediaan, dan detail perjalanan Anda.",
    "contactAction": "Hubungi RW Transport",
    "rights": "Hak cipta dilindungi.",
    "backFleet": "Lihat armada",
    "all": "Semua armada",
    "city": "City Car",
    "mpv": "MPV",
    "suv": "SUV",
    "vip": "VIP",
    "bus": "Minibus & Bus",
    "rows": "baris kursi",
    "confirmRows": "Baris kursi: konfirmasi unit",
    "auto": "Matic",
    "manual": "Manual",
    "unavailable": "Tidak tersedia",
    "ask": "Hubungi kami",
    "book": "Pilih kendaraan",
    "result": "armada ditampilkan",
    "noContact": "Kontak pemesanan sedang disiapkan. Silakan kembali setelah nomor WhatsApp tersedia.",
    "rate": "Estimasi kurs 11 Desember 2026: 1 SGD = Rp14.223; 1 RM = Rp4.446. Konversi dibulatkan ke 2 desimal, bukan kurs langsung. Harga dasar dalam IDR; harga akhir dikonfirmasi saat pemesanan.",
    "categoryLabel": "Kategori armada",
    "cityDesc": "Praktis untuk mobilitas harian dan perjalanan dalam kota.",
    "mpvDesc": "Kabin keluarga dengan tiga baris untuk perjalanan bersama.",
    "suvDesc": "Pilihan SUV untuk perjalanan pribadi, keluarga, dan bisnis.",
    "vipDesc": "Pilihan premium untuk perjalanan bisnis dan momen istimewa.",
    "busDesc": "Untuk perjalanan rombongan. Hanya tersedia dengan driver.",
    "testimonials": "Testimoni",
    "blog": "Blog",
    "faq": "FAQ",
    "privacy": "Privasi & layanan",
    "booking": "Pemesanan",
    "footerIntro": "Teman perjalanan Anda di Batam. Armada terawat, pemesanan mudah, dan pelayanan responsif.",
    "whatsappCta": "Pesan via WhatsApp",
    "navigation": "Navigasi",
    "transfer": "Antar-jemput bandara & pelabuhan",
    "contactUs": "Hubungi kami",
    "address": "Alamat",
    "telephone": "Telepon",
    "backTop": "Kembali ke atas",
    "exp0": "5+ Tahun Pengalaman",
    "expDesc0": "Teruji melayani ribuan perjalanan wisata, kunjungan kerja, hingga kebutuhan operasional korporat di Batam.",
    "exp1": "20+ Unit Armada Ready",
    "expDesc1": "Pilihan kendaraan lengkap dan bersih dengan perawatan mesin berkala demi keamanan di jalan.",
    "exp2": "Pelayanan Responsif",
    "expDesc2": "Proses pemesanan cepat, transparan, dan didukung tim yang siap membantu selama masa sewa.",
    "aboutIntro": "RW Transport adalah penyedia layanan sewa kendaraan dan transportasi terpercaya di Batam. Berpengalaman lebih dari 5 tahun melayani kebutuhan mobilitas individu, keluarga, hingga perjalanan dinas perusahaan, kami mengutamakan ketepatan waktu, kenyamanan, dan kondisi kendaraan yang selalu prima.",
    "aboutFleet": "Didukung oleh lebih dari 20 unit armada yang terawat rutin dan bersih, kami siap mendampingi setiap perjalanan Anda—baik untuk sewa harian lepas kunci, layanan dengan pengemudi berpengalaman, maupun antar-jemput bandara dan pelabuhan di seluruh area Batam.",
    "q0": "Bagaimana cara memesan mobil di RW Transport?",
    "a0": "Anda dapat memilih armada dan tanggal sewa yang diinginkan melalui website ini, lalu klik tombol Pesan via WhatsApp atau hubungi admin kami langsung di 0878 3170 0241. Tim kami akan mengecek ketersediaan unit dan memandu proses pemesanan secara langsung.",
    "q1": "Apakah bisa bayar langsung lewat website?",
    "a1": "Untuk saat ini website kami belum menggunakan sistem pembayaran otomatis (payment gateway). Seluruh konfirmasi jadwal, pengecekan dokumen, dan transaksi pembayaran dilakukan secara langsung melalui admin resmi kami via WhatsApp agar lebih aman dan transparan.",
    "q2": "Metode pembayaran apa saja yang diterima?",
    "a2": "Kami menerima pembayaran melalui transfer bank (ke rekening resmi atas nama perusahaan/pengelola RW Transport yang diinformasikan oleh admin) maupun pembayaran tunai (cash) saat serah terima unit kendaraan.",
    "q3": "Apakah perlu membayar uang muka (DP) untuk booking?",
    "a3": "Untuk mengunci jadwal dan ketersediaan armada (booking), diperlukan pembayaran DP sesuai kesepakatan dengan admin melalui transfer bank. Sisa pelunasan dapat dibayarkan saat serah terima kendaraan.",
    "q4": "Apakah dikenakan uang jaminan (deposit)?",
    "a4": "Kebijakan deposit disesuaikan dengan jenis armada dan kelengkapan verifikasi dokumen penyewa. Jika dikenakan deposit, dana akan dikembalikan penuh (100%) setelah masa sewa selesai dan kendaraan kembali dalam kondisi baik.",
    "faqTitle": "Pertanyaan yang sering ditanyakan.",
    "faqIntro": "Informasi pemesanan, pembayaran, dan jaminan sebelum perjalanan Anda.",
    "contactIntro": "Hubungi tim RW Transport untuk ketersediaan armada, jadwal sewa, dan kebutuhan transportasi di Batam.",
    "openMaps": "Lihat di Google Maps",
    "testimonialsTitle": "Pengalaman pelanggan.",
    "testimonialsIntro": "Pengalaman pelanggan bersama RW Transport.",
    "reviewPending": "Setiap perjalanan punya cerita.",
    "reviewText": "Testimoni pelanggan akan ditampilkan setelah mendapat izin dari pelanggan. Sudah bepergian bersama kami? Bagikan pengalaman Anda kepada tim RW Transport.",
    "shareReview": "Bagikan pengalaman",
    "blogTitle": "Panduan sewa & perjalanan.",
    "blogIntro": "Panduan singkat untuk mempersiapkan sewa kendaraan di Batam.",
    "blogTitle0": "Lepas kunci atau dengan driver?",
    "blogText0": "Lepas kunci cocok jika Anda ingin mengatur perjalanan sendiri. Layanan dengan driver membantu Anda menikmati perjalanan tanpa perlu mengemudi. Periksa pilihan layanan pada setiap armada, lalu sampaikan rute dan kebutuhan Anda kepada admin.",
    "blogTitle1": "Siapkan detail sebelum memesan",
    "blogText1": "Tentukan tanggal mulai, lama sewa, jumlah penumpang, dan lokasi penjemputan. Pilih armada sesuai kebutuhan lalu konfirmasi ketersediaan, harga akhir, persyaratan dokumen, dan DP melalui WhatsApp resmi RW Transport.",
    "blogTitle2": "Merencanakan penjemputan bandara & pelabuhan",
    "blogText2": "Sampaikan titik kedatangan, jadwal penerbangan atau kapal, jumlah penumpang, serta jumlah bagasi kepada admin. Konfirmasikan titik temu dan kebutuhan kendaraan sebelum keberangkatan agar penjemputan dapat dipersiapkan.",
    "privacyTitle": "Privasi & layanan.",
    "privacyIntro": "Informasi penggunaan website dan proses layanan RW Transport.",
    "privacyH0": "Preferensi website",
    "privacyP0": "Website ini menyimpan pilihan bahasa dan mata uang di penyimpanan lokal browser Anda agar pilihan tersebut tetap digunakan saat berpindah halaman. Anda dapat menghapusnya melalui pengaturan browser.",
    "privacyH1": "Pemesanan melalui WhatsApp",
    "privacyP1": "Detail yang Anda isi pada formulir pemesanan digunakan untuk menyusun pesan WhatsApp. Formulir tidak mengirim pembayaran atau mengunggah dokumen. Pesan baru dikirim setelah Anda mengirimkannya di WhatsApp. Berikan dokumen verifikasi hanya sesuai arahan admin resmi.",
    "privacyH2": "Layanan pihak ketiga",
    "privacyP2": "Tautan WhatsApp dan Google Maps membuka layanan pihak ketiga yang memiliki kebijakan privasi masing-masing. Hubungi admin RW Transport untuk pertanyaan mengenai informasi yang Anda bagikan dalam proses pemesanan.",
    "privacyH3": "Konfirmasi layanan",
    "privacyP3": "Ketersediaan kendaraan, harga akhir, jadwal, DP, dan deposit dikonfirmasi bersama admin melalui WhatsApp. Website ini belum menerima pembayaran otomatis. Ketentuan pembayaran dan deposit dapat dibaca pada halaman FAQ.",
    "bookingTitle": "Rencanakan sewa kendaraan.",
    "bookingIntro": "Pilih armada dan tanggal, lalu konfirmasi ketersediaan bersama admin melalui WhatsApp.",
    "vehicle": "Armada",
    "serviceChoice": "Layanan",
    "rentalDate": "Tanggal mulai sewa",
    "rentalDays": "Lama sewa (hari)",
    "bookingNote": "Pengiriman pesan tidak langsung mengonfirmasi booking. Admin akan mengecek ketersediaan dan menginformasikan harga akhir serta DP.",
    "discover": "Kenali RW Transport lebih dekat.",
    "skip": "Lewati ke konten",
    "blogMoreT1": "Sebelum memilih layanan",
    "blogMoreD1": "Pertimbangkan siapa yang akan mengemudi, rute yang direncanakan, dan kebutuhan fleksibilitas selama sewa. Untuk layanan dengan driver, sepakati jadwal dan titik jemput bersama admin.",
    "blogMoreT2": "Daftar persiapan pemesanan",
    "blogMoreD2": "Pastikan tanggal, durasi, lokasi, dan jenis layanan sudah jelas. Tanyakan dokumen yang diperlukan langsung kepada admin; jangan mengirim dokumen melalui formulir website. Simpan ringkasan kesepakatan pemesanan Anda.",
    "blogMoreT3": "Jika jadwal kedatangan berubah",
    "blogMoreD3": "Segera informasikan jadwal terbaru kepada admin agar pengaturan penjemputan dapat dibicarakan kembali. Sampaikan juga perubahan jumlah penumpang atau bagasi sebelum kendaraan disiapkan.",
    "supportTitle": "Butuh bantuan memilih kendaraan?",
    "supportText": "Sampaikan rute, jumlah penumpang, dan jadwal Anda. Tim kami akan membantu mengecek pilihan yang tersedia.",
    "supportAction": "Tanya admin",
    "heroExperience": "5+ tahun pengalaman",
    "heroArea": "Melayani seluruh Batam",
    "stepsEyebrow": "CARA PEMESANAN",
    "stepsTitle": "Dari rencana ke perjalanan.",
    "stepsIntro": "Konfirmasi langsung dengan tim kami untuk memastikan kendaraan dan layanan sesuai kebutuhan.",
    "stepT0": "Pilih kebutuhan Anda",
    "stepD0": "Tentukan armada, layanan, tanggal mulai, dan lama sewa. Sampaikan jumlah penumpang serta kebutuhan bagasi.",
    "stepT1": "Konfirmasi dengan admin",
    "stepD1": "Admin memeriksa ketersediaan, harga akhir, persyaratan dokumen, dan DP sebelum jadwal disepakati.",
    "stepT2": "Persiapkan serah terima",
    "stepD2": "Sepakati lokasi dan waktu. Periksa kondisi kendaraan bersama tim saat serah terima, lalu nikmati perjalanan Anda.",
    "transferDesc": "Atur penjemputan sesuai jadwal kedatangan. Konfirmasikan titik temu, jumlah penumpang, dan bagasi bersama admin.",
    "aboutServiceLabel": "KEBUTUHAN PERJALANAN",
    "aboutServiceTitle": "Satu tim untuk berbagai perjalanan.",
    "aboutST0": "Individu & keluarga",
    "aboutSD0": "Pilihan city car, MPV, dan SUV untuk mobilitas harian atau perjalanan bersama keluarga. Sesuaikan kapasitas dengan penumpang dan barang bawaan.",
    "aboutST1": "Perjalanan dinas",
    "aboutSD1": "Koordinasikan jadwal kunjungan kerja dan kebutuhan transportasi perusahaan bersama admin, termasuk pilihan kendaraan dengan pengemudi.",
    "aboutST2": "Rombongan & kedatangan",
    "aboutSD2": "Pilihan Hiace dan bus dengan driver untuk rombongan, serta koordinasi antar-jemput bandara dan pelabuhan di Batam.",
    "bookingDetails": "Detail sewa",
    "pickupLabel": "Lokasi penjemputan (opsional)",
    "bookingNext": "Setelah mengisi formulir",
    "bn1": "WhatsApp akan terbuka dengan ringkasan pilihan Anda.",
    "bn2": "Kirim pesan untuk meminta pengecekan unit dan harga akhir.",
    "bn3": "Admin memandu verifikasi dokumen dan kesepakatan DP.",
    "bookingReadFaq": "Baca ketentuan pembayaran",
    "contactPrepare": "Agar kami dapat membantu lebih cepat.",
    "contactPrepareIntro": "Siapkan detail berikut saat menghubungi tim RW Transport.",
    "cp1": "Tanggal mulai dan lama sewa yang direncanakan.",
    "cp2": "Pilihan armada, layanan, serta jumlah penumpang.",
    "cp3": "Lokasi penjemputan dan tujuan perjalanan.",
    "reviewGuide": "Apa yang bisa Anda ceritakan?",
    "reviewGT0": "Proses pemesanan",
    "reviewGD0": "Ceritakan bagaimana komunikasi dengan admin dan kejelasan informasi sebelum perjalanan.",
    "reviewGT1": "Kendaraan & perjalanan",
    "reviewGD1": "Bagikan pengalaman mengenai kebersihan, kenyamanan kendaraan, dan layanan yang Anda pilih.",
    "reviewGT2": "Saran untuk kami",
    "reviewGD2": "Sampaikan hal yang sudah baik dan yang dapat kami perbaiki. Hindari mencantumkan dokumen atau data pribadi dalam ulasan.",
    "privacyHelpTitle": "Pertanyaan tentang informasi Anda",
    "privacyHelpText": "Jika Anda ingin menanyakan penggunaan informasi yang telah dibagikan saat pemesanan, hubungi admin resmi di 0878 3170 0241. Jangan menyertakan dokumen pribadi pada ulasan publik.",
    "fleetGuide": "Bandingkan kapasitas, layanan, dan harga harian. Ketersediaan unit serta harga akhir dikonfirmasi melalui WhatsApp.",
    "faqBooking": "Pemesanan & pembayaran",
    "faqVehicle": "Kendaraan & layanan",
    "faqNewQ0": "Apa yang termasuk dalam paket dengan driver?",
    "faqNewA0": "Paket dengan driver mencakup pengemudi, BBM, parkir, dan air mineral. Sampaikan rute dan jadwal kepada admin untuk mengonfirmasi harga akhir serta detail layanan.",
    "faqNewQ1": "Apakah semua armada bisa lepas kunci?",
    "faqNewA1": "Tidak semua. Alphard, Hiace, dan bus hanya tersedia dengan driver. Lihat keterangan layanan pada kartu armada sebelum melakukan pemesanan.",
    "faqNewQ2": "Bagaimana mengatur penjemputan bandara atau pelabuhan?",
    "faqNewA2": "Pilih layanan antar-jemput pada formulir pemesanan. Sampaikan jadwal kedatangan, titik penjemputan, jumlah penumpang, dan bagasi saat menghubungi admin."
  },
  "en": {
    "featured": "FEATURED VEHICLES",
    "featuredTitle": "Vehicles for your journey.",
    "viewAll": "View all 20 vehicles",
    "home": "Home",
    "fleet": "Our fleet",
    "services": "Services",
    "about": "About us",
    "contact": "Contact",
    "language": "Language",
    "headline": "Car rental in Batam.\nReady for your plans.",
    "intro": "From family trips to business visits. Choose self-drive, a driver, or airport and ferry terminal transfers.",
    "explore": "Explore our fleet",
    "heroCount": "20 vehicle options",
    "heroOptions": "Self-drive / With driver",
    "yourWay": "TRAVEL YOUR WAY",
    "serviceTitle": "Services to suit your journey.",
    "self": "Self-drive",
    "driver": "With driver",
    "selfDesc": "Plan your own journey. Available on selected vehicles, all with automatic transmission.",
    "driverDesc": "Sit back and relax. Driver packages include parking, fuel, and mineral water.",
    "collection": "OUR COLLECTION",
    "fleetTitle": "Our fleet & rental rates.",
    "currency": "Currency",
    "daily": "Prices per day",
    "included": "Every driver package includes parking, fuel, and mineral water.",
    "seatNote": "Seat rows reflect typical model configurations; confirm the layout of your actual vehicle. All vehicles are automatic except Hiace and buses (manual).",
    "rateSource": "Reference exchange rate source",
    "aboutTitle": "About RW Transport",
    "aboutText": "We offer car rentals for personal, family, business, and group travel. From practical city cars and spacious SUVs to VIP vehicles and buses, find the right option for your journey.",
    "start": "START YOUR JOURNEY",
    "contactTitle": "Let’s plan your journey.",
    "contactText": "Choose your vehicle, then confirm your dates, availability, and trip details.",
    "contactAction": "Contact RW Transport",
    "rights": "All rights reserved.",
    "backFleet": "Explore the fleet",
    "all": "All vehicles",
    "city": "City Car",
    "mpv": "MPV",
    "suv": "SUV",
    "vip": "VIP",
    "bus": "Minibus & Bus",
    "rows": "seat rows",
    "confirmRows": "Seat rows: confirm vehicle",
    "auto": "Automatic",
    "manual": "Manual",
    "unavailable": "Unavailable",
    "ask": "Contact us",
    "book": "Choose vehicle",
    "result": "vehicles shown",
    "noContact": "Booking contact details are being prepared. Please check back once our WhatsApp number is available.",
    "rate": "Estimated rates dated 11 December 2026: SGD 1 = IDR 14,223; RM 1 = IDR 4,446. Conversions are rounded to 2 decimals and are not live rates. Base prices are in IDR; final prices are confirmed when booking.",
    "categoryLabel": "Vehicle categories",
    "cityDesc": "A practical choice for everyday trips and getting around town.",
    "mpvDesc": "A family cabin with three seat rows for travelling together.",
    "suvDesc": "SUV options for personal, family, and business journeys.",
    "vipDesc": "Premium options for business trips and special occasions.",
    "busDesc": "For group travel. Available exclusively with a driver.",
    "testimonials": "Testimonials",
    "blog": "Blog",
    "faq": "FAQ",
    "privacy": "Privacy & services",
    "booking": "Booking",
    "footerIntro": "Your travel companion in Batam. Well-maintained vehicles, easy booking, and responsive service.",
    "whatsappCta": "Book via WhatsApp",
    "navigation": "Navigation",
    "transfer": "Airport & ferry terminal transfers",
    "contactUs": "Contact us",
    "address": "Address",
    "telephone": "Phone",
    "backTop": "Back to top",
    "exp0": "5+ years of experience",
    "expDesc0": "Experienced in serving thousands of leisure trips, business visits, and corporate transport needs in Batam.",
    "exp1": "20+ vehicles",
    "expDesc1": "A varied, clean fleet with regular engine maintenance for safety on the road.",
    "exp2": "Responsive service",
    "expDesc2": "Fast, transparent booking, supported by a team ready to help throughout your rental.",
    "aboutIntro": "RW Transport is a trusted vehicle rental and transport provider in Batam. With more than 5 years of experience serving individuals, families, and corporate travel, we prioritise punctuality, comfort, and well-maintained vehicles.",
    "aboutFleet": "With more than 20 clean, regularly maintained vehicles, we support your journeys with daily self-drive rentals, experienced drivers, and airport and ferry terminal transfers throughout Batam.",
    "q0": "How do I book a car with RW Transport?",
    "a0": "Choose your vehicle and rental date on this website, then select Book via WhatsApp or contact our team at 0878 3170 0241. We will check availability and guide you through the booking.",
    "q1": "Can I pay directly on the website?",
    "a1": "This website does not currently use an automatic payment gateway. Schedule confirmations, document checks, and payment arrangements are handled directly by our official team via WhatsApp.",
    "q2": "Which payment methods are accepted?",
    "a2": "We accept bank transfers to the official RW Transport company/operator account provided by our team, or cash when the vehicle is handed over.",
    "q3": "Is a down payment required to book?",
    "a3": "To secure your dates and vehicle, a down payment by bank transfer is required as agreed with our team. The remaining balance can be paid at vehicle handover.",
    "q4": "Is a security deposit required?",
    "a4": "Deposit requirements depend on the vehicle and completion of document verification. If a deposit is required, it will be fully refunded (100%) after the rental ends and the vehicle is returned in good condition.",
    "faqTitle": "Frequently asked questions.",
    "faqIntro": "Booking, payment, and deposit information for your trip.",
    "contactIntro": "Contact RW Transport for vehicle availability, rental dates, and transport in Batam.",
    "openMaps": "View on Google Maps",
    "testimonialsTitle": "Customer experiences.",
    "testimonialsIntro": "Customer experiences with RW Transport.",
    "reviewPending": "Every journey has a story.",
    "reviewText": "Customer testimonials will be published with customer permission. Have you travelled with us? Share your experience with the RW Transport team.",
    "shareReview": "Share your experience",
    "blogTitle": "Rental & travel guides.",
    "blogIntro": "Short guides to prepare for your car rental in Batam.",
    "blogTitle0": "Self-drive or with a driver?",
    "blogText0": "Self-drive suits travellers who prefer to plan and drive independently. A driver lets you enjoy the trip without driving. Check the services available for each vehicle, then share your route and needs with our team.",
    "blogTitle1": "Prepare your booking details",
    "blogText1": "Decide your start date, rental duration, passenger count, and pickup location. Choose a suitable vehicle, then confirm availability, final price, required documents, and down payment through the official RW Transport WhatsApp.",
    "blogTitle2": "Planning airport & ferry terminal pickups",
    "blogText2": "Share your arrival point, flight or ferry schedule, passenger count, and luggage details with our team. Confirm the meeting point and vehicle requirements before departure so pickup can be arranged.",
    "privacyTitle": "Privacy & services.",
    "privacyIntro": "Information about this website and RW Transport services.",
    "privacyH0": "Website preferences",
    "privacyP0": "This website saves your language and currency preferences in your browser’s local storage so they persist across pages. You can clear them in your browser settings.",
    "privacyH1": "Booking via WhatsApp",
    "privacyP1": "Booking form details are used to compose a WhatsApp message. The form does not submit payments or upload documents. The message is sent only when you send it in WhatsApp. Provide verification documents only as directed by our official team.",
    "privacyH2": "Third-party services",
    "privacyP2": "WhatsApp and Google Maps links open third-party services with their own privacy policies. Contact RW Transport for questions about information you share during booking.",
    "privacyH3": "Service confirmation",
    "privacyP3": "Vehicle availability, final price, schedule, down payment, and deposit are confirmed with our team via WhatsApp. This website does not accept automatic payments. See the FAQ for payment and deposit information.",
    "bookingTitle": "Plan your vehicle rental.",
    "bookingIntro": "Choose a vehicle and date, then confirm availability with our team via WhatsApp.",
    "vehicle": "Vehicle",
    "serviceChoice": "Service",
    "rentalDate": "Rental start date",
    "rentalDays": "Rental duration (days)",
    "bookingNote": "Sending a message does not confirm a booking. Our team will check availability and confirm the final price and down payment.",
    "discover": "Get to know RW Transport.",
    "skip": "Skip to content",
    "blogMoreT1": "Before choosing a service",
    "blogMoreD1": "Consider who will drive, your planned route, and the flexibility you need. For a driver service, agree on the schedule and pickup point with our team.",
    "blogMoreT2": "Booking preparation checklist",
    "blogMoreD2": "Have your dates, duration, location, and service type ready. Ask our team directly about required documents; do not submit documents through the website form. Keep a summary of your booking agreement.",
    "blogMoreT3": "If your arrival schedule changes",
    "blogMoreD3": "Let our team know your updated schedule promptly so pickup arrangements can be discussed. Also share any changes to passenger numbers or luggage before the vehicle is prepared.",
    "supportTitle": "Need help choosing a vehicle?",
    "supportText": "Share your route, passenger count, and schedule. Our team will help check the available options.",
    "supportAction": "Ask our team",
    "heroExperience": "5+ years of experience",
    "heroArea": "Serving all of Batam",
    "stepsEyebrow": "HOW TO BOOK",
    "stepsTitle": "From planning to travelling.",
    "stepsIntro": "Confirm directly with our team to find the right vehicle and service.",
    "stepT0": "Choose what you need",
    "stepD0": "Choose a vehicle, service, start date, and duration. Let us know the passenger count and luggage requirements.",
    "stepT1": "Confirm with our team",
    "stepD1": "Our team checks availability, the final price, document requirements, and down payment before agreeing on the schedule.",
    "stepT2": "Prepare for handover",
    "stepD2": "Agree on the location and time. Check the vehicle condition with our team at handover, then enjoy your journey.",
    "transferDesc": "Arrange pickup around your arrival time. Confirm the meeting point, passenger count, and luggage with our team.",
    "aboutServiceLabel": "TRAVEL NEEDS",
    "aboutServiceTitle": "One team for different journeys.",
    "aboutST0": "Individuals & families",
    "aboutSD0": "City cars, MPVs, and SUVs for everyday transport and family travel. Match the capacity to your passengers and luggage.",
    "aboutST1": "Business travel",
    "aboutSD1": "Coordinate business visits and corporate transport needs with our team, including vehicles with a driver.",
    "aboutST2": "Groups & arrivals",
    "aboutSD2": "Hiace and buses with drivers for groups, plus airport and ferry terminal transfer arrangements in Batam.",
    "bookingDetails": "Rental details",
    "pickupLabel": "Pickup location (optional)",
    "bookingNext": "After completing the form",
    "bn1": "WhatsApp opens with a summary of your choices.",
    "bn2": "Send the message to request vehicle availability and the final price.",
    "bn3": "Our team guides you through document verification and the down payment agreement.",
    "bookingReadFaq": "Read payment information",
    "contactPrepare": "Help us assist you faster.",
    "contactPrepareIntro": "Have these details ready when contacting RW Transport.",
    "cp1": "Your planned start date and rental duration.",
    "cp2": "Your preferred vehicle, service, and passenger count.",
    "cp3": "Your pickup location and destination.",
    "reviewGuide": "What can you share?",
    "reviewGT0": "Booking experience",
    "reviewGD0": "Tell us about communication with our team and the clarity of information before your trip.",
    "reviewGT1": "Vehicle & journey",
    "reviewGD1": "Share your experience of cleanliness, vehicle comfort, and your selected service.",
    "reviewGT2": "Suggestions for us",
    "reviewGD2": "Tell us what went well and what we can improve. Please leave documents and personal information out of your review.",
    "privacyHelpTitle": "Questions about your information",
    "privacyHelpText": "To ask about information shared during booking, contact our official team at 0878 3170 0241. Do not include personal documents in public reviews.",
    "fleetGuide": "Compare capacity, services, and daily rates. Vehicle availability and final prices are confirmed via WhatsApp.",
    "faqBooking": "Booking & payment",
    "faqVehicle": "Vehicles & services",
    "faqNewQ0": "What is included in a driver package?",
    "faqNewA0": "Driver packages include the driver, fuel, parking, and mineral water. Share your route and schedule with our team to confirm the final price and service details.",
    "faqNewQ1": "Is every vehicle available for self-drive?",
    "faqNewA1": "Not every vehicle. Alphard, Hiace, and buses are available with a driver only. Check the service information on each vehicle before booking.",
    "faqNewQ2": "How do I arrange an airport or ferry terminal pickup?",
    "faqNewA2": "Select the transfer service on the booking form. Share your arrival schedule, pickup point, passenger count, and luggage when contacting our team."
  }
};
Object.assign(COPY.id, {"galleryTitle": "Galeri testimoni", "galleryIntro": "Cerita perjalanan pelanggan RW Transport, dalam foto.", "gallerySoon": "Foto segera hadir"});
Object.assign(COPY.en, {"galleryTitle": "Testimonial gallery", "galleryIntro": "RW Transport customer journeys, in photos.", "gallerySoon": "Photo coming soon"});
let language='id',currency='IDR',category='all';
try { language=localStorage.getItem('rw-language')==='en'?'en':'id'; const saved=localStorage.getItem('rw-currency'); if(Object.hasOwn(EXCHANGE_RATES,saved)) currency=saved; } catch {}
const $=selector=>document.querySelector(selector);
const t=key=>COPY[language][key];
function money(value){
 if(value===false)return t('unavailable');
 if(value===null)return t('ask');
 const prefix={IDR:'Rp',SGD:'S$',MYR:'RM '}[currency];
 return prefix+new Intl.NumberFormat(language==='id'?'id-ID':'en-SG',{minimumFractionDigits:currency==='IDR'?0:2,maximumFractionDigits:currency==='IDR'?0:2}).format(value/EXCHANGE_RATES[currency]);
}
function renderCar(car){
 return `<article class="car-card"><img class="fleet-image" src="assets/images/fleet/${car.image}" alt="${car.name}" width="${car.width}" height="${car.height}" loading="lazy" decoding="async"><div class="card-top"><span class="badge">${t(car.category)}</span><span class="card-number">${String(car.id).padStart(2,'0')} / 20</span></div><div class="car-body"><h3>${car.name}</h3><p class="description">${t(car.category+'Desc')}</p><div class="specs"><span>${icon("users")}${car.rows?car.rows+' '+t('rows'):t('confirmRows')}</span><span>${icon("settings")}${t(car.manual?'manual':'auto')}</span></div>${['self','driver'].map(service=>`<div class="price-row ${typeof car[service]!=='number'?'unavailable':''}"><span>${t(service)}</span><strong>${money(car[service])}</strong></div>`).join('')}<div class="card-action"><button class="card-book" data-book="${car.id}">${t('book')}${icon("arrow")}</button></div></div></article>`;
}
function render(){
 document.documentElement.lang=language;
 document.title=`${t(document.body.dataset.page || 'home')} | RW Transport`;
 document.querySelector('meta[name="description"]').content=language==='id'?'Rental mobil RW Transport: 20 pilihan armada, lepas kunci dan paket driver termasuk BBM, parkir, serta air mineral.':'RW Transport car rental: 20 vehicle options, self-drive and driver packages including fuel, parking, and mineral water.';
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
 $('#language').value=language;
 $('#menuToggle').setAttribute('aria-label', language === 'id' ? 'Buka atau tutup menu' : 'Toggle navigation');
 if ($('#contactStatus')) $('#contactStatus').textContent=validContact()?'':t('noContact');
 if ($('#currency')) $('#currency').value=currency;
 if ($('#rateNote')) $('#rateNote').textContent=t('rate');
 if ($('#featuredGrid')) {
  const featuredIds=[1,2,6,9,13,11];
  $('#featuredGrid').innerHTML=featuredIds.map(id=>FLEET.find(car=>car.id===id)).map(renderCar).join('');
 }
 if (!$('#fleetGrid')) return;
 $('#filters').setAttribute('aria-label',t('categoryLabel'));
 $('#filters').innerHTML=['all','city','mpv','suv','vip','bus'].map(key=>`<button class="filter-btn ${key===category?'active':''}" aria-pressed="${key===category}" data-filter="${key}">${t(key)}<span>${key==='all'?FLEET.length:FLEET.filter(car=>car.category===key).length}</span></button>`).join('');
 const cars=FLEET.filter(car=>category==='all'||car.category===category);
 $('#resultCount').textContent=`${cars.length} / ${FLEET.length} ${t('result')}`;
 $('#fleetGrid').innerHTML=cars.map(renderCar).join('');
 $('#rateNote').textContent=t('rate');
}

function validContact(){return /^[1-9]\d{7,14}$/.test(WHATSAPP_NUMBER);}
function contact(car){
 if(!validContact()) {
  if ($('#contactStatus')) $('#contactStatus').textContent=t('noContact');
  else location.href='kontak.html';
  return;
 }
 const details=car?` ${car.name} (${car.self===false?t('driver'):t('self')+' / '+t('driver')})`:'';
 const message=language==='id'?`Halo RW Transport, saya ingin menanyakan rental${details}. Mohon informasi ketersediaan dan harga akhir. Tanggal: ... Jumlah hari: ...`:`Hello RW Transport, I would like to enquire about renting${details}. Please confirm availability and the final price. Date: ... Number of days: ...`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
}
$('#language').addEventListener('change',event=>{language=event.target.value;try{localStorage.setItem('rw-language',language);}catch{}render();});
$('#currency')?.addEventListener('change',event=>{currency=event.target.value;try{localStorage.setItem('rw-currency',currency);}catch{}render();});
$('#filters')?.addEventListener('click',event=>{const button=event.target.closest('[data-filter]');if(button){category=button.dataset.filter;render();$('#filters').querySelector(`[data-filter="${category}"]`).focus();}});
['#fleetGrid','#featuredGrid'].forEach(selector=>{
 $(selector)?.addEventListener('click',event=>{const button=event.target.closest('[data-book]');if(button)location.href=`booking.html?vehicle=${button.dataset.book}`;});
});
$('#contactButton')?.addEventListener('click',()=>contact());
$('#menuToggle').addEventListener('click',()=>{const open=$('#navMenu').classList.toggle('show');$('#menuToggle').setAttribute('aria-expanded',String(open));});
$('#navMenu').addEventListener('click',event=>{if(event.target.closest('a')){$('#navMenu').classList.remove('show');$('#menuToggle').setAttribute('aria-expanded','false');}});
$('#year').textContent=new Date().getFullYear();
render();

const bookingForm = $('#bookingForm');
if (bookingForm) {
 const params = new URLSearchParams(location.search);
 $('#bookingVehicle').innerHTML = FLEET.map(car => `<option value="${car.id}">${car.name}</option>`).join('');
 if (FLEET.some(car => String(car.id) === params.get('vehicle'))) $('#bookingVehicle').value = params.get('vehicle');
 if (['self','driver','transfer'].includes(params.get('service'))) $('#bookingService').value = params.get('service');
 const today = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Jakarta', year:'numeric', month:'2-digit', day:'2-digit'}).format(new Date());
 $('#bookingDate').min = today;
 function syncService() {
  const car = FLEET.find(car => car.id === Number($('#bookingVehicle').value));
  $('#bookingService option[value="self"]').disabled = car.self === false;
  if (car.self === false && $('#bookingService').value === 'self') $('#bookingService').value = 'driver';
 }
 $('#bookingVehicle').addEventListener('change', syncService);
 syncService();
 bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const car = FLEET.find(car => car.id === Number($('#bookingVehicle').value));
  const service = t($('#bookingService').value);
  const date = $('#bookingDate').value;
  const days = $('#bookingDays').value;
  const pickup = $('#bookingPickup').value.trim();
  const message = language === 'id' ? `Halo RW Transport, saya ingin memesan ${car.name}. Layanan: ${service}. Tanggal mulai: ${date}. Lama sewa: ${days} hari. Mohon konfirmasi ketersediaan, harga akhir, dan DP.` : `Hello RW Transport, I would like to book ${car.name}. Service: ${service}. Start date: ${date}. Duration: ${days} days. Please confirm availability, final price, and down payment.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message + (pickup ? (language === "id" ? " Lokasi penjemputan: " : " Pickup location: ") + pickup : ""))}`, '_blank', 'noopener,noreferrer');
 });
}

document.addEventListener('keydown', event => {
 if (event.key === 'Escape' && $('#navMenu').classList.contains('show')) {
  $('#navMenu').classList.remove('show');
  $('#menuToggle').setAttribute('aria-expanded', 'false');
  $('#menuToggle').focus();
 }
});

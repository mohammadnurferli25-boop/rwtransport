'use strict';
// Official RW Transport booking contact.
const WHATSAPP_NUMBER = '6287831700241';
// Reference snapshot, not live rates: 11 December 2026, batam.co.id/expats/sgd-to-idr/.
const EXCHANGE_RATES = { IDR: 1, SGD: 14223, MYR: 4446 };
// null = price awaiting confirmation; false = service unavailable. Prices are IDR/day.
const FLEET = [
 ['Toyota New Alphard','vip',3,false,null,'toyota-new-alphard.webp',350,230],
 ['Toyota Innova Zenix G','mpv',3,600000,1200000,'toyota-innova-zenix-g.webp',350,230],
 ['Toyota Innova Zenix Q','vip',3,1200000,1900000,'toyota-innova-zenix-q.webp',350,230],
 ['Toyota Innova Reborn','mpv',3,600000,1200000,'toyota-innova-reborn.webp',350,230],
 ['Toyota Innova Venturer','mpv',3,600000,1200000,'toyota-innova-venturer.webp',350,230],
 ['Toyota Fortuner','suv',3,1200000,1900000,'toyota-fortuner.webp',350,230],
 ['Toyota Raize','suv',2,300000,700000,'toyota-raize.webp',350,230],
 ['Toyota Veloz','mpv',3,350000,850000,'toyota-veloz.webp',350,230],
 ['Toyota Avanza','mpv',3,300000,700000,'toyota-avanza.webp',350,230],
 ['Toyota Hiace Commuter','bus',null,false,1400000,'toyota-hiace-commuter.webp',350,230],
 ['Toyota Hiace Premio','bus',null,false,2000000,'toyota-hiace-premio.webp',350,230],
 ['Toyota Calya','mpv',3,300000,700000,'toyota-calya.webp',350,230],
 ['Honda Brio','city',2,300000,700000,'honda-brio.webp',350,230],
 ['Honda New HR-V','suv',2,600000,1000000,'honda-new-hrv.webp',350,230],
 ['Mitsubishi Pajero Sport','suv',3,1200000,1900000,'mitsubishi-pajero-sport.webp',350,230],
 ['Mitsubishi Xpander Sport','mpv',3,350000,850000,'mitsubishi-xpander-sport.webp',350,230],
 ['Daihatsu Xenia','mpv',3,300000,700000,'daihatsu-xenia.webp',350,230],
 ['Daihatsu Rocky','suv',2,300000,700000,'daihatsu-rocky.webp',350,230],
 ['Hyundai Stargazer','mpv',3,300000,700000,'hyundai-stargazer.webp',350,230],
 ['Bus Medium','bus',null,false,1700000,'bus-medium.webp',350,230],
 ['Toyota New Agya','city',2,300000,650000,'toyota-new-agya.webp',350,230]
].map(([name,category,rows,self,driver,image,width,height],index)=>({id:index+1,name,category,rows,self,driver,image,width,height,manual:category==='bus'}));
const ICON_PATHS = {"arrow": "<path d=\"M5 12h14m-6-6 6 6-6 6\"/>", "up": "<path d=\"M12 19V5m-6 6 6-6 6 6\"/>", "check": "<path d=\"m5 12 4 4L19 6\"/>", "menu": "<path d=\"M4 6h16M4 12h16M4 18h16\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "pin": "<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>", "car": "<path d=\"m5 6-2 6v6h2v-2h14v2h2v-6l-2-6H5ZM3 12h18M7 9h10M6 14h1m10 0h1\"/>", "users": "<circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3 21v-3a6 6 0 0 1 12 0v3m2-16a3 3 0 0 1 0 6m2 10v-3a6 6 0 0 0-2-4\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "chat": "<path d=\"M21 11.5a8.4 8.4 0 0 1-9 8.5 9 9 0 0 1-4-.9L3 21l1.9-5a9 9 0 0 1-.9-4A8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5Z\"/>", "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M16 3v4M8 3v4M3 11h18\"/>", "settings": "<path d=\"M4 7h16M4 17h16\"/><circle cx=\"8\" cy=\"7\" r=\"2\"/><circle cx=\"16\" cy=\"17\" r=\"2\"/>"};
function icon(name){return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]}</svg>`;}
const COPY = {
  "id": {
    "featured": "ARMADA PILIHAN",
    "featuredTitle": "Armada untuk perjalanan Anda.",
    "viewAll": "Lihat armada lebih lengkap",
    "showLess": "Tampilkan lebih sedikit",
    "closeMenu": "Tutup",
    "home": "Beranda",
    "fleet": "Armada",
    "services": "Layanan",
    "about": "Tentang kami",
    "contact": "Kontak",
    "language": "Bahasa",
    "headline": "Sewa mobil di Batam.\nSiap untuk rencana Anda.",
    "intro": "Dari perjalanan keluarga hingga kunjungan kerja. Pilih lepas kunci, dengan driver, atau antar-jemput bandara dan pelabuhan.",
    "explore": "Lihat pilihan armada",
    "heroCount": FLEET.length+" pilihan armada",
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
    "aboutHighlights": "Keunggulan layanan",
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
    "searchFleet": "Cari merek atau model mobil",
    "noCars": "Tidak ada hasil. Coba kata kunci atau kategori lain.",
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
    "allTestimonials": "Lihat testimoni lebih lengkap",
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
    "priceQ": "Berapa harga sewa mobil per hari di Batam?",
    "priceA": "Di RW Transport, Toyota Avanza disewakan seharga Rp300.000 per hari untuk lepas kunci atau Rp700.000 per hari dengan sopir. Paket dengan sopir sudah termasuk BBM, parkir, dan air mineral. Konfirmasikan rute, tanggal, dan harga akhir melalui WhatsApp.",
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
    "reviewText": "Sudah bepergian bersama kami? Bagikan pengalaman Anda kepada tim RW Transport.",
    "shareReview": "Bagikan pengalaman",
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
    "viewAll": "View more vehicles",
    "showLess": "Show less",
    "closeMenu": "Close",
    "home": "Home",
    "fleet": "Our fleet",
    "services": "Services",
    "about": "About us",
    "contact": "Contact",
    "language": "Language",
    "headline": "Car rental in Batam.\nReady for your plans.",
    "intro": "From family trips to business visits. Choose self-drive, a driver, or airport and ferry terminal transfers.",
    "explore": "Explore our fleet",
    "heroCount": FLEET.length+" vehicle options",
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
    "aboutHighlights": "Service highlights",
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
    "searchFleet": "Search by make or model",
    "noCars": "No matches. Try another search or category.",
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
    "allTestimonials": "View all testimonials",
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
    "priceQ": "How much does it cost to rent a car in Batam per day?",
    "priceA": "A Toyota Avanza costs IDR 300,000 per day for self-drive or IDR 700,000 with a driver, including fuel, parking and mineral water. Confirm the route, date and final price via WhatsApp.",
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
    "reviewText": "Have you travelled with us? Share your experience with the RW Transport team.",
    "shareReview": "Share your experience",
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
Object.assign(COPY.id, {"galleryTitle": "Galeri testimoni", "galleryIntro": "Cerita perjalanan pelanggan RW Transport, dalam foto."});
Object.assign(COPY.en, {"galleryTitle": "Testimonial gallery", "galleryIntro": "RW Transport customer journeys, in photos."});
Object.assign(COPY.id, {packageIncludes:'Paket driver termasuk',includedDriver:'Driver',includedFuel:'BBM',includedParking:'Parkir',includedWater:'Air mineral'});
Object.assign(COPY.en, {packageIncludes:'Driver package includes',includedDriver:'Driver',includedFuel:'Fuel',includedParking:'Parking',includedWater:'Mineral water'});
Object.assign(COPY.id,{calculator:'Kalkulator sewa',estimate:'Estimasi total',continueBooking:'Lanjut ke pemesanan',invalidDays:'Masukkan 1–365 hari dalam bilangan bulat.',day:'hari',days:'hari'});
Object.assign(COPY.en,{calculator:'Rental calculator',estimate:'Estimated total',continueBooking:'Continue to booking',invalidDays:'Enter a whole number from 1 to 365.',day:'day',days:'days'});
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
// Heroicons v2.2.0, 24px outline, MIT — original files in assets/icons/heroicons/.
const FLEET_ICONS = {
  "fire": "<path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z\"/>\n  <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z\"/>",
  "key": "<path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z\"/>",
  "beaker": "<path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23-.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5\"/>",
  "arrow-right": "<path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3\"/>",
  "user-circle": "<path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z\"/>",
  "map-pin": "<path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z\"/>\n  <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z\"/>",
  "cog-6-tooth": "<path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z\"/>\n  <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z\"/>",
  "users": "<path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z\"/>"
};
function fleetIcon(name) {
 return `<svg class="icon fleet-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false">${FLEET_ICONS[name]}</svg>`;
}
function renderCar(car, compact=false) {
 const inclusions = compact || car.driver === false ? '' : `
  <div class="card-inclusions">
   <p class="card-inclusions-title">${t('packageIncludes')}</p>
   <ul>${[['user-circle','includedDriver'],['fire','includedFuel'],['map-pin','includedParking'],['beaker','includedWater']].map(([name,label]) => `<li>${fleetIcon(name)}<span>${t(label)}</span></li>`).join('')}</ul>
  </div>`;
 return `<article class="car-card">
  <img class="fleet-image" src="assets/images/fleet/${car.image}" alt="${car.name}" width="${car.width}" height="${car.height}" loading="lazy" decoding="async">
  <div class="card-top"><span class="badge">${t(car.category)}</span><span class="card-number">${String(car.id).padStart(2,'0')} / ${FLEET.length}</span></div>
  <div class="car-body">
   <h3>${car.name}</h3>
   <p class="description">${t(car.category+'Desc')}</p>
   <div class="specs"><span>${fleetIcon('users')}${car.rows?car.rows+' '+t('rows'):t('confirmRows')}</span><span>${fleetIcon('cog-6-tooth')}${t(car.manual?'manual':'auto')}</span></div>
   ${['self','driver'].map(service => `<div class="price-row ${typeof car[service]!=='number'?'unavailable':''}"><span class="service-label">${fleetIcon(service === 'self' ? 'key' : 'user-circle')}<span>${t(service)}</span></span><strong>${money(car[service])}</strong></div>`).join('')}
   ${inclusions}
   <div class="card-action"><button class="card-book" data-book="${car.id}">${t('book')}${fleetIcon('arrow-right')}</button></div>
  </div>
 </article>`;
}
function validDays(days){return Number.isInteger(days) && days>=1 && days<=365;}
function updateCalculator(){
 const car=FLEET.find(item=>item.id===Number($('#calcVehicle').value));
 const service=$('#calcService');
 $('#calcSelf').disabled=car.self===false;
 if(car.self===false) service.value='driver';
 const rate=car[service.value];
 const days=Number($('#calcDays').value);
 const valid=validDays(days);
 $('#calcTotal').textContent=valid ? money(typeof rate==='number' ? rate*days : rate) : '—';
 $('#calcDetail').textContent=!valid ? t('invalidDays') : typeof rate==='number'
  ? `${money(rate)} × ${days} ${t(days===1?'day':'days')}` : '';
}
const calculator=$('#rentalCalculator');
if(calculator){
 $('#calcVehicle').innerHTML=FLEET.map(car=>`<option value="${car.id}">${car.name}</option>`).join('');
 $('#calcVehicle').value='9';
 calculator.addEventListener('input',updateCalculator);
}
let fleetExpanded=false, photosExpanded=false;
function updateToggle(button,expanded,key){
 button.setAttribute('aria-expanded',String(expanded));
 button.textContent=t(expanded?'showLess':key);
}
function renderGallery(){
 if(!$('#morePhotos')) return;
 document.querySelectorAll('#galleryGrid .gallery-card').forEach((card,i)=>{
  card.hidden=!photosExpanded && i>=8;
 });
 updateToggle($('#morePhotos'),photosExpanded,'allTestimonials');
}
$('#morePhotos')?.addEventListener('click',()=>{
 photosExpanded=!photosExpanded;
 renderGallery();
 if(!photosExpanded) $('#morePhotos').scrollIntoView?.({block:'center'});
});
$('#moreFleet')?.addEventListener('click',()=>{
 fleetExpanded=!fleetExpanded;
 renderFleet();
 if(!fleetExpanded) $('#moreFleet').scrollIntoView?.({block:'center'});
});
function renderFleet(){
 const terms=$('#fleetSearch').value.toLowerCase().match(/[a-z0-9]+/g)||[];
 const cars=FLEET.filter(car=>{
  const name=car.name.toLowerCase().replace(/[^a-z0-9]/g,'');
  return (category==='all'||car.category===category) && terms.every(term=>name.includes(term));
 });
 const visible=fleetExpanded?cars:cars.slice(0,6);
 $('#resultCount').textContent=cars.length ? `${visible.length} / ${cars.length} ${t('result')}` : t('noCars');
 $('#fleetGrid').innerHTML=visible.map(car=>renderCar(car)).join('');
 $('#moreFleet').hidden=cars.length<=6;
 updateToggle($('#moreFleet'),fleetExpanded,'viewAll');
}
const defaultTitle=document.title;
const description=document.querySelector('meta[name="description"]');
const defaultDescription=description.content;
function render(){
 document.documentElement.lang=language;
 document.title=language==='id' ? defaultTitle : `${t(document.body.dataset.page || 'home')} | RW Transport Batam`;
 description.content=language==='id' ? defaultDescription : description.dataset.en;
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
 $('#language').value=language;
 for(const code of ['id','en']) $('#lang-'+code).setAttribute('aria-pressed',String(language===code));
 $('#menuToggle').setAttribute('aria-label', language === 'id' ? 'Buka atau tutup menu' : 'Toggle navigation');
 if ($('#contactStatus')) $('#contactStatus').textContent=validContact()?'':t('noContact');
 if ($('#currency')) $('#currency').value=currency;
 if (calculator) updateCalculator();
 if ($('#rateNote')) $('#rateNote').textContent=t('rate');
 if ($('#featuredGrid')) {
  const featuredIds=[9,2,1];
  $('#featuredGrid').innerHTML=featuredIds.map(id=>FLEET.find(car=>car.id===id)).map(car=>renderCar(car,true)).join('');
 }
 renderGallery();
 if (!$('#fleetGrid')) return;
 $('#fleetSearch').placeholder=t('searchFleet');
 $('#filters').setAttribute('aria-label',t('categoryLabel'));
 $('#filters').innerHTML=['all','city','mpv','suv','vip','bus'].map(key=>`<button class="filter-btn ${key===category?'active':''}" aria-pressed="${key===category}" data-filter="${key}">${t(key)}<span>${key==='all'?FLEET.length:FLEET.filter(car=>car.category===key).length}</span></button>`).join('');
 renderFleet();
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
function setLanguage(code){
 if(language===code) return;
 language=code;
 try{localStorage.setItem('rw-language',language);}catch{}
 render();
}
$('#language').addEventListener('change',event=>setLanguage(event.target.value));
for(const code of ['id','en']) $('#lang-'+code).addEventListener('click',()=>setLanguage(code));
$('#currency')?.addEventListener('change',event=>{currency=event.target.value;try{localStorage.setItem('rw-currency',currency);}catch{}render();});
$('#filters')?.addEventListener('click',event=>{const button=event.target.closest('[data-filter]');if(button){category=button.dataset.filter;fleetExpanded=false;render();$('#filters').querySelector(`[data-filter="${category}"]`).focus();}});
$('#fleetSearch')?.addEventListener('input',()=>{
 fleetExpanded=false;
 renderFleet();
});
['#fleetGrid','#featuredGrid'].forEach(selector=>{
 $(selector)?.addEventListener('click',event=>{const button=event.target.closest('[data-book]');if(button)location.href=`booking.html?vehicle=${button.dataset.book}`;});
});
$('#contactButton')?.addEventListener('click',()=>contact());
$('#menuToggle').addEventListener('click',()=>{
 const open=$('#navMenu').classList.toggle('show');
 $('#menuToggle').setAttribute('aria-expanded',String(open));
 if(open){
  $('#navMenu').scrollTop=0;
  $('#menuClose').focus();
 }
});
$('#menuClose').addEventListener('click',()=>{
 closeMenu();
 $('#menuToggle').focus();
});
function closeMenu(){
 $('#navMenu').classList.remove('show');
 $('#menuToggle').setAttribute('aria-expanded','false');
}
window.matchMedia?.('(max-width:1100px)').addEventListener('change',closeMenu);
document.addEventListener('click',event=>{
 if(!$('#navMenu').classList.contains('show') || event.target.closest('#menuToggle')) return;
 if(!event.target.closest('#navMenu') || event.target.closest('a')) closeMenu();
});
$('#year').textContent=new Date().getFullYear();
render();

const bookingForm = $('#bookingForm');
if (bookingForm) {
 const params = new URLSearchParams(location.search);
 const days=Number(params.get('days'));
 if(validDays(days)) $('#bookingDays').value=String(days);
 $('#bookingVehicle').innerHTML = FLEET.map(car => `<option value="${car.id}">${car.name}</option>`).join('');
 if (FLEET.some(car => String(car.id) === params.get('vehicle'))) $('#bookingVehicle').value = params.get('vehicle');
 else if(params.get('service')==='self') $('#bookingVehicle').value=String(FLEET.find(car=>car.self!==false).id);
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
 if (!$('#navMenu').classList.contains('show')) return;
 if (event.key === 'Tab') {
  const first=$('#menuClose'),last=$('#lang-en');
  if(event.shiftKey && document.activeElement===first){
   event.preventDefault();
   last.focus();
  }else if(!event.shiftKey && document.activeElement===last){
   event.preventDefault();
   first.focus();
  }
 }
 if (event.key === 'Escape') {
  closeMenu();
  $('#menuToggle').focus();
 }
});

// Framer-style motion using native browser animations; content stays visible without JS.
(() => {
 if (!window.matchMedia || !window.IntersectionObserver || !document.documentElement.animate) return;
 const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
 const seen = new WeakSet();
 const active = new Set();
 const targets = '.hero-layout > *, .page-intro .site-container > *, .section-top, .section-heading, .services-grid > *, .car-card, .info-card, .gallery-card, .step, .faq-list details, .booking-form, .booking-aside, .contact-grid > *, .about-summary, .prose > *, .support-inner > *, .footer-grid > *';
 const observer = new window.IntersectionObserver(entries => {
  const visible = entries.filter(entry => entry.isIntersecting);
  visible.forEach((entry, index) => {
   observer.unobserve(entry.target);
   if (preference.matches || !entry.target.isConnected) return;
   const animation = entry.target.animate([
    { opacity: 0, transform: 'translateY(22px)' },
    { opacity: 1, transform: 'translateY(0)' }
   ], { duration: 650, delay: Math.min(index, 4) * 65, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' });
   active.add(animation);
   animation.onfinish = animation.oncancel = () => active.delete(animation);
  });
 }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
 function observeContent() {
  document.querySelectorAll(targets).forEach(element => {
   if (seen.has(element)) return;
   seen.add(element);
   if (!preference.matches) observer.observe(element);
  });
 }
 observeContent();
 // Fleet cards are recreated by category, language, and currency changes.
 if (window.MutationObserver) {
  const updates = new window.MutationObserver(records => {
   records.forEach(record => record.removedNodes.forEach(node => {
    if (node.nodeType === 1) observer.unobserve(node);
   }));
   observeContent();
  });
  document.querySelectorAll('#fleetGrid, #featuredGrid').forEach(grid => updates.observe(grid, { childList: true }));
 }
 // Keyboard focus must never wait for a reveal animation.
 document.addEventListener('focusin', () => {
  active.forEach(animation => {
   if (animation.effect.target.contains(document.activeElement)) animation.cancel();
  });
 });
 preference.addEventListener('change', () => {
  if (!preference.matches) return;
  observer.disconnect();
  active.forEach(animation => animation.cancel());
 });
})();

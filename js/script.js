'use strict';
// Set the verified business number (international digits only) before enabling bookings.
const WHATSAPP_NUMBER = '';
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
const COPY = {
 id:{featured:'ARMADA PILIHAN',featuredTitle:'Pilihan untuk perjalanan Anda.',viewAll:'Lihat semua 20 armada ↗',home:'Beranda',fleet:'Armada',services:'Layanan',about:'Tentang kami',contact:'Kontak',language:'Bahasa',headline:'Perjalanan Anda.\nKenyamanan kami.',intro:'Dari perjalanan harian hingga momen istimewa. Pilih armada dan layanan yang sesuai dengan rencana Anda.',explore:'Jelajahi armada',heroCount:'20 pilihan armada',heroOptions:'Lepas kunci / Dengan driver',yourWay:'PERJALANAN, CARA ANDA',serviceTitle:'Dua cara untuk berangkat.',self:'Lepas kunci',driver:'Dengan driver',selfDesc:'Atur perjalanan Anda sendiri. Tersedia pada armada pilihan, dengan transmisi matic.',driverDesc:'Duduk nyaman. Paket sudah termasuk driver, parkir, BBM, dan air mineral.',collection:'PILIHAN ARMADA',fleetTitle:'Temukan teman perjalanan Anda.',currency:'Mata uang',daily:'Harga per hari',included:'Semua paket dengan driver termasuk parkir, BBM, dan air mineral.',seatNote:'Jumlah baris mengikuti konfigurasi umum model; susunan kursi unit aktual perlu dikonfirmasi. Semua armada matic, kecuali Hiace dan bus (manual).',rateSource:'Sumber kurs referensi ↗',aboutTitle:'Untuk setiap rencana,\nada pilihan perjalanan.',aboutText:'Kami menyediakan rental mobil untuk perjalanan pribadi, keluarga, bisnis, dan rombongan. Dari city car yang praktis, SUV yang lapang, hingga pilihan VIP dan bus, temukan kendaraan yang sesuai kebutuhan Anda.',start:'MULAI PERJALANAN',contactTitle:'Sudah punya tujuan?',contactText:'Pilih armada, lalu konfirmasi tanggal, ketersediaan, dan detail perjalanan Anda.',contactAction:'Hubungi RW Transport ↗',rights:'Hak cipta dilindungi.',backFleet:'Lihat armada ↗',all:'Semua armada',city:'City Car',mpv:'MPV',suv:'SUV',vip:'VIP',bus:'Minibus & Bus',rows:'baris kursi',confirmRows:'Baris kursi: konfirmasi unit',auto:'Matic',manual:'Manual',unavailable:'Tidak tersedia',ask:'Hubungi kami',book:'Tanya ketersediaan ↗',result:'armada ditampilkan',noContact:'Kontak pemesanan sedang disiapkan. Silakan kembali setelah nomor WhatsApp tersedia.',rate:'Estimasi kurs 11 Desember 2026: 1 SGD = Rp14.223; 1 RM = Rp4.446. Konversi dibulatkan ke 2 desimal, bukan kurs langsung. Harga dasar dalam IDR; harga akhir dikonfirmasi saat pemesanan.',categoryLabel:'Kategori armada',cityDesc:'Praktis untuk mobilitas harian dan perjalanan dalam kota.',mpvDesc:'Kabin keluarga dengan tiga baris untuk perjalanan bersama.',suvDesc:'Pilihan SUV untuk perjalanan pribadi, keluarga, dan bisnis.',vipDesc:'Pilihan premium untuk perjalanan bisnis dan momen istimewa.',busDesc:'Untuk perjalanan rombongan. Hanya tersedia dengan driver.'},
 en:{featured:'FEATURED VEHICLES',featuredTitle:'Options for your next journey.',viewAll:'View all 20 vehicles ↗',home:'Home',fleet:'Our fleet',services:'Services',about:'About us',contact:'Contact',language:'Language',headline:'Your journey.\nOur care.',intro:'From everyday trips to special occasions. Find the vehicle and service that fit your plans.',explore:'Explore the fleet',heroCount:'20 vehicle options',heroOptions:'Self-drive / With driver',yourWay:'TRAVEL YOUR WAY',serviceTitle:'Two ways to get going.',self:'Self-drive',driver:'With driver',selfDesc:'Plan your own journey. Available on selected vehicles, all with automatic transmission.',driverDesc:'Sit back and relax. Driver packages include parking, fuel, and mineral water.',collection:'OUR COLLECTION',fleetTitle:'Find your travel companion.',currency:'Currency',daily:'Prices per day',included:'Every driver package includes parking, fuel, and mineral water.',seatNote:'Seat rows reflect typical model configurations; confirm the layout of your actual vehicle. All vehicles are automatic except Hiace and buses (manual).',rateSource:'Reference exchange rate source ↗',aboutTitle:'For every plan,\na way to get there.',aboutText:'We offer car rentals for personal, family, business, and group travel. From practical city cars and spacious SUVs to VIP vehicles and buses, find the right option for your journey.',start:'START YOUR JOURNEY',contactTitle:'Have a destination in mind?',contactText:'Choose your vehicle, then confirm your dates, availability, and trip details.',contactAction:'Contact RW Transport ↗',rights:'All rights reserved.',backFleet:'Explore the fleet ↗',all:'All vehicles',city:'City Car',mpv:'MPV',suv:'SUV',vip:'VIP',bus:'Minibus & Bus',rows:'seat rows',confirmRows:'Seat rows: confirm vehicle',auto:'Automatic',manual:'Manual',unavailable:'Unavailable',ask:'Contact us',book:'Check availability ↗',result:'vehicles shown',noContact:'Booking contact details are being prepared. Please check back once our WhatsApp number is available.',rate:'Estimated rates dated 11 December 2026: SGD 1 = IDR 14,223; RM 1 = IDR 4,446. Conversions are rounded to 2 decimals and are not live rates. Base prices are in IDR; final prices are confirmed when booking.',categoryLabel:'Vehicle categories',cityDesc:'A practical choice for everyday trips and getting around town.',mpvDesc:'A family cabin with three seat rows for travelling together.',suvDesc:'SUV options for personal, family, and business journeys.',vipDesc:'Premium options for business trips and special occasions.',busDesc:'For group travel. Available exclusively with a driver.'}
};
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
 return `<article class="car-card"><img class="fleet-image" src="assets/images/fleet/${car.image}" alt="${car.name}" width="${car.width}" height="${car.height}" loading="lazy" decoding="async"><div class="card-top"><span class="badge">${t(car.category)}</span><span class="card-number">${String(car.id).padStart(2,'0')} / 20</span></div><div class="car-body"><h3>${car.name}</h3><p class="description">${t(car.category+'Desc')}</p><div class="specs"><span>${car.rows?car.rows+' '+t('rows'):t('confirmRows')}</span><span>${t(car.manual?'manual':'auto')}</span></div>${['self','driver'].map(service=>`<div class="price-row ${typeof car[service]!=='number'?'unavailable':''}"><span>${t(service)}</span><strong>${money(car[service])}</strong></div>`).join('')}<button class="card-book" data-book="${car.id}">${t('book')}</button></div></article>`;
}
function render(){
 document.documentElement.lang=language;
 document.title=`${t(document.body.dataset.page || 'home')} | RW Transport`;
 document.querySelector('meta[name="description"]').content=language==='id'?'Rental mobil RW Transport: 20 pilihan armada, lepas kunci dan paket driver termasuk BBM, parkir, serta air mineral.':'RW Transport car rental: 20 vehicle options, self-drive and driver packages including fuel, parking, and mineral water.';
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
 $('#language').value=language;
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
 $(selector)?.addEventListener('click',event=>{const button=event.target.closest('[data-book]');if(button)contact(FLEET.find(car=>car.id===Number(button.dataset.book)));});
});
$('#contactButton')?.addEventListener('click',()=>contact());
$('#menuToggle').addEventListener('click',()=>{const open=$('#navMenu').classList.toggle('show');$('#menuToggle').setAttribute('aria-expanded',String(open));});
$('#navMenu').addEventListener('click',event=>{if(event.target.closest('a')){$('#navMenu').classList.remove('show');$('#menuToggle').setAttribute('aria-expanded','false');}});
$('#year').textContent=new Date().getFullYear();
render();

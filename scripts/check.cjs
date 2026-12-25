const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync('js/script.js','utf8');
const pages=fs.readdirSync('.').filter(x=>x.endsWith('.html'));
for(const page of pages){
 const html=fs.readFileSync(page,'utf8');
 for(const match of html.matchAll(/<select\b[^>]*>.*?<\/select>/gs)){
  assert(html.slice(match.index+match[0].length).trimStart().startsWith('<svg class="icon select-chevron"'),page+' missing dropdown icon');
 }
 const nodes={};
 for(const match of html.matchAll(/id="([^"]+)"/g)) {assert(!nodes['#'+match[1]],`Duplicate ID ${page}: ${match[1]}`);nodes['#'+match[1]]=element();}
 function element(){return {value:'',textContent:'',innerHTML:'',listeners:{},addEventListener(e,f){this.listeners[e]=f},setAttribute(){},focus(){},reportValidity(){return true},classList:{toggle(){return true},remove(){}},querySelector(){return element()}}}
 const trans=[...html.matchAll(/data-i18n="([^"]+)"/g)].map(m=>({...element(),dataset:{i18n:m[1]}}));
 const title=html.match(/<title>(.+?)<\/title>/)[1];
 const [,content,en]=html.match(/<meta name="description" content="([^"]+)" data-en="([^"]+)">/);
 const description={content,dataset:{en}};
 const doc={title,addEventListener(){},body:{dataset:{page:html.match(/data-page="([^"]+)"/)[1]}},documentElement:{},querySelector(s){if(s.startsWith('meta'))return description;if(s.includes('option'))return element();return nodes[s]||null},querySelectorAll(){return trans}};
 let opened='';const ctx={document:doc,localStorage:{getItem(){return null},setItem(){}},Intl,Date,URLSearchParams,location:{search:'?vehicle=1'},window:{open(url){opened=url}}};
 const gallery=Array.from(html.matchAll(/<figure class="gallery-card/g),element);
 doc.querySelectorAll=selector=>selector==='#galleryGrid .gallery-card'?gallery:trans;
 if(nodes['#bookingService']){nodes['#bookingService'].value='self';nodes['#bookingVehicle'].value='1';}
 if(nodes['#rentalCalculator']){
  nodes['#calcService'].value='self';
  nodes['#calcDays'].value='1';
 }
 ctx.location.search='?vehicle=1&service=self&days=4';
 vm.runInNewContext(source,ctx);
 const toggle=nodes['#menuToggle'];
 toggle.setAttribute=(key,value)=>{toggle[key]=value};
 toggle.listeners.click();
 assert.equal(toggle['aria-expanded'],'true');
 nodes['#menuClose'].listeners.click();
 assert.equal(toggle['aria-expanded'],'false');
 if(page==='armada.html')assert.equal(nodes['#calcTotal'].textContent,'Rp300.000');
 for(const lang of ['en','id','en']){
  nodes['#language'].listeners.change({target:{value:lang}});
  for(const el of trans)assert.equal(typeof el.textContent,'string',`${page} missing ${lang}: ${el.dataset.i18n}`);
  assert(!doc.title.includes('undefined'));
  assert.equal(description.content,lang==='id'?content:en);
  if(lang==='id')assert.equal(doc.title,title);
 }
 if(page==='armada.html'){
  const recalc=nodes['#rentalCalculator'].listeners.input;
  const total=nodes['#calcTotal'];
  nodes['#calcDays'].value='3';recalc();
  assert.equal(total.textContent,'Rp900,000');
  nodes['#calcService'].value='driver';recalc();
  assert.equal(total.textContent,'Rp2,100,000');
  nodes['#calcService'].value='self';nodes['#calcVehicle'].value='1';recalc();
  assert.equal(nodes['#calcService'].value,'driver');
  assert.equal(total.textContent,'Contact us');
  nodes['#calcVehicle'].value='9';
  for(const days of ['','0','1.5','366']){
   nodes['#calcDays'].value=days;recalc();assert.equal(total.textContent,'—');
  }
  nodes['#calcDays'].value='3';recalc();
  const countCars=()=> (nodes['#fleetGrid'].innerHTML.match(/class="car-card"/g)||[]).length;
  assert.equal(countCars(),6);
  nodes['#moreFleet'].listeners.click();
  assert.equal(countCars(),21);
  nodes['#moreFleet'].listeners.click();
  assert.equal(countCars(),6);
  const search=value=>{
   nodes['#fleetSearch'].value=value;
   nodes['#fleetSearch'].listeners.input();
  };
  search(' Toyota  AGYA ');
  assert.equal(countCars(),1);
  const agya=nodes['#fleetGrid'].innerHTML;
  for(const text of ['Toyota New Agya','Automatic','Rp300,000','Rp650,000','data-book="21"']) assert(agya.includes(text));
  assert(fs.existsSync(agya.match(/src="([^"]+)"/)[1]));
  nodes['#calcVehicle'].value='21';
  recalc();
  assert.equal(total.textContent,'Rp1,950,000');
  nodes['#calcVehicle'].value='9';
  recalc();
  nodes['#filters'].listeners.click({target:{closest(){return {dataset:{filter:'vip'}}}}});
  assert.equal(countCars(),0);
  assert(nodes['#resultCount'].textContent.includes('No matches'));
  search('');
  assert.equal((nodes['#fleetGrid'].innerHTML.match(/class="car-card"/g)||[]).length,2);
  assert(nodes['#moreFleet'].hidden);
  nodes['#currency'].listeners.change({target:{value:'SGD'}});assert(nodes['#fleetGrid'].innerHTML.includes('S$'));
  assert.equal(total.textContent,'S$'+(2100000/14223).toFixed(2));
  const cars=vm.runInContext('FLEET',ctx);
  let prices=0;
  for(const car of cars) assert(fs.existsSync('assets/images/fleet/'+car.image),car.name);
  for(const category of ['city','mpv','suv','vip','bus','all']){
   nodes['#filters'].listeners.click({target:{closest:()=>({dataset:{filter:category}})}});
   if(!nodes['#moreFleet'].hidden) nodes['#moreFleet'].listeners.click();
   assert.equal(countCars(),cars.filter(car=>category==='all'||car.category===category).length);
  }
  for(const lang of ['id','en']){
   nodes['#lang-'+lang].listeners.click();
   assert.equal(doc.documentElement.lang,lang);
   for(const currency of ['IDR','MYR','SGD']){
    nodes['#currency'].listeners.change({target:{value:currency}});
    for(const car of cars) for(const service of ['driver','self']){
     if(typeof car[service]!=='number') continue;
     for(const days of [1,365]){
      nodes['#calcVehicle'].value=String(car.id);
      nodes['#calcService'].value=service;
      nodes['#calcDays'].value=String(days);
      recalc();
      const expected=vm.runInContext('money('+(car[service]*days)+')',ctx);
      assert.equal(total.textContent,expected,car.name+' '+service);
      prices++;
     }
    }
   }
  }
  console.log('PASS calculator:',prices,'daily rate and duration combinations');
 }
 if(page==='booking.html'||page==='kontak.html'){
  assert(nodes['#bookingVehicle'].innerHTML.includes('value="21">Toyota New Agya'));
  assert.equal(nodes['#bookingDays'].value,'4');
  assert.equal(nodes['#bookingService'].value,'driver','Alphard cannot be self-drive');
  nodes['#bookingPickup'].value='Bandara Hang Nadim & terminal';nodes['#bookingDate'].value='2026-12-20';nodes['#bookingDays'].value='3';
  nodes['#bookingForm'].listeners.submit({preventDefault(){}});
  const url=new URL(opened);assert.equal(url.pathname,'/6287831700241');assert(url.searchParams.get('text').includes('Toyota New Alphard'));assert(url.searchParams.get('text').includes('2026-12-20'));assert(url.searchParams.get('text').includes('3 days'));assert(url.searchParams.get('text').includes('Bandara Hang Nadim & terminal'));
  for (const carId of ['1','10','11','20']) { nodes['#bookingVehicle'].value=carId; nodes['#bookingService'].value='self'; nodes['#bookingVehicle'].listeners.change(); assert.equal(nodes['#bookingService'].value,'driver'); }
  nodes['#bookingVehicle'].value='9'; nodes['#bookingService'].value='self'; nodes['#bookingVehicle'].listeners.change(); assert.equal(nodes['#bookingService'].value,'self');
 }
 for(const match of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)){
  const target=match[1].split(/[?#]/)[0];if(!target||/^[a-z]+:/i.test(target))continue;
  assert(!target.endsWith('.html'), 'Expected clean URL: '+target);
  const local = target.startsWith('/') ? (target.slice(1)||'index')+'.html' : target;
  assert(fs.existsSync(local),`${page}: missing ${target}`);
 }
 assert.equal((html.match(/<h1\b/g)||[]).length,1,`${page}: exactly one main heading`);
 if(page==='index.html'){
  assert.equal(nodes['#featuredGrid'].innerHTML.match(/class="car-card"/g).length,3);
  const photos=html.match(/testimoni-\d{2}\.webp/g)||[];
  assert.equal(photos.length,4);
  assert.equal(new Set(photos).size,4);
  assert(photos.every(photo=>/^testimoni-0[1-8]\.webp$/.test(photo)));
 }
 if(page==='testimoni.html'){
  assert.equal(gallery.filter(card=>!card.hidden).length,8);
  nodes['#morePhotos'].listeners.click();
  assert.equal(gallery.filter(card=>!card.hidden).length,28);
  nodes['#morePhotos'].listeners.click();
  assert.equal(gallery.filter(card=>!card.hidden).length,8);
  const photos=html.match(/assets\/images\/testimonials\/testimoni-\d{2}\.webp/g)||[];
  assert.equal(photos.length,28);
  assert.equal(new Set(photos).size,photos.length);
  assert(!html.includes('placeholder.svg'));
 }
 assert(!html.includes('hero-art'), 'Removed hero decoration');
 assert(html.includes('css/style.css'));
 assert(!/castellotravel|6588564049|Paragon Hill/i.test(html));
 console.log(`PASS ${page}: links, IDs, ID/EN rendering${page==='booking.html'?', booking constraints and WhatsApp message':''}`);
}

// Validate the same static markup that search engines receive after packaging.
const path = require('node:path');
const packagePages = require('./seo.cjs');
const output = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'rw-seo-'));
try {
 const origin = 'https://rental.example';
 process.env.VERCEL_PROJECT_PRODUCTION_URL = 'rental.example';
 delete process.env.SITE_URL;
 packagePages('.', output);
 const read = file => fs.readFileSync(path.join(output,file),'utf8');
 const sitemap = read('sitemap.xml');
 assert(read('robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'));
 assert.equal(sitemap.match(/<loc>/g).length,pages.length);
 const titles = new Set(), descriptions = new Set();
 for (const file of pages) {
  const url = origin+'/'+(file==='index.html'?'':file.slice(0,-5));
  const html = read(file);
  assert(sitemap.includes('<loc>'+url+'</loc>'));
  assert(html.includes('<link rel="canonical" href="'+url+'">'));
  const [company,site,page] = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  assert.equal(company['@type'],'AutoRental');
  assert.equal(site.url,origin+'/');
  assert.equal(page.url,url);
  titles.add(page.name);
  descriptions.add(page.description);
  if(file==='index.html')assert(html.includes('name="google-site-verification"'));
  if(file==='faq.html'){
   assert.equal(page.mainEntity.length,html.match(/<details>/g).length);
   assert(page.mainEntity.every(q=>q.name && q.acceptedAnswer.text));
  }
 }
 assert.equal(titles.size,pages.length);
 assert.equal(descriptions.size,pages.length);
 process.env.SITE_URL='https://custom.example/';
 packagePages('.',output);
 assert(read('sitemap.xml').includes('<loc>https://custom.example/</loc>'));
 console.log('PASS SEO: metadata, sitemap, canonical URLs, business and FAQ schema');
} finally {
 fs.rmSync(output,{recursive:true,force:true});
}

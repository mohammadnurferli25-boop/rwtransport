const fs = require('node:fs');
const path = require('node:path');

function siteOrigin() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = process.env.SITE_URL || (host && `https://${host}`);
  if (!url && process.env.VERCEL) throw new Error('Set SITE_URL to the public website URL');
  return new URL(url || 'http://localhost:3000').origin;
}

function questions(html) {
  const entries = [...html.matchAll(/<details>(.*?)<\/details>/gs)];
  if (!entries.length) throw new Error('No FAQ entries found');
  return entries.map(([, entry]) => {
    const read = tag => entry.match(new RegExp(`<${tag}[^>]*>([^<]+)</${tag}>`))[1].replaceAll('&amp;', '&');
    return { '@type': 'Question', name: read('span'),
      acceptedAnswer: { '@type': 'Answer', text: read('p') } };
  });
}

module.exports = function packagePages(root, output) {
  const origin = siteOrigin();
  const home = origin + '/';
  const image = home + 'assets/images/hero-banner-rw.webp';
  const business = {
    '@type': 'AutoRental', '@id': home + '#business', name: 'RW Transport', url: home,
    image, logo: home + 'assets/images/logo-navbar-web-rw-travel.png',
    telephone: '+6287831700241', email: 'rwtransportbatam@gmail.com',
    sameAs: ['https://www.instagram.com/rwtransportbatam/'],
    address: {
      '@type': 'PostalAddress', streetAddress: 'Perum. Graha Nusa Permai (Cikitsu), Blok A10 No. 07, Batam Centre',
      addressLocality: 'Batam', addressRegion: 'Kepulauan Riau', addressCountry: 'ID'
    },
    areaServed: { '@type': 'City', name: 'Batam' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: 'Layanan transportasi di Batam',
      itemListElement: ['Sewa mobil lepas kunci', 'Sewa mobil dengan sopir', 'Antar-jemput bandara dan pelabuhan']
        .map(name => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, areaServed: 'Batam' } }))
    }
  };
  const website = { '@type': 'WebSite', '@id': home + '#website', name: business.name,
    url: home, publisher: { '@id': business['@id'] } };
  const types = { faq: 'FAQPage', tentang: 'AboutPage', kontak: 'ContactPage', armada: 'CollectionPage' };
  const urls = [];
  for (const file of fs.readdirSync(root).filter(file => file.endsWith('.html'))) {
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    const url = file === 'index.html' ? home : home + path.basename(file, '.html');
    urls.push(url);
    const title = html.match(/<title>(.*?)<\/title>/)[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)[1];
    const page = {
      '@type': types[path.basename(file, '.html')] || 'WebPage', '@id': url + '#page',
      url, name: title, description, inLanguage: 'id-ID', isPartOf: { '@id': website['@id'] },
      about: { '@id': business['@id'] }
    };
    if (file === 'faq.html') page.mainEntity = questions(html);
    const graph = { '@context': 'https://schema.org', '@graph': [business, website, page] };
    const metadata = `<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="RW Transport">
<meta property="og:locale" content="id_ID">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(graph).replaceAll('<', '\\u003c')}</script>`;
    fs.writeFileSync(path.join(output, file), html.replace('</head>', () => metadata + '\n</head>'));
  }
  fs.writeFileSync(path.join(output, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${home}sitemap.xml\n`);
  fs.writeFileSync(path.join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`);
};

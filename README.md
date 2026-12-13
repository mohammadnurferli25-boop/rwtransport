# RW Transport

Static rental catalogue built with HTML, CSS, and vanilla JavaScript. Open `index.html` or serve the repository with `python3 -m http.server 8000`.

## Pages

- `index.html`: home and service overview.
- `armada.html`: vehicle catalogue, category filters, and currency selector.
- `tentang.html`: company introduction and services.
- `kontak.html`: official phone, WhatsApp, address, and map link.
- `booking.html`: vehicle, service, date, and duration form that composes a WhatsApp message.
- `testimoni.html`: invitation to share feedback; no fabricated testimonials.
- `blog.html`: three short rental preparation guides.
- `faq.html`: booking, payment, down payment, and deposit FAQs.
- `privasi.html`: website storage, WhatsApp handoff, and service information.

Every page shares the same navigation, stylesheet, and JavaScript. Language and currency preferences persist across pages through local storage.

## Content

- 20 vehicles, filtered by City Car (1), MPV (9), SUV (5), VIP (2), and Minibus & Bus (3).
- Indonesian / English, with saved language and currency preferences.
- IDR base prices and estimated SGD / MYR conversions.
- Driver packages include driver, parking, fuel, and mineral water.
- Alphard, both Hiace models, and medium bus are driver-only. Only Hiace and bus are manual.

## Configuration

Edit `js/script.js`:

- `WHATSAPP_NUMBER`: official number `6287831700241` (0878 3170 0241). Contact links in the HTML must also be updated if this changes.
- `FLEET`: prices are IDR per day; `false` means unavailable and `null` means awaiting a quote. Alphard driver pricing is still pending.
- Seat rows describe typical model layouts, not verified individual units. Hiace and medium-bus layouts await confirmation.
- `EXCHANGE_RATES`: IDR per unit of foreign currency. Snapshot from 11 December 2026: SGD 14,223 and MYR 4,446, sourced from https://batam.co.id/expats/sgd-to-idr/. Update the rates, source, and both translated date notes together. These are indicative, not live rates.
- `COPY`: all interface translations.

The navbar and footer use the supplied logo in `assets/images/logo-rw-transport.png`; all pages use `assets/images/favicon.png` as their favicon. The site does not present unrelated stock photographs as actual fleet vehicles.

Fleet artwork is stored in `assets/images/fleet/` and explicitly matched to each vehicle in `FLEET`. Images retain their original aspect ratio with full-width, automatic-height rendering, without cropping.

## Revision content

Company profile, experience claims, address, and FAQ follow the supplied business copy. Testimonials remain empty until real customer feedback and publication permission are supplied. No example-company contact details, unconfirmed email address, or opening hours are published. The booking form opens WhatsApp; availability and payment are confirmed by the admin.

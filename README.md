# RW Transport

Static rental catalogue built with HTML, Tailwind CSS, and vanilla JavaScript. Open `index.html` or serve the repository with `python3 -m http.server 8000`.

## Pages

- `index.html`: home and service overview.
- `armada.html`: vehicle catalogue, category filters, and currency selector.
- `tentang.html`: company introduction and services.
- `kontak.html`: official phone, WhatsApp, address, and map link.
- `booking.html`: vehicle, service, date, and duration form that composes a WhatsApp message.
- `testimoni.html`: invitation to share feedback; no fabricated testimonials.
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

The navbar and footer use the supplied logo in `assets/images/logo-navbar-web-rw-travel.png`. All pages use `assets/images/pav-icon-rw.png` as their favicon. The site does not present unrelated stock photographs as actual fleet vehicles.

Fleet artwork is stored in `assets/images/fleet/` and explicitly matched to each vehicle in `FLEET`. Images retain their original aspect ratio with full-width, automatic-height rendering, without cropping.

## Revision content

Company profile, experience claims, address, and FAQ follow the supplied business copy. Testimonials remain empty until real customer feedback and publication permission are supplied. No example-company contact details, unconfirmed email address, or opening hours are published. The booking form opens WhatsApp; availability and payment are confirmed by the admin.

## Design and build

Install the locked dependencies with `npm ci`, then run `npm run build` to compile
`css/input.css` into the committed `css/style.css`. Use `npm run dev` to watch CSS,
HTML, and JavaScript changes. Deployment only requires the static files; there is
no CDN or Tailwind browser runtime. See the [Tailwind CLI documentation](https://tailwindcss.com/docs/installation/tailwind-cli).

- Inter variable font is served locally from `assets/fonts/`, with its OFL license.
- Typography uses a shared Tailwind scale: 12px labels, 14px secondary text and
  controls, 16px body, 20px card headings, 24–30px section headings, and 36–48px page
  titles. The home headline scales to 60px on larger screens.
- Controls use `rounded-control` (8px); panels use `rounded-panel` (12px).
- Inline SVG icons share a 24px viewBox, a 20px display size, and a 1.75px stroke.
  Translation text is separate from the SVG so language changes preserve icons.
- The navigation switches to a keyboard-accessible menu below 1100px; content
  grids adapt to narrow screens, and reduced-motion preferences are respected.
- The home hero contains copy and actions only; the decorative RW card is removed.
- Booking includes an optional pickup location in the WhatsApp message, without
  persisting form data or sending a message automatically.

Run `npm run check` for syntax and lightweight DOM-stub checks covering all eight
pages, translation keys, local asset/link paths, fleet filtering and currency,
and WhatsApp booking composition/service restrictions. These checks do not replace
visual browser testing.

## Contact booking and testimonial gallery

`kontak.html` now includes the same WhatsApp booking form and validation as
`booking.html`. Both use the shared handler in `js/script.js`.

The testimonial gallery contains **10 empty image slots** in `testimoni.html`.
To add a photo:

1. Place it in `assets/images/testimonials/`, e.g. `testimoni-01.jpg`.
2. Find the corresponding `<!-- SLOT 01 -->` comment in `testimoni.html`.
3. Replace that image's `src="assets/images/testimonials/placeholder.svg"` with
   `src="assets/images/testimonials/testimoni-01.jpg"` and add a descriptive `alt`.
4. Replace its “Foto segera hadir” caption and remove `data-i18n="gallerySoon"`
   from that caption so language switching does not overwrite your custom text.

Repeat for slots 02–10. The gallery uses a 3:4 frame with `object-fit: contain`,
so customer screenshots remain fully visible. The supplied SVG is a neutral empty
placeholder, not a customer photo. Contact panels and gallery frames use the shared
`glass-panel` style with blur, translucent backgrounds, and an opaque fallback.

## Shared glass surfaces and scrolling

All content card families (fleet, company information, service/step cards,
FAQ, booking, and gallery) use the shared glass rules in `css/input.css`. These
provide translucent backgrounds, subtle borders and shadows, and backdrop blur;
text remains opaque. Browsers without backdrop-filter receive an opaque fallback.
Shared typography controls heading scale, paragraph line height, form text, and
price alignment. About-page text is left-aligned outside cards; card text remains centered. Fleet buttons stay bottom-aligned.

Native smooth scrolling applies to same-page anchors and the scrollable mobile
menu. It does not intercept wheel/touch input or animate page navigation. All smooth
scrolling and transitions are disabled for `prefers-reduced-motion: reduce`.

## Fleet card icons

Fleet cards use the official [Heroicons](https://heroicons.com/) v2.2.0 outline SVGs
from Tailwind Labs, vendored under `assets/icons/heroicons/` with their MIT license.
The SVG paths are inlined in `FLEET_ICONS` in `js/script.js` so cards work without a
CDN. Icons cover seat rows, transmission, self-drive, driver service, fuel, parking,
mineral water, and the booking action. Every icon is accompanied by a text label;
package benefits are explicitly grouped under “Driver package includes”. The water
symbol uses Heroicons’ `beaker` vessel icon. Existing prices and service availability
are unchanged.

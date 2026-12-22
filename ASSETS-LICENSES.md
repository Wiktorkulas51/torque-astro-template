# Torque, asset licenses

Every image, font and icon shipped with Torque is listed below with its source and licence. The site loads all assets from its own files: no image, font or icon is requested from an external host.

Torque Garage (Torque Serwis in Polish), its address, phone number, prices, repairs, ratings and driver reviews are fictional. Replace the copy, photos, prices and reviews with the real business details before publishing a client site.

## Photos (AI generated)

Generated for this template with the OpenAI image model by WebScale. The workshop, cars and people are fictional; no photo shows a real customer, employee or repair. Converted to WebP at quality 85 with metadata removed. The template author holds the rights to these files and grants everyone who uses this template the right to use them on websites built with Torque.

Location: `public/images/demo/` (file names are paths, not visible text).

| File | Size | Content | Used in |
| --- | --- | --- | --- |
| `hero-mechanic.webp` | 1122 × 1402 | mechanic inspecting a car on a lift with a torch | home hero, Open Graph images |
| `bay-lift.webp` | 1448 × 1086 | two-post lift with a car raised | workshop gallery, brakes page, services page |
| `bay-diagnostics.webp` | 1448 × 1086 | diagnostic monitor and tablet connected to a car | workshop gallery, diagnostics page, contact page, footer |
| `bay-tyres.webp` | 1448 × 1086 | tyre shelves and a wheel balancer | workshop gallery, servicing page |
| `bay-parts.webp` | 1448 × 1086 | brake pads, discs and a timing belt on a workbench, parts shelves behind | workshop gallery, repairs page |
| `service-diagnostics.webp` | 1536 × 1024 | mechanic reading a diagnostic tablet in the driver's seat | diagnostics page, repairs page |
| `service-brakes.webp` | 1536 × 1024 | mechanic fitting a brake caliper over a disc | brakes page, repairs page |
| `service-timing.webp` | 1536 × 1024 | mechanic working on the timing belt in an engine bay | brakes and mechanics page, repairs page |
| `service-aircon.webp` | 1536 × 1024 | air conditioning service station connected to a car | servicing page, repairs page |
| `service-oil.webp` | 1536 × 1024 | oil drain under a car on a lift | servicing page |
| `reviews-customer.webp` | 1536 × 1024 | two mechanics explaining the engine to a customer beside her car | home reviews section |
| `team.webp` | 1536 × 1024 | the workshop team next to a car | about page hero |
| `avatars/review-01.webp` to `review-06.webp` | 160 × 160 | portraits of six drivers, cropped to a circle | home reviews |

AI images can contain small inaccuracies, for example in tools, badges or engine parts. Check them before you use them for a real workshop.

## Open Graph images

Composed by WebScale from `hero-mechanic.webp`, with the Torque mark, a vertical outlined TORQUE wordmark and the headline set in Oswald, on the brand graphite with a red strip. 1200 × 630.

| File | Headline | Used in |
| --- | --- | --- |
| `public/images/og/torque-en.jpg` | "The price before the repair" | English pages (`src/data/en/global/seo.json`) |
| `public/og-image.png` | "Cena przed naprawą" | Polish pages (`src/data/pl/global/seo.json`) |

## Brand

`public/logo.svg`, `public/favicon.svg`, `public/favicon.ico`, `public/favicon-32x32.png` and `public/apple-touch-icon.png` are the fictional Torque nut mark drawn for this template; the same mark is inlined in `src/components/torque/Wordmark.astro`. Replace them with the client's own brand.

## Placeholders

`public/assets/placeholders/` holds neutral SVG and video placeholders from the base starter. They are original files with no third-party content.

## Fonts

Self-hosted through Fontsource packages, no requests to Google Fonts. Both include latin-ext, so Polish characters render correctly.

| Font | Package | Licence |
| --- | --- | --- |
| Oswald (headings, wordmark, prices) | `@fontsource-variable/oswald` | SIL Open Font License 1.1 |
| Instrument Sans (body, navigation, forms) | `@fontsource-variable/instrument-sans` | SIL Open Font License 1.1 |

## Icons

The icons in `src/components/torque/TorqueIcon.astro`, the measuring ticks and the perforated repair order edge are drawn in SVG and CSS for this template. Base starter components use `@tabler/icons`, under the MIT License.

## Car makes

The brands list shows car makes as plain text in the template font. No manufacturer logos are included. Use make names only to describe the cars the workshop services.

## Before publishing a client site

- [ ] Hero, workshop, service and team photos replaced with the client's own photos, or checked.
- [ ] Prices, times, opening hours and address checked.
- [ ] Driver reviews, rating and avatars replaced with genuine ones, with consent.
- [ ] Open Graph images checked.
- [ ] Favicon and logo replaced with the client's brand.
- [ ] No private client asset left in the project.

## UI components

The components in `src/components/starwind/` come from [Starwind UI](https://starwind.dev/) and are covered by the MIT License. Its copyright and license text is in `src/components/starwind/LICENSE`.

## README screenshot

`docs/screenshot.webp` is a screenshot of this template. It shows the assets listed above.

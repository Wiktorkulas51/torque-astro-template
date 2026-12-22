# Torque, free Astro template

**Industry:** Car repair workshop

Torque is a website template for car repair workshops and mechanics, with a dark hero where a vertical outlined TORQUE wordmark runs beside a mechanic at work, a price list with times and starting prices, a repair order builder where visitors tick jobs and watch a printed order card add up an estimated total, a workshop gallery, a red band with four promises, a list of car makes, driver reviews with a rating, questions before the visit and a contact section with opening hours. Graphite, light grey and a single workshop red with Oswald headings give the website a direct, honest character.

[![Torque homepage](docs/screenshot.webp)](https://webscale.pl/preview/torque/)

- **Live preview:** https://webscale.pl/preview/torque/
- **Template page:** https://webscale.pl/en/astro-templates/torque/

Built with Astro, Tailwind CSS v4 and TypeScript. English is served at `/` and Polish at `/pl/`.

## What is included

- Hero with a vertical outlined wordmark, a mechanic photo in an offset frame and a rating
- Price list of eight jobs with the usual time and starting price
- Repair order builder: tick jobs and a printed order card shows each line and an estimated total
- Workshop gallery with four bays
- Red band with four promises: price before repair, parts you can see, 12 month warranty, fault photos
- Car makes the workshop services, as plain text
- Driver reviews with car model, date and average rating
- Questions before the visit with FAQPage structured data
- Three service pages with a scope, time and price table and their own FAQ
- Recent repairs page with problem, diagnosis, cost and time
- Booking form with a service choice, Polish and English versions
- Desktop, tablet and mobile layouts

## Run it in 3 steps

You need Node.js 22.12 or newer.

1. Download the ZIP from the **Code** menu, or clone the repository, and open the folder in a terminal.
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the local server and open the address shown in the terminal:

   ```bash
   npm run dev
   ```

`npm run build` writes the finished website to `dist/`. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting.

## Where to change the content

| What | Where |
| --- | --- |
| Company name, address, phone, e-mail | `src/data/<locale>/global/company.json` |
| Page titles and descriptions | `src/data/<locale>/global/seo.json` |
| Menu and footer | `src/data/<locale>/navigation/` |
| Homepage sections | `src/data/<locale>/sections/` |
| Subpages | `src/data/<locale>/pages/` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/`, start with `themes.css` and `tailwind-theme.css` |
| Website address and languages | `site.config.mjs` |

`<locale>` is `en` or `pl`. More details are in [CUSTOMIZATION.md](CUSTOMIZATION.md) and [CONTENT-GUIDE.md](CONTENT-GUIDE.md). If you work with an AI coding tool, start with [AI-QUICKSTART.md](AI-QUICKSTART.md).

The contact form does not send messages until you set `endpoint` in `src/data/<locale>/global/form-messages.json`.

## Replace before publishing

Everything in this template is fictional and must be replaced or verified before publication:

- Company name, address, phone number, e-mail address and social media links.
- Reviews, numbers, prices, team names and qualifications.
- Photographs. They are AI generated and show fictional people and places.
- Privacy policy, terms and cookie policy. Have a lawyer prepare or review them.
- Social media links point to general Instagram and LinkedIn pages. Replace them with the company profiles.

## Checks

```bash
npm run ai:check
npm run build
```

## License

Torque is free for personal and commercial websites, including websites for your clients. You may not sell the template itself. See [LICENSE.md](LICENSE.md) for the full terms and [ASSETS-LICENSES.md](ASSETS-LICENSES.md) for images, fonts and icons.

The footer contains a link to [WebScale](https://webscale.pl/). We would appreciate it if you kept it, but you may remove it.

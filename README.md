# Ironside Barber Co. — Website

A polished, single-page marketing site for **Ironside Barber Co.**, a (fictional)
Denver barbershop in the RiNo / Five Points neighborhood.

> **This is a fictional demo / portfolio piece** built by
> **[Ciera Grace Consulting](https://cieragraceconsulting.com)** to showcase the
> studio's small-business web design work. The brand, barbers, reviews, phone
> number, and address are all invented. The site is **not** branded as the studio —
> it carries its own barbershop identity, with a small "Site by Ciera Grace
> Consulting" credit in the footer.

## Stack

- **[Astro](https://astro.build)** (static output, TypeScript)
- **[Tailwind CSS v4](https://tailwindcss.com)** (via the `@tailwindcss/vite` plugin;
  the design system lives in `src/styles/global.css` under `@theme`)
- **Google Fonts:** Oswald (condensed display) + Inter (body)
- No backend, no client framework — small vanilla-JS snippets power the mobile menu
  and the booking form's client-side confirmation.

## Run it

```bash
npm install      # install dependencies
npm run dev      # local dev server → http://localhost:4321
npm run build    # production build → ./dist
npm run preview  # preview the built site
```

## Project structure

```
src/
├── data/site.ts            # ALL content: brand, services, barbers, reviews, hours
├── styles/global.css       # design system: palette, fonts, eyebrow/grain/motion
├── layouts/Layout.astro    # <head>, SEO, Open Graph, fonts, JSON-LD
├── components/
│   ├── Nav.astro           # sticky nav + mobile hamburger
│   ├── Hero.astro          # full-bleed hero
│   ├── SectionHeading.astro# shared eyebrow + heading
│   ├── Services.astro      # services & pricing
│   ├── Barbers.astro       # the barbers
│   ├── Gallery.astro       # responsive image grid
│   ├── Reviews.astro       # testimonials
│   ├── Visit.astro         # hours, location, Google Map embed
│   ├── BookingForm.astro   # #book — accessible booking form + JS confirmation
│   ├── BookingCTA.astro    # oxblood booking band
│   └── Footer.astro        # wordmark, hours, socials, CGC credit
└── pages/index.astro       # assembles the single-page scroll
```

## Editing content

Almost everything is data-driven — edit **`src/data/site.ts`** to change:

- Brand details (name, tagline, address, phone, email, social handles)
- The services menu and prices
- Barbers (name / specialty / blurb / photo URL)
- Gallery images
- Reviews and hours

All booking buttons (nav, hero, services, and the CTA band) point at `#book`
via `bookingUrl` in `src/data/site.ts` and smooth-scroll to the **booking form**
(`src/components/BookingForm.astro`). The form's service and barber dropdowns are
generated from the `services` and `barbers` arrays in `site.ts`, so editing those
updates the form automatically.

If you'd rather hand booking off to an external provider (Square Appointments,
Booksy, etc.), set `bookingUrl` to the provider URL and remove `<BookingForm />`
from `src/pages/index.astro`.

## How the booking form submits

Out of the box the form has **no backend**. On submit, a small inline script
(`preventDefault`) runs native field validation, then hides the form and shows an
on-brand "Request received" confirmation in its place. Nothing is sent anywhere —
it's a self-contained demo that respects `prefers-reduced-motion`.

### Wiring real submissions (Web3Forms)

[Web3Forms](https://web3forms.com) emails form submissions with no server. To turn
it on:

1. Get a free **access key** at <https://web3forms.com> (enter the shop's inbox;
   they email you a key).
2. In `src/components/BookingForm.astro`, replace the placeholder access key:

   ```html
   <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY" />
   ```

   with your real key. The `<form>` already targets Web3Forms
   (`action="https://api.web3forms.com/submit"`, `method="POST"`) and includes a
   `subject`, `from_name`, and a hidden `botcheck` honeypot.
3. Let the browser POST natively: in the form's inline `<script>`, remove the
   `e.preventDefault()` line (and the manual `checkValidity()` block) so the form
   submits to Web3Forms. Set `action="..."?redirect` or add a hidden
   `<input name="redirect" value="https://.../thanks">` if you want a thank-you page,
   or keep the JS and POST via `fetch()` to retain the inline confirmation — see the
   Web3Forms "AJAX" docs.

> **Do not commit a real access key to a public repo** if the form is high-traffic;
> Web3Forms keys are domain-restrictable in their dashboard.

## Swapping in real images

The hero, barber portraits, and gallery use stable **Unsplash CDN** URLs as
finished-looking placeholders. To use the shop's own photography:

1. Drop image files into `public/images/` (e.g. `public/images/hero.jpg`).
2. In `src/data/site.ts`, replace the `img` / `src` Unsplash URLs with
   `/images/your-file.jpg`. (The hero image URL lives at the top of
   `src/components/Hero.astro`; the Open Graph image is at the top of
   `src/layouts/Layout.astro`.)

Recommended sizes: hero ~1600px wide, barber portraits 3:4 (~600×800),
gallery ~800px square.

## Accessibility & SEO

- Semantic landmarks (`header` / `main` / `footer` / `section` / `address`),
  skip-to-content link, visible focus states, alt text on every image.
- Mostly-dark palette tuned for AA contrast (cream `#F4EFE7` on ink `#14110F`).
- `<title>`, meta description, Open Graph + Twitter cards, and `HairSalon`
  JSON-LD structured data in the layout.
- Respects `prefers-reduced-motion` (scroll-reveal animation is disabled when set).

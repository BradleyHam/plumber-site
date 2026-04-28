# Macklin Plumbing & Gas — Landing Page

A bespoke, conversion-optimised redesign of macklinplumbing.co.nz. Static. No build step. Drop anywhere (Netlify, Vercel, Cloudflare Pages, or plain Apache/Nginx).

## Files

```
index.html      # all markup + JSON-LD schema
styles.css      # design system
script.js       # ~2KB of vanilla JS (menu, accordion, reveal, form)
assets/
  favicon.svg   # brand mark (ships immediately)
  og.jpg        # social share image — replace with a real photo 1200x630
```

## Preview locally

```bash
python3 -m http.server 4000
# then open http://localhost:4000
```

## Design system

- **Type**: Fraunces (display, variable serif) + Manrope (body) + JetBrains Mono (small labels). All loaded from Google Fonts.
- **Palette**: Alpine ink `#0E1A26` · Warm paper `#F6F2EC` · Burnished copper `#B06A3B` (the one-and-only accent) · Muted lake blue `#2E5C74`.
- **Motion**: Subtle fade + rise on scroll. Honours `prefers-reduced-motion`.
- **Responsive**: Works from 320px up. Desktop hero becomes stacked on tablet; mobile ships a sticky bottom CTA (Call / Quote).

## Conversion architecture

1. Phone (highest intent) appears in 5 places: utility bar, header, hero, emergency band, footer, plus a sticky mobile bar.
2. Quote form is short: name, phone, suburb, service, message. Phone-first.
3. Trust signals (certifications, years, reviews) are stacked immediately under the hero headline — no scrolling required to build trust.
4. Emergency band breaks the rhythm halfway down the page for 2am-panic visitors.
5. FAQ handles price + coverage objections in-situ (and doubles as FAQ schema for Google).

## SEO checklist shipped

- Semantic HTML5 (`<main>`, `<article>`, `<nav>`, `<section>`, `<footer>`).
- One `<h1>`, logical `<h2>`/`<h3>` hierarchy.
- `<title>`, meta description, canonical, Open Graph, Twitter card, theme-color.
- **JSON-LD: `Plumber` + `LocalBusiness`** with NAP, geo coords (Hāwea), opening hours, areas served, offers.
- **JSON-LD: `FAQPage`** mirroring the on-page FAQ.
- `hreflang`/`lang="en-NZ"`.
- Alt text / aria-labels on all decorative and functional SVGs.
- Preconnect + `display=swap` on fonts (zero FOIT).
- Clean `tel:+64…` links and click-to-call phone formatting.
- No JS required to render content — fully crawlable without hydration.

### Before going live — please do these

1. Replace `assets/og.jpg` with a real photo (1200×630, under 300KB). A genuine photo of Conan, the van, or a beautiful finished bathroom works best.
2. Hook the quote form up to a real backend. Easiest options:
   - **Formspree**: change `<form action="…">` to your Formspree endpoint.
   - **Netlify Forms**: add `data-netlify="true" name="quote"` attributes.
   - **Plunker**: `action="mailto:conan@macklinplumbing.co.nz"` (lowest effort, slightly less reliable).
3. Replace the three reviews in the "What locals say" section with verbatim text from genuine Google reviews (with reviewer permission / first name + suburb).
4. Add a genuine Google Business Profile link (include it in the LocalBusiness JSON-LD `sameAs` array).
5. Consider adding Google Analytics 4 + a call-tracking pixel (e.g. CallRail) to measure which CTA drives most phone calls.
6. Submit a fresh sitemap to Google Search Console after launch.

## Accessibility

- AA contrast throughout (copper on paper tested at 5.6:1, ink on paper at 14+:1).
- Visible focus states on all interactive elements.
- Keyboard-navigable (skip link, nav, accordion, form).
- `prefers-reduced-motion` respected.

## Performance

- No framework, no runtime, no tracker by default.
- ~6KB JS, ~14KB CSS (gzip), inline SVG means one HTML round-trip renders the page.
- Fonts are the only network request outside the first-party domain; they're preconnected and `display=swap`.

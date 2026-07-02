# Ember & Ash — Eatery Website

React + TypeScript + Vite website for a lounge / restaurant / fast food /
kiddies-corner eatery. Orders are placed by tapping "Send order" on any
dish, which opens WhatsApp with the order pre-filled.

## Quick start

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## First things to edit

1. **`src/data/site.ts`** — set the real WhatsApp number (`WHATSAPP_NUMBER`),
   address, phone, email, opening hours, social links, and the owner's
   name/quote.
2. **`src/data/dishes.ts`** — edit/add/remove menu items per category
   (`restaurant`, `lounge`, `fastfood`, `kiddies`).
3. **`src/data/gallery.ts`** — edit the gallery image list.
4. **Images** — see `IMAGE_PROMPTS.md` for ready-to-use Gemini prompts for
   every image the site needs, and drop the generated files into the
   matching folders under `src/assets/images/`.

## Project structure

```
src/
  components/       Navbar, Footer, DishCard (order ticket), WhatsAppFloat
  pages/            Home, About, Dishes, Gallery, Contact, NotFound
  data/             site.ts (config), dishes.ts, gallery.ts
  hooks/            useReveal.ts (scroll-in animation)
  styles/           tokens.css (design tokens), global.css (base + utilities)
  types/            shared TypeScript types
  assets/images/    home/, about/, dishes/, gallery/  -- drop generated images here
```

## Design system

- Primary (Ember): #E85D1F -- CTAs, accents, prices
- Charcoal (Ash-black): #221F1D -- dark sections, headings, text
- Ash neutrals: #8A8078 / #EFE9E2 -- secondary text, alternate section backgrounds
- Base: #FBF7F1 (cream) / #FFFDFB (white cards)
- Display font: Fraunces (headings)
- Body font: Work Sans
- Utility/mono font: JetBrains Mono (labels, prices, eyebrows)

All tokens live in `src/styles/tokens.css` -- change a value there and it
updates across the whole site.

## How WhatsApp ordering works

`src/data/site.ts` exports `buildWhatsAppOrderLink(dishName, price)`, which
builds a `wa.me` link with a pre-filled message containing the dish name,
price, and blank fields for the customer's address and name. Every
`DishCard` uses this to build its "Send order" button -- no backend needed.

## Next steps as you customize

- Swap in real photos (see `IMAGE_PROMPTS.md`)
- Update `src/data/site.ts` with the real WhatsApp number -- this is the most
  important edit, since it's what makes ordering actually work
- Replace the embedded Google Map query in `src/pages/Contact.tsx` with the
  real address
- Deploy: this is a standard Vite app, so it deploys as-is to Vercel,
  Netlify, or GitHub Pages (`npm run build` then deploy the `dist/` folder)

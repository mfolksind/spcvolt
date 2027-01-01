# spcvolt.com: the SPC website

Next.js (App Router, TypeScript) site for SPC (Shivpriya Cables): earthing and
lightning protection, wires and cables, and FMEG.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev`: start the development server
- `npm run build`: create a production build
- `npm run start`: serve the production build
- `npm run lint`: run ESLint

## Where things live

- `lib/site.ts`: contact details, offices, highlights, navigation, and
  `heldPages` (pages kept off the live site until their content is ready)
- `lib/products.ts`: every product, its specs, image, price band and datasheet
- `lib/segments.ts`: solution pages (utility solar, C&I solar, buildings, ...)
- `app/`: one folder per page
- `components/`: header, footer, product cards, calculator, quote form
- `public/images`: product and site photos, taken from the SPC catalogues
- `PLACEHOLDERS.md`: what SPC still needs to supply before launch

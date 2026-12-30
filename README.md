# Vateshwar Dham Website

Bilingual Next.js App Router website for Vateshwar Dham Mandir, Pipariya, Jabalpur.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000/hi` for Hindi or `http://localhost:3000/en` for English.

## Production

```bash
npm run lint
npm run build
npm start
```

## Content editing

- Hindi and English homepage copy is in `src/content/site.ts`.
- Navigation is locale-aware and defined in the same content module.
- Cricket Cup season placeholders are in `src/app/[locale]/cricket-cup/page.tsx`.
- Detail routes remain one route per feature; there are no individual Cricket Cup season routes.

## Images

Development placeholders are in `public/images/placeholders/`. Replace a placeholder with an approved real image using the same filename and format. No real temple photos or synthetic deity images are included.

Key stable filenames include:

- `hero-hanuman-lala-desktop.svg`, `hero-hanuman-lala-mobile.svg`
- `about-hanuman-lala.svg`
- `seva-tuesday-prayer.svg`, `seva-akhand-ramayan.svg`, `seva-puja-archana.svg`
- `volunteer-01.svg`, `volunteer-02.svg`, `volunteer-group-wide.svg`
- `festival-mahashivratri.svg`, `festival-hanuman-janmotsav.svg`, `festival-janmashtami.svg`, `festival-navvarsh.svg`
- `cricket-cup-feature.svg`, `cricket-cup-group.svg`
- `vriksharopan-feature.svg`, `vriksharopan-planting-01.svg`, `vriksharopan-planting-02.svg`, `vriksharopan-planting-03.svg`
- `location-destination-board.svg`, `location-map-placeholder.svg`
- `news-thumb-01.svg` through `news-thumb-04.svg`

## Google Maps

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` only after the temple supplies a verified address or place URL. The map should remain a placeholder until then. For an API-key embed, restrict the browser key to the production referrers and required API.

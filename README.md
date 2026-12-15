# Iyarkai Arisi

A responsive bilingual (English/Tamil) website built with React 18 and Vite.

## Pages
- `/` — Home
- `/about` — About
- `/products` — Product catalogue
- `/products/:slug` — Product details
- `/process` — Our process
- `/contact` — Contact and enquiry

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Vercel deployment
This project is configured for Vercel static hosting. Use:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

`vercel.json` rewrites client-side routes to `index.html`.

## Before launch
Update `src/config/site.js` with the verified business WhatsApp number, phone, email, address and social links. Replace sample photography and verify product details, pack sizes and all business claims before publishing.

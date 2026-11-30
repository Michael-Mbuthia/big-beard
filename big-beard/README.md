# Big Beard React Landing Page

A responsive landing page built with React, JavaScript and Vite.

## Requirements
- Node.js 18+ (recommended)

## Run locally

```bash
npm install
npm run dev
```

Vite will print a local development URL (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## WhatsApp ordering

The WhatsApp number is configured in `src/App.jsx`:

```js
const WHATSAPP_NUMBER = "254185208408";
```

All order and enquiry buttons use `https://wa.me/` with pre-filled messages.

## Product information
- Beard Care Oil — 1,600 / 50 ml
- Conditioning Butter — 30 g; price shown as “Ask for price”

## Images
The cropped original Big Beard logo (`brand-logo.png`), beard oil and conditioning butter images are in `public/images/`.


## Customer testimonials
The ten supplied testimonial graphics are in `public/images/testimonials/` and appear in an automatically moving right-to-left carousel. Hovering pauses the movement; reduced-motion preferences are respected.

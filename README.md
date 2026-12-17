# Surajit Dey — Personal Identity Website

Minimalist, high-contrast, mixed-typography personal identity website for **Surajit Dey** (Class XII, WBCHSE). Built with React and Vite, self-hosted fonts via `@fontsource`, smooth GPU-composited transitions, a **Paper / Ink** theme switch, and ready-to-deploy **Vercel** configuration.

A clean, standalone archive of this project is also packaged at `surajit-dey-portfolio.zip` (unzip it to get the `surajit-dey-portfolio/` folder without `node_modules` or `dist`).

---

## Add Your Portrait Photo

The hero includes a dedicated `3:4` portrait frame (`FIG. 01`). You can click or drag-and-drop a photo directly onto the frame to preview it locally in the browser.

To make your photo permanent for deployment:

1. Place your image inside `src/assets/`.
2. Name it one of:
   - `portrait.jpg`
   - `portrait.jpeg`
   - `portrait.png`
   - `portrait.webp`
3. Recommended ratio: `3:4` vertical portrait (at least `900 × 1200 px`).

Vite picks it up automatically with zero code edits.

*(Alternatively, drop `portrait.jpg` into `public/` and set `portrait.fallbackUrl` to `'/portrait.jpg'` inside `src/data/profile.js`.)*

---

## Customize Details & Links

All text, bio copy, domains, and social handles live in one file:

```text
src/data/profile.js
```

> **WhatsApp note:** `@jitxcode` is configured with click-to-copy by default. If you want a direct WhatsApp chat link later, replace `href: null` in `src/data/profile.js` with `'https://wa.me/91XXXXXXXXXX'`.

---

## Run Locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Deploy to Vercel

This project includes `vercel.json` preconfigured for Vite (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, clean URLs, and caching headers).

**Option 1 — GitHub + Vercel Dashboard**
1. Push the project (or unzip `surajit-dey-portfolio.zip` into a new repository).
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default detected Vite settings and click **Deploy**.

**Option 2 — Vercel CLI**
```bash
npm i -g vercel
vercel
```

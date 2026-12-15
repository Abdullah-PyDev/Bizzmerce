# Bizzmerce

A landing page for an all-in-one e-commerce SaaS idea aimed at sellers in Pakistan, with an interactive dashboard preview and English/Urdu support.

**[Live demo](https://bizzmerce.vercel.app)**

> **Project status:** this is a front-end prototype. There is no backend yet, the signup form does not save any data, and the dashboard is a preview.

## Features

- Landing page with features, pricing and resources sections
- Interactive dashboard preview with charts
- English and Urdu, with right-to-left layout for Urdu (some dashboard text is still in English)
- Responsive navigation with a mobile menu
- Animations

## Built with

React 19, TypeScript, Vite, Tailwind CSS 4, Motion, Recharts and Lucide icons.

## Run locally

You need Node.js 20 or newer. No API key is required.

```bash
git clone https://github.com/Abdullah-PyDev/Bizzmerce.git
cd Bizzmerce
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run build` | Creates a production build |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Type-checks the code |

## Future updates

These are planned and not built yet.

**Next**
- [ ] Save signups from the form
- [ ] Finish the Urdu translation of the dashboard
- [ ] Replace placeholder images and links
- [ ] Split the large components into smaller files

**Later**
- [ ] User signup and login
- [ ] Product and inventory management
- [ ] Order tracking
- [ ] Sales analytics from real store data
- [ ] Local payment methods
- [ ] WhatsApp and Facebook selling

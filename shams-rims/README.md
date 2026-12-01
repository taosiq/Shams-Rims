# Shams Mobile Wheel Repair — website

Front-end-only React site (Create React App + React Router) for Shams Mobile Wheel Repair / Shams Auto Rims, Temple Hills, MD.

## Run & build

```bash
npm install
npm start        # dev server at http://localhost:3000
npm test         # tests
npm run build    # production build in /build
```

## Editing content

Almost everything lives in **`src/data/site.js`**:

- `business`: name, phone, email, address, hours (the "Open now" badge uses these)
- `socials`: paste profile URLs; icons with an empty URL stay hidden
- `services`, `processSteps`, `gallery`, `faqs`
- `reviews`: paste real customer reviews; the section is hidden while the list is empty
- `business.formEndpoint`: optional. Paste a [Formspree](https://formspree.io) endpoint to have the contact form deliver straight to the inbox. Left empty, the form opens the visitor's email app with the message filled in.

Photos are in `src/assets/images/`.

## Project layout

```
src/
  data/site.js        content & business details
  components/         Header, Footer, Gallery, Lightbox, Reveal, WheelGraphic, ...
  pages/              Home, Services, About, Contact, NotFound
  styles/             base (tokens, buttons, animations), layout, components, pages
  utils/              hooks (scroll reveal, open-status) and opening-hours helpers
```

## Deploying

The site uses client-side routing, so the host must serve `index.html` for every path:

- **Netlify**: handled by `public/_redirects`
- **Vercel**: handled by `vercel.json`
- Other hosts: add an equivalent "rewrite all routes to /index.html" rule

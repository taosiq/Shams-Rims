# Shams Mobile Wheel Repair: Business Website

A responsive marketing website for Shams Mobile Wheel Repair (Shams Auto Rims), a rim and caliper repair, refinishing and custom painting business in Temple Hills, Maryland. Built as freelance work for the client.

**Live site:** [shams-mobile-wheel-repair.vercel.app](https://shams-mobile-wheel-repair.vercel.app)

## Features

- Four pages (Home, Services, About, Contact) plus a custom 404 page, with client-side routing
- Filterable before-and-after photo gallery with a lightbox
- "Open now" badge calculated from the business hours in the shop's own time zone
- Contact form with validation that pre-selects the service from the link the visitor clicked
- Mobile call and text bar, embedded map and directions link
- Accessibility basics: skip-to-content link, labelled controls, keyboard-friendly lightbox
- All business details and page content kept in one file, [`src/data/site.js`](shams-rims/src/data/site.js), so the client's details can be changed without touching components
- Tests with React Testing Library for routing, the gallery filter and form validation

## Tech stack

React 19, React Router 7, Create React App, plain CSS, React Testing Library, deployed on Vercel.

## Running locally

The app lives in the [`shams-rims/`](shams-rims) folder:

```bash
cd shams-rims
npm install
npm start       # http://localhost:3000
npm test
npm run build
```

See [`shams-rims/README.md`](shams-rims/README.md) for how to edit content and deploy.

# Sahil Sharma — UX/UI Designer

> Designing thoughtful digital experiences with clear interfaces, purposeful interaction, and a sharp eye for detail.

## View the portfolio

[**Open Sahil’s portfolio →**](https://sahil-portfolio-sigma-flame.vercel.app)

This repository contains Sahil Sharma’s personal UX/UI portfolio, built with React and TypeScript. It keeps the original visual design and project interactions while moving the page structure into JSX components.

## Stack

- React 19 with TypeScript and TSX
- Vite for local development and production builds
- Custom CSS and WebGL effects
- Vercel for hosting

## Run locally

Requires Node.js 24.

```bash
npm install
npm run dev
```

Vite prints the local address after the server starts.

Create a production build with:

```bash
npm run build
npm run preview
```

## Project structure

- `index.html` — Vite document shell
- `src/main.tsx` — React entry point
- `src/App.tsx` — typed app component and interaction setup
- `src/PortfolioContent.tsx` — portfolio page content in JSX
- `src/portfolio.css` — portfolio styles
- `src/portfolio-runtime.js` — existing carousel, WebGL, dialog, and interaction behavior
- `vercel.json` — production build and response header configuration

## Branch workflow

- `main` is the production branch connected to the live Vercel deployment.
- `dev` is the integration branch for portfolio updates.
- Make changes on `dev`, verify the Vite production build and Vercel preview, then merge a pull request into `main`.

## Deployment

The project is connected to Vercel and builds the Vite output in `dist/`.

- [Open the live portfolio](https://sahil-portfolio-sigma-flame.vercel.app)
- [View the Vercel project](https://vercel.com/sahilsharma80598-gmailcoms-projects/sahil-portfolio)

## Contact

For collaboration or project enquiries, visit the portfolio and use the contact option there.

---

© 2026 Sahil Sharma

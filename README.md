# Sahil Sharma — UX/UI Designer Portfolio

> A modern, ultra-minimal UX/UI design portfolio featuring WebGL interactive canvas graphics, custom typography, dark aesthetic themes, and fast performance without external runtime dependencies.

---

## 📁 Repository Structure

```
Sahil portfolio upadates/
├── index.html                    # Main production entry point (HTML5 + Embedded CSS + WebGL)
├── Sahil-Portfolio-Preview.html  # Full static portfolio build file
├── vercel.json                   # Vercel deployment route & security header configurations
├── package.json                  # Project metadata & npm local development scripts
├── DESIGN.md                     # Design system documentation & typography specs
├── .gitignore                    # Git file exclusions
└── README.md                     # Project documentation
```

---

## ⚡ Quick Start (Local Development)

Because all fonts, images, and WebGL shaders are embedded directly into the project without external CDN dependencies, you can open and run the portfolio locally in two easy ways:

### Option 1: Direct File Preview
Simply double-click `index.html` or drag it into any modern web browser (Chrome, Safari, Firefox, Edge).

### Option 2: Local Web Server
Run using `npx` or `npm`:
```bash
npm start
```
This will start a local server at `http://localhost:3000`.

---

## 🚀 One-Click Deployment Guide

This repository is pre-configured and ready to be deployed instantly on any static web host.

### Deploy to Vercel
1. Push this folder to a new **GitHub**, **GitLab**, or **Bitbucket** repository.
2. Go to [Vercel Dashboard](https://vercel.com/new).
3. Import your repository and click **Deploy**.
4. Vercel automatically detects `index.html` and `vercel.json` and deploys your site in seconds.

### Deploy to Netlify
1. Log in to [Netlify](https://app.netlify.com/).
2. Drag and drop this folder directly into the Netlify deployment area, or connect your Git repository.
3. Publish with 1 click.

### Deploy to GitHub Pages
1. Push code to your GitHub repository.
2. In your repository settings, navigate to **Pages**.
3. Select the `main` branch and `/ (root)` folder as the deployment source.
4. Save and your site will be live at `https://<your-username>.github.io/<repo-name>/`.

---

## ✨ Features & Architecture

- **Zero External Dependencies**: Embedded DM Sans typography, vector SVG icon graphics, and base64 assets ensure instant load times without CDN latency or third-party failures.
- **WebGL Interactive Shaders**: Custom liquid text warp effect and interactive background dot grid responding dynamically to mouse pointer proximity.
- **Interactive Email Clipboard & Mailto Handling**: Automated one-click copy to clipboard with soft visual status feedback and mail client launching.
- **Accessibility & Motion Preferences**: Fully supports `prefers-reduced-motion: reduce`, ARIA attributes, semantic HTML5 tags, and keyboard focus states.
- **SEO & Social Sharing Ready**: Includes complete meta tags, viewport settings, theme-color tags, and OpenGraph descriptors.

---

## 📄 License

© 2026 Sahil Sharma. All rights reserved.

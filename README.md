<div align="center">

# HEENA — Ultra-Luxury Real Estate & Architectural Portal

**Curated Architectural Estates · Scroll-Synced Walkthrough Cinema · Precision Spatial Showrooms**

[![React](https://img.shields.io/badge/React-19-0A0F1A?style=for-the-badge&logo=react&logoColor=C8A46B)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-0A0F1A?style=for-the-badge&logo=vite&logoColor=C8A46B)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0A0F1A?style=for-the-badge&logo=tailwindcss&logoColor=C8A46B)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-0A0F1A?style=for-the-badge&logo=greensock&logoColor=C8A46B)](https://gsap.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-C8A46B?style=for-the-badge)](./LICENSE)

<br />

![HEENA Ultra-Luxury Real Estate Showcase](./public/images/github-banner.png)

</div>

---

## Live Demo & 1-Click Deployment

Designed for zero-config static & SPA deployment on **Vercel** (`vercel.json` included with SPA routing rewrites):

- **Import via Vercel Dashboard:** Connect this repository in Vercel (`Vite` framework preset is auto-detected) and click **Deploy**.
- **SPA Routing Ready:** Direct links and refreshes resolve cleanly through [`vercel.json`](./vercel.json).

---

## Core Architectural Features

- **Scroll-Scrubbed Hero Walkthrough:** Pinned `100vh` cinema stage powered by GSAP `ScrollTrigger`, seamlessly crossfading from a twilight exterior elevation into a memory-preloaded all-keyframe walkthrough video scrubbed frame-by-frame with scroll progress—strictly contained within the Hero viewport.
- **Interactive Circular Design & Development Wheels:** Slow-motion orbital rings (`REAL ESTATE VALUE IS CREATED IN STAGES` and `ARCHITECTURAL DESIGN COLLECTIONS`) with hover auto-pause, gold transport controls, and live side-by-side spatial & material switchers.
- **Split-View Room-by-Room Showroom:** Full-screen property showcase featuring a 60% multi-angle exterior/interior carousel (`01 Exterior View` through `06 Garden & Pool`), dark-blueprint **Interactive Floor Plan**, fullscreen lightbox, and a 40% specification panel with exact **Length × Width** measurements in both **Centimeters (cm)** and **Feet (ft)**.
- **Interactive Material Swatch Inspector & Sun-Path Compass:** Inspect provenance and finish specs (`Italian Statuario Marble`, `Smoked Burmese Teakwood`, `Brushed Champagne Brass`, `Triple-Glazed Acoustic Glass`) and toggle `Morning East Light`, `Golden Hour Sunset`, and `Evening Architectural Illumination`.
- **VIP Off-Market Vault:** Confidential pocket listings that unlock private pricing and floor plan dossiers on demand inside the `Properties` view.
- **Unified 6-View Luxury Shell & Live Portfolio Sync:** Persistent dark midnight navy (`#0A0F1A` / `#0F1729`) and champagne gold (`#C8A46B`) glassmorphism across `Home`, `Properties`, `Buy`, `Sell`, `About`, and `Resources`—including live reservation sync between the Showroom and `Buy` view, live owner listing submissions in `Sell`, and an interactive **EMI & 5-Year ROI Calculator** in `Resources`.

---

## Visual Gallery

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./public/images/double-living.jpg" alt="Double-Height Living Room" />
      <br />
      <sub><strong>01 · Double-Height Living Salon</strong> — Travertine hearth &amp; sculptural brass lighting</sub>
    </td>
    <td width="50%" align="center">
      <img src="./public/images/designer-kitchen.jpg" alt="Nero Marquina Designer Kitchen" />
      <br />
      <sub><strong>02 · Monolithic Designer Kitchen</strong> — Nero Marquina waterfall island &amp; walnut</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./public/images/master-suite.jpg" alt="Master Bedroom Sanctuary" />
      <br />
      <sub><strong>03 · Horizon Master Sanctuary</strong> — Floor-to-ceiling twilight ocean glazing</sub>
    </td>
    <td width="50%" align="center">
      <img src="./public/images/neoclassical-manor.jpg" alt="Neo-Classical Marble Manor" />
      <br />
      <sub><strong>04 · Neo-Classical Marble Manor</strong> — Limestone porticoes &amp; formal twilight gardens</sub>
    </td>
  </tr>
</table>

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **UI Framework** | React 19 + TypeScript | Strictly typed multi-view SPA and interactive showrooms |
| **Build Tool** | Vite 6 | Fast HMR development and optimized production bundling |
| **Styling** | Tailwind CSS v4 | Midnight navy (`#0A0F1A`) &amp; champagne gold (`#C8A46B`) design tokens |
| **Motion &amp; Scroll** | GSAP + ScrollTrigger | Pinned Hero video scrubbing, scroll reveals, and vertical parallax |
| **Iconography** | Lucide React | Crisp minimalist line icons for specs, compass, and controls |
| **Hosting** | Vercel | Edge CDN delivery with SPA fallback rewrites (`vercel.json`) |

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Type-check & build for production
npm run build
```

---

## License

Released under the [MIT License](./LICENSE) — Copyright © 2026 Mohammad Ahmed.

# GSTU Career Club (GSTUCC) — Official Website

A modern, interactive, responsive website dedicated exclusively to **GSTU Career Club (GSTUCC)**—showcasing what GSTU Career Club builds across career readiness, entrepreneurship, workshops, competitions, corporate networking, research, and leadership.

*(A dedicated `About GSTU` section appears solely inside the `About` view alongside `About GSTU Career Club`.)*

---

## Core Pages & Features

1. **Interactive 3D Club Emblem & Growth Orbit ([Campus3DMonument.tsx](src/components/Campus3DMonument.tsx))**
   - Interactive Three.js / React Three Fiber sculpture modeled directly on the GSTUCC logo crescent & rising growth arrow and six specialized club pillars (`00 · Overview`, `01 · Entrepreneurship & Corporate`, `02 · Skills, Debate & Spoken English`, `03 · Research & Global Pathways`), with a docked landmark panel and a Photo View toggle.
2. **About Section & Page ([about/page.tsx](src/app/about/page.tsx))**
   - **Part 01 — About GSTU Career Club:** Founding heritage (April 19, 2017), Vision & Mission (Constitution Art. 2), Specialized Club Schools (`Entrepreneurship Development`, `Research & Publications`, `Spoken English`), Guiding Principles, and Founding Body.
   - **Part 02 — About GSTU:** Dedicated overview of Gopalganj Science & Technology University (`Est. 2011`, `55 Acres`, Motto: `"Learn, Think, Innovate"`, official emblem & campus view).
3. **Mandatory Impact Metrics ([AnimatedCounters.tsx](src/components/AnimatedCounters.tsx))**
   - **5,000+ Total Members** · **3,000+ Total Alumni** · **500+ Total Events** · **50+ Collaborations**
4. **Events, 2026 Calendar & Captioned Gallery ([events/page.tsx](src/app/events/page.tsx))**
   - Category-filterable Flagship Events, searchable **31-program 2026 Activity Log**, historical events (2017–2026), dual-row gallery marquee, and interactive lightbox modal.
5. **Committee, Initiatives, Partnerships & Constitution**
   - `/committee`: Executive Committee 2025–26, Advisory Council (9 advisors), Founding & Past Executive Leaders (2021–25).
   - `/initiatives`: Six Strategic Operational Pillars & 13-Month Implementation Roadmap (Dec 2026 – Dec 2027).
   - `/partnerships`: 15 Company Collaborations & 14 University/Club Alliances with verified logos.
   - `/constitution`: Club Constitution (Preamble through Article 13).
   - `/contact`: Club Secretariat directory & inquiry composer (`gstuccofficial@gmail.com`).

---

## Run Instructions

```powershell
cd "D:\Antigravity\Website\gstucc\web"
npm.cmd install --legacy-peer-deps
npm.cmd run dev     # http://localhost:3000
npm.cmd run lint    # ESLint verification
npm.cmd run build   # Production static & SSR build
npm.cmd run start -- -p 3100
```

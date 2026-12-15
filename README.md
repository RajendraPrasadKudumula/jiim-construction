# JIM Developers — Static Website

A clean, lightweight website built purely with **HTML, CSS, and Vanilla JavaScript** (no React, no Next.js, no Node/build tools required).

All page text, headings, cards, and galleries live directly in the root `.html` files so anyone can edit copy or swap media paths inline without hunting through data bundles.

---

## Folder Structure

```text
jim-developers/
├── index.html                  # Home page (Hero video, Signature Wing, Portfolio showcase)
├── about.html                  # About Us (Tide hero canvas, Story, Interactive Pillars, Philosophy)
├── projects.html               # Projects portfolio + category filter
├── hotels.html                 # Hotels & Hospitality showcase + 3D gallery
├── villas.html                 # Luxury Villas showcase + 3D gallery + focus pillars
├── plots.html                  # Residential Plots showcase + 3D gallery + focus pillars
├── houses.html                 # Residential Houses showcase + 3D gallery + focus pillars
├── sindu-villas.html           # Sindu Villas featured 5-chapter walkthrough & East/West plans
├── contact.html                # Concierge details, interactive enquiry desk & map
├── favicon.ico
├── README.md
└── assets/
    ├── css/
    │   ├── base.css            # Colors, typography, buttons & grid helpers
    │   ├── layout.css          # Top header, navbar, CTA portal & interactive footer
    │   ├── sections.css        # Signature Wing, cards, 3D gallery stage, Sindu dossier & forms
    │   └── responsive.css      # Tablet, mobile & reduced-motion layout rules
    ├── js/
    │   ├── main.js             # Header indicator, mega-drawer, preloader, CTA/footer & smooth router
    │   ├── animations.js       # Scroll reveals, 3D card tilt, button slice light & About pillars
    │   ├── hero-fx.js          # Interactive inner-hero Tide & Blueprint canvas
    │   ├── hero-video.js       # Home hero video autoplay & seamless looping
    │   ├── home-wing.js        # Home Signature Wing sticky-scroll transition
    │   ├── gallery.js          # 3D Spotlight infinite auto-scrolling gallery & Lightbox
    │   ├── projects-filter.js  # Portfolio FLIP filters & Sindu Villas East/West plan tabs
    │   └── enquiry-form.js     # Contact Concierge pills/chips, validation & WhatsApp/Email dispatch
    ├── images/
    │   ├── logo/               # Brand SVG/PNG logos & favicons
    │   ├── brand/              # Signature Wing & value visuals
    │   ├── pages/              # About & CTA background visuals
    │   └── projects/           # Organized per-project folders (hotels, villas, plots, houses, sindu-villas)
    └── videos/
        └── hero.mp4            # Homepage hero video
```

---

## Editing Content & Images Inline

- **Text & Headings:** Open any root `.html` file (`index.html`, `about.html`, `hotels.html`, `contact.html`, etc.) and edit the HTML text directly.
- **Gallery Photos:** Inside `hotels.html`, `villas.html`, `plots.html`, `houses.html`, or `sindu-villas.html`, duplicate or update an `<article class="gallery-card">...</article>` block inside `.gallery-track`.
- **Images:** Place new images inside `assets/images/projects/<folder>/` and update the `<img src="...">` attribute in the corresponding `.html` file.

---

## Deploying

- **GitHub Pages:** Push to GitHub and enable **Settings → Pages → Deploy from branch (`main` / root)**.
- **Netlify:** Connect the repository (no build command needed; publish directory is `.`). Contact form submissions work automatically via Netlify Forms (`jim-enquiry`), or configure `data-endpoint` on `<form id="enquiry">` in `contact.html` for custom endpoints.

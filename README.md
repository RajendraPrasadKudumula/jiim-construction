# JIM Developers — Static Website

A clean, lightweight website built purely with **HTML, CSS, and Vanilla JavaScript** (no React, no Next.js, no Node/build tools required).

You can preview it simply by opening `index.html` in any browser, or host it directly on **GitHub Pages**, **Netlify**, **Vercel**, or any static web server.

---

## Folder Structure

```text
jiim-construction/
├── index.html                  # Home page
├── pages/                      # All sub-pages
│   ├── about.html              # About Us
│   ├── projects.html           # Projects portfolio + category filter
│   ├── hotels.html             # Hotels & Hospitality
│   ├── villas.html             # Luxury Villas
│   ├── plots.html              # Residential Plots
│   ├── houses.html             # Residential Houses
│   ├── sindu-villas.html       # Sindu Villas featured project
│   └── contact.html            # Contact details, enquiry form & map
├── content/                    # Easy-to-edit page text, links & image paths (.data.js)
│   ├── site-settings.data.js   # Brand name, logo, header nav, CTA & footer
│   ├── home.data.js            # Home page sections
│   ├── about.data.js           # About page content
│   ├── projects.data.js        # Projects list & filter tabs
│   ├── categories.data.js      # Hotels, Villas, Plots & Houses content
│   ├── sindu-villas.data.js    # Sindu Villas details
│   └── contact.data.js         # Address, phone, email, form options & map
├── styles/                     # Website stylesheets (colors, layout, sections, mobile)
│   ├── base.css                # Colors, fonts, buttons & grid helpers
│   ├── layout.css              # Header, navbar, CTA banner & footer
│   ├── sections.css            # Page sections, cards, forms & maps
│   └── responsive.css          # Tablet & mobile layout rules
├── scripts/                    # Website JavaScript logic (no need to edit for content changes)
│   ├── site-renderer.js        # Renders shared layout & page content from content/*.data.js
│   ├── hero-video.js           # Hero video autoplay & endless loop
│   ├── projects-filter.js      # Filter buttons on Projects page
│   └── enquiry-form.js         # Enquiry form validation & submission
├── assets/                     # Media files only (images & videos)
│   ├── images/
│   │   ├── logo/               # Brand logo
│   │   ├── brand/              # Signature Wing & value icons
│   │   ├── projects/           # Project & category photos
│   │   └── pages/              # About & banner photos
│   └── videos/
│       └── hero.mp4            # Homepage hero video
├── HOW-TO-EDIT.md              # Step-by-step editing guide for non-developers
└── README.md
```

---

## Editing Content & Images Without Coding

See **[HOW-TO-EDIT.md](HOW-TO-EDIT.md)** for a plain-English guide on updating text, phone numbers, addresses, photos, and adding new projects.

---

## Deploying

- **GitHub Pages:** Push to GitHub and enable **Settings → Pages → Deploy from branch (`main` / root)**.
- **Netlify:** Connect the repository (no build command needed; publish directory is `.`). Contact form submissions work automatically via Netlify Forms (`jim-enquiry`).

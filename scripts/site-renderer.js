/**
 * ============================================================================
 * JIM DEVELOPERS — SITE RENDERER (Vanilla JavaScript)
 * ============================================================================
 * Reads human-editable data files from /content/*.data.js and builds the shared Header,
 * Footer, CTA banner, and page sections. Works both locally (file://) and
 * when hosted online (GitHub Pages, Netlify, etc.).
 * ============================================================================
 */

(function () {
  const rootPrefix = document.body.dataset.root || "./";

  function resolvePath(path) {
    if (!path) return "";
    if (/^(https?:|mailto:|tel:|#|\/)/i.test(path)) {
      return path;
    }
    return rootPrefix + path.replace(/^\.\//, "");
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const NAV_ICONS = {
    home: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-5.5h5V20"/></svg>',
    about: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>',
    projects: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 12.5 9 5 9-5"/><path d="m3 17 9 4.5 9-4.5"/></svg>',
    hotels: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 11h3a1 1 0 0 1 1 1v9"/><path d="M8 7h4M8 11h4M8 15h4M2 21h20"/></svg>',
    villas: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12 12 5l9 7"/><path d="M5 10.5V20h14v-9.5"/><path d="M9 20v-4a3 3 0 0 1 6 0v4"/></svg>',
    plots: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 11h18M11 4v16"/></svg>',
    houses: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M6 10v10h12V10"/><path d="M10 14h4"/></svg>',
    contact: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>'
  };

  function getStoredJson(key) {
    try {
      const raw = sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function setStoredValue(key, value) {
    try {
      sessionStorage.setItem(key, value);
    } catch (_) {}
  }

  function renderHeader() {
    const header = document.getElementById("siteHeader");
    const settings = window.SITE_SETTINGS;
    if (!header || !settings) return;

    const activePage = document.body.dataset.page || "";
    const navItemsHtml = settings.navigation
      .map((item) => {
        const isActive = item.id === activePage;
        const iconSvg = NAV_ICONS[item.id] || "";
        return `<li class="nav-item"><a class="nav-link${isActive ? " active" : ""}" data-nav-id="${escapeHtml(item.id)}" href="${resolvePath(item.url)}"${isActive ? ' aria-current="page"' : ""}>${iconSvg}<span class="nav-label">${escapeHtml(item.label)}</span></a></li>`;
      })
      .join("");

    header.innerHTML = `
      <nav class="navbar container-fluid" aria-label="Main navigation">
        <a class="navbar-brand" href="${resolvePath(settings.brand.homeUrl)}">
          <span class="brand-mark">
            <img id="navBrandLogo" src="${resolvePath(settings.brand.logo)}" alt="${escapeHtml(settings.brand.logoAlt)}" width="72" height="54">
          </span>
          <span class="brand-wordmark">
            ${escapeHtml(settings.brand.nameFirst)} <b>${escapeHtml(settings.brand.nameSecond)}</b>
            <small>${escapeHtml(settings.brand.tagline)}</small>
          </span>
        </a>
        <button class="navbar-toggler" id="navToggler" type="button" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="navbar-collapse" id="mainNav">
          <ul class="navbar-nav" id="navbarNav">
            <span class="nav-indicator" id="navIndicator" aria-hidden="true"></span>
            ${navItemsHtml}
          </ul>
          <a href="${resolvePath(settings.headerButton.url)}" class="btn btn-gold nav-cta">
            <span>${escapeHtml(settings.headerButton.label)}</span>
            <span class="nav-cta-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    `;

    initHeaderBehavior(header);
    initNavIndicator();
    initIntroAnimation(header, settings);
  }

  function initHeaderBehavior(header) {
    const toggler = document.getElementById("navToggler");
    const navCollapse = document.getElementById("mainNav");

    const closeMenu = () => {
      if (!toggler || !navCollapse) return;
      navCollapse.classList.remove("show");
      toggler.setAttribute("aria-expanded", "false");
    };

    if (toggler && navCollapse) {
      toggler.addEventListener("click", () => {
        const isOpen = navCollapse.classList.toggle("show");
        toggler.setAttribute("aria-expanded", String(isOpen));
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && navCollapse.classList.contains("show")) {
          closeMenu();
          toggler.focus();
        }
      });

      document.addEventListener("click", (e) => {
        if (navCollapse.classList.contains("show") && !header.contains(e.target)) {
          closeMenu();
        }
      });
    }

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 14);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initNavIndicator() {
    const navList = document.getElementById("navbarNav");
    const indicator = document.getElementById("navIndicator");
    if (!navList || !indicator) return;

    const links = Array.from(navList.querySelectorAll(".nav-link"));
    const activeLink = navList.querySelector(".nav-link.active");

    const measureLink = (link) => {
      if (!link) return null;
      const listRect = navList.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      return {
        x: Math.round((linkRect.left - listRect.left) * 100) / 100,
        width: Math.round(linkRect.width * 100) / 100
      };
    };

    const moveIndicator = (metrics, isPreview, instant) => {
      if (!metrics || metrics.width <= 0) {
        indicator.classList.remove("is-visible");
        return;
      }
      if (instant) {
        indicator.style.transition = "none";
      }
      indicator.style.width = `${metrics.width}px`;
      indicator.style.transform = `translate3d(${metrics.x}px, 0, 0)`;
      indicator.classList.add("is-visible");
      indicator.classList.toggle("is-preview", Boolean(isPreview));

      if (instant) {
        void indicator.offsetWidth;
        indicator.style.transition = "";
      }
    };

    const prevMetrics = getStoredJson("jim_prev_indicator");
    try {
      sessionStorage.removeItem("jim_prev_indicator");
    } catch (_) {}

    const syncToActive = (animateFromPrevious) => {
      if (window.innerWidth <= 1199 || !activeLink) {
        indicator.classList.remove("is-visible");
        return;
      }
      if (animateFromPrevious && prevMetrics && prevMetrics.width > 0) {
        moveIndicator(prevMetrics, false, true);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            moveIndicator(measureLink(activeLink), false, false);
          });
        });
      } else {
        moveIndicator(measureLink(activeLink), false, true);
      }
    };

    syncToActive(true);

    let isHovering = false;
    links.forEach((link) => {
      link.addEventListener("pointerenter", () => {
        if (window.innerWidth <= 1199) return;
        isHovering = true;
        const m = measureLink(link);
        moveIndicator(m, !link.classList.contains("active"), false);
      });

      link.addEventListener("focus", () => {
        if (window.innerWidth <= 1199) return;
        const m = measureLink(link);
        moveIndicator(m, !link.classList.contains("active"), false);
      });

      link.addEventListener("click", () => {
        const currentMetrics = measureLink(activeLink || link);
        if (currentMetrics) {
          setStoredValue("jim_prev_indicator", JSON.stringify(currentMetrics));
        }
      });
    });

    navList.addEventListener("pointerleave", () => {
      isHovering = false;
      if (window.innerWidth <= 1199) return;
      if (activeLink) {
        moveIndicator(measureLink(activeLink), false, false);
      } else {
        indicator.classList.remove("is-visible");
      }
    });

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => {
        if (!isHovering && window.innerWidth > 1199 && activeLink) {
          moveIndicator(measureLink(activeLink), false, true);
        }
      });
      ro.observe(navList);
      if (activeLink) ro.observe(activeLink);
    }

    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth <= 1199) {
          indicator.classList.remove("is-visible");
          return;
        }
        syncToActive(false);
      },
      { passive: true }
    );

      if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!isHovering && window.innerWidth > 1199 && activeLink) {
          moveIndicator(measureLink(activeLink), false, true);
        }
      });
    }
  }

  function initIntroAnimation(header, settings) {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const navEntries = performance.getEntriesByType ? performance.getEntriesByType("navigation") : [];
    const navType = navEntries.length ? navEntries[0].type : "";
    const isReload = navType === "reload";
    const alreadyPlayed = Boolean(getStoredJson("jim_intro_done"));

    if (alreadyPlayed && !isReload) {
      return;
    }
    setStoredValue("jim_intro_done", "1");

    const navLogoImg = document.getElementById("navBrandLogo");
    if (!navLogoImg) return;

    header.classList.add("is-intro-active");
    navLogoImg.style.opacity = "0";

    const preloader = document.createElement("div");
    preloader.className = "jim-preloader";
    preloader.id = "jimPreloader";
    preloader.setAttribute("aria-hidden", "true");
    preloader.innerHTML = `
      <div class="jim-preloader-backdrop"></div>
      <div class="jim-preloader-stage">
        <svg class="jim-preloader-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 720" aria-hidden="true">
          <defs>
            <linearGradient id="preloaderGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#fff0a0"/>
              <stop offset=".28" stop-color="#e7a927"/>
              <stop offset=".55" stop-color="#ffdc65"/>
              <stop offset="1" stop-color="#a9680b"/>
            </linearGradient>
            <linearGradient id="preloaderGreen" x1="0" y1="0" x2="1" y2="1">
              <stop stop-color="#003b2d"/>
              <stop offset="1" stop-color="#001c17"/>
            </linearGradient>
            <linearGradient id="preloaderSheen" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#fff5c8" stop-opacity="0"/>
              <stop offset="0.5" stop-color="#fff5c8" stop-opacity="0.32"/>
              <stop offset="1" stop-color="#fff5c8" stop-opacity="0"/>
            </linearGradient>
            <clipPath id="preloaderClip">
              <rect x="20" y="20" width="920" height="680"/>
            </clipPath>
          </defs>

          <!-- Stage 1: Golden Border Draws Around Box First -->
          <rect class="jim-svg-bg" width="960" height="720" fill="#000"/>
          <rect class="jim-svg-border-draw" x="27.5" y="27.5" width="905" height="665" fill="none" stroke="url(#preloaderGold)" stroke-width="15"/>
          <rect class="jim-svg-border-trim" x="20" y="20" width="920" height="680" fill="none" stroke="#9d690f" stroke-width="3"/>

          <!-- Stage 2: Green Plaque Background & Architecture -->
          <rect class="jim-svg-plaque" x="35" y="35" width="890" height="650" fill="url(#preloaderGreen)" stroke="#f6cb52" stroke-width="2"/>
          <rect class="jim-svg-plaque" x="40" y="40" width="880" height="640" fill="none" stroke="#76500d" stroke-width="1"/>

          <g fill="none" stroke="#15934d" stroke-width="8" stroke-linejoin="miter">
            <path class="jim-svg-arch" style="--arch-delay: 1.05s" d="M430 405 V110 L485 62 V405"/>
            <path class="jim-svg-arch" style="--arch-delay: 1.15s" d="M405 405 V240 L455 200 V405"/>
            <path class="jim-svg-arch" style="--arch-delay: 1.25s" d="M510 405 V150 L555 185 V405"/>
            <path class="jim-svg-arch" style="--arch-delay: 1.35s" d="M580 405 V250 L625 285 V405"/>
            <path class="jim-svg-arch" style="--arch-delay: 1.43s" d="M390 405 V275 L420 250"/>
          </g>

          <!-- Stage 3: Inside Gold Wings & Curved Underline -->
          <g fill="url(#preloaderGold)" stroke="#f2bb35" stroke-width="1.5">
            <path class="jim-svg-wing" style="--wing-delay: 1.54s" d="M500 405 C476 353 416 327 376 281 C346 247 345 200 350 169 C365 220 407 244 449 276 C484 304 503 345 500 405Z"/>
            <path class="jim-svg-wing" style="--wing-delay: 1.64s" d="M495 405 C448 374 388 369 359 326 C344 304 340 275 343 242 C366 290 412 307 455 334 C477 351 493 378 495 405Z"/>
            <path class="jim-svg-wing" style="--wing-delay: 1.74s" d="M495 405 C456 390 401 386 376 354 C367 342 362 329 360 314 C391 350 447 355 495 405Z"/>
            <path class="jim-svg-wing" style="--wing-delay: 1.82s" d="M505 405 C540 390 549 348 574 321 C589 306 605 299 619 296 C585 330 574 389 505 405Z"/>
          </g>
          <path class="jim-svg-underline" d="M315 446 Q500 390 685 446" fill="none" stroke="url(#preloaderGold)" stroke-width="5"/>

          <!-- Stage 4: Name (JIM / DEVELOPERS) & Decorative Rules -->
          <text class="jim-svg-name" x="500" y="580" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="164" letter-spacing="15" fill="url(#preloaderGold)" stroke="#9c650e" stroke-width="1">JIM</text>
          <g class="jim-svg-sub" fill="url(#preloaderGold)" font-family="Georgia, 'Times New Roman', serif" font-size="46" letter-spacing="8">
            <text x="500" y="640" text-anchor="middle">DEVELOPERS</text>
          </g>
          <path class="jim-svg-rule" d="M145 623 H218" stroke="url(#preloaderGold)" stroke-width="3"/>
          <path class="jim-svg-rule" d="M855 623 H782" stroke="url(#preloaderGold)" stroke-width="3"/>

          <!-- Subtle Diagonal Metallic Sheen -->
          <g clip-path="url(#preloaderClip)">
            <rect class="jim-svg-sheen" x="0" y="-120" width="240" height="960" transform="skewX(-18)" fill="url(#preloaderSheen)"/>
          </g>
        </svg>
        <div class="jim-preloader-caption">
          <span class="jim-preloader-title">${escapeHtml(settings.brand.nameFirst)} ${escapeHtml(settings.brand.nameSecond)}</span>
          <span class="jim-preloader-tagline">
            <span class="jim-preloader-diamond" aria-hidden="true">◆</span>
            <span>${escapeHtml(settings.brand.tagline)}</span>
            <span class="jim-preloader-diamond" aria-hidden="true">◆</span>
          </span>
          <div class="jim-preloader-track">
            <span class="jim-preloader-diamond" aria-hidden="true">◆</span>
            <span class="jim-preloader-bar"><span class="jim-preloader-bar-fill"></span></span>
            <span class="jim-preloader-diamond" aria-hidden="true">◆</span>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(preloader);

    const introLogo = preloader.querySelector(".jim-preloader-logo");
    const minShowcaseDelay = new Promise((resolve) => setTimeout(resolve, 3350));
    const domReady =
      document.readyState === "complete" || document.readyState === "interactive"
        ? Promise.resolve()
        : new Promise((resolve) => document.addEventListener("DOMContentLoaded", resolve, { once: true }));

    Promise.all([domReady, minShowcaseDelay]).then(() => {
      if (!document.body.contains(preloader) || !introLogo) return;

      const fromRect = introLogo.getBoundingClientRect();
      const toRect = navLogoImg.getBoundingClientRect();

      if (fromRect.width === 0 || toRect.width === 0) {
        navLogoImg.style.opacity = "";
        header.classList.remove("is-intro-active");
        preloader.remove();
        return;
      }

      const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
      const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
      const scale = toRect.width / fromRect.width;

      preloader.classList.add("is-fading-backdrop");
      void preloader.offsetWidth;
      preloader.classList.add("is-flying");

      introLogo.style.transition = "transform 1350ms cubic-bezier(0.22, 1, 0.36, 1), filter 1350ms ease";
      introLogo.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;

      setTimeout(() => {
        header.classList.remove("is-intro-active");
      }, 640);

      let finished = false;
      const finishIntro = () => {
        if (finished) return;
        finished = true;
        navLogoImg.style.opacity = "";
        header.classList.remove("is-intro-active");
        requestAnimationFrame(() => {
          preloader.remove();
        });
      };

      introLogo.addEventListener(
        "transitionend",
        (e) => {
          if (e.propertyName === "transform") finishIntro();
        },
        { once: true }
      );
      setTimeout(finishIntro, 1480);
    });
  }

  function renderCta() {
    const cta = document.getElementById("siteCta");
    const settings = window.SITE_SETTINGS;
    if (!cta || !settings || !settings.ctaSection) return;

    const c = settings.ctaSection;
    if (c.backgroundImage) {
      const resolvedBg = new URL(resolvePath(c.backgroundImage), document.baseURI).href;
      cta.style.setProperty("--cta-bg", `url("${resolvedBg}")`);
    }

    cta.innerHTML = `
      <div class="container text-center">
        <span class="eyebrow">${escapeHtml(c.eyebrow)}</span>
        <h2>${escapeHtml(c.titleLine1)}<br>${escapeHtml(c.titleLine2)}</h2>
        <p>${escapeHtml(c.description)}</p>
        <a class="btn btn-gold" href="${resolvePath(c.primaryButtonUrl)}">${escapeHtml(c.primaryButtonText)}</a>
        <a class="btn btn-outline-light" href="${resolvePath(c.secondaryButtonUrl)}">${escapeHtml(c.secondaryButtonText)}</a>
      </div>
    `;
  }

  function renderFooter() {
    const footer = document.getElementById("siteFooter");
    const floatingBtn = document.getElementById("floatingContact");
    const settings = window.SITE_SETTINGS;
    if (!settings) return;

    if (footer && settings.footer) {
      const f = settings.footer;
      const exploreHtml = f.exploreLinks
        .map((link) => `<a href="${resolvePath(link.url)}">${escapeHtml(link.label)}</a>`)
        .join("");

      footer.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="footer-brand">${escapeHtml(f.brandName)}</div>
              <p>${escapeHtml(f.tagline)}</p>
              <p>${escapeHtml(f.description)}</p>
            </div>
            <div>
              <h4>${escapeHtml(f.exploreTitle)}</h4>
              ${exploreHtml}
            </div>
            <div>
              <h4>${escapeHtml(f.connectTitle)}</h4>
              <p>${escapeHtml(f.location)}</p>
              <a href="${resolvePath(f.contactLinkUrl)}">${escapeHtml(f.contactLinkLabel)}</a>
              <p class="muted">${escapeHtml(f.note)}</p>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${escapeHtml(f.copyrightOwner)}. All rights reserved.</span>
            <span>${escapeHtml(f.bottomRightText)}</span>
          </div>
        </div>
      `;
    }

    if (floatingBtn && settings.floatingContact) {
      floatingBtn.href = resolvePath(settings.floatingContact.url);
      floatingBtn.setAttribute("aria-label", settings.floatingContact.ariaLabel);
    }
  }

  function renderProjectCard(item, includeCategory) {
    const categoryAttr = includeCategory ? ` data-category="${escapeHtml(item.category || "")}"` : "";
    return `
      <article class="project-card"${categoryAttr}>
        <a href="${resolvePath(item.url)}" class="card-photo">
          <img src="${resolvePath(item.image)}" alt="${escapeHtml(item.imageAlt || item.title)}" loading="lazy">
        </a>
        <div class="card-content">
          <span class="eyebrow">${escapeHtml(item.eyebrow)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
          <a class="text-link" href="${resolvePath(item.url)}">${escapeHtml(item.linkText || "Explore")} <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    `;
  }

  function renderBrandVisual(row) {
    if (row.type === "single-image") {
      return `
        <figure class="brand-visual">
          <img class="brand-logo" src="${resolvePath(row.image)}" alt="${escapeHtml(row.imageAlt)}" loading="lazy" decoding="async">
        </figure>
      `;
    }

    const modifier = row.type === "palette"
      ? "brand-visual--palette"
      : row.type === "spirit"
        ? "brand-visual--spirit"
        : "brand-visual--promise";

    const tilesHtml = (row.tiles || [])
      .map((tile) => `
        <div class="brand-tile">
          <img src="${resolvePath(tile.image)}" width="${tile.width}" height="${tile.height}" alt="${escapeHtml(tile.alt || "")}" loading="lazy" decoding="async">
          <strong>${escapeHtml(tile.label)}</strong>
        </div>
      `)
      .join("");

    return `<figure class="brand-visual ${modifier}">${tilesHtml}</figure>`;
  }

  function renderBrandCopy(row) {
    let extraHtml = "";

    if (row.bodyHtml) {
      extraHtml += `<p>${row.bodyHtml}</p>`;
    }
    if (row.subtitle) {
      extraHtml += `<p>${escapeHtml(row.subtitle)}</p>`;
    }
    if (row.notes) {
      extraHtml += `<ul class="brand-palette-notes">${row.notes
        .map((note) => `<li><strong>${escapeHtml(note.label)}</strong>${escapeHtml(note.text)}</li>`)
        .join("")}</ul>`;
    }
    if (row.values) {
      extraHtml += `<ul class="brand-values">${row.values
        .map((val) => `<li><strong>${escapeHtml(val)}</strong></li>`)
        .join("")}</ul>`;
    }
    if (row.statements) {
      extraHtml += `<div class="brand-promise">${row.statements
        .map((st) => `<span>${escapeHtml(st)}</span>`)
        .join("")}</div>`;
    }

    return `
      <div class="brand-copy">
        <span class="brand-kicker">${escapeHtml(row.kicker)}</span>
        <h3 id="${escapeHtml(row.id)}">${escapeHtml(row.title)}</h3>
        ${extraHtml}
      </div>
    `;
  }

  function renderHomePage() {
    const data = window.HOME_CONTENT;
    if (!data) return;

    const videoEl = document.getElementById("jimHeroVideo");
    if (videoEl && data.heroVideo) {
      videoEl.width = data.heroVideo.width;
      videoEl.height = data.heroVideo.height;
      videoEl.innerHTML = `<source src="${resolvePath(data.heroVideo.src)}" type="video/mp4">`;
      videoEl.load();
    }

    const brandSection = document.getElementById("brand-identity");
    if (brandSection && data.brandIdentity) {
      const b = data.brandIdentity;
      const rowsHtml = b.rows
        .map((row) => {
          const isReverse = row.layout === "image-right";
          const visual = renderBrandVisual(row);
          const copy = renderBrandCopy(row);
          return `
            <article class="brand-row${isReverse ? " brand-row--reverse" : ""}" aria-labelledby="${escapeHtml(row.id)}">
              ${isReverse ? copy + visual : visual + copy}
            </article>
          `;
        })
        .join("");

      brandSection.innerHTML = `
        <div class="container">
          <div class="brand-intro">
            <span class="brand-kicker">${escapeHtml(b.kicker)}</span>
            <h2 id="brand-title">${escapeHtml(b.title)}</h2>
            <p>${escapeHtml(b.description)}</p>
          </div>
          ${rowsHtml}
          <div class="brand-signoff">${escapeHtml(b.signoff)}</div>
        </div>
      `;
    }

    const categoriesEl = document.getElementById("homeCategories");
    if (categoriesEl && data.categoriesSection) {
      const cs = data.categoriesSection;
      categoriesEl.innerHTML = `
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(cs.eyebrow)}</span>
            <h2>${escapeHtml(cs.titleLine1)}<br>${escapeHtml(cs.titleLine2)}</h2>
            <p>${escapeHtml(cs.description)}</p>
          </div>
          <div class="cards-grid">
            ${cs.items.map((item) => renderProjectCard(item, false)).join("")}
          </div>
        </div>
      `;
    }

    const spotlightEl = document.getElementById("homeSpotlight");
    if (spotlightEl && data.spotlight) {
      const s = data.spotlight;
      spotlightEl.innerHTML = `
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(s.sectionEyebrow)}</span>
            <h2>${escapeHtml(s.sectionTitle)}</h2>
          </div>
          <div class="split-grid">
            <div>
              <img class="wide-image" src="${resolvePath(s.image)}" alt="${escapeHtml(s.imageAlt)}" loading="lazy">
            </div>
            <div>
              <span class="eyebrow">${escapeHtml(s.eyebrow)}</span>
              <h2 class="display-heading">${escapeHtml(s.title)}</h2>
              <p>${escapeHtml(s.description)}</p>
              ${s.features.map((feat) => `<div class="feature-line">${escapeHtml(feat)} <span>↗</span></div>`).join("")}
              <a class="btn btn-darkgreen mt-4" href="${resolvePath(s.buttonUrl)}">${escapeHtml(s.buttonText)}</a>
            </div>
          </div>
        </div>
      `;
    }

    const commitmentsEl = document.getElementById("homeCommitments");
    if (commitmentsEl && data.commitments) {
      const cm = data.commitments;
      commitmentsEl.innerHTML = `
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(cm.eyebrow)}</span>
            <h2>${escapeHtml(cm.title)}</h2>
          </div>
          <div class="values-grid">
            ${cm.items
              .map((item) => `<div class="value-item"><span>${escapeHtml(item.number)}</span><h3>${escapeHtml(item.title)}</h3></div>`)
              .join("")}
          </div>
        </div>
      `;
    }
  }

  function renderInnerHero(targetId, hero) {
    const el = document.getElementById(targetId);
    if (!el || !hero) return;
    el.innerHTML = `
      <div class="container">
        <span class="eyebrow">${escapeHtml(hero.eyebrow)}</span>
        <h1>${escapeHtml(hero.title)}</h1>
        <p>${escapeHtml(hero.description)}</p>
      </div>
    `;
  }

  function renderAboutPage() {
    const data = window.ABOUT_CONTENT;
    if (!data) return;

    renderInnerHero("pageHero", data.hero);

    const storyEl = document.getElementById("aboutStory");
    if (storyEl && data.story) {
      const s = data.story;
      storyEl.innerHTML = `
        <div class="container">
          <div class="split-grid split-grid--equal">
            <div>
              <img class="wide-image" src="${resolvePath(s.image)}" alt="${escapeHtml(s.imageAlt)}" loading="lazy">
            </div>
            <div>
              <span class="eyebrow">${escapeHtml(s.eyebrow)}</span>
              <h2 class="display-heading">${escapeHtml(s.title)}</h2>
              ${s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
            </div>
          </div>
        </div>
      `;
    }

    const pillarsEl = document.getElementById("aboutPillars");
    if (pillarsEl && data.pillars) {
      pillarsEl.innerHTML = `
        <div class="container">
          <div class="grid-3">
            ${data.pillars
              .map(
                (p) => `
                  <div class="info-panel">
                    <span class="eyebrow">${escapeHtml(p.eyebrow)}</span>
                    <h3>${escapeHtml(p.title)}</h3>
                    <p>${escapeHtml(p.description)}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    const philoEl = document.getElementById("aboutPhilosophy");
    if (philoEl && data.philosophy) {
      const ph = data.philosophy;
      philoEl.innerHTML = `
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(ph.eyebrow)}</span>
            <h2>${escapeHtml(ph.title)}</h2>
          </div>
          <p class="narrow-copy">${escapeHtml(ph.description)}</p>
        </div>
      `;
    }
  }

  function renderProjectsPage() {
    const data = window.PROJECTS_CONTENT;
    if (!data) return;

    renderInnerHero("pageHero", data.hero);

    const filterBar = document.getElementById("projectsFilterBar");
    if (filterBar && data.filters) {
      filterBar.innerHTML = data.filters
        .map(
          (f, index) =>
            `<button class="filter-btn${index === 0 ? " active" : ""}" type="button" data-filter="${escapeHtml(f.key)}">${escapeHtml(f.label)}</button>`
        )
        .join("");
    }

    const grid = document.getElementById("projectsGrid");
    if (grid && data.items) {
      grid.innerHTML = data.items.map((item) => renderProjectCard(item, true)).join("");
    }
  }

  function renderCategoryPage(categoryKey) {
    const all = window.CATEGORIES_CONTENT;
    if (!all || !all[categoryKey]) return;
    const data = all[categoryKey];

    renderInnerHero("pageHero", data.hero);

    const overviewEl = document.getElementById("categoryOverview");
    if (overviewEl && data.overview) {
      const o = data.overview;
      overviewEl.innerHTML = `
        <div class="container">
          <div class="split-grid">
            <div>
              <img class="wide-image" src="${resolvePath(o.image)}" alt="${escapeHtml(o.imageAlt)}" loading="lazy">
            </div>
            <div>
              <span class="eyebrow">${escapeHtml(o.eyebrow)}</span>
              <h2 class="display-heading">${escapeHtml(o.title)}</h2>
              <p>${escapeHtml(o.description)}</p>
              <a class="btn btn-darkgreen mt-3" href="${resolvePath(o.buttonUrl)}">${escapeHtml(o.buttonText)}</a>
            </div>
          </div>
        </div>
      `;
    }

    const focusEl = document.getElementById("categoryFocus");
    if (focusEl && data.focus) {
      const f = data.focus;
      focusEl.innerHTML = `
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(f.eyebrow)}</span>
            <h2>${escapeHtml(f.title)}</h2>
          </div>
          <div class="grid-3">
            ${f.items
              .map(
                (item) => `
                  <div class="info-panel">
                    <span class="eyebrow">${escapeHtml(item.eyebrow)}</span>
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.description)}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    const featuredEl = document.getElementById("categoryFeatured");
    if (featuredEl) {
      if (data.featured && data.featured.card) {
        featuredEl.innerHTML = `
          <div class="container">
            <div class="section-heading">
              <span class="eyebrow">${escapeHtml(data.featured.eyebrow)}</span>
              <h2>${escapeHtml(data.featured.title)}</h2>
            </div>
            <div class="grid-3">
              ${renderProjectCard(data.featured.card, false)}
            </div>
          </div>
        `;
      } else {
        featuredEl.classList.add("d-none");
      }
    }
  }

  function renderSinduVillasPage() {
    const data = window.SINDU_VILLAS_CONTENT;
    if (!data) return;

    renderInnerHero("pageHero", data.hero);

    const overviewEl = document.getElementById("projectOverview");
    if (overviewEl && data.overview) {
      const o = data.overview;
      overviewEl.innerHTML = `
        <div class="container">
          <div class="split-grid">
            <div>
              <img class="wide-image" src="${resolvePath(o.image)}" alt="${escapeHtml(o.imageAlt)}" loading="lazy">
            </div>
            <div>
              <span class="eyebrow">${escapeHtml(o.eyebrow)}</span>
              <h2 class="display-heading">${escapeHtml(o.title)}</h2>
              <p>${escapeHtml(o.description)}</p>
              <a class="btn btn-darkgreen mt-4" href="${resolvePath(o.buttonUrl)}">${escapeHtml(o.buttonText)}</a>
            </div>
          </div>
        </div>
      `;
    }

    const highlightsEl = document.getElementById("projectHighlights");
    if (highlightsEl && data.highlights) {
      const h = data.highlights;
      highlightsEl.innerHTML = `
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(h.eyebrow)}</span>
            <h2>${escapeHtml(h.title)}</h2>
          </div>
          <div class="values-grid light-values">
            ${h.items.map((item) => `<div class="value-item"><span>✦</span><h3>${escapeHtml(item)}</h3></div>`).join("")}
          </div>
        </div>
      `;
    }

    const plansEl = document.getElementById("projectPlans");
    if (plansEl && data.plans) {
      const p = data.plans;
      plansEl.innerHTML = `
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(p.eyebrow)}</span>
            <h2>${escapeHtml(p.title)}</h2>
          </div>
          <div class="grid-2">
            ${p.items
              .map(
                (item) => `
                  <div class="info-panel">
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.description)}</p>
                    ${item.linkText ? `<a href="${resolvePath(item.linkUrl)}" class="text-link">${escapeHtml(item.linkText)}</a>` : ""}
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    const locationEl = document.getElementById("projectLocation");
    if (locationEl && data.location) {
      const loc = data.location;
      locationEl.innerHTML = `
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(loc.eyebrow)}</span>
            <h2>${escapeHtml(loc.title)}</h2>
          </div>
          <div class="map-frame">
            <iframe title="${escapeHtml(loc.mapTitle)}" src="${escapeHtml(loc.mapEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      `;
    }
  }

  function renderContactPage() {
    const data = window.CONTACT_CONTENT;
    if (!data) return;

    renderInnerHero("pageHero", data.hero);

    const detailsEl = document.getElementById("contactDetails");
    if (detailsEl && data.intro && data.details) {
      detailsEl.innerHTML = `
        <span class="eyebrow">${escapeHtml(data.intro.eyebrow)}</span>
        <h2 class="display-heading">${escapeHtml(data.intro.title)}</h2>
        <p>${escapeHtml(data.intro.subtitle)}</p>
        ${data.details
          .map(
            (d) => `
              <div class="contact-detail">
                <strong>${escapeHtml(d.label)}</strong>
                <span>${escapeHtml(d.value)}</span>
              </div>
            `
          )
          .join("")}
      `;
    }

    if (data.form) {
      const formEyebrow = document.getElementById("contactFormEyebrow");
      const formTitle = document.getElementById("contactFormTitle");
      const propertySelect = document.getElementById("property");
      const submitBtn = document.getElementById("contactSubmitBtn");

      if (formEyebrow) formEyebrow.textContent = data.form.eyebrow;
      if (formTitle) formTitle.textContent = data.form.title;
      if (submitBtn) submitBtn.textContent = data.form.submitText;

      if (propertySelect && Array.isArray(data.form.propertyOptions)) {
        const optionsHtml = data.form.propertyOptions
          .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
          .join("");
        propertySelect.innerHTML = `<option value="">Choose a category</option>${optionsHtml}`;
      }
    }

    const mapEl = document.getElementById("contactMap");
    if (mapEl && data.map) {
      const m = data.map;
      mapEl.innerHTML = `
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(m.eyebrow)}</span>
            <h2>${escapeHtml(m.title)}</h2>
          </div>
          <div class="map-frame">
            <iframe title="${escapeHtml(m.mapTitle)}" src="${escapeHtml(m.mapEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
          ${m.note ? `<p class="sample-note">${escapeHtml(m.note)}</p>` : ""}
        </div>
      `;
    }
  }

  // Initialize shared chrome + current page content
  renderHeader();
  renderCta();
  renderFooter();

  const page = document.body.dataset.page;
  if (page === "home") {
    renderHomePage();
  } else if (page === "about") {
    renderAboutPage();
  } else if (page === "projects") {
    renderProjectsPage();
  } else if (page === "hotels" || page === "villas" || page === "plots" || page === "houses") {
    renderCategoryPage(page);
  } else if (page === "sindu-villas") {
    renderSinduVillasPage();
  } else if (page === "contact") {
    renderContactPage();
  }
})();

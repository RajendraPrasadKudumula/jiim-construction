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
  const isHttp = location.protocol === "http:" || location.protocol === "https:";
  const siteBaseUrl = new URL(document.body.dataset.root || "./", location.href).href;

  function resolvePath(path) {
    if (!path) return "";
    if (/^(https?:|mailto:|tel:|#|\/)/i.test(path)) {
      return path;
    }
    const clean = path.replace(/^\.\//, "");
    if (isHttp) {
      const resolved = new URL(clean, siteBaseUrl);
      return resolved.pathname + resolved.search + resolved.hash;
    }
    return (document.body.dataset.root || "./") + clean;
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
    contact: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    calendar: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M16 2.5v4M8 2.5v4M3 9.5h18"/></svg>',
    whatsapp: '<svg class="nav-icon nav-icon--wa" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9.5 9.5c.3 1.8 2.2 3.7 4 4l1.2-.8 1.8.8v1.4a1.5 1.5 0 0 1-1.6 1.5c-4-.3-7.3-3.6-7.6-7.6a1.5 1.5 0 0 1 1.5-1.6H10l.7 1.7-1.2.6Z"/></svg>'
  };

  /* Handcrafted geometric 1.5px architectural vector icons (zero bitmap/AI clipart) */
  const ABOUT_ICONS = {
    location: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s6-5.3 6-10.5A6 6 0 1 0 6 10.5C6 15.7 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2.2"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/></svg>',
    crest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 19 8v8l-7 5-7-5V8l7-5Z"/><path d="M12 8v8M8.5 11.5 12 8l3.5 3.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2.5 12H5M19 12h2.5M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="15.6 8.4 13.6 13.6 8.4 15.6 10.4 10.4 15.6 8.4"/><circle cx="12" cy="12" r="1"/></svg>',
    ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V5a1 1 0 0 1 1-1h3v13h11v3a1 1 0 0 1-1 1H4Z"/><path d="M8 8h2M8 12h2M12 17v2M16 17v2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4.5 6.2V12c0 4.6 3.2 8.2 7.5 9.3 4.3-1.1 7.5-4.7 7.5-9.3V6.2L12 3Z"/><path d="m9.2 12.2 2 2 3.8-4"/></svg>',
    vision: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6.2 6 12 6s9.5 6 9.5 6-3.7 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.8"/></svg>',
    pillar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14M6.5 7.5h11M7.5 7.5v10M12 7.5v10M16.5 7.5v10M5 20.5h14M6 17.5h12"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.5 8.5 4.5L12 12.5 3.5 8 12 3.5Z"/><path d="m3.5 12 8.5 4.5 8.5-4.5"/><path d="m3.5 16 8.5 4.5 8.5-4.5"/></svg>'
  };

  function getAboutIcon(key) {
    return ABOUT_ICONS[key] || ABOUT_ICONS.crest;
  }

  const PORTFOLIO_SUB_IDS = new Set(["projects", "hotels", "villas", "plots", "houses", "sindu-villas"]);
  const PORTFOLIO_CARDS = {
    hotels: {
      subtitle: "Hospitality & stays",
      image: "assets/images/projects/hotels/hospitality.jpg"
    },
    villas: {
      subtitle: "Featuring Sindu Villas",
      image: "assets/images/projects/villas/luxury-villas.jpg"
    },
    plots: {
      subtitle: "Planned land parcels",
      image: "assets/images/projects/plots/residential-plots.jpg"
    },
    houses: {
      subtitle: "Custom homes",
      image: "assets/images/projects/houses/residential-houses.jpg"
    }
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
    const activeTopId = PORTFOLIO_SUB_IDS.has(activePage) ? "projects" : activePage;
    const topNavItems = settings.navigation.filter((item) => !PORTFOLIO_CARDS[item.id]);
    const subNavItems = settings.navigation.filter((item) => Boolean(PORTFOLIO_CARDS[item.id]));

    const subCardsHtml = subNavItems
      .map((sub, idx) => {
        const meta = PORTFOLIO_CARDS[sub.id];
        const isSubActive = sub.id === activePage;
        return `
          <a class="nav-mega-card${isSubActive ? " is-active" : ""}" style="--mega-i:${idx}" data-sub-nav-id="${escapeHtml(sub.id)}" href="${resolvePath(sub.url)}">
            <span class="nav-mega-thumb">
              <img src="${resolvePath(meta.image)}" alt="${escapeHtml(sub.label)}" width="52" height="52" loading="eager">
            </span>
            <span class="nav-mega-meta">
              <strong>${escapeHtml(sub.label)}</strong>
              <small>${escapeHtml(meta.subtitle)}</small>
            </span>
          </a>
        `;
      })
      .join("");

    const navItemsHtml = topNavItems
      .map((item, idx) => {
        const isActive = item.id === activeTopId;
        const iconSvg = NAV_ICONS[item.id] || "";
        const labelHtml = buildRollLabelHtml(item.label);

        if (item.id === "projects") {
          return `
            <li class="nav-item nav-item--has-menu" id="projectsNavItem" style="--nav-i:${idx}">
              <a class="nav-link${isActive ? " active" : ""}" data-nav-id="projects" href="${resolvePath(item.url)}" aria-label="${escapeHtml(item.label)}" aria-haspopup="true" aria-expanded="false"${isActive ? ' aria-current="page"' : ""}>
                ${iconSvg}${labelHtml}<span class="nav-caret" aria-hidden="true">▾</span>
              </a>
              <div class="nav-mega-drawer" id="projectsMegaDrawer" role="region" aria-label="Developments Portfolio">
                <div class="nav-mega-header">
                  <span>PORTFOLIO · TIRUPATI</span>
                  <a class="nav-mega-all${activePage === "projects" ? " is-active" : ""}" data-sub-nav-id="projects" href="${resolvePath(item.url)}">All Projects ↗</a>
                </div>
                <div class="nav-mega-grid">
                  ${subCardsHtml}
                </div>
                <a class="nav-mega-featured${activePage === "sindu-villas" ? " is-active" : ""}" data-sub-nav-id="sindu-villas" href="${resolvePath("pages/sindu-villas.html")}">
                  <span class="nav-mega-badge">FEATURED</span>
                  <span class="nav-mega-featured-copy"><strong>Sindu Villas</strong> · 4BHK Podium Villas, Tirupati</span>
                  <span class="nav-mega-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </li>
          `;
        }

        return `
          <li class="nav-item" style="--nav-i:${idx}">
            <a class="nav-link${isActive ? " active" : ""}" data-nav-id="${escapeHtml(item.id)}" href="${resolvePath(item.url)}" aria-label="${escapeHtml(item.label)}"${isActive ? ' aria-current="page"' : ""}>
              ${iconSvg}${labelHtml}
            </a>
          </li>
        `;
      })
      .join("");

    const actions = settings.headerActions || {};
    const waDigits = String(actions.whatsappNumber || "").replace(/\D/g, "");
    const waHref = waDigits
      ? `https://wa.me/${waDigits}?text=${encodeURIComponent(actions.whatsappMessage || "Hello JIM Developers")}`
      : resolvePath("pages/contact.html#enquiry");
    const waHtml = waDigits
      ? `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn-action-pill nav-whatsapp" aria-label="${escapeHtml(actions.whatsappAriaLabel || "Chat on WhatsApp")}" title="${escapeHtml(actions.whatsappAriaLabel || "WhatsApp Concierge")}">${NAV_ICONS.whatsapp}<span class="nav-wa-label">WhatsApp</span></a>`
      : "";
    const visitHtml = actions.visitUrl
      ? `<a href="${resolvePath(actions.visitUrl)}" class="btn-action-pill nav-visit" aria-label="${escapeHtml(actions.visitAriaLabel || "Schedule a Site Visit")}" title="${escapeHtml(actions.visitAriaLabel || "Schedule a Site Visit")}">${NAV_ICONS.calendar}<span class="nav-visit-label">${escapeHtml(actions.visitLabel || "Site Visit")}</span></a>`
      : "";

    header.innerHTML = `
      <nav class="navbar container-fluid" aria-label="Main navigation">
        <a class="navbar-brand" href="${resolvePath(settings.brand.homeUrl)}">
          <span class="brand-mark">
            <img id="navBrandLogo" src="${resolvePath(settings.brand.logo)}" alt="${escapeHtml(settings.brand.logoAlt)}" width="76" height="60">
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
          <div class="nav-drawer-footer">
            <div class="nav-quick-actions">
              ${waHtml}
              ${visitHtml}
            </div>
            <a href="${resolvePath(settings.headerButton.url)}" class="btn btn-gold nav-cta" aria-label="${escapeHtml(settings.headerButton.label)}">
              ${buildRollLabelHtml(settings.headerButton.label)}
              <span class="nav-cta-arrow" aria-hidden="true">↗</span>
            </a>
            <div class="nav-drawer-meta" aria-hidden="true">Tirupati, Andhra Pradesh · Designing Dreams &amp; Building Legacies</div>
          </div>
        </div>
        <span class="nav-scroll-progress" id="navScrollProgress" aria-hidden="true"></span>
      </nav>
    `;

    initHeaderBehavior(header);
    initNavIndicator();
    initIntroAnimation(header, settings);
  }

  function initHeaderBehavior(header) {
    const toggler = document.getElementById("navToggler");
    const navCollapse = document.getElementById("mainNav");
    const projectsItem = document.getElementById("projectsNavItem");
    const projectsTrigger = projectsItem ? projectsItem.querySelector('.nav-link[data-nav-id="projects"]') : null;
    let megaCloseTimer = 0;

    const setMegaOpen = (open) => {
      if (!projectsItem) return;
      clearTimeout(megaCloseTimer);
      projectsItem.classList.toggle("is-open", open);
      if (projectsTrigger) {
        projectsTrigger.setAttribute("aria-expanded", String(open));
      }
    };

    const closeMenu = () => {
      setMegaOpen(false);
      if (toggler && navCollapse) {
        navCollapse.classList.remove("show");
        toggler.setAttribute("aria-expanded", "false");
      }
      header.classList.remove("is-menu-open");
      document.body.classList.remove("nav-drawer-open");
    };
    window.__jimCloseMenu = closeMenu;

    if (projectsItem) {
      projectsItem.addEventListener("pointerenter", () => {
        if (window.innerWidth <= 991) return;
        setMegaOpen(true);
      });

      projectsItem.addEventListener("pointerleave", () => {
        if (window.innerWidth <= 991) return;
        megaCloseTimer = setTimeout(() => setMegaOpen(false), 120);
      });

      projectsItem.addEventListener("focusin", () => {
        if (window.innerWidth <= 991) return;
        setMegaOpen(true);
      });

      projectsItem.addEventListener("focusout", (e) => {
        if (window.innerWidth <= 991) return;
        if (!projectsItem.contains(e.relatedTarget)) {
          setMegaOpen(false);
        }
      });
    }

    if (toggler && navCollapse) {
      toggler.addEventListener("click", () => {
        const isOpen = navCollapse.classList.toggle("show");
        toggler.setAttribute("aria-expanded", String(isOpen));
        header.classList.toggle("is-menu-open", isOpen);
        document.body.classList.toggle("nav-drawer-open", isOpen);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          setMegaOpen(false);
          if (navCollapse.classList.contains("show")) {
            closeMenu();
            toggler.focus();
          }
        }
      });

      document.addEventListener("click", (e) => {
        if (!(e.target instanceof Element)) return;
        if (projectsItem && projectsItem.classList.contains("is-open") && !projectsItem.contains(e.target)) {
          setMegaOpen(false);
        }
        if (navCollapse.classList.contains("show") && !header.contains(e.target)) {
          closeMenu();
        }
      });

      window.addEventListener(
        "resize",
        () => {
          if (window.innerWidth > 991 && navCollapse.classList.contains("show")) {
            closeMenu();
          }
        },
        { passive: true }
      );
    }

    let isScrolled = window.scrollY > 26;
    header.classList.toggle("is-scrolled", isScrolled);

    const applyScrolledState = (next) => {
      if (next === isScrolled) return;
      isScrolled = next;
      header.classList.toggle("is-scrolled", isScrolled);
      setTimeout(() => {
        if (typeof window.__jimRefreshIndicator === "function") {
          window.__jimRefreshIndicator(true);
        }
      }, 360);
    };

    window.__jimSyncHeaderTop = () => {
      applyScrolledState(false);
    };

    const syncScrollProgress = () => {
      const progressBar = document.getElementById("navScrollProgress");
      if (!progressBar) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      progressBar.style.setProperty("--scroll-p", ratio.toFixed(4));
    };

    let progressRaf = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setMegaOpen(false);
      const nextScrolled = isScrolled ? y > 8 : y > 26;
      applyScrolledState(nextScrolled);
      if (!progressRaf) {
        progressRaf = window.requestAnimationFrame(() => {
          progressRaf = 0;
          syncScrollProgress();
        });
      }
    };
    syncScrollProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncScrollProgress, { passive: true });
  }

  function initNavIndicator() {
    const navList = document.getElementById("navbarNav");
    const indicator = document.getElementById("navIndicator");
    if (!navList || !indicator) return;

    let links = Array.from(navList.querySelectorAll(".nav-link"));
    let activeLink = navList.querySelector(".nav-link.active");
    let isHovering = false;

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
      if (window.innerWidth <= 991 || !activeLink) {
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

    window.__jimRefreshIndicator = (instant) => {
      if (!isHovering && window.innerWidth > 991 && activeLink) {
        moveIndicator(measureLink(activeLink), false, Boolean(instant));
      }
    };

    window.__jimSyncNav = (pageId) => {
      const topId = PORTFOLIO_SUB_IDS.has(pageId) ? "projects" : pageId;
      links = Array.from(navList.querySelectorAll(".nav-link"));
      activeLink = null;
      links.forEach((link) => {
        const match = link.dataset.navId === topId;
        link.classList.toggle("active", match);
        if (match) {
          link.setAttribute("aria-current", "page");
          activeLink = link;
        } else {
          link.removeAttribute("aria-current");
        }
      });

      document.querySelectorAll("[data-sub-nav-id]").forEach((el) => {
        el.classList.toggle("is-active", el.dataset.subNavId === pageId);
      });

      isHovering = false;
      if (window.innerWidth <= 991 || !activeLink) {
        indicator.classList.remove("is-visible");
        return;
      }
      moveIndicator(measureLink(activeLink), false, false);
    };

    syncToActive(true);

    links.forEach((link) => {
      link.addEventListener("pointerenter", () => {
        if (window.innerWidth <= 991) return;
        isHovering = true;
        const m = measureLink(link);
        moveIndicator(m, !link.classList.contains("active"), false);
      });

      link.addEventListener("focus", () => {
        if (window.innerWidth <= 991) return;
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
      if (window.innerWidth <= 991) return;
      if (activeLink) {
        moveIndicator(measureLink(activeLink), false, false);
      } else {
        indicator.classList.remove("is-visible");
      }
    });

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => {
        if (!isHovering && window.innerWidth > 991 && activeLink) {
          moveIndicator(measureLink(activeLink), false, true);
        }
      });
      ro.observe(navList);
      if (activeLink) ro.observe(activeLink);
    }

    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth <= 991) {
          indicator.classList.remove("is-visible");
          return;
        }
        syncToActive(false);
      },
      { passive: true }
    );

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!isHovering && window.innerWidth > 991 && activeLink) {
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
    const logoSrc = resolvePath(settings.brand.logo);
    preloader.innerHTML = `
      <div class="jim-preloader-backdrop"></div>
      <div class="jim-preloader-stage">
        <div class="jim-preloader-logo">
          <!-- Stage 2: Deep green plaque backdrop & single decoded SVG emblem -->
          <div class="jim-preloader-plaque-bg"></div>
          <img class="jim-preloader-img" src="${logoSrc}" alt="">
          <!-- Stage 1: Golden border draws first around exact plaque bounds -->
          <svg class="jim-preloader-border-svg" viewBox="0 0 692 504" aria-hidden="true">
            <defs>
              <linearGradient id="preloaderBorderGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fff0a0"/>
                <stop offset="30%" stop-color="#e7a927"/>
                <stop offset="60%" stop-color="#ffdc65"/>
                <stop offset="100%" stop-color="#a9680b"/>
              </linearGradient>
            </defs>
            <rect class="jim-svg-border-draw" x="4" y="4" width="684" height="496" fill="none" stroke="url(#preloaderBorderGold)" stroke-width="8"/>
          </svg>
          <div class="jim-preloader-sheen-wrap">
            <div class="jim-preloader-sheen"></div>
          </div>
        </div>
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
    const mainImg = preloader.querySelector(".jim-preloader-img");
    const logoReady = Promise.all([
      mainImg && mainImg.decode
        ? Promise.race([mainImg.decode().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 350))])
        : Promise.resolve(),
      navLogoImg.decode
        ? Promise.race([navLogoImg.decode().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 350))])
        : Promise.resolve()
    ]);
    const domReady =
      document.readyState === "complete" || document.readyState === "interactive"
        ? Promise.resolve()
        : new Promise((resolve) => document.addEventListener("DOMContentLoaded", resolve, { once: true }));

    Promise.all([domReady, logoReady]).then(() => {
      if (!document.body.contains(preloader) || !introLogo) return;

      // Trigger CSS animations synchronously only after image decode finishes (zero stutter)
      requestAnimationFrame(() => {
        preloader.classList.add("is-animating");
      });

      setTimeout(() => {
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

        introLogo.style.transition = "transform 850ms cubic-bezier(0.22, 1, 0.36, 1)";
        introLogo.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;

        setTimeout(() => {
          header.classList.remove("is-intro-active");
        }, 380);

        let finished = false;
        const finishIntro = () => {
          if (finished) return;
          finished = true;
          navLogoImg.style.opacity = "1";
          header.classList.remove("is-intro-active");
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              navLogoImg.style.opacity = "";
              preloader.remove();
            });
          });
        };

        introLogo.addEventListener(
          "transitionend",
          (e) => {
            if (e.propertyName === "transform") finishIntro();
          },
          { once: true }
        );
        setTimeout(finishIntro, 940);
      }, 1360);
    });
  }

  function buildSplitWordsHtml(text, startIdx = 0, wordClass = "") {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean);
    return words
      .map((word, idx) => {
        const cls = wordClass ? ` ${wordClass}` : "";
        return `<span class="split-word-mask"><span class="split-word${cls}" style="--word-i:${startIdx + idx}">${escapeHtml(word)}</span></span>`;
      })
      .join(" ");
  }

  function buildSplitCharsHtml(text) {
    return Array.from(String(text || ""))
      .map((ch, idx) => {
        const safe = ch === " " ? "&nbsp;" : escapeHtml(ch);
        return `<span class="split-char-mask"><span class="split-char" style="--char-i:${idx}">${safe}</span></span>`;
      })
      .join("");
  }

  function buildRollLabelHtml(label) {
    const safe = escapeHtml(label);
    return `
      <span class="roll-label" aria-hidden="true">
        <span class="roll-track">
          <span class="roll-copy">${safe}</span>
          <span class="roll-copy roll-copy--clone">${safe}</span>
        </span>
      </span>
    `.trim();
  }

  function observeReveal(el, onReveal) {
    if (!el) return () => {};
    el.classList.remove("is-revealed");

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      el.classList.add("is-revealed");
      if (onReveal) onReveal();
      return () => {};
    }

    const trigger = () => {
      el.classList.add("is-revealed");
      if (onReveal) onReveal();
    };

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    if (rect.top < vh * 0.92 && rect.bottom > 0) {
      requestAnimationFrame(() => requestAnimationFrame(trigger));
      return () => {};
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          trigger();
          observer.disconnect();
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }

  function bindDepthParallax(el, amplitudePx = 8) {
    if (!el || !window.matchMedia || !window.matchMedia("(pointer: fine)").matches) {
      return () => {};
    }
    let rafId = 0;
    let nextX = "0px";
    let nextY = "0px";

    const commit = () => {
      rafId = 0;
      el.style.setProperty("--px", nextX);
      el.style.setProperty("--py", nextY);
    };

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dx = (e.clientX - rect.left) / rect.width - 0.5;
      const dy = (e.clientY - rect.top) / rect.height - 0.5;
      nextX = `${(-dx * amplitudePx * 2).toFixed(2)}px`;
      nextY = `${(-dy * amplitudePx * 2).toFixed(2)}px`;
      if (!rafId) rafId = window.requestAnimationFrame(commit);
    };

    const onLeave = () => {
      nextX = "0px";
      nextY = "0px";
      if (!rafId) rafId = window.requestAnimationFrame(commit);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }

  function renderCta() {
    if (typeof window.__jimCleanupCta === "function") {
      window.__jimCleanupCta();
      window.__jimCleanupCta = null;
    }

    const cta = document.getElementById("siteCta");
    const settings = window.SITE_SETTINGS;
    if (!cta || !settings || !settings.ctaSection) return;

    const c = settings.ctaSection;
    if (c.backgroundImage) {
      const resolvedBg = new URL(resolvePath(c.backgroundImage), document.baseURI).href;
      cta.style.setProperty("--cta-bg", `url("${resolvedBg}")`);
    }

    const line1Words = String(c.titleLine1 || "").trim().split(/\s+/).filter(Boolean);
    const fullTitle = `${c.titleLine1} ${c.titleLine2}`.trim();

    cta.innerHTML = `
      <div class="cta-backdrop" aria-hidden="true"></div>
      <div class="cta-portal-frame" aria-hidden="true">
        <span class="cta-corner cta-corner--tl"></span>
        <span class="cta-corner cta-corner--tr"></span>
        <span class="cta-corner cta-corner--bl"></span>
        <span class="cta-corner cta-corner--br"></span>
      </div>
      <div class="container text-center cta-inner">
        <span class="eyebrow cta-eyebrow">
          <span class="cta-rule" aria-hidden="true"></span>
          <span class="cta-eyebrow-text">${escapeHtml(c.eyebrow)}</span>
          <span class="cta-rule" aria-hidden="true"></span>
        </span>
        <h2 class="cta-title" aria-label="${escapeHtml(fullTitle)}">
          <span class="cta-line">${buildSplitWordsHtml(c.titleLine1, 0)}</span>
          <span class="cta-line cta-line--accent">${buildSplitWordsHtml(c.titleLine2, line1Words.length, "split-word--gold")}</span>
        </h2>
        <span class="cta-title-underline" aria-hidden="true"></span>
        <p class="cta-copy">${escapeHtml(c.description)}</p>
        <div class="cta-actions">
          <a class="btn btn-gold btn-interactive" href="${resolvePath(c.primaryButtonUrl)}" aria-label="${escapeHtml(c.primaryButtonText)}">${buildRollLabelHtml(c.primaryButtonText)}</a>
          <a class="btn btn-outline-light btn-interactive" href="${resolvePath(c.secondaryButtonUrl)}" aria-label="${escapeHtml(c.secondaryButtonText)}">${buildRollLabelHtml(c.secondaryButtonText)}</a>
        </div>
      </div>
    `;

    const primaryBtn = cta.querySelector(".btn-gold");
    const secondaryBtn = cta.querySelector(".btn-outline-light");
    const onPrimaryEnter = () => cta.classList.add("is-primed");
    const onPrimaryLeave = () => cta.classList.remove("is-primed");
    const onSecondaryEnter = () => cta.classList.add("is-visiting");
    const onSecondaryLeave = () => cta.classList.remove("is-visiting");

    if (primaryBtn) {
      primaryBtn.addEventListener("pointerenter", onPrimaryEnter);
      primaryBtn.addEventListener("pointerleave", onPrimaryLeave);
    }
    if (secondaryBtn) {
      secondaryBtn.addEventListener("pointerenter", onSecondaryEnter);
      secondaryBtn.addEventListener("pointerleave", onSecondaryLeave);
    }

    const stopObserve = observeReveal(cta);
    const stopParallax = bindDepthParallax(cta, 8);

    window.__jimCleanupCta = () => {
      stopObserve();
      stopParallax();
      if (primaryBtn) {
        primaryBtn.removeEventListener("pointerenter", onPrimaryEnter);
        primaryBtn.removeEventListener("pointerleave", onPrimaryLeave);
      }
      if (secondaryBtn) {
        secondaryBtn.removeEventListener("pointerenter", onSecondaryEnter);
        secondaryBtn.removeEventListener("pointerleave", onSecondaryLeave);
      }
    };
  }

  function renderFooter() {
    if (typeof window.__jimCleanupFooter === "function") {
      window.__jimCleanupFooter();
      window.__jimCleanupFooter = null;
    }

    const footer = document.getElementById("siteFooter");
    const floatingBtn = document.getElementById("floatingContact");
    const settings = window.SITE_SETTINGS;
    if (!settings) return;

    if (footer && settings.footer) {
      const f = settings.footer;
      const exploreHtml = f.exploreLinks
        .map(
          (link, idx) =>
            `<a class="footer-roll-link" style="--item-i:${idx}" href="${resolvePath(link.url)}" aria-label="${escapeHtml(link.label)}">${buildRollLabelHtml(link.label)}</a>`
        )
        .join("");

      footer.innerHTML = `
        <div class="footer-top-rule" aria-hidden="true"></div>
        <div class="footer-glow" aria-hidden="true"></div>
        <div class="footer-marquee" aria-hidden="true">
          <div class="footer-marquee-track">
            <span>${escapeHtml(f.brandName)}</span><span class="footer-marquee-dot">◆</span>
            <span>DESIGNING DREAMS</span><span class="footer-marquee-dot">◆</span>
            <span>BUILDING LEGACIES</span><span class="footer-marquee-dot">◆</span>
            <span>TIRUPATI</span><span class="footer-marquee-dot">◆</span>
            <span>${escapeHtml(f.brandName)}</span><span class="footer-marquee-dot">◆</span>
            <span>DESIGNING DREAMS</span><span class="footer-marquee-dot">◆</span>
            <span>BUILDING LEGACIES</span><span class="footer-marquee-dot">◆</span>
            <span>TIRUPATI</span><span class="footer-marquee-dot">◆</span>
          </div>
        </div>
        <div class="container footer-inner">
          <div class="footer-grid">
            <div class="footer-col footer-col--brand">
              <a class="footer-brand-lockup" href="${resolvePath(settings.brand.homeUrl)}" aria-label="${escapeHtml(f.brandName)} — Home">
                <span class="footer-brand-mark">
                  <img src="${resolvePath(settings.brand.logo)}" alt="${escapeHtml(settings.brand.logoAlt)}" width="84" height="66" loading="lazy" decoding="async">
                </span>
                <span class="footer-brand-copy">
                  <span class="footer-brand">${buildSplitCharsHtml(f.brandName)}</span>
                  <span class="footer-brand-sub">${escapeHtml(settings.brand.tagline)}</span>
                </span>
              </a>
              <p class="footer-tagline" aria-label="${escapeHtml(f.tagline)}">${buildSplitWordsHtml(f.tagline, 0, "split-word--gold")}</p>
              <p class="footer-desc">${escapeHtml(f.description)}</p>
            </div>
            <div class="footer-col">
              <h4>${escapeHtml(f.exploreTitle)}</h4>
              <nav class="footer-links" aria-label="Footer navigation">
                ${exploreHtml}
              </nav>
            </div>
            <div class="footer-col">
              <h4>${escapeHtml(f.connectTitle)}</h4>
              <p class="footer-location">${escapeHtml(f.location)}</p>
              <a class="footer-roll-link footer-contact-link" href="${resolvePath(f.contactLinkUrl)}" aria-label="${escapeHtml(f.contactLinkLabel)}">${buildRollLabelHtml(f.contactLinkLabel)}</a>
              <p class="muted">${escapeHtml(f.note)}</p>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${escapeHtml(f.copyrightOwner)}. All rights reserved.</span>
            <div class="footer-bottom-right">
              <span>${escapeHtml(f.bottomRightText)}</span>
              <button type="button" class="footer-top-btn" id="footerBackToTop" aria-label="Back to top">${buildRollLabelHtml("Top ↑")}</button>
            </div>
          </div>
        </div>
      `;

      const topBtn = document.getElementById("footerBackToTop");
      const onTopClick = () => {
        const reduced =
          window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      };
      if (topBtn) topBtn.addEventListener("click", onTopClick);

      const stopObserve = observeReveal(footer);
      let rafFooter = 0;
      let fX = "50%";
      let fY = "30%";
      const hasFine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
      const commitFooter = () => {
        rafFooter = 0;
        footer.style.setProperty("--mx", fX);
        footer.style.setProperty("--my", fY);
      };
      const onFooterMove = (e) => {
        const r = footer.getBoundingClientRect();
        if (!r.width || !r.height) return;
        fX = `${(((e.clientX - r.left) / r.width) * 100).toFixed(2)}%`;
        fY = `${(((e.clientY - r.top) / r.height) * 100).toFixed(2)}%`;
        if (!rafFooter) rafFooter = window.requestAnimationFrame(commitFooter);
      };
      if (hasFine) {
        footer.addEventListener("pointermove", onFooterMove, { passive: true });
      }

      window.__jimCleanupFooter = () => {
        stopObserve();
        if (rafFooter) window.cancelAnimationFrame(rafFooter);
        if (hasFine) footer.removeEventListener("pointermove", onFooterMove);
        if (topBtn) topBtn.removeEventListener("click", onTopClick);
      };
    }

    if (floatingBtn && settings.floatingContact) {
      floatingBtn.href = resolvePath(settings.floatingContact.url);
      floatingBtn.setAttribute("aria-label", settings.floatingContact.ariaLabel);
    }
  }

  function renderProjectCard(item, includeCategory, index = 0) {
    const categoryAttr = includeCategory ? ` data-category="${escapeHtml(item.category || "")}"` : "";
    const cardNumber = String((index || 0) + 1).padStart(2, "0");
    const ctaText = item.linkText || "Explore";
    return `
      <article class="project-card"${categoryAttr}>
        <div class="card-3d-shell">
          <div class="card-glint" aria-hidden="true"></div>
          <a href="${resolvePath(item.url)}" class="card-photo" aria-label="${escapeHtml(item.title)} — ${escapeHtml(ctaText)}">
            <img src="${resolvePath(item.image)}" width="1100" height="733" alt="${escapeHtml(item.imageAlt || item.title)}" loading="lazy" decoding="async">
            <span class="card-photo-scrim" aria-hidden="true"></span>
            <span class="card-corner card-corner--tr" aria-hidden="true"></span>
            <span class="card-corner card-corner--bl" aria-hidden="true"></span>
            <span class="card-index-pill" aria-hidden="true">${cardNumber}</span>
          </a>
          <div class="card-content">
            <span class="eyebrow">${escapeHtml(item.eyebrow)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
            <a class="text-link" href="${resolvePath(item.url)}">${escapeHtml(ctaText)} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </article>
    `;
  }

  function renderBrandVisual(row) {
    if (row.type === "single-image") {
      return `
        <figure class="brand-visual">
          <img class="brand-logo" src="${resolvePath(row.image)}" alt="${escapeHtml(row.imageAlt)}" loading="eager" decoding="async">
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
          <img src="${resolvePath(tile.image)}" width="${tile.width}" height="${tile.height}" alt="${escapeHtml(tile.alt || "")}" loading="eager" decoding="async">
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

    const cleanKicker = String(row.kicker || "").replace(/^\d+\s*\/\s*/, "");

    return `
      <div class="brand-copy">
        <span class="brand-kicker">${escapeHtml(cleanKicker)}</span>
        <h3 id="${escapeHtml(row.id)}">${escapeHtml(row.title)}</h3>
        ${extraHtml}
      </div>
    `;
  }

  function initBrandScrollStage() {
    if (typeof window.__jimCleanupBrandStage === "function") {
      window.__jimCleanupBrandStage();
      window.__jimCleanupBrandStage = null;
    }

    const track = document.getElementById("brandStageTrack");
    const pin = document.getElementById("brandStagePin");
    const viewport = document.getElementById("brandStageViewport");
    const slides = track ? Array.from(track.querySelectorAll(".brand-slide")) : [];
    if (!track || !pin || !viewport || slides.length < 2) return;

    const total = slides.length;
    let activeIdx = 0;
    let stickyTop = 94;
    let maxTravel = 1;
    let rafId = 0;

    const getHeaderClearance = () => {
      const header = document.getElementById("siteHeader");
      const h = header ? header.getBoundingClientRect().height : 84;
      const gap = window.innerWidth <= 767 ? 10 : 18;
      return Math.round(h + gap);
    };

    const setActiveSlide = (nextIdx) => {
      const clamped = Math.max(0, Math.min(total - 1, nextIdx));
      if (clamped === activeIdx) return;
      activeIdx = clamped;

      const side = activeIdx % 2 === 1 ? "right" : "left";
      pin.dataset.activeSide = side;
      viewport.dataset.activeSide = side;

      slides.forEach((slide, idx) => {
        const isCurrent = idx === activeIdx;
        slide.classList.toggle("is-active", isCurrent);
        slide.classList.toggle("is-before", idx < activeIdx);
        slide.classList.toggle("is-after", idx > activeIdx);
        slide.setAttribute("aria-hidden", isCurrent ? "false" : "true");
      });
    };

    const layoutStage = () => {
      stickyTop = getHeaderClearance();
      pin.style.top = `${stickyTop}px`;

      const isMobile = window.innerWidth <= 767;
      const stepTravel = isMobile ? 95 : 120;
      const travel = stepTravel * (total - 1) + 20;
      const pinH = pin.offsetHeight || 500;
      const availableH = Math.max(320, window.innerHeight - stickyTop - 16);

      if (pinH <= availableH) {
        track.style.minHeight = `${Math.round(pinH + travel)}px`;
        maxTravel = Math.max(1, track.offsetHeight - pinH);
      } else {
        track.style.minHeight = `${Math.round(pinH + travel * 0.85)}px`;
        maxTravel = Math.max(1, track.offsetHeight - availableH);
      }
    };

    const updateFromScroll = () => {
      rafId = 0;
      const rect = track.getBoundingClientRect();
      const raw = (stickyTop - rect.top) / maxTravel;
      const progress = Math.max(0, Math.min(1, raw));
      const targetIdx = Math.min(total - 1, Math.floor(progress * (total - 0.001)));
      setActiveSlide(targetIdx);
    };

    const requestUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    const onResize = () => {
      layoutStage();
      requestUpdate();
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    layoutStage();
    updateFromScroll();
    window.requestAnimationFrame(() => {
      layoutStage();
      updateFromScroll();
    });

    window.__jimCleanupBrandStage = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", onResize);
    };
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
      const slidesHtml = b.rows
        .map((row, idx) => {
          const isReverse = idx % 2 === 1;
          const visual = renderBrandVisual(row);
          const copy = renderBrandCopy(row);
          const stateClass = idx === 0 ? "is-active" : "is-after";
          return `
            <article
              id="${escapeHtml(row.id)}-slide"
              class="brand-slide${isReverse ? " brand-slide--reverse" : ""} ${stateClass}"
              data-brand-index="${idx}"
              aria-labelledby="${escapeHtml(row.id)}"
              aria-hidden="${idx === 0 ? "false" : "true"}">
              ${visual}${copy}
            </article>
          `;
        })
        .join("");

      brandSection.innerHTML = `
        <div class="container">
          <div class="brand-stage-track" id="brandStageTrack">
            <div class="brand-stage-pin" id="brandStagePin" data-active-side="left">
              <div class="brand-intro">
                <span class="brand-kicker">${escapeHtml(b.kicker)}</span>
                <h2 id="brand-title">${escapeHtml(b.title)}</h2>
                <p>${escapeHtml(b.description)}</p>
              </div>
              <div class="brand-stage-viewport" id="brandStageViewport" data-active-side="left">
                ${slidesHtml}
              </div>
              <div class="brand-signoff">${escapeHtml(b.signoff)}</div>
            </div>
          </div>
        </div>
      `;

      initBrandScrollStage();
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
            ${cs.items.map((item, idx) => renderProjectCard(item, false, idx)).join("")}
          </div>
        </div>
      `;
    }
  }

  const INNER_HERO_META = {
    about: {
      fx: "tide",
      bg: "assets/images/pages/about-architecture.jpg",
      crumbs: [{ label: "Home", url: "index.html" }, { label: "About Us" }],
      pills: ["Tirupati, Andhra Pradesh", "The Signature Wing"]
    },
    projects: {
      fx: "blueprint",
      bg: "assets/images/projects/sindu-villas/sindu-villas.jpg",
      crumbs: [{ label: "Home", url: "index.html" }, { label: "Projects" }],
      stats: [
        { icon: "grid", value: "4 Asset Verticals", label: "Hotels · Villas · Plots · Homes" },
        { icon: "crest", value: "Sindu Villas", label: "Featured 4BHK Podium Landmark" },
        { icon: "location", value: "Tirupati Region", label: "Masterplanned Growth Corridors" }
      ]
    },
    hotels: {
      fx: "blueprint",
      bg: "assets/images/projects/hotels/hospitality.jpg",
      crumbs: [{ label: "Home", url: "index.html" }, { label: "Projects", url: "pages/projects.html" }, { label: "Hotels" }],
      stats: [
        { icon: "pillar", value: "JIM Hotels", label: "Boutique & Business Hospitality" },
        { icon: "compass", value: "Guest Flow", label: "Arrival Courtyards & Dining" },
        { icon: "layers", value: "Enduring Stone", label: "Hospitality-Grade Materials" }
      ]
    },
    villas: {
      fx: "blueprint",
      bg: "assets/images/projects/villas/luxury-villas.jpg",
      crumbs: [{ label: "Home", url: "index.html" }, { label: "Projects", url: "pages/projects.html" }, { label: "Luxury Villas" }],
      stats: [
        { icon: "crest", value: "Podium Villas", label: "Elevated Private Courtyards" },
        { icon: "sun", value: "Daylight & Air", label: "Double-Height Living Spans" },
        { icon: "location", value: "Sindu Villas", label: "Signature Villa Showcase" }
      ]
    },
    plots: {
      fx: "blueprint",
      bg: "assets/images/projects/plots/residential-plots.jpg",
      crumbs: [{ label: "Home", url: "index.html" }, { label: "Projects", url: "pages/projects.html" }, { label: "Residential Plots" }],
      stats: [
        { icon: "grid", value: "Clean Layouts", label: "Wide Boulevards & Drainage" },
        { icon: "compass", value: "Clear Bounds", label: "East & West Facing Parcels" },
        { icon: "shield", value: "Long-Term Value", label: "Future-Ready Residential Land" }
      ]
    },
    houses: {
      fx: "blueprint",
      bg: "assets/images/projects/houses/residential-houses.jpg",
      crumbs: [{ label: "Home", url: "index.html" }, { label: "Projects", url: "pages/projects.html" }, { label: "Residential Houses" }],
      stats: [
        { icon: "ruler", value: "Custom Build", label: "Independent & Duplex Homes" },
        { icon: "sun", value: "Vastu Clarity", label: "Balanced Rooms & Courtyards" },
        { icon: "shield", value: "Turnkey Care", label: "Structural Discipline Start to Finish" }
      ]
    },
    "sindu-villas": {
      fx: "blueprint",
      bg: "assets/images/projects/sindu-villas/sindu-villas.jpg",
      crumbs: [
        { label: "Home", url: "index.html" },
        { label: "Luxury Villas", url: "pages/villas.html" },
        { label: "Sindu Villas" }
      ],
      stats: [
        { icon: "crest", value: "4BHK + Penthouse", label: "Signature Podium Concept" },
        { icon: "compass", value: "East & West", label: "Vastu-Oriented Residences" },
        { icon: "location", value: "Tirupati", label: "Featured Address Enquiry" }
      ]
    },
    contact: {
      fx: "tide",
      bg: "assets/images/pages/cta-background.jpg",
      crumbs: [{ label: "Home", url: "index.html" }, { label: "Contact" }],
      stats: [
        { icon: "location", value: "Tirupati Office", label: "Andhra Pradesh Development Hub" },
        { icon: "compass", value: "Site Visits", label: "Guided On-Site Walkthroughs" },
        { icon: "shield", value: "Direct Desk", label: "WhatsApp & Enquiry Response" }
      ]
    }
  };

  function renderInnerHero(targetId, hero) {
    const el = document.getElementById(targetId);
    if (!el || !hero) return;

    const pageId = document.body.dataset.page || "";
    const meta = INNER_HERO_META[pageId];
    if (meta && meta.bg) {
      const resolvedBg = new URL(resolvePath(meta.bg), document.baseURI).href;
      el.style.setProperty("--inner-hero-bg", `url("${resolvedBg}")`);
    }

    const fxMode = (meta && meta.fx) || "blueprint";
    el.classList.add("inner-hero--fx", `inner-hero--${fxMode}`);

    const breadcrumbHtml =
      meta && meta.crumbs
        ? `<nav class="hero-breadcrumb" aria-label="Breadcrumb">${meta.crumbs
            .map((c, idx) => {
              const sep = idx > 0 ? '<span aria-hidden="true">/</span>' : "";
              if (c.url) {
                return `${sep}<a href="${resolvePath(c.url)}">${escapeHtml(c.label)}</a>`;
              }
              return `${sep}<span aria-current="page">${escapeHtml(c.label)}</span>`;
            })
            .join("")}</nav>`
        : "";

    const statsHtml =
      meta && meta.stats && meta.stats.length
        ? `<div class="about-hero-rail" aria-label="Page highlights">${meta.stats
            .map(
              (item) => `
                <div class="about-hero-stat">
                  <span class="about-stat-icon">${getAboutIcon(item.icon)}</span>
                  <div class="about-stat-copy">
                    <strong>${escapeHtml(item.value)}</strong>
                    <span>${escapeHtml(item.label)}</span>
                  </div>
                </div>
              `
            )
            .join("")}</div>`
        : "";

    const heroBtnHtml =
      hero.buttonText && hero.buttonUrl
        ? `<div class="inner-hero-actions"><a class="btn btn-gold" href="${resolvePath(hero.buttonUrl)}">${escapeHtml(hero.buttonText)}</a></div>`
        : "";

    const pillsHtml =
      !statsHtml && meta && meta.pills && meta.pills.length
        ? `<div class="inner-hero-meta">${meta.pills
            .map((pill) => `<span class="inner-hero-pill">${escapeHtml(pill)}</span>`)
            .join("")}</div>`
        : "";

    if (statsHtml) {
      el.innerHTML = `
        <canvas class="about-tide-canvas" id="innerHeroCanvas" aria-hidden="true"></canvas>
        <div class="container about-hero-grid">
          <div class="about-hero-main">
            ${breadcrumbHtml}
            <span class="eyebrow">${escapeHtml(hero.eyebrow)}</span>
            <h1>${escapeHtml(hero.title)}</h1>
            <p>${escapeHtml(hero.description)}</p>
            ${heroBtnHtml}
          </div>
          ${statsHtml}
        </div>
      `;
    } else {
      el.innerHTML = `
        <canvas class="about-tide-canvas" id="innerHeroCanvas" aria-hidden="true"></canvas>
        <div class="container">
          ${breadcrumbHtml}
          <span class="eyebrow">${escapeHtml(hero.eyebrow)}</span>
          <h1>${escapeHtml(hero.title)}</h1>
          <p>${escapeHtml(hero.description)}</p>
          ${heroBtnHtml}
          ${pillsHtml}
        </div>
      `;
    }

    initInnerHeroCanvas(el, "innerHeroCanvas", fxMode);
  }

  function initInnerHeroCanvas(heroEl, canvasId, mode) {
    if (typeof window.__jimCleanupAboutHero === "function") {
      window.__jimCleanupAboutHero();
      window.__jimCleanupAboutHero = null;
    }

    const canvas = document.getElementById(canvasId);
    if (!canvas || !heroEl) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isBlueprint = mode === "blueprint";

    let w = 0;
    let h = 0;
    let dpr = 1;
    let rafId = 0;
    let t = 0;

    const pointer = {
      x: 0.62,
      y: 0.45,
      tx: 0.62,
      ty: 0.45,
      vx: 0,
      vy: 0,
      speed: 0,
      active: false,
      lastDistX: 0,
      lastDistY: 0
    };

    const ripples = [];
    const waves = [
      { yRatio: 0.28, amp: 14, freq: 0.0042, speed: 0.011, alpha: 0.14, color: "22, 72, 54", goldAlpha: 0.14 },
      { yRatio: 0.44, amp: 18, freq: 0.0054, speed: -0.009, alpha: 0.18, color: "18, 56, 43", goldAlpha: 0.18 },
      { yRatio: 0.6, amp: 22, freq: 0.0038, speed: 0.014, alpha: 0.22, color: "28, 78, 59", goldAlpha: 0.22 },
      { yRatio: 0.76, amp: 16, freq: 0.0062, speed: -0.012, alpha: 0.26, color: "13, 42, 32", goldAlpha: 0.25 },
      { yRatio: 0.89, amp: 12, freq: 0.0074, speed: 0.016, alpha: 0.32, color: "9, 28, 22", goldAlpha: 0.2 }
    ];

    const resize = () => {
      const rect = heroEl.getBoundingClientRect();
      w = Math.max(300, Math.round(rect.width));
      h = Math.max(240, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReduced) drawFrame();
    };

    const spawnRipple = (px, py, strength) => {
      ripples.push({
        x: px,
        y: py,
        r: isBlueprint ? 6 : 10,
        maxR: Math.min(200, Math.max(115, strength * 8 + 115)),
        alpha: isBlueprint ? Math.min(0.48, 0.28 + strength * 0.012) : Math.min(0.42, 0.22 + strength * 0.012)
      });
      if (ripples.length > 14) ripples.shift();
    };

    function drawTideFrame(curX, curY) {
      const glowRadius = Math.max(240, w * 0.32);
      const glow = ctx.createRadialGradient(curX, curY, 0, curX, curY, glowRadius);
      glow.addColorStop(0, pointer.active ? "rgba(198, 166, 103, 0.22)" : "rgba(198, 166, 103, 0.11)");
      glow.addColorStop(0.45, pointer.active ? "rgba(33, 86, 65, 0.22)" : "rgba(24, 62, 48, 0.12)");
      glow.addColorStop(1, "rgba(10, 29, 23, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const stepX = w > 720 ? 18 : 14;
      const pushRadius = Math.max(170, w * 0.22);
      const wakeStrength = pointer.active ? 26 + Math.min(28, pointer.speed * 1.4) : 10;

      waves.forEach((wave, idx) => {
        const baseY = h * wave.yRatio;
        const crestPts = [];

        ctx.beginPath();
        for (let x = -stepX; x <= w + stepX; x += stepX) {
          const dx = x - curX;
          const distSq = dx * dx + Math.pow(baseY - curY, 2) * 1.35;
          const influence = Math.exp(-distSq / (pushRadius * pushRadius));
          const flowBias = pointer.vx * 0.9;

          const primary = Math.sin(x * wave.freq + t * wave.speed * 60 + idx * 1.25) * wave.amp;
          const secondary = Math.cos(x * (wave.freq * 1.7) - t * wave.speed * 38 + idx) * (wave.amp * 0.38);
          const tidePull =
            influence *
            (Math.sin(dx * 0.025 - t * 2.4) * wakeStrength * 0.55 +
              (curY < baseY ? 1 : -1) * wakeStrength * 0.45 +
              flowBias * 0.25);

          const y = baseY + primary + secondary + tidePull;
          crestPts.push([x, y]);
          if (x === -stepX) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.lineTo(w + stepX, h + 12);
        ctx.lineTo(-stepX, h + 12);
        ctx.closePath();

        const waterGrad = ctx.createLinearGradient(0, baseY - 24, 0, h);
        waterGrad.addColorStop(0, `rgba(${wave.color}, ${wave.alpha})`);
        waterGrad.addColorStop(1, "rgba(8, 24, 18, 0.04)");
        ctx.fillStyle = waterGrad;
        ctx.fill();

        ctx.beginPath();
        crestPts.forEach((pt, pIdx) => {
          if (pIdx === 0) ctx.moveTo(pt[0], pt[1]);
          else ctx.lineTo(pt[0], pt[1]);
        });
        const strokeAlpha = wave.goldAlpha + (pointer.active ? 0.14 : 0);
        ctx.strokeStyle = `rgba(225, 197, 137, ${strokeAlpha.toFixed(3)})`;
        ctx.lineWidth = idx === waves.length - 2 ? 1.45 : 1.05;
        ctx.stroke();
      });

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.25;
        rp.alpha *= 0.968;
        if (rp.r >= rp.maxR || rp.alpha <= 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r * 1.42, rp.r * 0.52, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(225, 197, 137, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }
    }

    function drawBlueprintFrame(curX, curY) {
      const parallaxX = ((curX / Math.max(1, w)) - 0.5) * -18;
      const parallaxY = ((curY / Math.max(1, h)) - 0.5) * -12;

      // 1. Soft champagne-gold architectural drafting lamp glow tracking pointer
      const lampRadius = Math.max(250, w * 0.34);
      const lamp = ctx.createRadialGradient(curX, curY, 0, curX, curY, lampRadius);
      lamp.addColorStop(0, pointer.active ? "rgba(225, 197, 137, 0.22)" : "rgba(198, 166, 103, 0.11)");
      lamp.addColorStop(0.45, pointer.active ? "rgba(42, 104, 78, 0.18)" : "rgba(28, 72, 56, 0.1)");
      lamp.addColorStop(1, "rgba(10, 29, 23, 0)");
      ctx.fillStyle = lamp;
      ctx.fillRect(0, 0, w, h);

      // 2. Subtle architectural module grid with parallax & interactive node beams
      const cell = w > 720 ? 64 : 52;
      const driftX = ((t * 9) % cell) + parallaxX;
      const driftY = parallaxY;
      const cols = Math.ceil(w / cell) + 2;
      const rows = Math.ceil(h / cell) + 2;
      const beamDist = Math.min(230, Math.max(150, w * 0.2));

      ctx.strokeStyle = "rgba(198, 166, 103, 0.055)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = -1; c <= cols; c++) {
        const gx = c * cell + (driftX % cell);
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
      }
      for (let r = -1; r <= rows; r++) {
        const gy = r * cell + (driftY % cell);
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
      }
      ctx.stroke();

      // 3. Minimalist cantilevered architectural wireframe silhouette in background
      ctx.save();
      ctx.translate(parallaxX * 1.4, parallaxY * 1.2);
      const baseH = h * 0.88;
      const archW = Math.min(440, w * 0.44);
      const archX = w - archW - Math.max(24, w * 0.04);
      const sway = Math.sin(t * 0.7) * 2.5;

      ctx.strokeStyle = "rgba(198, 166, 103, 0.15)";
      ctx.lineWidth = 1.1;
      // Stepped podium slabs & structural columns
      ctx.strokeRect(archX, baseH - 72 + sway, archW * 0.56, 72);
      ctx.strokeRect(archX + archW * 0.28, baseH - 134 - sway * 0.6, archW * 0.68, 62);
      ctx.strokeRect(archX + archW * 0.46, baseH - 178 + sway * 0.5, archW * 0.42, 44);
      // Fine architectural louvres
      ctx.beginPath();
      for (let l = 1; l <= 5; l++) {
        const lx = archX + archW * 0.31 + l * (archW * 0.085);
        ctx.moveTo(lx, baseH - 134 - sway * 0.6);
        ctx.lineTo(lx, baseH - 72 - sway * 0.6);
      }
      ctx.stroke();
      ctx.restore();

      // 4. Illuminated grid intersections + laser-level beams near cursor
      for (let c = -1; c <= cols; c++) {
        const gx = c * cell + (driftX % cell);
        for (let r = -1; r <= rows; r++) {
          const gy = r * cell + (driftY % cell);
          const dist = Math.hypot(gx - curX, gy - curY);
          if (dist > beamDist) continue;
          const intensity = Math.pow(1 - dist / beamDist, 1.5);

          // Tiny crisp golden "+" drafting tick
          const tick = 3 + intensity * 3.5;
          ctx.strokeStyle = `rgba(241, 217, 151, ${(intensity * (pointer.active ? 0.55 : 0.22)).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(gx - tick, gy);
          ctx.lineTo(gx + tick, gy);
          ctx.moveTo(gx, gy - tick);
          ctx.lineTo(gx, gy + tick);
          ctx.stroke();

          // Delicate golden beam linking active pointer to close nodes
          if (pointer.active && dist < beamDist * 0.72) {
            ctx.strokeStyle = `rgba(198, 166, 103, ${(intensity * 0.22).toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(curX, curY);
            ctx.lineTo(gx, gy);
            ctx.stroke();
          }
        }
      }

      // 5. Precision dashed CAD drafting crosshair following pointer
      if (pointer.active) {
        ctx.save();
        ctx.setLineDash([4, 6]);
        ctx.strokeStyle = "rgba(225, 197, 137, 0.28)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(Math.max(0, curX - 130), curY);
        ctx.lineTo(Math.min(w, curX + 130), curY);
        ctx.moveTo(curX, Math.max(0, curY - 105));
        ctx.lineTo(curX, Math.min(h, curY + 105));
        ctx.stroke();
        ctx.restore();
      }

      // 6. Expanding architectural diamond aperture pulses on move/click
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.1;
        rp.alpha *= 0.962;
        if (rp.r >= rp.maxR || rp.alpha <= 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(rp.x, rp.y);
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = `rgba(225, 197, 137, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        const size = rp.r * 0.92;
        ctx.strokeRect(-size / 2, -size / 2, size, size);
        ctx.restore();
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, w, h);

      const prevX = pointer.x * w;
      const prevY = pointer.y * h;
      pointer.x += (pointer.tx - pointer.x) * 0.095;
      pointer.y += (pointer.ty - pointer.y) * 0.095;
      const curX = pointer.x * w;
      const curY = pointer.y * h;
      pointer.vx = curX - prevX;
      pointer.vy = curY - prevY;
      pointer.speed = Math.hypot(pointer.vx, pointer.vy);

      if (isBlueprint) {
        drawBlueprintFrame(curX, curY);
      } else {
        drawTideFrame(curX, curY);
      }
    }

    const tick = () => {
      t += 0.016;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      pointer.tx = Math.max(0, Math.min(1, lx / rect.width));
      pointer.ty = Math.max(0, Math.min(1, ly / rect.height));
      pointer.active = true;

      if (Math.hypot(lx - pointer.lastDistX, ly - pointer.lastDistY) > (isBlueprint ? 70 : 46)) {
        pointer.lastDistX = lx;
        pointer.lastDistY = ly;
        spawnRipple(lx, ly, pointer.speed);
      }
    };

    const onPointerDown = (e) => {
      const rect = heroEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      pointer.tx = Math.max(0, Math.min(1, lx / rect.width));
      pointer.ty = Math.max(0, Math.min(1, ly / rect.height));
      pointer.active = true;
      spawnRipple(lx, ly, 16);
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.tx = 0.62;
      pointer.ty = 0.45;
    };

    heroEl.addEventListener("pointermove", onPointerMove, { passive: true });
    heroEl.addEventListener("pointerdown", onPointerDown, { passive: true });
    heroEl.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(resize);
      ro.observe(heroEl);
    }

    resize();
    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.__jimCleanupAboutHero = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (ro) ro.disconnect();
      heroEl.removeEventListener("pointermove", onPointerMove);
      heroEl.removeEventListener("pointerdown", onPointerDown);
      heroEl.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
    };
  }

  function initAboutPillars() {
    if (typeof window.__jimCleanupAboutPillars === "function") {
      window.__jimCleanupAboutPillars();
      window.__jimCleanupAboutPillars = null;
    }

    const grid = document.getElementById("aboutPillarsGrid");
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll(".about-pillar-card"));
    if (!cards.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer =
      window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let activeCard = cards[0];
    let pointerRaf = 0;
    let trackedCard = null;
    let nextVars = null;

    const setActiveCard = (target) => {
      if (!target) return;
      activeCard = target;
      cards.forEach((c) => c.classList.toggle("is-active", c === target));
    };

    const resetTilt = (card) => {
      if (!card) return;
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--gx", "50%");
      card.style.setProperty("--gy", "30%");
    };

    const commitTilt = () => {
      pointerRaf = 0;
      if (!trackedCard || !nextVars) return;
      trackedCard.style.setProperty("--rx", nextVars.rx);
      trackedCard.style.setProperty("--ry", nextVars.ry);
      trackedCard.style.setProperty("--gx", nextVars.gx);
      trackedCard.style.setProperty("--gy", nextVars.gy);
    };

    const listeners = [];
    cards.forEach((card) => {
      const onEnter = () => setActiveCard(card);
      const onClick = () => setActiveCard(card);
      const onFocus = () => setActiveCard(card);
      const onKeyDown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActiveCard(card);
        }
      };
      const onMove = (e) => {
        if (prefersReduced || !finePointer) return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
        const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
        trackedCard = card;
        nextVars = {
          rx: `${(-ny * 7.5).toFixed(2)}deg`,
          ry: `${(nx * 8.5).toFixed(2)}deg`,
          gx: `${((nx + 0.5) * 100).toFixed(1)}%`,
          gy: `${((ny + 0.5) * 100).toFixed(1)}%`
        };
        if (!pointerRaf) pointerRaf = window.requestAnimationFrame(commitTilt);
      };
      const onLeave = () => {
        resetTilt(card);
        if (trackedCard === card) {
          trackedCard = null;
          nextVars = null;
        }
      };

      card.addEventListener("pointerenter", onEnter);
      card.addEventListener("click", onClick);
      card.addEventListener("focus", onFocus);
      card.addEventListener("keydown", onKeyDown);
      card.addEventListener("pointermove", onMove, { passive: true });
      card.addEventListener("pointerleave", onLeave);

      listeners.push({ card, onEnter, onClick, onFocus, onKeyDown, onMove, onLeave });
    });

    window.__jimCleanupAboutPillars = () => {
      if (pointerRaf) window.cancelAnimationFrame(pointerRaf);
      listeners.forEach(({ card, onEnter, onClick, onFocus, onKeyDown, onMove, onLeave }) => {
        card.removeEventListener("pointerenter", onEnter);
        card.removeEventListener("click", onClick);
        card.removeEventListener("focus", onFocus);
        card.removeEventListener("keydown", onKeyDown);
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      });
    };
  }

  function renderAboutPage() {
    const data = window.ABOUT_CONTENT;
    if (!data) return;

    const heroEl = document.getElementById("pageHero");
    if (heroEl && data.hero) {
      const h = data.hero;
      const meta = INNER_HERO_META.about;
      if (meta && meta.bg) {
        const resolvedBg = new URL(resolvePath(meta.bg), document.baseURI).href;
        heroEl.style.setProperty("--inner-hero-bg", `url("${resolvedBg}")`);
      }

      const breadcrumbHtml =
        meta && meta.crumbs
          ? `<nav class="hero-breadcrumb" aria-label="Breadcrumb">${meta.crumbs
              .map((c, idx) => {
                const sep = idx > 0 ? '<span aria-hidden="true">/</span>' : "";
                return c.url
                  ? `${sep}<a href="${resolvePath(c.url)}">${escapeHtml(c.label)}</a>`
                  : `${sep}<span aria-current="page">${escapeHtml(c.label)}</span>`;
              })
              .join("")}</nav>`
          : "";

      const highlightsHtml = (h.highlights || [])
        .map(
          (item) => `
            <div class="about-hero-stat">
              <span class="about-stat-icon">${getAboutIcon(item.icon)}</span>
              <div class="about-stat-copy">
                <strong>${escapeHtml(item.value)}</strong>
                <span>${escapeHtml(item.label)}</span>
              </div>
            </div>
          `
        )
        .join("");

      heroEl.classList.add("inner-hero--about");
      heroEl.innerHTML = `
        <canvas class="about-tide-canvas" id="aboutHeroTide" aria-hidden="true"></canvas>
        <div class="container about-hero-grid">
          <div class="about-hero-main">
            ${breadcrumbHtml}
            <span class="eyebrow">${escapeHtml(h.eyebrow)}</span>
            <h1>${escapeHtml(h.title)}</h1>
            <p>${escapeHtml(h.description)}</p>
            <div class="about-hero-actions">
              <a class="btn btn-gold" href="${escapeHtml(h.primaryActionUrl || "#aboutStory")}">${escapeHtml(h.primaryActionText || "Read Our Story")}</a>
              <a class="btn btn-outline-light" href="${resolvePath(h.secondaryActionUrl || "pages/projects.html")}">${escapeHtml(h.secondaryActionText || "View Portfolio ↗")}</a>
            </div>
          </div>
          <div class="about-hero-rail" aria-label="Architectural highlights">
            ${highlightsHtml}
          </div>
        </div>
      `;

      initInnerHeroCanvas(heroEl, "aboutHeroTide", "tide");
    }

    const storyEl = document.getElementById("aboutStory");
    if (storyEl && data.story) {
      const s = data.story;
      const traitsHtml = (s.traits || [])
        .map(
          (tr) => `
            <div class="about-trait-pill">
              <span class="about-trait-icon">${getAboutIcon(tr.icon)}</span>
              <span>${escapeHtml(tr.label)}</span>
            </div>
          `
        )
        .join("");

      storyEl.innerHTML = `
        <div class="container">
          <div class="split-grid split-grid--equal about-story-grid">
            <div class="about-collage">
              <figure class="about-collage-main">
                <img class="wide-image" width="1100" height="733" decoding="async" src="${resolvePath(s.image)}" alt="${escapeHtml(s.imageAlt)}" loading="lazy">
              </figure>
              ${
                s.detailImage
                  ? `
                    <figure class="about-collage-inset">
                      <img width="600" height="408" decoding="async" src="${resolvePath(s.detailImage)}" alt="${escapeHtml(s.detailImageAlt || s.imageAlt)}" loading="lazy">
                      ${s.detailBadge ? `<figcaption>${escapeHtml(s.detailBadge)}</figcaption>` : ""}
                    </figure>
                  `
                  : ""
              }
            </div>
            <div class="about-story-copy">
              <span class="eyebrow">${escapeHtml(s.eyebrow)}</span>
              <h2 class="display-heading">${escapeHtml(s.title)}</h2>
              ${s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
              ${traitsHtml ? `<div class="about-traits-grid">${traitsHtml}</div>` : ""}
            </div>
          </div>
        </div>
      `;
    }

    const pillarsEl = document.getElementById("aboutPillars");
    if (pillarsEl && data.pillars) {
      pillarsEl.innerHTML = `
        <div class="container">
          <div class="grid-3 about-pillars-grid" id="aboutPillarsGrid">
            ${data.pillars
              .map((p, idx) => {
                const num = String(idx + 1).padStart(2, "0");
                return `
                  <article class="info-panel about-pillar-card${idx === 0 ? " is-active" : ""}" data-pillar-idx="${idx}" tabindex="0">
                    <span class="about-pillar-glint" aria-hidden="true"></span>
                    <span class="about-pillar-num" aria-hidden="true">${num}</span>
                    <span class="about-card-corner about-card-corner--tr" aria-hidden="true"></span>
                    <span class="about-card-corner about-card-corner--bl" aria-hidden="true"></span>
                    <div class="about-pillar-head">
                      <span class="about-pillar-icon about-pillar-icon--${escapeHtml(p.icon)}">${getAboutIcon(p.icon)}</span>
                      <span class="eyebrow">${escapeHtml(p.eyebrow)}</span>
                    </div>
                    <h3>${escapeHtml(p.title)}</h3>
                    <p>${escapeHtml(p.description)}</p>
                    <div class="about-pillar-footer">
                      <span class="about-pillar-dot" aria-hidden="true"></span>
                      <span>${escapeHtml(p.anchor || "Architectural Standard")}</span>
                    </div>
                    <span class="about-pillar-rule" aria-hidden="true"></span>
                  </article>
                `;
              })
              .join("")}
          </div>
        </div>
      `;

      initAboutPillars();
    }

    const philoEl = document.getElementById("aboutPhilosophy");
    if (philoEl && data.philosophy) {
      const ph = data.philosophy;
      const principlesHtml = (ph.principles || [])
        .map(
          (item) => `
            <div class="about-principle-card">
              <span class="about-principle-icon">${getAboutIcon(item.icon)}</span>
              <div>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.caption)}</p>
              </div>
            </div>
          `
        )
        .join("");

      philoEl.innerHTML = `
        <div class="container">
          <div class="split-grid about-philo-grid">
            <div class="about-philo-copy">
              <div class="section-heading">
                <span class="eyebrow">${escapeHtml(ph.eyebrow)}</span>
                <h2>${escapeHtml(ph.title)}</h2>
                <p>${escapeHtml(ph.description)}</p>
              </div>
              <div class="about-principles-grid">
                ${principlesHtml}
              </div>
            </div>
            ${
              ph.image
                ? `
                  <figure class="about-philo-media">
                    <img class="wide-image" width="1100" height="825" decoding="async" src="${resolvePath(ph.image)}" alt="${escapeHtml(ph.imageAlt || ph.title)}" loading="lazy">
                    ${ph.imageCaption ? `<figcaption>${escapeHtml(ph.imageCaption)}</figcaption>` : ""}
                  </figure>
                `
                : ""
            }
          </div>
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
      grid.innerHTML = data.items.map((item, idx) => renderProjectCard(item, true, idx)).join("");
    }
  }

  function renderCategoryOverview(overviewEl, o) {
    if (!overviewEl || !o) return;
    const specsHtml =
      Array.isArray(o.specs) && o.specs.length
        ? `<div class="cat-specs-grid">
            ${o.specs
              .map(
                (spec) => `
                  <div class="cat-spec-tile">
                    <span class="cat-spec-icon">${getAboutIcon(spec.icon)}</span>
                    <div>
                      <span class="cat-spec-label">${escapeHtml(spec.label)}</span>
                      <span class="cat-spec-value">${escapeHtml(spec.value)}</span>
                    </div>
                  </div>
                `
              )
              .join("")}
          </div>`
        : "";

    overviewEl.innerHTML = `
      <div class="container">
        <div class="cat-overview-grid">
          <div class="cat-overview-media">
            <div class="cat-overview-frame">
              <div class="cat-overview-photo-wrap">
                <img width="1100" height="733" decoding="async" src="${resolvePath(o.image)}" alt="${escapeHtml(o.imageAlt)}" loading="eager">
              </div>
              <span class="card-corner card-corner--tr" aria-hidden="true"></span>
              <span class="card-corner card-corner--bl" aria-hidden="true"></span>
              ${o.caption ? `<span class="cat-overview-badge">${escapeHtml(o.caption)}</span>` : ""}
            </div>
          </div>
          <div class="cat-overview-copy">
            <span class="eyebrow">${escapeHtml(o.eyebrow)}</span>
            <h2 class="display-heading">${escapeHtml(o.title)}</h2>
            <p>${escapeHtml(o.description)}</p>
            ${specsHtml}
            ${o.buttonText ? `<a class="btn btn-darkgreen mt-4" href="${resolvePath(o.buttonUrl)}">${escapeHtml(o.buttonText)}</a>` : ""}
          </div>
        </div>
      </div>
    `;
  }

  let lightboxState = null;

  function ensureGalleryLightbox() {
    if (lightboxState) return lightboxState;

    const modal = document.createElement("div");
    modal.className = "jim-lightbox";
    modal.id = "jimLightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");
    modal.setAttribute("aria-label", "Architectural gallery preview");
    modal.innerHTML = `
      <div class="jim-lightbox-dialog">
        <div class="jim-lightbox-top">
          <span class="jim-lightbox-tag" data-lb-tag></span>
          <span class="jim-lightbox-count" data-lb-count>01 / 01</span>
          <button type="button" class="jim-lightbox-close" data-lb-close aria-label="Close gallery viewer">×</button>
        </div>
        <div class="jim-lightbox-media">
          <img src="" alt="" data-lb-img>
          <button type="button" class="jim-lightbox-nav jim-lightbox-nav--prev" data-lb-prev aria-label="Previous image">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button type="button" class="jim-lightbox-nav jim-lightbox-nav--next" data-lb-next aria-label="Next image">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
        <div class="jim-lightbox-meta">
          <h3 data-lb-title></h3>
          <p data-lb-caption></p>
        </div>
        <div class="jim-lightbox-thumbs" data-lb-thumbs></div>
      </div>
    `;
    document.body.appendChild(modal);

    const imgEl = modal.querySelector("[data-lb-img]");
    const tagEl = modal.querySelector("[data-lb-tag]");
    const countEl = modal.querySelector("[data-lb-count]");
    const titleEl = modal.querySelector("[data-lb-title]");
    const captionEl = modal.querySelector("[data-lb-caption]");
    const thumbsEl = modal.querySelector("[data-lb-thumbs]");

    const state = {
      modal,
      items: [],
      index: 0,
      open(items, startIndex = 0) {
        if (!Array.isArray(items) || !items.length) return;
        this.items = items;
        this.index = ((startIndex % items.length) + items.length) % items.length;
        thumbsEl.innerHTML = items
          .map(
            (item, i) => `
              <button type="button" class="jim-lightbox-thumb${i === this.index ? " is-active" : ""}" data-lb-thumb="${i}" aria-label="View ${escapeHtml(item.title)}">
                <img src="${resolvePath(item.src)}" alt="" loading="lazy">
              </button>
            `
          )
          .join("");
        this.updateView();
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.documentElement.style.overflow = "hidden";
      },
      close() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.documentElement.style.overflow = "";
      },
      step(delta) {
        if (!this.items.length) return;
        this.index = ((this.index + delta) % this.items.length + this.items.length) % this.items.length;
        this.updateView();
      },
      updateView() {
        const item = this.items[this.index];
        if (!item) return;
        imgEl.src = resolvePath(item.src);
        imgEl.alt = item.title || "Architectural preview";
        tagEl.textContent = item.tag || "ARCHITECTURAL VIEW";
        countEl.textContent = `${String(this.index + 1).padStart(2, "0")} / ${String(this.items.length).padStart(2, "0")}`;
        titleEl.textContent = item.title || "";
        captionEl.textContent = item.caption || "";
        thumbsEl.querySelectorAll(".jim-lightbox-thumb").forEach((btn, idx) => {
          btn.classList.toggle("is-active", idx === this.index);
        });
      }
    };

    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-lb-close]")) {
        state.close();
        return;
      }
      if (e.target.closest("[data-lb-prev]")) {
        state.step(-1);
        return;
      }
      if (e.target.closest("[data-lb-next]")) {
        state.step(1);
        return;
      }
      const thumb = e.target.closest("[data-lb-thumb]");
      if (thumb) {
        state.index = Number(thumb.dataset.lbThumb) || 0;
        state.updateView();
      }
    });

    let touchStartX = 0;
    const mediaBox = modal.querySelector(".jim-lightbox-media");
    mediaBox.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
      },
      { passive: true }
    );
    mediaBox.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 42) state.step(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );

    window.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") state.close();
      else if (e.key === "ArrowLeft") state.step(-1);
      else if (e.key === "ArrowRight") state.step(1);
    });

    lightboxState = state;
    return state;
  }

  function renderSpaceGallery(galleryEl, g) {
    if (!galleryEl) return;
    if (typeof window.__jimCleanupGallery === "function") {
      window.__jimCleanupGallery();
      window.__jimCleanupGallery = null;
    }

    const items = g && Array.isArray(g.items) ? g.items.filter((it) => it && it.src) : [];
    if (!items.length) {
      galleryEl.classList.add("d-none");
      return;
    }
    galleryEl.classList.remove("d-none");

    galleryEl.innerHTML = `
      <div class="container">
        <div class="gallery-header">
          <div class="gallery-head-copy">
            <span class="eyebrow">${escapeHtml(g.eyebrow || "ARCHITECTURAL GALLERY")}</span>
            <h2>${escapeHtml(g.title || "Spaces in motion.")}</h2>
            ${g.subtitle ? `<p class="gallery-subtitle">${escapeHtml(g.subtitle)}</p>` : ""}
          </div>
          <div class="gallery-controls">
            <div class="gallery-counter gallery-counter--pill" aria-live="polite">
              <span data-gallery-idx>01</span><span class="gallery-counter-sep">/</span><span class="gallery-counter-total" data-gallery-total>${String(items.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="gallery-stage-viewport" data-gallery-viewport>
        <div class="gallery-track" data-gallery-track></div>
      </div>

      <div class="container gallery-stage-foot">
        <div class="gallery-active-readout">
          <span class="gallery-active-dot" aria-hidden="true"></span>
          <span data-gallery-active-title>${escapeHtml(items[0].title || "")}</span>
        </div>
        <span class="gallery-stage-hint">AUTO-SCROLLING · DRAG OR CLICK FRAME TO INSPECT</span>
      </div>
    `;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const viewport = galleryEl.querySelector("[data-gallery-viewport]");
    const track = galleryEl.querySelector("[data-gallery-track]");
    const idxEl = galleryEl.querySelector("[data-gallery-idx]");
    const totalEl = galleryEl.querySelector("[data-gallery-total]");
    const activeTitleEl = galleryEl.querySelector("[data-gallery-active-title]");

    const activeItems = items.slice();
    let cardEls = [];
    let cardWidth = 340;
    let cardGap = 18;
    let cardStride = 358;
    let viewportWidth = viewport.clientWidth || 1200;
    let periodWidth = 1000;
    let offset = 0;
    let velocity = 0;
    let isHovered = false;
    let isDragging = false;
    const isAutoPlay = !prefersReduced;
    let isInView = true;
    let rafId = 0;
    let lastTs = 0;
    let speedBlend = 1;
    let lastFocusedKey = "";
    let lastFocusedCard = null;
    let dragStartX = 0;
    let dragLastX = 0;
    let dragMoved = 0;
    let pressedCard = null;
    let capturedPointerId = null;

    const buildCardHtml = (item, origIdx, isClone) => `
      <article class="gallery-card" data-orig-idx="${origIdx}"${isClone ? ' aria-hidden="true"' : ' tabindex="0" role="button" aria-label="Inspect ' + escapeHtml(item.title || "gallery image") + '"'}>
        <div class="gallery-card-inner">
          <div class="gallery-card-media">
            <img width="1100" height="733" decoding="async" src="${resolvePath(item.src)}" alt="${isClone ? "" : escapeHtml(item.title || "")}" loading="eager">
          </div>
          ${item.tag ? `<span class="gallery-card-tag">${escapeHtml(item.tag)}</span>` : ""}
          <span class="gallery-card-zoom" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
          </span>
          <div class="gallery-card-overlay">
            <h3>${escapeHtml(item.title || "")}</h3>
            ${item.caption ? `<p>${escapeHtml(item.caption)}</p>` : ""}
          </div>
        </div>
      </article>
    `;

    const measureTrack = () => {
      viewportWidth = viewport.clientWidth || window.innerWidth || 1200;
      const sample = track.querySelector(".gallery-card");
      if (!sample) return;
      const trackStyle = window.getComputedStyle(track);
      cardGap = parseFloat(trackStyle.columnGap || trackStyle.gap || "24") || 24;
      cardWidth = sample.getBoundingClientRect().width || 360;
      cardStride = cardWidth + cardGap;

      const basePeriod = activeItems.length * cardStride;
      const minPeriod = viewportWidth + cardStride * 2;
      const neededCopies = Math.max(1, Math.ceil(minPeriod / Math.max(1, basePeriod)));
      const currentCopies = Number(track.dataset.copies || "1");
      if (neededCopies !== currentCopies) {
        rebuildDom(neededCopies);
        return;
      }
      periodWidth = neededCopies * basePeriod;
      offset = ((offset % periodWidth) + periodWidth) % periodWidth;
      applyFrame(false);
    };

    const rebuildDom = (forcedCopies = 0) => {
      viewportWidth = viewport.clientWidth || window.innerWidth || 1200;
      const approxW = viewportWidth < 768 ? 290 : Math.min(450, Math.max(275, viewportWidth * 0.34));
      const approxGap = viewportWidth < 768 ? 16 : 24;
      const baseStride = approxW + approxGap;
      const copies =
        forcedCopies || Math.max(1, Math.ceil((viewportWidth + baseStride * 2) / Math.max(1, activeItems.length * baseStride)));
      track.dataset.copies = String(copies);

      const periodItems = [];
      for (let c = 0; c < copies; c++) {
        for (let i = 0; i < activeItems.length; i++) {
          periodItems.push({ item: activeItems[i], origIdx: i, isClone: c > 0 });
        }
      }

      const fullHtml = [
        ...periodItems.map((entry) => buildCardHtml(entry.item, entry.origIdx, entry.isClone)),
        ...periodItems.map((entry) => buildCardHtml(entry.item, entry.origIdx, true))
      ].join("");

      track.innerHTML = fullHtml;
      cardEls = Array.from(track.children);
      lastFocusedCard = null;
      lastFocusedKey = "";

      const sample = cardEls[0];
      if (sample) {
        const trackStyle = window.getComputedStyle(track);
        cardGap = parseFloat(trackStyle.columnGap || trackStyle.gap || "24") || 24;
        cardWidth = sample.getBoundingClientRect().width || approxW;
        cardStride = cardWidth + cardGap;
      }
      periodWidth = copies * activeItems.length * cardStride;
      const centerShift = viewportWidth * 0.5 - cardWidth * 0.5;
      offset = ((periodWidth - centerShift) % periodWidth + periodWidth) % periodWidth;
      totalEl.textContent = String(activeItems.length).padStart(2, "0");
    };

    const applyFrame = (with3d = !prefersReduced) => {
      if (!cardEls.length || !periodWidth) return;
      offset = ((offset % periodWidth) + periodWidth) % periodWidth;
      track.style.transform = `translate3d(${-offset.toFixed(2)}px, 0, 0)`;

      const vpCenter = offset + viewportWidth * 0.5;
      const normRange = Math.max(280, viewportWidth * 0.52);
      const visMargin = viewportWidth * 0.85;
      let bestDist = Infinity;
      let bestCard = null;

      for (let i = 0; i < cardEls.length; i++) {
        const card = cardEls[i];
        const center = i * cardStride + cardWidth * 0.5;
        const dx = center - vpCenter;
        const absDx = Math.abs(dx);

        if (absDx < bestDist) {
          bestDist = absDx;
          bestCard = card;
        }

        const inner = card.firstElementChild;
        if (!inner) continue;

        if (!with3d) {
          inner.style.transform = "";
          inner.style.opacity = "";
          continue;
        }

        if (absDx > visMargin) {
          continue;
        }

        const norm = Math.max(-1.6, Math.min(1.6, dx / normRange));
        const absNorm = Math.abs(norm);
        const focus = Math.exp(-absNorm * absNorm * 2.5);
        const scale = 0.74 + 0.41 * focus;
        const rotY = -norm * 18;
        const liftY = (1 - focus) * 26;
        const alpha = 0.44 + 0.56 * focus;

        card.style.zIndex = String(1 + Math.round(focus * 30));
        inner.style.transform = `perspective(1150px) rotateY(${rotY.toFixed(2)}deg) translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        inner.style.opacity = alpha.toFixed(2);
      }

      if (bestCard && bestCard !== lastFocusedCard) {
        if (lastFocusedCard) lastFocusedCard.classList.remove("is-center-focus");
        bestCard.classList.add("is-center-focus");
        lastFocusedCard = bestCard;
        const origIdx = Number(bestCard.dataset.origIdx) || 0;
        const key = `${activeItems.length}:${origIdx}`;
        if (key !== lastFocusedKey) {
          lastFocusedKey = key;
          idxEl.textContent = String(origIdx + 1).padStart(2, "0");
          const meta = activeItems[origIdx];
          if (meta && activeTitleEl) activeTitleEl.textContent = meta.title || "";
        }
      }
    };

    const tick = (ts) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      const wantAuto = isAutoPlay && !isHovered && !isDragging && isInView && !document.hidden;
      speedBlend += ((wantAuto ? 1 : 0) - speedBlend) * Math.min(1, dt * 6.5);

      const baseSpeed = 48 * speedBlend;
      let moveDelta = baseSpeed * dt;

      if (!isDragging && Math.abs(velocity) > 0.25) {
        moveDelta += velocity * dt;
        velocity *= Math.pow(0.06, dt);
      } else if (!isDragging) {
        velocity = 0;
      }

      if (Math.abs(moveDelta) > 0.001) {
        offset += moveDelta;
        applyFrame();
      }

      if (isInView && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastTs = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId && isInView && !document.hidden) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      dragStartX = e.clientX;
      dragLastX = e.clientX;
      dragMoved = 0;
      velocity = 0;
      pressedCard = e.target instanceof Element ? e.target.closest(".gallery-card") : null;
      capturedPointerId = null;
      viewport.classList.add("is-dragging");
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragLastX;
      dragLastX = e.clientX;
      dragMoved = Math.max(dragMoved, Math.abs(e.clientX - dragStartX));
      if (dragMoved >= 6 && capturedPointerId === null) {
        try {
          viewport.setPointerCapture(e.pointerId);
          capturedPointerId = e.pointerId;
        } catch (_) {}
      }
      offset -= dx;
      velocity = -dx * 16;
      applyFrame();
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove("is-dragging");
      if (capturedPointerId !== null) {
        try {
          viewport.releasePointerCapture(capturedPointerId);
        } catch (_) {}
        capturedPointerId = null;
      }

      if (dragMoved < 7) {
        const card = (e.target instanceof Element ? e.target.closest(".gallery-card") : null) || pressedCard;
        if (card) {
          const origIdx = Number(card.dataset.origIdx) || 0;
          ensureGalleryLightbox().open(activeItems, origIdx);
        }
      }
      pressedCard = null;
      ensureLoop();
    };

    const onCardKeyDown = (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target instanceof Element ? e.target.closest(".gallery-card") : null;
      if (!card) return;
      e.preventDefault();
      const origIdx = Number(card.dataset.origIdx) || 0;
      ensureGalleryLightbox().open(activeItems, origIdx);
    };

    const onWheel = (e) => {
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!horiz) return;
      e.preventDefault();
      offset += horiz;
      applyFrame();
    };

    const onMouseEnter = () => {
      isHovered = true;
    };
    const onMouseLeave = () => {
      isHovered = false;
    };
    const onResize = () => {
      measureTrack();
    };
    const onVisChange = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        lastTs = 0;
      } else {
        ensureLoop();
      }
    };

    let io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          isInView = entries.some((entry) => entry.isIntersecting);
          if (isInView) ensureLoop();
          else if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
            lastTs = 0;
          }
        },
        { rootMargin: "160px 0px" }
      );
      io.observe(galleryEl);
    }

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerUp);
    viewport.addEventListener("keydown", onCardKeyDown);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("mouseenter", onMouseEnter);
    viewport.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisChange);

    rebuildDom();
    applyFrame();
    ensureLoop();

    window.__jimCleanupGallery = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
      if (io) io.disconnect();
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerUp);
      viewport.removeEventListener("pointercancel", onPointerUp);
      viewport.removeEventListener("keydown", onCardKeyDown);
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("mouseenter", onMouseEnter);
      viewport.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }

  function renderCategoryPage(categoryKey) {
    const all = window.CATEGORIES_CONTENT;
    if (!all || !all[categoryKey]) return;
    const data = all[categoryKey];

    renderInnerHero("pageHero", data.hero);
    renderCategoryOverview(document.getElementById("categoryOverview"), data.overview);
    renderSpaceGallery(document.getElementById("categoryGallery"), data.gallery);

    const focusEl = document.getElementById("categoryFocus");
    if (focusEl) {
      if (data.focus) {
        focusEl.classList.remove("d-none");
        focusEl.classList.add("section-focus-compact");
        const f = data.focus;
        focusEl.innerHTML = `
          <div class="container">
            <div class="focus-head-row">
              <div>
                <span class="eyebrow">${escapeHtml(f.eyebrow)}</span>
                <h2>${escapeHtml(f.title)}</h2>
              </div>
              <span class="focus-count-badge">${String(f.items.length).padStart(2, "0")} FOCUS PILLARS</span>
            </div>
            <div class="focus-grid">
              ${f.items
                .map(
                  (item, idx) => `
                    <article class="focus-card">
                      <div class="focus-card-top">
                        <span class="focus-card-icon">${getAboutIcon(item.icon || "crest")}</span>
                        <span class="focus-card-num">${escapeHtml(item.eyebrow || String(idx + 1).padStart(2, "0"))}</span>
                      </div>
                      <h3>${escapeHtml(item.title)}</h3>
                      <p>${escapeHtml(item.description)}</p>
                    </article>
                  `
                )
                .join("")}
            </div>
          </div>
        `;
      } else {
        focusEl.classList.add("d-none");
      }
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
    renderCategoryOverview(document.getElementById("projectOverview"), data.overview);
    renderSpaceGallery(document.getElementById("projectGallery"), data.gallery);

    const highlightsEl = document.getElementById("projectHighlights");
    if (highlightsEl && data.highlights) {
      const h = data.highlights;
      const chaptersHtml =
        Array.isArray(h.chapters) && h.chapters.length
          ? `<div class="sv-chapters-grid">
              ${h.chapters
                .map(
                  (ch) => `
                    <article class="sv-chapter-card">
                      <div class="sv-chapter-top">
                        <span class="sv-chapter-icon">${getAboutIcon(ch.icon || "crest")}</span>
                        <div class="sv-chapter-meta">
                          <span class="sv-chapter-step">LEVEL ${escapeHtml(ch.step)}</span>
                          <span class="sv-chapter-zone">${escapeHtml(ch.zone)}</span>
                        </div>
                      </div>
                      <h3>${escapeHtml(ch.title)}</h3>
                      <p>${escapeHtml(ch.description)}</p>
                    </article>
                  `
                )
                .join("")}
            </div>`
          : "";

      const amenitiesHtml =
        Array.isArray(h.items) && h.items.length
          ? `<div class="sv-amenity-strip" aria-label="Residence specifications">
              ${h.items
                .map(
                  (item) => `
                    <div class="sv-amenity-pill">
                      <span class="sv-amenity-dot" aria-hidden="true"></span>
                      <span>${escapeHtml(item)}</span>
                    </div>
                  `
                )
                .join("")}
            </div>`
          : "";

      highlightsEl.innerHTML = `
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(h.eyebrow)}</span>
            <h2>${escapeHtml(h.title)}</h2>
            ${h.subtitle ? `<p class="sv-section-lead">${escapeHtml(h.subtitle)}</p>` : ""}
          </div>
          ${chaptersHtml}
          ${amenitiesHtml}
        </div>
      `;
    }

    const plansEl = document.getElementById("projectPlans");
    if (plansEl && data.plans) {
      const p = data.plans;
      const orientations = Array.isArray(p.orientations) ? p.orientations : [];
      const firstOri = orientations[0];
      const orientHtml = firstOri
        ? `<div class="sv-orient-panel">
            <div class="sv-orient-tabs" role="tablist" aria-label="Villa Vastu orientation">
              ${orientations
                .map(
                  (ori, idx) => `
                    <button type="button" class="sv-orient-btn${idx === 0 ? " is-active" : ""}" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" data-sv-orient="${escapeHtml(ori.id)}">${escapeHtml(ori.label)}</button>
                  `
                )
                .join("")}
            </div>
            <div class="sv-orient-body" data-sv-orient-body>
              <span class="sv-orient-tag">${escapeHtml(firstOri.tag)}</span>
              <h3>${escapeHtml(firstOri.headline)}</h3>
              <p>${escapeHtml(firstOri.summary)}</p>
              <ul class="sv-orient-list">
                ${firstOri.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
              </ul>
              <a class="btn btn-darkgreen mt-3" href="${resolvePath(firstOri.ctaUrl)}">${escapeHtml(firstOri.ctaText)}</a>
            </div>
          </div>`
        : "";

      plansEl.innerHTML = `
        <div class="container">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(p.eyebrow)}</span>
            <h2>${escapeHtml(p.title)}</h2>
          </div>
          <div class="sv-dossier-grid">
            ${orientHtml}
            <div class="sv-dossier-side">
              ${p.items
                .map(
                  (item) => `
                    <article class="sv-dossier-card">
                      ${item.icon ? `<span class="sv-dossier-icon">${getAboutIcon(item.icon)}</span>` : ""}
                      <div>
                        <h3>${escapeHtml(item.title)}</h3>
                        <p>${escapeHtml(item.description)}</p>
                        ${item.linkText ? `<a href="${resolvePath(item.linkUrl)}" class="text-link">${escapeHtml(item.linkText)}</a>` : ""}
                      </div>
                    </article>
                  `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;

      if (orientations.length > 1) {
        const oriBody = plansEl.querySelector("[data-sv-orient-body]");
        plansEl.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-sv-orient]");
          if (!btn || !oriBody) return;
          const match = orientations.find((o) => o.id === btn.dataset.svOrient);
          if (!match) return;
          plansEl.querySelectorAll("[data-sv-orient]").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", String(active));
          });
          oriBody.innerHTML = `
            <span class="sv-orient-tag">${escapeHtml(match.tag)}</span>
            <h3>${escapeHtml(match.headline)}</h3>
            <p>${escapeHtml(match.summary)}</p>
            <ul class="sv-orient-list">
              ${match.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
            </ul>
            <a class="btn btn-darkgreen mt-3" href="${resolvePath(match.ctaUrl)}">${escapeHtml(match.ctaText)}</a>
          `;
        });
      }
    }

    const locationEl = document.getElementById("projectLocation");
    if (locationEl && data.location) {
      const loc = data.location;
      const locPointsHtml =
        Array.isArray(loc.points) && loc.points.length
          ? `<div class="sv-location-points">
              ${loc.points
                .map(
                  (pt) => `
                    <div class="sv-location-point">
                      <span class="cat-spec-icon">${getAboutIcon(pt.icon || "location")}</span>
                      <div>
                        <span class="cat-spec-label">${escapeHtml(pt.label)}</span>
                        <span class="cat-spec-value">${escapeHtml(pt.value)}</span>
                      </div>
                    </div>
                  `
                )
                .join("")}
            </div>`
          : "";

      locationEl.innerHTML = `
        <div class="container">
          <div class="sv-location-grid">
            <div class="sv-location-copy">
              <span class="eyebrow">${escapeHtml(loc.eyebrow)}</span>
              <h2 class="display-heading">${escapeHtml(loc.title)}</h2>
              ${loc.description ? `<p>${escapeHtml(loc.description)}</p>` : ""}
              ${locPointsHtml}
              ${loc.ctaText ? `<a class="btn btn-darkgreen mt-4" href="${resolvePath(loc.ctaUrl)}">${escapeHtml(loc.ctaText)}</a>` : ""}
            </div>
            <div class="map-frame">
              <iframe title="${escapeHtml(loc.mapTitle)}" src="${escapeHtml(loc.mapEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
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
        <div class="contact-concierge-list">
          ${data.details
            .map((d) => {
              const waBtn = d.whatsappNumber
                ? `<a class="contact-mini-btn contact-mini-btn--wa" href="https://wa.me/${escapeHtml(d.whatsappNumber)}?text=${encodeURIComponent("Hello JIM Developers, I would like to discuss a property enquiry.")}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>`
                : "";
              const primaryBtn = d.href
                ? `<a class="contact-mini-btn" href="${escapeHtml(d.href)}">${escapeHtml(d.actionLabel || "Open")}</a>`
                : "";
              const copyBtn = d.copyText
                ? `<button type="button" class="contact-mini-btn contact-copy-btn" data-copy-text="${escapeHtml(d.copyText)}">Copy</button>`
                : "";
              return `
                <article class="contact-card">
                  <span class="contact-card-icon">${getAboutIcon(d.icon || "location")}</span>
                  <div class="contact-card-body">
                    <strong>${escapeHtml(d.label)}</strong>
                    <span class="contact-card-val">${escapeHtml(d.value)}</span>
                    <div class="contact-card-actions">
                      ${primaryBtn}${waBtn}${copyBtn}
                    </div>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      `;

      detailsEl.addEventListener("click", (e) => {
        const copyBtn = e.target.closest(".contact-copy-btn");
        if (!copyBtn) return;
        const text = copyBtn.dataset.copyText || "";
        if (!text) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        }
        const prev = copyBtn.textContent;
        copyBtn.textContent = "Copied ✓";
        copyBtn.classList.add("is-copied");
        setTimeout(() => {
          copyBtn.textContent = prev || "Copy";
          copyBtn.classList.remove("is-copied");
        }, 1600);
      });
    }

    if (data.form) {
      const formEyebrow = document.getElementById("contactFormEyebrow");
      const formTitle = document.getElementById("contactFormTitle");
      const propertySelect = document.getElementById("property");
      const visitSelect = document.getElementById("visitSlot");
      const pillsBox = document.getElementById("contactInterestPills");
      const promptsBox = document.getElementById("contactPromptChips");
      const submitBtn = document.getElementById("contactSubmitBtn");

      if (formEyebrow) formEyebrow.textContent = data.form.eyebrow;
      if (formTitle) formTitle.textContent = data.form.title;
      if (submitBtn) submitBtn.textContent = data.form.submitText;

      if (propertySelect && Array.isArray(data.form.propertyOptions)) {
        const optionsHtml = data.form.propertyOptions
          .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
          .join("");
        propertySelect.innerHTML = `<option value="">Choose a category</option>${optionsHtml}`;

        if (pillsBox) {
          pillsBox.innerHTML = data.form.propertyOptions
            .map(
              (opt) =>
                `<button type="button" class="contact-pill-btn" data-interest-pill="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
            )
            .join("");
        }
      }

      if (visitSelect && Array.isArray(data.form.visitSlots)) {
        visitSelect.innerHTML = data.form.visitSlots
          .map((slot) => `<option value="${escapeHtml(slot)}">${escapeHtml(slot)}</option>`)
          .join("");
      }

      if (promptsBox && Array.isArray(data.form.quickPrompts)) {
        const shortLabels = ["+ Floor Plans", "+ Schedule Visit", "+ Pricing & Sizes", "+ Custom Build"];
        promptsBox.innerHTML = data.form.quickPrompts
          .map(
            (prompt, idx) =>
              `<button type="button" class="contact-chip-btn" data-prompt-text="${escapeHtml(prompt)}">${escapeHtml(shortLabels[idx] || "+ Add Note")}</button>`
          )
          .join("");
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

  function renderPageById(page) {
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
  }

  function initSoftRouter() {
    if (!isHttp || typeof fetch !== "function" || typeof DOMParser === "undefined") return;

    const pageCache = new Map();
    const loadedScripts = new Set(
      Array.from(document.querySelectorAll("script[src]")).map(
        (s) => new URL(s.src, location.href).pathname
      )
    );
    let navSeq = 0;

    function loadScriptOnce(srcUrl) {
      const urlObj = new URL(srcUrl, location.href);
      if (loadedScripts.has(urlObj.pathname)) {
        return Promise.resolve();
      }
      return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = urlObj.href;
        script.onload = () => {
          loadedScripts.add(urlObj.pathname);
          resolve();
        };
        script.onerror = reject;
        document.body.appendChild(script);
      });
    }

    async function fetchPageDescriptor(urlObj) {
      const cacheKey = urlObj.origin + urlObj.pathname;
      if (pageCache.has(cacheKey)) {
        return pageCache.get(cacheKey);
      }
      const res = await fetch(urlObj.href, { credentials: "same-origin" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const mainEl = doc.querySelector("main");
      const scriptUrls = Array.from(doc.querySelectorAll("script[src]"))
        .map((s) => new URL(s.getAttribute("src"), urlObj.href).href)
        .filter((u) => !u.endsWith("/site-renderer.js"));

      const descriptor = {
        title: doc.title || document.title,
        pageId: (doc.body && doc.body.dataset.page) || "",
        root: (doc.body && doc.body.dataset.root) || "./",
        mainHtml: mainEl ? mainEl.innerHTML : "",
        scriptUrls
      };
      pageCache.set(cacheKey, descriptor);
      return descriptor;
    }

    async function softNavigate(urlObj, options = {}) {
      const { pushState = true } = options;
      const mySeq = ++navSeq;
      const mainEl = document.querySelector("main");
      if (!mainEl) {
        location.href = urlObj.href;
        return;
      }

      if (typeof window.__jimCloseMenu === "function") {
        window.__jimCloseMenu();
      }

      try {
        const descriptor = await fetchPageDescriptor(urlObj);
        if (mySeq !== navSeq) return;

        if (typeof window.__jimSyncNav === "function") {
          window.__jimSyncNav(descriptor.pageId);
        }

        await Promise.all(descriptor.scriptUrls.map((src) => loadScriptOnce(src)));
        if (mySeq !== navSeq) return;

        if (typeof window.__jimCleanupBrandStage === "function") {
          window.__jimCleanupBrandStage();
          window.__jimCleanupBrandStage = null;
        }
        if (typeof window.__jimCleanupAboutHero === "function") {
          window.__jimCleanupAboutHero();
          window.__jimCleanupAboutHero = null;
        }
        if (typeof window.__jimCleanupAboutPillars === "function") {
          window.__jimCleanupAboutPillars();
          window.__jimCleanupAboutPillars = null;
        }
        if (typeof window.__jimCleanupGallery === "function") {
          window.__jimCleanupGallery();
          window.__jimCleanupGallery = null;
        }
        if (lightboxState && lightboxState.modal.classList.contains("is-open")) {
          lightboxState.close();
        }
        if (typeof window.__jimCleanupCta === "function") {
          window.__jimCleanupCta();
          window.__jimCleanupCta = null;
        }

        if (!urlObj.hash) {
          window.scrollTo({ top: 0, behavior: "auto" });
          if (typeof window.__jimSyncHeaderTop === "function") {
            window.__jimSyncHeaderTop();
          }
        }

        mainEl.classList.remove("is-entering");
        document.title = descriptor.title;
        document.body.dataset.page = descriptor.pageId;
        document.body.dataset.root = descriptor.root;
        document.querySelectorAll('head link[rel*="icon"]').forEach((iconLink) => {
          const rawIconHref = iconLink.getAttribute("href") || "";
          const normalized = rawIconHref.replace(/^(?:\.\.\/)+/, "");
          if (normalized) iconLink.setAttribute("href", resolvePath(normalized));
        });
        mainEl.innerHTML = descriptor.mainHtml;

        if (pushState) {
          history.pushState({ url: urlObj.href }, "", urlObj.href);
        }

        renderCta();
        renderPageById(descriptor.pageId);

        if (descriptor.pageId === "home" && typeof window.initHeroVideo === "function") {
          window.initHeroVideo();
        }
        if (descriptor.pageId === "projects" && typeof window.initProjectFilters === "function") {
          window.initProjectFilters();
        }
        if (descriptor.pageId === "contact" && typeof window.initEnquiryForm === "function") {
          window.initEnquiryForm();
        }
        if (typeof window.initScrollAnimations === "function") {
          window.initScrollAnimations();
        }

        if (urlObj.hash) {
          const hashTarget = document.getElementById(urlObj.hash.slice(1));
          if (hashTarget) {
            hashTarget.scrollIntoView({ behavior: "auto" });
          } else {
            window.scrollTo({ top: 0, behavior: "auto" });
          }
        }

        void mainEl.offsetWidth;
        mainEl.classList.add("is-entering");
        window.dispatchEvent(new Event("resize"));
      } catch (_) {
        location.href = urlObj.href;
      }
    }

    // Prefetch internal HTML pages on hover/touch for zero-latency switching
    const prefetchLink = (e) => {
      if (!(e.target instanceof Element)) return;
      const link = e.target.closest("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const rawHref = link.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || /^(mailto:|tel:|javascript:)/i.test(rawHref)) return;
      const targetUrl = new URL(link.href, location.href);
      if (targetUrl.origin !== location.origin || targetUrl.pathname === location.pathname) return;
      fetchPageDescriptor(targetUrl).catch(() => {});
    };

    document.addEventListener("pointerenter", prefetchLink, { capture: true, passive: true });
    document.addEventListener("touchstart", prefetchLink, { capture: true, passive: true });

    // Pre-warm inner hero background images quietly in background
    setTimeout(() => {
      Object.values(INNER_HERO_META).forEach((meta) => {
        if (!meta.bg) return;
        const img = new Image();
        img.src = resolvePath(meta.bg);
      });
    }, 1500);

    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const link = e.target.closest("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

      const rawHref = link.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || /^(mailto:|tel:|javascript:)/i.test(rawHref)) {
        if (rawHref && rawHref.startsWith("#") && typeof window.__jimCloseMenu === "function") {
          window.__jimCloseMenu();
        }
        return;
      }

      const targetUrl = new URL(link.href, location.href);
      if (targetUrl.origin !== location.origin) return;

      if (targetUrl.pathname === location.pathname && targetUrl.search === location.search) {
        if (typeof window.__jimCloseMenu === "function") window.__jimCloseMenu();
        if (!targetUrl.hash) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      e.preventDefault();
      softNavigate(targetUrl, { pushState: true });
    });

    window.addEventListener("popstate", () => {
      softNavigate(new URL(location.href), { pushState: false });
    });
  }

  function initButtonEffects() {
    const BUTTON_SELECTOR = ".btn, .btn-action-pill, .filter-btn, .footer-top-btn";
    let rafId = 0;
    let activeBtn = null;
    let nextBx = "50%";

    const commitGlint = () => {
      rafId = 0;
      if (activeBtn) {
        activeBtn.style.setProperty("--bx", nextBx);
      }
    };

    const triggerSlice = (btn) => {
      if (!btn) return;
      btn.classList.remove("is-slicing");
      void btn.offsetWidth;
      btn.classList.add("is-slicing");
    };

    document.addEventListener(
      "pointermove",
      (e) => {
        if (!(e.target instanceof Element)) return;
        const btn = e.target.closest(BUTTON_SELECTOR);
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        if (!rect.width) return;
        activeBtn = btn;
        nextBx = `${Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)).toFixed(1)}%`;
        if (!rafId) rafId = window.requestAnimationFrame(commitGlint);
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerdown",
      (e) => {
        if (!(e.target instanceof Element)) return;
        const btn = e.target.closest(BUTTON_SELECTOR);
        if (btn) triggerSlice(btn);
      },
      { passive: true }
    );

    document.addEventListener("animationend", (e) => {
      if (e.animationName === "jimBtnSlice" && e.target instanceof Element) {
        e.target.classList.remove("is-slicing");
      }
    });
  }

  function initCard3DTilt() {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer =
      window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReduced || !finePointer) return;

    let activeCard = null;
    let rafId = 0;
    let nextVars = null;

    const resetCard = (card) => {
      if (!card) return;
      card.classList.remove("is-tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--px", "0px");
      card.style.setProperty("--py", "0px");
      card.style.setProperty("--gx", "50%");
      card.style.setProperty("--gy", "30%");
    };

    const commitTilt = () => {
      rafId = 0;
      if (!activeCard || !nextVars) return;
      activeCard.classList.add("is-tilting");
      activeCard.style.setProperty("--rx", nextVars.rx);
      activeCard.style.setProperty("--ry", nextVars.ry);
      activeCard.style.setProperty("--px", nextVars.px);
      activeCard.style.setProperty("--py", nextVars.py);
      activeCard.style.setProperty("--gx", nextVars.gx);
      activeCard.style.setProperty("--gy", nextVars.gy);
    };

    document.addEventListener(
      "pointermove",
      (e) => {
        if (!(e.target instanceof Element)) return;
        const card = e.target.closest(".project-card, .cat-overview-frame");
        if (!card || card.hidden) {
          if (activeCard) {
            resetCard(activeCard);
            activeCard = null;
          }
          return;
        }
        if (activeCard && activeCard !== card) {
          resetCard(activeCard);
        }
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
        const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));

        activeCard = card;
        nextVars = {
          rx: `${(-ny * 9.5).toFixed(2)}deg`,
          ry: `${(nx * 10.5).toFixed(2)}deg`,
          px: `${(nx * 14).toFixed(2)}px`,
          py: `${(ny * 14).toFixed(2)}px`,
          gx: `${((nx + 0.5) * 100).toFixed(1)}%`,
          gy: `${((ny + 0.5) * 100).toFixed(1)}%`
        };

        if (!rafId) rafId = window.requestAnimationFrame(commitTilt);
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerout",
      (e) => {
        if (!(e.target instanceof Element)) return;
        const card = e.target.closest(".project-card, .cat-overview-frame");
        if (!card) return;
        const related = e.relatedTarget instanceof Element ? e.relatedTarget.closest(".project-card, .cat-overview-frame") : null;
        if (related !== card) {
          resetCard(card);
          if (activeCard === card) {
            activeCard = null;
            nextVars = null;
          }
        }
      },
      { passive: true }
    );
  }

  // Initialize shared chrome + current page content
  renderHeader();
  renderCta();
  renderFooter();
  renderPageById(document.body.dataset.page);
  initSoftRouter();
  initButtonEffects();
  initCard3DTilt();
})();

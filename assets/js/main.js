/**
 * ============================================================================
 * JIM DEVELOPERS — CORE NAVIGATION, PRELOADER, CTA, FOOTER & SMOOTH ROUTER
 * ============================================================================
 */

(function () {
  const isHttp = location.protocol === "http:" || location.protocol === "https:";
  const SUB_PAGE_NAV_MAP = { "sindu-villas": "villas" };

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

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function enhanceRollLabel(el) {
    if (!el || el.querySelector(".roll-label")) return;
    const textEl = el.querySelector("[data-roll-text]");
    if (textEl) {
      const text = textEl.textContent.trim();
      textEl.outerHTML = buildRollLabelHtml(text);
      return;
    }
    if (el.children.length === 0) {
      const text = el.textContent.trim();
      if (text) {
        if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", text);
        el.innerHTML = buildRollLabelHtml(text);
      }
    }
  }

  function buildRollLabelHtml(label) {
    const safe = escapeHtml(label);
    return `<span class="roll-label" aria-hidden="true"><span class="roll-track"><span class="roll-copy">${safe}</span><span class="roll-copy roll-copy--clone">${safe}</span></span></span>`;
  }

  function enhanceSplitWords(el, wordClass = "") {
    if (!el || el.dataset.splitDone === "1") return;
    el.dataset.splitDone = "1";
    const startIdx = Number(el.dataset.splitStart || "0") || 0;
    const cls = wordClass ? ` ${wordClass}` : "";
    const text = el.textContent.trim();
    if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", text);
    const words = text.split(/\s+/).filter(Boolean);
    el.innerHTML = words
      .map((w, idx) => `<span class="split-word-mask"><span class="split-word${cls}" style="--word-i:${startIdx + idx}">${escapeHtml(w)}</span></span>`)
      .join(" ");
  }

  function enhanceSplitChars(el) {
    if (!el || el.dataset.splitDone === "1") return;
    el.dataset.splitDone = "1";
    const text = el.textContent.trim();
    if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", text);
    el.innerHTML = Array.from(text)
      .map((ch, idx) => `<span class="split-char-mask"><span class="split-char" style="--char-i:${idx}">${ch === " " ? "&nbsp;" : escapeHtml(ch)}</span></span>`)
      .join("");
  }

  function observeReveal(el) {
    if (!el) return () => {};
    el.classList.remove("is-revealed");

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      el.classList.add("is-revealed");
      return () => {};
    }

    const trigger = () => el.classList.add("is-revealed");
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

  function initHeaderBehavior() {
    const header = document.getElementById("siteHeader");
    if (!header) return;

    header.querySelectorAll(".nav-link, .nav-cta").forEach(enhanceRollLabel);

    const toggler = document.getElementById("navToggler");
    const navCollapse = document.getElementById("mainNav");

    const closeMenu = () => {
      if (toggler && navCollapse) {
        navCollapse.classList.remove("show");
        toggler.setAttribute("aria-expanded", "false");
      }
      header.classList.remove("is-menu-open");
      document.body.classList.remove("nav-drawer-open");
    };
    window.__jimCloseMenu = closeMenu;

    if (toggler && navCollapse) {
      toggler.addEventListener("click", () => {
        const isOpen = navCollapse.classList.toggle("show");
        toggler.setAttribute("aria-expanded", String(isOpen));
        header.classList.toggle("is-menu-open", isOpen);
        document.body.classList.toggle("nav-drawer-open", isOpen);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && navCollapse.classList.contains("show")) {
          closeMenu();
          toggler.focus();
        }
      });

      document.addEventListener("click", (e) => {
        if (!(e.target instanceof Element)) return;
        if (navCollapse.classList.contains("show") && !header.contains(e.target)) {
          closeMenu();
        }
      });

      window.addEventListener(
        "resize",
        () => {
          if (window.innerWidth > 1199 && navCollapse.classList.contains("show")) {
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
    };

    window.__jimSyncHeaderTop = () => applyScrolledState(false);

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
      applyScrolledState(isScrolled ? y > 8 : y > 26);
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

    initNavIndicator();
    initIntroAnimation(header);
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
      if (instant) indicator.style.transition = "none";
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

    window.__jimRefreshIndicator = (instant) => {
      if (!isHovering && window.innerWidth > 1199 && activeLink) {
        moveIndicator(measureLink(activeLink), false, Boolean(instant));
      }
    };

    window.__jimSyncNav = (pageId) => {
      const topId = SUB_PAGE_NAV_MAP[pageId] || pageId;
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

      isHovering = false;
      if (window.innerWidth <= 1199 || !activeLink) {
        indicator.classList.remove("is-visible");
        return;
      }
      moveIndicator(measureLink(activeLink), false, false);
    };

    syncToActive(true);

    links.forEach((link) => {
      link.addEventListener("pointerenter", () => {
        if (window.innerWidth <= 1199) return;
        isHovering = true;
        moveIndicator(measureLink(link), !link.classList.contains("active"), false);
      });
      link.addEventListener("focus", () => {
        if (window.innerWidth <= 1199) return;
        moveIndicator(measureLink(link), !link.classList.contains("active"), false);
      });
      link.addEventListener("click", () => {
        const currentMetrics = measureLink(activeLink || link);
        if (currentMetrics) setStoredValue("jim_prev_indicator", JSON.stringify(currentMetrics));
      });
    });

    navList.addEventListener("pointerleave", () => {
      isHovering = false;
      if (window.innerWidth <= 1199) return;
      if (activeLink) moveIndicator(measureLink(activeLink), false, false);
      else indicator.classList.remove("is-visible");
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

  function initIntroAnimation(header) {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const navEntries = performance.getEntriesByType ? performance.getEntriesByType("navigation") : [];
    const isReload = navEntries.length && navEntries[0].type === "reload";
    const alreadyPlayed = Boolean(getStoredJson("jim_intro_done"));

    if (alreadyPlayed && !isReload) return;
    setStoredValue("jim_intro_done", "1");

    const navLogoImg = document.getElementById("navBrandLogo");
    if (!navLogoImg) return;

    header.classList.add("is-intro-active");
    navLogoImg.style.opacity = "0";

    const logoSrc = navLogoImg.getAttribute("src") || "assets/images/logo/jim-developers-logo.svg";
    const preloader = document.createElement("div");
    preloader.className = "jim-preloader";
    preloader.id = "jimPreloader";
    preloader.setAttribute("aria-hidden", "true");
    preloader.innerHTML = `
      <div class="jim-preloader-backdrop"></div>
      <div class="jim-preloader-stage">
        <div class="jim-preloader-logo">
          <div class="jim-preloader-plaque-bg"></div>
          <img class="jim-preloader-img" src="${escapeHtml(logoSrc)}" alt="">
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
          <span class="jim-preloader-title">JIM DEVELOPERS</span>
          <span class="jim-preloader-tagline">
            <span class="jim-preloader-diamond" aria-hidden="true">◆</span>
            <span>DESIGNING DREAMS AND BUILDING LEGACIES</span>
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
      requestAnimationFrame(() => preloader.classList.add("is-animating"));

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

        setTimeout(() => header.classList.remove("is-intro-active"), 380);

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

  window.initCtaEffects = function () {
    if (typeof window.__jimCleanupCta === "function") {
      window.__jimCleanupCta();
      window.__jimCleanupCta = null;
    }
    const cta = document.getElementById("siteCta");
    if (!cta) return;

    cta.querySelectorAll(".cta-line").forEach((line) => {
      enhanceSplitWords(line, line.classList.contains("cta-line--accent") ? "split-word--gold" : "");
    });
    cta.querySelectorAll(".btn-interactive").forEach(enhanceRollLabel);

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
  };

  function initFooterEffects() {
    if (typeof window.__jimCleanupFooter === "function") {
      window.__jimCleanupFooter();
      window.__jimCleanupFooter = null;
    }

    const footer = document.getElementById("siteFooter");
    if (!footer) return;

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    enhanceSplitChars(footer.querySelector(".footer-brand"));
    enhanceSplitWords(footer.querySelector(".footer-tagline"), "split-word--gold");
    footer.querySelectorAll(".footer-roll-link, .footer-top-btn").forEach(enhanceRollLabel);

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

  function runPageInitializers() {
    if (typeof window.initCtaEffects === "function") window.initCtaEffects();
    if (typeof window.initHeroVideo === "function") window.initHeroVideo();
    if (typeof window.initBrandScrollStage === "function") window.initBrandScrollStage();
    if (typeof window.initInnerHeroCanvas === "function") window.initInnerHeroCanvas();
    if (typeof window.initAboutPillars === "function") window.initAboutPillars();
    if (typeof window.initSpaceGallery === "function") window.initSpaceGallery();
    if (typeof window.initProjectFilters === "function") window.initProjectFilters();
    if (typeof window.initSinduPlans === "function") window.initSinduPlans();
    if (typeof window.initEnquiryForm === "function") window.initEnquiryForm();
    if (typeof window.initScrollAnimations === "function") window.initScrollAnimations();
  }

  function initSoftRouter() {
    if (!isHttp || typeof fetch !== "function" || typeof DOMParser === "undefined") return;

    const pageCache = new Map();
    const loadedScripts = new Set(
      Array.from(document.querySelectorAll("script[src]")).map((s) => new URL(s.src, location.href).pathname)
    );
    let navSeq = 0;

    function loadScriptOnce(srcUrl) {
      const urlObj = new URL(srcUrl, location.href);
      if (loadedScripts.has(urlObj.pathname)) return Promise.resolve();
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
      if (pageCache.has(cacheKey)) return pageCache.get(cacheKey);

      const res = await fetch(urlObj.href, { credentials: "same-origin" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const mainEl = doc.querySelector("main");
      const scriptUrls = Array.from(doc.querySelectorAll("script[src]"))
        .map((s) => new URL(s.getAttribute("src"), urlObj.href).href)
        .filter((u) => !u.endsWith("/main.js"));

      const descriptor = {
        title: doc.title || document.title,
        pageId: (doc.body && doc.body.dataset.page) || "",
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

      if (typeof window.__jimCloseMenu === "function") window.__jimCloseMenu();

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
        if (typeof window.__jimCloseLightbox === "function") {
          window.__jimCloseLightbox();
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
        mainEl.innerHTML = descriptor.mainHtml;

        if (pushState) {
          history.pushState({ url: urlObj.href }, "", urlObj.href);
        }

        runPageInitializers();

        if (urlObj.hash) {
          const hashTarget = document.getElementById(urlObj.hash.slice(1));
          if (hashTarget) {
            hashTarget.scrollIntoView({ behavior: "smooth" });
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

  initHeaderBehavior();
  initFooterEffects();
  runPageInitializers();
  initSoftRouter();
})();

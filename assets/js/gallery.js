/**
 * ============================================================================
 * JIM DEVELOPERS — 3D SPOTLIGHT INFINITE GALLERY & LIGHTBOX
 * ============================================================================
 * Reads hardcoded .gallery-card items directly inside [data-gallery-track].
 * ============================================================================
 */

(function () {
  let lightboxState = null;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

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
                <img src="${escapeHtml(item.src)}" alt="" loading="lazy">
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
        imgEl.src = item.src;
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
    window.__jimCloseLightbox = () => state.close();
    return state;
  }

  window.initSpaceGallery = function () {
    if (typeof window.__jimCleanupGallery === "function") {
      window.__jimCleanupGallery();
      window.__jimCleanupGallery = null;
    }

    const galleryEl = document.querySelector("[data-gallery-stage]");
    if (!galleryEl) return;

    const viewport = galleryEl.querySelector("[data-gallery-viewport]");
    const track = galleryEl.querySelector("[data-gallery-track]");
    const idxEl = galleryEl.querySelector("[data-gallery-idx]");
    const totalEl = galleryEl.querySelector("[data-gallery-total]");
    const activeTitleEl = galleryEl.querySelector("[data-gallery-active-title]");
    if (!viewport || !track) return;

    // Extract items once from hardcoded DOM cards
    const activeItems = Array.from(track.querySelectorAll(".gallery-card"))
      .map((card) => {
        const img = card.querySelector("img");
        const titleEl = card.querySelector("h3");
        const capEl = card.querySelector(".gallery-card-overlay p");
        const tagEl = card.querySelector(".gallery-card-tag");
        return {
          src: img ? img.getAttribute("src") || "" : "",
          title: titleEl ? titleEl.textContent.trim() : "",
          caption: capEl ? capEl.textContent.trim() : "",
          tag: tagEl ? tagEl.textContent.trim() : ""
        };
      })
      .filter((it) => it.src);

    if (!activeItems.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
            <img width="1100" height="733" decoding="async" src="${escapeHtml(item.src)}" alt="${isClone ? "" : escapeHtml(item.title || "")}" loading="eager">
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

      track.innerHTML = [
        ...periodItems.map((entry) => buildCardHtml(entry.item, entry.origIdx, entry.isClone)),
        ...periodItems.map((entry) => buildCardHtml(entry.item, entry.origIdx, true))
      ].join("");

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
      if (totalEl) totalEl.textContent = String(activeItems.length).padStart(2, "0");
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

        if (absDx > visMargin) continue;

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
          if (idxEl) idxEl.textContent = String(origIdx + 1).padStart(2, "0");
          const meta = activeItems[origIdx];
          if (meta && activeTitleEl) activeTitleEl.textContent = meta.title || "";
        }
      }
    };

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
      applyFrame();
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
        if (card) ensureGalleryLightbox().open(activeItems, Number(card.dataset.origIdx) || 0);
      }
      pressedCard = null;
      ensureLoop();
    };

    const onCardKeyDown = (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target instanceof Element ? e.target.closest(".gallery-card") : null;
      if (!card) return;
      e.preventDefault();
      ensureGalleryLightbox().open(activeItems, Number(card.dataset.origIdx) || 0);
    };

    const onWheel = (e) => {
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!horiz) return;
      e.preventDefault();
      offset += horiz;
      applyFrame();
    };

    const onMouseEnter = () => { isHovered = true; };
    const onMouseLeave = () => { isHovered = false; };
    const onResize = () => measureTrack();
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
  };
})();

/**
 * ============================================================================
 * JIM DEVELOPERS — HTML5 CANVAS LOGO PRELOADER
 * ============================================================================
 * Draws the exact JIM Developers architectural plaque (beveled gold frame,
 * rising emerald skyscrapers, sweeping golden Signature Wing, horizon arc,
 * and serif wordmark) on a high-DPI HTML5 <canvas> with particles & light
 * sweep, then smoothly glides the emblem from screen center to the header.
 * ============================================================================
 */

window.initCanvasPreloader = function (header, settings) {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const navEntries = performance.getEntriesByType ? performance.getEntriesByType("navigation") : [];
  const navType = navEntries.length ? navEntries[0].type : "";
  const isReload = navType === "reload";

  let alreadyPlayed = false;
  try {
    alreadyPlayed = sessionStorage.getItem("jim_intro_done") === "1";
    sessionStorage.setItem("jim_intro_done", "1");
  } catch (_) {}

  if (alreadyPlayed && !isReload) {
    return;
  }

  const navLogoImg = document.getElementById("navBrandLogo");
  if (!navLogoImg) return;

  header.classList.add("is-intro-active");
  navLogoImg.style.opacity = "0";

  const isMobile = window.innerWidth <= 767;
  const logicalW = isMobile ? 224 : 288;
  const logicalH = isMobile ? 168 : 216;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const preloader = document.createElement("div");
  preloader.className = "jim-preloader";
  preloader.id = "jimPreloader";
  preloader.setAttribute("aria-hidden", "true");
  preloader.innerHTML = `
    <canvas class="jim-preloader-bg-canvas" id="jimBgCanvas"></canvas>
    <div class="jim-preloader-stage">
      <canvas class="jim-preloader-logo-canvas" id="jimLogoCanvas" width="${logicalW * dpr}" height="${logicalH * dpr}" style="width:${logicalW}px;height:${logicalH}px;"></canvas>
      <div class="jim-preloader-caption">
        <span class="jim-preloader-title" id="jimLoaderText">CRAFTING LANDMARKS · <span id="jimLoaderPct">0%</span></span>
        <span class="jim-preloader-bar"><span class="jim-preloader-bar-fill" id="jimLoaderFill"></span></span>
      </div>
    </div>
  `;
  document.body.appendChild(preloader);

  const bgCanvas = document.getElementById("jimBgCanvas");
  const logoCanvas = document.getElementById("jimLogoCanvas");
  const pctEl = document.getElementById("jimLoaderPct");
  const fillEl = document.getElementById("jimLoaderFill");
  if (!bgCanvas || !logoCanvas) return;

  const bgCtx = bgCanvas.getContext("2d");
  const ctx = logoCanvas.getContext("2d");

  const resizeBg = () => {
    bgCanvas.width = window.innerWidth * dpr;
    bgCanvas.height = window.innerHeight * dpr;
    bgCanvas.style.width = `${window.innerWidth}px`;
    bgCanvas.style.height = `${window.innerHeight}px`;
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resizeBg();
  window.addEventListener("resize", resizeBg, { passive: true });

  // Ambient gold dust motes
  const particles = Array.from({ length: 38 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 0.9 + Math.random() * 2.1,
    vy: -0.25 - Math.random() * 0.55,
    vx: (Math.random() - 0.5) * 0.25,
    alpha: 0.18 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2
  }));

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function drawBackground(timeMs, buildProgress) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    bgCtx.clearRect(0, 0, w, h);

    // Subtle radial architectural glow behind center emblem
    const glow = bgCtx.createRadialGradient(w / 2, h / 2 - 20, 12, w / 2, h / 2 - 20, Math.max(w, h) * 0.48);
    glow.addColorStop(0, `rgba(212, 168, 94, ${0.14 * easeOutCubic(buildProgress)})`);
    glow.addColorStop(0.45, "rgba(16, 40, 32, 0.25)");
    glow.addColorStop(1, "rgba(4, 24, 17, 0)");
    bgCtx.fillStyle = glow;
    bgCtx.fillRect(0, 0, w, h);

    // Subtle concentric architectural blueprint rings
    const cx = w / 2;
    const cy = h / 2 - 22;
    const ringAlpha = 0.14 * easeOutCubic(buildProgress);
    bgCtx.save();
    bgCtx.strokeStyle = `rgba(198, 166, 103, ${ringAlpha})`;
    bgCtx.lineWidth = 1;

    bgCtx.beginPath();
    bgCtx.arc(cx, cy, (isMobile ? 132 : 178) + Math.sin(timeMs * 0.002) * 3, 0, Math.PI * 2);
    bgCtx.stroke();

    bgCtx.setLineDash([4, 8]);
    bgCtx.beginPath();
    bgCtx.arc(cx, cy, isMobile ? 156 : 210, timeMs * 0.0004, timeMs * 0.0004 + Math.PI * 1.65);
    bgCtx.stroke();
    bgCtx.restore();

    // Floating golden dust motes
    particles.forEach((p) => {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y < -10) p.y = h + 10;
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      const pulse = 0.65 + 0.35 * Math.sin(timeMs * 0.003 + p.phase);
      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      bgCtx.fillStyle = `rgba(247, 228, 156, ${p.alpha * pulse})`;
      bgCtx.fill();
    });
  }

  function drawLogoPlaque(progress) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, logicalW, logicalH);

    // Scale from 240x180 reference coordinate system
    const sx = logicalW / 240;
    const sy = logicalH / 180;
    ctx.save();
    ctx.scale(sx, sy);

    const plaqueAlpha = easeOutCubic(progress / 0.25);
    const frameProg = easeInOutCubic(clamp01(progress / 0.42));
    const towersProg = easeOutCubic(clamp01((progress - 0.14) / 0.48));
    const wingProg = easeOutCubic(clamp01((progress - 0.38) / 0.42));
    const textProg = easeOutCubic(clamp01((progress - 0.58) / 0.32));
    const sheenProg = clamp01((progress - 0.72) / 0.28);

    // 1. Deep Forest Green Plaque Background
    ctx.save();
    ctx.globalAlpha = plaqueAlpha;
    const bgGrad = ctx.createRadialGradient(120, 76, 8, 120, 90, 155);
    bgGrad.addColorStop(0, "#0d3527");
    bgGrad.addColorStop(0.65, "#07241a");
    bgGrad.addColorStop(1, "#041811");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(3, 3, 234, 174);
    ctx.restore();

    // 2. Emerald Architectural Skyscrapers (rising from horizon)
    if (towersProg > 0) {
      const towerGrad = ctx.createLinearGradient(0, 18, 0, 102);
      towerGrad.addColorStop(0, "#3bc975");
      towerGrad.addColorStop(1, "#147a3f");

      const towers = [
        { pts: [[84, 100], [84, 65], [100, 54], [100, 98]], line: [92, 60, 92, 99], w: 2.6, delay: 0.0 },
        { pts: [[103, 98], [103, 32], [121, 18], [121, 96]], line: [112, 26, 112, 97], w: 3.0, delay: 0.12 },
        { pts: [[126, 96], [126, 38], [144, 50], [144, 98]], line: [135, 44, 135, 97], w: 2.8, delay: 0.22 },
        { pts: [[149, 99], [149, 64], [164, 74], [164, 101]], line: [157, 70, 157, 100], w: 2.5, delay: 0.32 }
      ];

      towers.forEach((t) => {
        const local = easeOutCubic(clamp01((towersProg - t.delay) / (1 - t.delay)));
        if (local <= 0) return;

        ctx.save();
        // Clip upward from horizon line y = 102
        const topY = 18 + (1 - local) * 84;
        ctx.beginPath();
        ctx.rect(50, topY, 140, 104 - topY);
        ctx.clip();

        ctx.strokeStyle = towerGrad;
        ctx.lineWidth = t.w;
        ctx.lineJoin = "miter";
        ctx.beginPath();
        ctx.moveTo(t.pts[0][0], t.pts[0][1]);
        for (let i = 1; i < t.pts.length; i++) ctx.lineTo(t.pts[i][0], t.pts[i][1]);
        ctx.closePath();
        ctx.stroke();

        ctx.lineWidth = 1.6;
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.moveTo(t.line[0], t.line[1]);
        ctx.lineTo(t.line[2], t.line[3]);
        ctx.stroke();
        ctx.restore();
      });
    }

    // 3. Curved Horizon Arc + Golden Signature Wing
    const goldWingGrad = ctx.createLinearGradient(70, 35, 165, 110);
    goldWingGrad.addColorStop(0, "#fae9a8");
    goldWingGrad.addColorStop(0.45, "#d7a84e");
    goldWingGrad.addColorStop(0.85, "#9c6b1d");
    goldWingGrad.addColorStop(1, "#e4be6c");

    if (wingProg > 0) {
      // Horizon arc clip sweep from center outward
      ctx.save();
      const halfSpan = 64 * wingProg;
      ctx.beginPath();
      ctx.rect(122 - halfSpan, 88, halfSpan * 2, 26);
      ctx.clip();

      const arcGreen = ctx.createLinearGradient(62, 95, 182, 107);
      arcGreen.addColorStop(0, "#147a3f");
      arcGreen.addColorStop(0.5, "#3bc975");
      arcGreen.addColorStop(1, "#147a3f");

      ctx.fillStyle = arcGreen;
      ctx.beginPath();
      ctx.moveTo(62, 106);
      ctx.quadraticCurveTo(122, 92, 182, 106);
      ctx.quadraticCurveTo(122, 97, 62, 106);
      ctx.fill();

      ctx.strokeStyle = goldWingGrad;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(66, 107);
      ctx.quadraticCurveTo(122, 96, 178, 107);
      ctx.stroke();
      ctx.restore();

      // Golden Wing blades unfurl
      ctx.save();
      ctx.globalAlpha = clamp01(wingProg * 1.25);
      const wingScale = 0.86 + 0.14 * wingProg;
      ctx.translate(122, 99);
      ctx.scale(wingScale, wingScale);
      ctx.translate(-122, -99);

      ctx.fillStyle = goldWingGrad;
      // Upper-left primary blade
      ctx.beginPath();
      ctx.moveTo(121, 98);
      ctx.bezierCurveTo(98, 82, 78, 60, 72, 34);
      ctx.bezierCurveTo(81, 52, 101, 70, 122, 93);
      ctx.closePath();
      ctx.fill();

      // Middle-left blade
      ctx.beginPath();
      ctx.moveTo(119, 99);
      ctx.bezierCurveTo(95, 88, 76, 72, 71, 53);
      ctx.bezierCurveTo(82, 68, 99, 81, 120, 96);
      ctx.closePath();
      ctx.fill();

      // Lower-left blade
      ctx.beginPath();
      ctx.moveTo(117, 100);
      ctx.bezierCurveTo(96, 94, 82, 83, 77, 71);
      ctx.bezierCurveTo(88, 81, 101, 90, 118, 98);
      ctx.closePath();
      ctx.fill();

      // Right rising accent
      ctx.beginPath();
      ctx.moveTo(124, 98);
      ctx.bezierCurveTo(134, 86, 144, 74, 156, 64);
      ctx.bezierCurveTo(149, 77, 139, 90, 128, 98);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 4. Gold Serif "J I M" and "— DEVELOPERS —"
    if (textProg > 0) {
      const goldTextGrad = ctx.createLinearGradient(0, 112, 0, 162);
      goldTextGrad.addColorStop(0, "#fbf0bd");
      goldTextGrad.addColorStop(0.5, "#dfb45c");
      goldTextGrad.addColorStop(1, "#9e6d20");

      ctx.save();
      ctx.globalAlpha = textProg;
      ctx.fillStyle = goldTextGrad;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";

      const slideY = (1 - textProg) * 6;

      // "J I M" with classic wide tracking
      ctx.font = "700 32px Georgia, 'Times New Roman', serif";
      const letters = ["J", "I", "M"];
      const xs = [87, 120, 153];
      letters.forEach((ch, idx) => ctx.fillText(ch, xs[idx], 139 + slideY));

      // "DEVELOPERS"
      ctx.font = "600 11px Georgia, 'Times New Roman', serif";
      const word = "DEVELOPERS";
      const startX = 69;
      const step = 11.3;
      for (let i = 0; i < word.length; i++) {
        ctx.fillText(word[i], startX + i * step, 158 + slideY);
      }

      // Flanking gold hairlines
      ctx.strokeStyle = goldWingGrad;
      ctx.lineWidth = 1.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(34, 154 + slideY);
      ctx.lineTo(54, 154 + slideY);
      ctx.moveTo(186, 154 + slideY);
      ctx.lineTo(206, 154 + slideY);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Metallic Gold Beveled Outer Frame (animated perimeter draw)
    const frameGrad = ctx.createLinearGradient(0, 0, 240, 180);
    frameGrad.addColorStop(0, "#f7e49c");
    frameGrad.addColorStop(0.25, "#c6963e");
    frameGrad.addColorStop(0.5, "#f5df93");
    frameGrad.addColorStop(0.75, "#9e6d20");
    frameGrad.addColorStop(1, "#e9c872");

    ctx.save();
    const perimeter = 2 * (234 + 174);
    ctx.strokeStyle = frameGrad;
    ctx.lineWidth = 4;
    ctx.setLineDash([perimeter * frameProg, perimeter]);
    ctx.strokeRect(3, 3, 234, 174);
    ctx.setLineDash([]);

    ctx.globalAlpha = 0.22 * frameProg;
    ctx.strokeStyle = "#f7e49c";
    ctx.lineWidth = 0.8;
    ctx.strokeRect(7, 7, 226, 166);
    ctx.restore();

    // 6. Diagonal Luxury Metallic Sheen Sweep across Plaque
    if (sheenProg > 0 && sheenProg < 1) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(3, 3, 234, 174);
      ctx.clip();

      const sheenX = -80 + sheenProg * 400;
      const sheenGrad = ctx.createLinearGradient(sheenX - 40, 0, sheenX + 40, 180);
      sheenGrad.addColorStop(0, "rgba(255, 245, 200, 0)");
      sheenGrad.addColorStop(0.5, "rgba(255, 245, 200, 0.28)");
      sheenGrad.addColorStop(1, "rgba(255, 245, 200, 0)");
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(0, 0, 240, 180);
      ctx.restore();
    }

    ctx.restore();
  }

  // Timeline: ~1750ms visible canvas build + ~1150ms slow glide into header
  const BUILD_DURATION = 1750;
  const startTime = performance.now();
  let glideStarted = false;

  function tick(now) {
    const elapsed = now - startTime;
    const progress = clamp01(elapsed / BUILD_DURATION);

    drawBackground(now, progress);
    drawLogoPlaque(progress);

    const pct = Math.round(progress * 100);
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    if (progress < 1) {
      requestAnimationFrame(tick);
      return;
    }

    if (!glideStarted) {
      glideStarted = true;
      startGlideToHeader();
    }
  }

  function startGlideToHeader() {
    window.removeEventListener("resize", resizeBg);

    const fromRect = logoCanvas.getBoundingClientRect();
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

    // Unlock interaction immediately as logo begins gliding
    preloader.classList.add("is-fading-backdrop");
    void preloader.offsetWidth;
    preloader.classList.add("is-flying");

    logoCanvas.style.transition = "transform 1150ms cubic-bezier(0.22, 1, 0.36, 1), filter 1150ms ease";
    logoCanvas.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;

    // Reveal header wordmark & navigation items mid-flight
    setTimeout(() => {
      header.classList.remove("is-intro-active");
    }, 520);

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

    logoCanvas.addEventListener(
      "transitionend",
      (e) => {
        if (e.propertyName === "transform") finishIntro();
      },
      { once: true }
    );
    setTimeout(finishIntro, 1280);
  }

  requestAnimationFrame(tick);
};

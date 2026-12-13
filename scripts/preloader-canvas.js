/**
 * ============================================================================
 * JIM DEVELOPERS — HTML5 CANVAS LOGO PRELOADER
 * ============================================================================
 * Animates the exact 960x720 JIM Developers architectural emblem on a high-DPI
 * HTML5 <canvas> with radial rings, floating golden particles, rising green
 * towers, unfurling gold flame/wing blades, wordmark, and metallic sheen,
 * then smoothly glides the emblem into the header logo position.
 * ============================================================================
 */

window.initCanvasPreloader = function (header) {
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
  const logicalW = isMobile ? 240 : 320;
  const logicalH = isMobile ? 180 : 240;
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

  // Exact vector paths from jim-logo-emblem.svg (960x720 coordinate space)
  const ARCH_PATHS = [
    { d: new Path2D("M430 405 V110 L485 62 V405"), delay: 0.08 },
    { d: new Path2D("M405 405 V240 L455 200 V405"), delay: 0.0 },
    { d: new Path2D("M510 405 V150 L555 185 V405"), delay: 0.16 },
    { d: new Path2D("M580 405 V250 L625 285 V405"), delay: 0.24 },
    { d: new Path2D("M390 405 V275 L420 250"), delay: 0.30 }
  ];

  const FLAME_PATHS = [
    new Path2D("M500 405 C476 353 416 327 376 281 C346 247 345 200 350 169 C365 220 407 244 449 276 C484 304 503 345 500 405Z"),
    new Path2D("M495 405 C448 374 388 369 359 326 C344 304 340 275 343 242 C366 290 412 307 455 334 C477 351 493 378 495 405Z"),
    new Path2D("M495 405 C456 390 401 386 376 354 C367 342 362 329 360 314 C391 350 447 355 495 405Z"),
    new Path2D("M505 405 C540 390 549 348 574 321 C589 306 605 299 619 296 C585 330 574 389 505 405Z")
  ];

  const UNDERLINE_PATH = new Path2D("M315 446 Q500 390 685 446");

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

    const glow = bgCtx.createRadialGradient(w / 2, h / 2 - 20, 14, w / 2, h / 2 - 20, Math.max(w, h) * 0.48);
    glow.addColorStop(0, `rgba(231, 169, 39, ${0.15 * easeOutCubic(buildProgress)})`);
    glow.addColorStop(0.45, "rgba(0, 59, 45, 0.28)");
    glow.addColorStop(1, "rgba(0, 28, 23, 0)");
    bgCtx.fillStyle = glow;
    bgCtx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2 - 22;
    const ringAlpha = 0.16 * easeOutCubic(buildProgress);
    bgCtx.save();
    bgCtx.strokeStyle = `rgba(246, 203, 82, ${ringAlpha})`;
    bgCtx.lineWidth = 1;

    bgCtx.beginPath();
    bgCtx.arc(cx, cy, (isMobile ? 142 : 196) + Math.sin(timeMs * 0.002) * 3, 0, Math.PI * 2);
    bgCtx.stroke();

    bgCtx.setLineDash([4, 8]);
    bgCtx.beginPath();
    bgCtx.arc(cx, cy, isMobile ? 166 : 228, timeMs * 0.0004, timeMs * 0.0004 + Math.PI * 1.65);
    bgCtx.stroke();
    bgCtx.restore();

    particles.forEach((p) => {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y < -10) p.y = h + 10;
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      const pulse = 0.65 + 0.35 * Math.sin(timeMs * 0.003 + p.phase);
      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      bgCtx.fillStyle = `rgba(255, 240, 160, ${p.alpha * pulse})`;
      bgCtx.fill();
    });
  }

  function createGoldGrad(context) {
    const g = context.createLinearGradient(0, 0, 960, 720);
    g.addColorStop(0, "#fff0a0");
    g.addColorStop(0.28, "#e7a927");
    g.addColorStop(0.55, "#ffdc65");
    g.addColorStop(1, "#a9680b");
    return g;
  }

  function drawLogoPlaque(progress) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, logicalW, logicalH);

    // Scale from 960x720 reference coordinate system
    ctx.save();
    ctx.scale(logicalW / 960, logicalH / 720);

    const frameProg = easeInOutCubic(clamp01(progress / 0.38));
    const plaqueAlpha = easeOutCubic(progress / 0.24);
    const towersProg = easeOutCubic(clamp01((progress - 0.14) / 0.46));
    const wingProg = easeOutCubic(clamp01((progress - 0.38) / 0.40));
    const textProg = easeOutCubic(clamp01((progress - 0.56) / 0.32));
    const sheenProg = clamp01((progress - 0.72) / 0.28);

    const goldGrad = createGoldGrad(ctx);
    const greenGrad = ctx.createLinearGradient(35, 35, 925, 685);
    greenGrad.addColorStop(0, "#003b2d");
    greenGrad.addColorStop(1, "#001c17");

    // 1. Background + Beveled Gold Frame & Inner Green Plaque
    ctx.save();
    ctx.globalAlpha = plaqueAlpha;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, 960, 720);

    ctx.fillStyle = goldGrad;
    ctx.strokeStyle = "#9d690f";
    ctx.lineWidth = 3;
    ctx.fillRect(20, 20, 920, 680);
    ctx.strokeRect(20, 20, 920, 680);

    ctx.fillStyle = greenGrad;
    ctx.strokeStyle = "#f6cb52";
    ctx.lineWidth = 2;
    ctx.fillRect(35, 35, 890, 650);
    ctx.strokeRect(35, 35, 890, 650);

    ctx.strokeStyle = "#76500d";
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 40, 880, 640);
    ctx.restore();

    // Animated perimeter highlight draw
    if (frameProg < 1) {
      ctx.save();
      const perim = 2 * (890 + 650);
      ctx.strokeStyle = "#fff0a0";
      ctx.lineWidth = 4;
      ctx.setLineDash([perim * frameProg, perim]);
      ctx.strokeRect(35, 35, 890, 650);
      ctx.restore();
    }

    // 2. Architecture Emblem (rising upward from y=405)
    if (towersProg > 0) {
      ARCH_PATHS.forEach((item) => {
        const local = easeOutCubic(clamp01((towersProg - item.delay) / (1 - item.delay)));
        if (local <= 0) return;

        ctx.save();
        const topY = 56 + (1 - local) * 352;
        ctx.beginPath();
        ctx.rect(360, topY, 300, 410 - topY);
        ctx.clip();

        ctx.strokeStyle = "#15934d";
        ctx.lineWidth = 8;
        ctx.lineJoin = "miter";
        ctx.stroke(item.d);
        ctx.restore();
      });
    }

    // 3. Gold Flame / Wing Emblem & Curved Gold Underline
    if (wingProg > 0) {
      ctx.save();
      ctx.globalAlpha = clamp01(wingProg * 1.2);
      const scalePivot = 0.85 + 0.15 * wingProg;
      ctx.translate(500, 405);
      ctx.scale(scalePivot, scalePivot);
      ctx.translate(-500, -405);

      ctx.fillStyle = goldGrad;
      ctx.strokeStyle = "#f2bb35";
      ctx.lineWidth = 1.5;
      FLAME_PATHS.forEach((p) => {
        ctx.fill(p);
        ctx.stroke(p);
      });
      ctx.restore();

      // Curved gold underline sweep from center outward
      ctx.save();
      const halfSpan = 200 * wingProg;
      ctx.beginPath();
      ctx.rect(500 - halfSpan, 380, halfSpan * 2, 80);
      ctx.clip();
      ctx.strokeStyle = goldGrad;
      ctx.lineWidth = 5;
      ctx.stroke(UNDERLINE_PATH);
      ctx.restore();
    }

    // 4. "JIM", "DEVELOPERS", and Decorative Side Lines
    if (textProg > 0) {
      ctx.save();
      ctx.globalAlpha = textProg;
      const slideY = (1 - textProg) * 18;

      ctx.fillStyle = goldGrad;
      ctx.strokeStyle = "#9c650e";
      ctx.lineWidth = 1;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";

      // "JIM" with 15px tracking matching SVG
      ctx.font = "400 164px Georgia, 'Times New Roman', serif";
      const jimChars = ["J", "I", "M"];
      const jimXs = [378, 480, 608];
      jimChars.forEach((ch, i) => {
        ctx.fillText(ch, jimXs[i], 580 + slideY);
        ctx.strokeText(ch, jimXs[i], 580 + slideY);
      });

      // "DEVELOPERS"
      ctx.font = "400 46px Georgia, 'Times New Roman', serif";
      const word = "DEVELOPERS";
      const startX = 332;
      const step = 37.3;
      for (let i = 0; i < word.length; i++) {
        ctx.fillText(word[i], startX + i * step, 640 + slideY);
      }

      // Decorative lines
      ctx.strokeStyle = goldGrad;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(145, 623 + slideY);
      ctx.lineTo(218, 623 + slideY);
      ctx.moveTo(782, 623 + slideY);
      ctx.lineTo(855, 623 + slideY);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Diagonal Luxury Metallic Sheen Sweep
    if (sheenProg > 0 && sheenProg < 1) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(20, 20, 920, 680);
      ctx.clip();

      const sheenX = -260 + sheenProg * 1480;
      const sheenGrad = ctx.createLinearGradient(sheenX - 120, 0, sheenX + 120, 720);
      sheenGrad.addColorStop(0, "rgba(255, 245, 200, 0)");
      sheenGrad.addColorStop(0.5, "rgba(255, 245, 200, 0.28)");
      sheenGrad.addColorStop(1, "rgba(255, 245, 200, 0)");
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(0, 0, 960, 720);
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

    preloader.classList.add("is-fading-backdrop");
    void preloader.offsetWidth;
    preloader.classList.add("is-flying");

    logoCanvas.style.transition = "transform 1150ms cubic-bezier(0.22, 1, 0.36, 1), filter 1150ms ease";
    logoCanvas.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;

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

/**
 * ============================================================================
 * JIM DEVELOPERS — HTML5 CANVAS LOGO PRELOADER
 * ============================================================================
 * Animates the exact video-matched JIM Developers logo (4 double-lined
 * emerald skyscrapers, soaring golden Signature Wing, two-tone green-gold
 * crescent, JIM / DEVELOPERS typography, radial architectural rings, and
 * drifting golden particles) on a high-DPI HTML5 <canvas>, then smoothly
 * glides the emblem from center screen into the header logo position.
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
  const logicalW = isMobile ? 250 : 340;
  const logicalH = Math.round(logicalW * (370 / 480));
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
        <span class="jim-preloader-title" id="jimLoaderText">DESIGNING DREAMS · <span id="jimLoaderPct">0%</span></span>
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

  // Exact vector paths matching jim-logo-emblem.svg (480x370 coordinate space)
  const TOWER_PATHS = [
    { d: new Path2D("M185 193 V112 L221 86 V189"), delay: 0.0 },
    { d: new Path2D("M201 190 V42 L236 12 V188"), delay: 0.10 },
    { d: new Path2D("M248 188 V44 L283 66 V190 M265 55 V189"), delay: 0.18 },
    { d: new Path2D("M293 190 V94 L323 115 V194 M308 105 V192"), delay: 0.26 }
  ];

  const WING_PATHS = [
    new Path2D("M240 183 C232 146 212 122 188 99 C168 80 156 62 153 46 C166 72 192 92 217 116 C237 135 245 157 240 183 Z"),
    new Path2D("M238 185 C212 162 184 148 164 126 C152 112 146 97 146 84 C160 107 186 123 212 141 C228 152 238 167 238 185 Z"),
    new Path2D("M235 186 C210 175 186 168 171 153 C163 145 160 137 159 129 C174 144 198 153 221 168 C229 174 234 180 235 186 Z"),
    new Path2D("M247 185 C262 174 272 154 287 140 C296 132 306 127 315 125 C297 144 287 177 247 185 Z")
  ];

  const ARC_GREEN = new Path2D("M126 207 Q240 173 354 207 Q240 185 126 207 Z");
  const ARC_GOLD = new Path2D("M132 210 Q240 182 348 210 Q240 189 132 210 Z");

  // Ambient golden sparkles
  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 0.9 + Math.random() * 2.1,
    vy: -0.25 - Math.random() * 0.55,
    vx: (Math.random() - 0.5) * 0.25,
    alpha: 0.2 + Math.random() * 0.58,
    phase: Math.random() * Math.PI * 2
  }));

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);

  function drawBackground(timeMs, buildProgress) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    bgCtx.clearRect(0, 0, w, h);

    const glow = bgCtx.createRadialGradient(w / 2, h / 2 - 20, 16, w / 2, h / 2 - 20, Math.max(w, h) * 0.48);
    glow.addColorStop(0, `rgba(223, 181, 103, ${0.15 * easeOutCubic(buildProgress)})`);
    glow.addColorStop(0.45, "rgba(0, 59, 45, 0.26)");
    glow.addColorStop(1, "rgba(0, 28, 23, 0)");
    bgCtx.fillStyle = glow;
    bgCtx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2 - 22;
    const ringAlpha = 0.17 * easeOutCubic(buildProgress);
    bgCtx.save();
    bgCtx.strokeStyle = `rgba(223, 181, 103, ${ringAlpha})`;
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
      bgCtx.fillStyle = `rgba(248, 229, 167, ${p.alpha * pulse})`;
      bgCtx.fill();
    });
  }

  function drawLogoEmblem(progress) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, logicalW, logicalH);

    // Scale from 480x370 reference viewBox
    ctx.save();
    ctx.scale(logicalW / 480, logicalH / 370);

    const towersProg = easeOutCubic(clamp01(progress / 0.50));
    const wingProg = easeOutCubic(clamp01((progress - 0.28) / 0.45));
    const textProg = easeOutCubic(clamp01((progress - 0.52) / 0.34));
    const sheenProg = clamp01((progress - 0.72) / 0.28);

    const goldGrad = ctx.createLinearGradient(140, 40, 320, 220);
    goldGrad.addColorStop(0, "#f8e5a7");
    goldGrad.addColorStop(0.38, "#dfb567");
    goldGrad.addColorStop(0.72, "#c4913f");
    goldGrad.addColorStop(1, "#f2d48a");

    const towerGrad = ctx.createLinearGradient(0, 12, 0, 196);
    towerGrad.addColorStop(0, "#40af6e");
    towerGrad.addColorStop(1, "#1e6f41");

    const textGrad = ctx.createLinearGradient(0, 220, 0, 345);
    textGrad.addColorStop(0, "#faecc0");
    textGrad.addColorStop(0.5, "#d8ab5b");
    textGrad.addColorStop(1, "#a57327");

    // 1. 4 Double-Lined Emerald Towers (rising smoothly from horizon)
    if (towersProg > 0) {
      TOWER_PATHS.forEach((item) => {
        const local = easeOutCubic(clamp01((towersProg - item.delay) / (1 - item.delay)));
        if (local <= 0) return;

        ctx.save();
        const topY = 8 + (1 - local) * 190;
        ctx.beginPath();
        ctx.rect(160, topY, 190, 200 - topY);
        ctx.clip();

        ctx.strokeStyle = towerGrad;
        ctx.lineWidth = 4.5;
        ctx.lineCap = "square";
        ctx.lineJoin = "miter";
        ctx.stroke(item.d);
        ctx.restore();
      });
    }

    // 2. Soaring Golden Signature Wing & Two-Tone Crescent
    if (wingProg > 0) {
      // Crescent sweep outward from center x=240
      ctx.save();
      const halfSpan = 120 * wingProg;
      ctx.beginPath();
      ctx.rect(240 - halfSpan, 170, halfSpan * 2, 48);
      ctx.clip();

      ctx.fillStyle = towerGrad;
      ctx.fill(ARC_GREEN);
      ctx.fillStyle = goldGrad;
      ctx.fill(ARC_GOLD);
      ctx.restore();

      // Wing blades unfurl cleanly
      ctx.save();
      ctx.globalAlpha = clamp01(wingProg * 1.25);
      const scalePivot = 0.84 + 0.16 * wingProg;
      ctx.translate(242, 185);
      ctx.scale(scalePivot, scalePivot);
      ctx.translate(-242, -185);

      ctx.fillStyle = goldGrad;
      WING_PATHS.forEach((p) => ctx.fill(p));
      ctx.restore();
    }

    // 3. "JIM" and "— DEVELOPERS —"
    if (textProg > 0) {
      ctx.save();
      ctx.globalAlpha = textProg;
      const slideY = (1 - textProg) * 12;

      ctx.fillStyle = textGrad;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";

      // "JIM" with 14px tracking matching SVG
      ctx.font = "600 94px Georgia, 'Times New Roman', serif";
      const jimChars = ["J", "I", "M"];
      const jimXs = [173, 227, 294];
      jimChars.forEach((ch, idx) => ctx.fillText(ch, jimXs[idx], 294 + slideY));

      // "DEVELOPERS"
      ctx.font = "500 25px Georgia, 'Times New Roman', serif";
      const word = "DEVELOPERS";
      const startX = 148;
      const step = 20.5;
      for (let i = 0; i < word.length; i++) {
        ctx.fillText(word[i], startX + i * step, 337 + slideY);
      }

      // Tapered decorative rules
      const leftGrad = ctx.createLinearGradient(90, 0, 136, 0);
      leftGrad.addColorStop(0, "rgba(229, 193, 116, 0)");
      leftGrad.addColorStop(1, "rgba(229, 193, 116, 1)");
      ctx.fillStyle = leftGrad;
      ctx.fillRect(90, 328 + slideY, 46, 2.2);

      const rightGrad = ctx.createLinearGradient(344, 0, 390, 0);
      rightGrad.addColorStop(0, "rgba(229, 193, 116, 1)");
      rightGrad.addColorStop(1, "rgba(229, 193, 116, 0)");
      ctx.fillStyle = rightGrad;
      ctx.fillRect(344, 328 + slideY, 46, 2.2);
      ctx.restore();
    }

    // 4. Subtle Gold Sheen Sweep across Wing & Text
    if (sheenProg > 0 && sheenProg < 1) {
      ctx.save();
      ctx.globalCompositeOperation = "source-atop";
      const sheenX = -120 + sheenProg * 720;
      const sheenGrad = ctx.createLinearGradient(sheenX - 60, 0, sheenX + 60, 370);
      sheenGrad.addColorStop(0, "rgba(255, 250, 220, 0)");
      sheenGrad.addColorStop(0.5, "rgba(255, 250, 220, 0.35)");
      sheenGrad.addColorStop(1, "rgba(255, 250, 220, 0)");
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(0, 0, 480, 370);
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
    drawLogoEmblem(progress);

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

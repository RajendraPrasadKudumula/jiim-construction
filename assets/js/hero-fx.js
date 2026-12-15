/**
 * ============================================================================
 * JIM DEVELOPERS — INNER HERO CANVAS FX (TIDE & ARCHITECTURAL BLUEPRINT)
 * ============================================================================
 */

window.initInnerHeroCanvas = function () {
  if (typeof window.__jimCleanupAboutHero === "function") {
    window.__jimCleanupAboutHero();
    window.__jimCleanupAboutHero = null;
  }

  const heroEl = document.querySelector("[data-hero-fx]");
  if (!heroEl) return;
  const canvas = heroEl.querySelector("[data-hero-canvas]");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isBlueprint = heroEl.dataset.heroFx === "blueprint";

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

    const lampRadius = Math.max(250, w * 0.34);
    const lamp = ctx.createRadialGradient(curX, curY, 0, curX, curY, lampRadius);
    lamp.addColorStop(0, pointer.active ? "rgba(225, 197, 137, 0.22)" : "rgba(198, 166, 103, 0.11)");
    lamp.addColorStop(0.45, pointer.active ? "rgba(42, 104, 78, 0.18)" : "rgba(28, 72, 56, 0.1)");
    lamp.addColorStop(1, "rgba(10, 29, 23, 0)");
    ctx.fillStyle = lamp;
    ctx.fillRect(0, 0, w, h);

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

    ctx.save();
    ctx.translate(parallaxX * 1.4, parallaxY * 1.2);
    const baseH = h * 0.88;
    const archW = Math.min(440, w * 0.44);
    const archX = w - archW - Math.max(24, w * 0.04);
    const sway = Math.sin(t * 0.7) * 2.5;

    ctx.strokeStyle = "rgba(198, 166, 103, 0.15)";
    ctx.lineWidth = 1.1;
    ctx.strokeRect(archX, baseH - 72 + sway, archW * 0.56, 72);
    ctx.strokeRect(archX + archW * 0.28, baseH - 134 - sway * 0.6, archW * 0.68, 62);
    ctx.strokeRect(archX + archW * 0.46, baseH - 178 + sway * 0.5, archW * 0.42, 44);
    ctx.beginPath();
    for (let l = 1; l <= 5; l++) {
      const lx = archX + archW * 0.31 + l * (archW * 0.085);
      ctx.moveTo(lx, baseH - 134 - sway * 0.6);
      ctx.lineTo(lx, baseH - 72 - sway * 0.6);
    }
    ctx.stroke();
    ctx.restore();

    for (let c = -1; c <= cols; c++) {
      const gx = c * cell + (driftX % cell);
      for (let r = -1; r <= rows; r++) {
        const gy = r * cell + (driftY % cell);
        const dist = Math.hypot(gx - curX, gy - curY);
        if (dist > beamDist) continue;
        const intensity = Math.pow(1 - dist / beamDist, 1.5);
        const tick = 3 + intensity * 3.5;

        ctx.strokeStyle = `rgba(241, 217, 151, ${(intensity * (pointer.active ? 0.55 : 0.22)).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(gx - tick, gy);
        ctx.lineTo(gx + tick, gy);
        ctx.moveTo(gx, gy - tick);
        ctx.lineTo(gx, gy + tick);
        ctx.stroke();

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

    if (isBlueprint) drawBlueprintFrame(curX, curY);
    else drawTideFrame(curX, curY);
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
  if (!prefersReduced) rafId = window.requestAnimationFrame(tick);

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
};

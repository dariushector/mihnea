/**
 * Stylized Vice City / Leonida coastal highway fallback canvas.
 * Plays automatically ONLY if media/gta6.mp4 isn't present and no URL is set,
 * so the prank site still works cleanly out of the box during testing.
 */
window.ViceFallbackCanvas = (function () {
  let canvas = null;
  let ctx = null;
  let rafId = null;
  let running = false;
  let speedMultiplier = 1;
  let t = 0;

  const buildings = [];
  for (let i = 0; i < 24; i++) {
    buildings.push({
      x: (i / 24) * 1.1 - 0.05,
      w: 0.025 + Math.random() * 0.04,
      h: 0.08 + Math.random() * 0.16,
      tint: i % 3 === 0 ? "#242836" : i % 3 === 1 ? "#1e2330" : "#292634",
      accent: i % 2 === 0 ? "rgba(255, 138, 76, 0.55)" : "rgba(31, 200, 184, 0.5)",
    });
  }

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function drawPalm(x, baseY, scale, lean) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.strokeStyle = "#121319";
    ctx.lineWidth = Math.max(2, 5 * scale);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(lean * 22 * scale, -60 * scale, lean * 36 * scale, -115 * scale);
    ctx.stroke();

    const tipX = lean * 36 * scale;
    const tipY = -115 * scale;
    ctx.lineWidth = Math.max(1.5, 2.5 * scale);
    const frondAngles = [-2.5, -1.9, -1.2, -0.5, 0.1, 0.65];
    frondAngles.forEach((a) => {
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.quadraticCurveTo(
        tipX + Math.cos(a) * 28 * scale,
        tipY + Math.sin(a) * 18 * scale - 8 * scale,
        tipX + Math.cos(a) * 52 * scale,
        tipY + Math.sin(a) * 26 * scale + 12 * scale
      );
      ctx.stroke();
    });
    ctx.restore();
  }

  function render() {
    if (!running || !ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const horizon = h * 0.52;

    t += 0.016 * speedMultiplier;
    const curve = Math.sin(t * 0.45) * w * 0.065;

    // Warm Miami sunset sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#141827");
    sky.addColorStop(0.45, "#422739");
    sky.addColorStop(0.76, "#c24f44");
    sky.addColorStop(1, "#f4a93b");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, horizon);

    // Setting sun
    const sunX = w * 0.58 + curve * 0.25;
    const sunY = horizon - h * 0.04;
    const sunR = Math.min(w, h) * 0.11;
    const sunGrad = ctx.createRadialGradient(sunX, sunY, sunR * 0.1, sunX, sunY, sunR * 1.8);
    sunGrad.addColorStop(0, "rgba(255, 240, 190, 0.95)");
    sunGrad.addColorStop(0.45, "rgba(255, 146, 72, 0.55)");
    sunGrad.addColorStop(1, "rgba(255, 93, 71, 0)");
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR * 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Distant skyline silhouettes
    buildings.forEach((b) => {
      const bx = b.x * w + curve * 0.18;
      const bw = b.w * w;
      const bh = b.h * h;
      ctx.fillStyle = b.tint;
      ctx.fillRect(bx, horizon - bh, bw, bh);
      ctx.fillStyle = b.accent;
      ctx.fillRect(bx + 4, horizon - bh + 6, Math.max(2, bw - 8), 2);
    });

    // Ocean strip on right + coastal boulevard ground
    const ground = ctx.createLinearGradient(0, horizon, 0, h);
    ground.addColorStop(0, "#1d222f");
    ground.addColorStop(1, "#0d0f15");
    ctx.fillStyle = ground;
    ctx.fillRect(0, horizon, w, h - horizon);

    // Ocean shimmer on the right side
    const ocean = ctx.createLinearGradient(w * 0.62, horizon, w, h * 0.78);
    ocean.addColorStop(0, "rgba(31, 200, 184, 0.28)");
    ocean.addColorStop(1, "rgba(244, 169, 59, 0.06)");
    ctx.fillStyle = ocean;
    ctx.beginPath();
    ctx.moveTo(w * 0.56 + curve, horizon);
    ctx.lineTo(w, horizon);
    ctx.lineTo(w, h);
    ctx.lineTo(w * 0.85, h);
    ctx.closePath();
    ctx.fill();

    // Perspective highway road
    const roadTopW = w * 0.065;
    const roadBotW = w * 0.78;
    const roadTopX = w * 0.5 + curve;

    ctx.fillStyle = "#191c24";
    ctx.beginPath();
    ctx.moveTo(roadTopX - roadTopW / 2, horizon);
    ctx.lineTo(roadTopX + roadTopW / 2, horizon);
    ctx.lineTo(w * 0.5 + roadBotW / 2, h);
    ctx.lineTo(w * 0.5 - roadBotW / 2, h);
    ctx.closePath();
    ctx.fill();

    // Road shoulders
    ctx.strokeStyle = "rgba(244, 169, 59, 0.55)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(roadTopX - roadTopW / 2, horizon);
    ctx.lineTo(w * 0.5 - roadBotW / 2, h);
    ctx.moveTo(roadTopX + roadTopW / 2, horizon);
    ctx.lineTo(w * 0.5 + roadBotW / 2, h);
    ctx.stroke();

    // Animated dashed lane markings & rushing roadside palms
    const segments = 14;
    for (let i = 0; i < segments; i++) {
      const z = ((i / segments) + (t * 0.72) % (1 / segments));
      const p = Math.pow(z, 2.25);
      const y = horizon + p * (h - horizon);
      const roadWAtY = roadTopW + p * (roadBotW - roadTopW);
      const centerX = roadTopX + (w * 0.5 - roadTopX) * p;

      // Center lane dash
      const dashH = Math.max(2, p * 28);
      const dashW = Math.max(1.5, p * 7);
      ctx.fillStyle = "rgba(245, 242, 235, 0.72)";
      ctx.fillRect(centerX - dashW / 2, y, dashW, dashH);

      // Palms on both sides
      if (i % 2 === 0 && p > 0.04) {
        const palmScale = 0.28 + p * 2.4;
        drawPalm(centerX - roadWAtY * 0.62, y + 8, palmScale, -0.8);
        drawPalm(centerX + roadWAtY * 0.62, y + 8, palmScale, 0.8);
      }
    }

    // Traffic car taillights cruising ahead
    const carZ = 0.35 + Math.sin(t * 0.7) * 0.06;
    const carP = Math.pow(carZ, 2.1);
    const carY = horizon + carP * (h - horizon);
    const carCenterX = roadTopX + (w * 0.5 - roadTopX) * carP + carP * w * 0.09;
    const carW = 28 + carP * 110;
    const carH = 12 + carP * 44;

    ctx.fillStyle = "#111319";
    ctx.fillRect(carCenterX - carW / 2, carY - carH, carW, carH);
    ctx.fillStyle = "#ff4d42";
    ctx.fillRect(carCenterX - carW * 0.42, carY - carH * 0.55, carW * 0.24, Math.max(3, carH * 0.16));
    ctx.fillRect(carCenterX + carW * 0.18, carY - carH * 0.55, carW * 0.24, Math.max(3, carH * 0.16));

    // Player supercar hood & subtle sports steering shimmer at very bottom
    const bob = Math.sin(t * 9) * 1.5;
    const hoodGrad = ctx.createLinearGradient(0, h * 0.84, 0, h);
    hoodGrad.addColorStop(0, "#8d1d24");
    hoodGrad.addColorStop(0.55, "#420e14");
    hoodGrad.addColorStop(1, "#12090d");
    ctx.fillStyle = hoodGrad;
    ctx.beginPath();
    ctx.moveTo(w * 0.18, h + 10);
    ctx.quadraticCurveTo(w * 0.5, h * 0.83 + bob, w * 0.82, h + 10);
    ctx.closePath();
    ctx.fill();

    // Subtle hood specular highlight
    ctx.strokeStyle = "rgba(255, 195, 120, 0.32)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.24, h * 0.96 + bob);
    ctx.quadraticCurveTo(w * 0.5, h * 0.845 + bob, w * 0.76, h * 0.96 + bob);
    ctx.stroke();

    // Subtle demo indicator watermark (only shown when no real video is attached yet)
    ctx.save();
    ctx.fillStyle = "rgba(245, 242, 235, 0.36)";
    ctx.font = "500 11px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("DEMO SIMULATION · ATTACH gta6.mp4 IN config.js OR ?setup=1", w * 0.5, h - 38);
    ctx.restore();

    rafId = requestAnimationFrame(render);
  }

  function start(canvasEl) {
    canvas = canvasEl;
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize);
    running = true;
    render();
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    window.removeEventListener("resize", resize);
  }

  function setSpeed(mult) {
    speedMultiplier = mult;
  }

  return { start, stop, setSpeed };
})();

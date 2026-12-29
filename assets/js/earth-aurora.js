(() => {
  const canvas = document.getElementById('earth-aurora-canvas');
  if (!canvas) {
    return;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return;
  }

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const DEG = Math.PI / 180;

  const CONTINENTS = [
    [
      [-168, 66], [-162, 70], [-140, 70], [-126, 71], [-110, 69], [-94, 68],
      [-80, 63], [-76, 55], [-64, 59], [-55, 51], [-66, 44], [-71, 41],
      [-76, 35], [-81, 25], [-83, 30], [-90, 29], [-97, 26], [-96, 19],
      [-87, 21], [-83, 10], [-78, 8], [-82, 8], [-87, 13], [-93, 15],
      [-105, 19], [-110, 24], [-114, 31], [-120, 34], [-124, 42], [-125, 49],
      [-132, 55], [-141, 60], [-152, 58], [-162, 55], [-166, 61]
    ],
    [
      [-52, 60], [-42, 60], [-36, 65], [-21, 70], [-18, 77], [-25, 82],
      [-45, 83], [-61, 80], [-71, 77], [-58, 73], [-52, 66]
    ],
    [
      [-78, 9], [-71, 12], [-61, 10], [-51, 2], [-42, -3], [-35, -7],
      [-39, -15], [-42, -23], [-49, -28], [-53, -34], [-58, -38], [-65, -43],
      [-67, -51], [-71, -55], [-74, -47], [-72, -36], [-71, -18], [-81, -5],
      [-79, 2]
    ],
    [
      [-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54],
      [10, 58], [6, 62], [15, 68], [27, 71], [38, 68], [46, 68],
      [42, 60], [32, 52], [29, 45], [27, 41], [23, 38], [16, 40],
      [13, 45], [6, 43], [1, 41], [-4, 37]
    ],
    [
      [-10, 51], [-6, 55], [-5, 58], [1, 57], [2, 52], [-4, 50]
    ],
    [
      [-6, 36], [3, 37], [10, 37], [15, 32], [25, 32], [32, 31],
      [35, 25], [40, 18], [43, 12], [51, 11], [47, 3], [41, -4],
      [40, -15], [35, -24], [28, -33], [18, -34], [15, -26], [12, -14],
      [11, -3], [9, 4], [2, 6], [-8, 5], [-16, 12], [-17, 19],
      [-14, 27]
    ],
    [
      [44, -25], [49, -15], [50, -13], [47, -18], [44, -24]
    ],
    [
      [27, 41], [35, 42], [44, 41], [50, 44], [46, 54], [42, 62],
      [48, 68], [68, 71], [92, 74], [118, 73], [142, 72], [168, 68],
      [178, 66], [162, 59], [156, 52], [141, 53], [135, 43], [129, 36],
      [122, 39], [120, 32], [121, 24], [114, 22], [108, 17], [109, 12],
      [104, 10], [101, 13], [101, 3], [98, 10], [96, 17], [90, 22],
      [81, 15], [77, 8], [72, 19], [66, 25], [56, 26], [51, 29],
      [48, 25], [59, 22], [54, 16], [44, 13], [38, 21], [35, 31],
      [36, 36], [28, 37]
    ],
    [
      [130, 32], [134, 34], [140, 36], [142, 41], [145, 44], [140, 42],
      [136, 37], [131, 34]
    ],
    [
      [95, 5], [100, 1], [105, -5], [104, -6], [98, 0]
    ],
    [
      [106, -6], [111, -7], [114, -8], [110, -8], [106, -7]
    ],
    [
      [109, 1], [115, 5], [119, 1], [116, -3], [111, -3]
    ],
    [
      [120, -1], [125, 1], [123, -4], [120, -5]
    ],
    [
      [121, 18], [124, 14], [126, 7], [122, 8], [120, 14]
    ],
    [
      [131, -2], [141, -3], [150, -10], [143, -9], [134, -5]
    ],
    [
      [114, -22], [122, -17], [131, -12], [137, -13], [142, -11], [149, -20],
      [153, -27], [150, -37], [141, -38], [134, -33], [124, -33], [115, -34],
      [113, -26]
    ],
    [
      [168, -45], [174, -41], [178, -37], [175, -35], [172, -41], [167, -46]
    ],
    [
      [-180, -72], [-140, -74], [-90, -71], [-62, -64], [-40, -73], [0, -71],
      [45, -70], [95, -67], [140, -68], [175, -73], [180, -72], [180, -88],
      [-180, -88]
    ]
  ];

  const CITY_CLUSTERS = [
    [-74, 40.7], [-87.6, 41.8], [-118.2, 34], [-122.4, 37.7], [-99.1, 19.4],
    [-80.2, 25.8], [-46.6, -23.5], [-43.2, -22.9], [-58.4, -34.6], [-70.6, -33.4],
    [-0.1, 51.5], [2.3, 48.8], [13.4, 52.5], [12.5, 41.9], [-3.7, 40.4],
    [28.9, 41], [37.6, 55.7], [31.2, 30], [3.4, 6.5], [28, -26.2],
    [55.3, 25.2], [72.8, 19], [77.2, 28.6], [88.3, 22.5], [100.5, 13.7],
    [103.8, 1.3], [106.8, -6.2], [112.7, -7.2], [115.2, -8.6], [119.4, -5.1],
    [114.1, 22.3], [121.4, 31.2], [116.4, 39.9], [126.9, 37.5], [139.7, 35.7],
    [121, 14.6], [151.2, -33.9], [144.9, -37.8], [174.7, -36.8]
  ];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let rotation = -112 * DEG;
  let pointerOffsetX = 0;
  let pointerOffsetY = 0;
  let targetOffsetX = 0;
  let targetOffsetY = 0;
  let rafId = null;
  let lastTime = 0;
  let elapsed = 0;

  function createStars() {
    const count = Math.min(180, Math.max(80, Math.floor((width * height) / 9000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.45 + 0.35,
      alpha: Math.random() * 0.65 + 0.2,
      speed: Math.random() * 1.6 + 0.6,
      phase: Math.random() * Math.PI * 2,
      tint: Math.random() > 0.72 ? '161, 206, 215' : Math.random() > 0.55 ? '183, 241, 186' : '232, 244, 236'
    }));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createStars();
    render(elapsed);
  }

  function project(latDeg, lonDeg, rotLon, tiltLat, cx, cy, radius) {
    const lat = latDeg * DEG;
    const lon = lonDeg * DEG + rotLon;
    const cosLat = Math.cos(lat);
    const sinLat = Math.sin(lat);
    const cosLon = Math.cos(lon);
    const sinLon = Math.sin(lon);
    const cosTilt = Math.cos(tiltLat);
    const sinTilt = Math.sin(tiltLat);

    const x = radius * cosLat * sinLon;
    const y = radius * (cosTilt * sinLat - sinTilt * cosLat * cosLon);
    const z = sinTilt * sinLat + cosTilt * cosLat * cosLon;

    return { x: cx + x, y: cy - y, z };
  }

  function drawStarfield(time) {
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = 0.65 + 0.35 * Math.sin(time * s.speed + s.phase);
      const alpha = s.alpha * twinkle;
      ctx.beginPath();
      ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(3)})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawAuroraRibbon(time, cx, cy, radius, config) {
    const segments = 90;
    const baseAngleStart = config.startAngle;
    const baseAngleEnd = config.endAngle;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.filter = `blur(${config.blur}px)`;

    for (let layer = 0; layer < config.layers; layer++) {
      const layerShift = layer * (radius * 0.055);
      const waveFreq = config.freq + layer * 0.45;
      const basePts = [];
      const topPts = [];

      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const angle = baseAngleStart + (baseAngleEnd - baseAngleStart) * t;
        const envelope = Math.sin(t * Math.PI);
        const wave =
          Math.sin(t * Math.PI * waveFreq + time * config.speed + layer * 1.45) * config.amp +
          Math.sin(t * Math.PI * (waveFreq * 1.85) - time * (config.speed * 0.72) + config.phase) * (config.amp * 0.42);
        const innerR = radius + config.offset + layerShift + wave * envelope;
        const outerR =
          innerR +
          config.height *
            (0.28 + 0.72 * envelope) *
            (0.76 + 0.24 * Math.sin(t * Math.PI * 5 + time * (config.speed * 1.35) + layer * 2.1));

        basePts.push({
          x: cx + Math.cos(angle) * innerR,
          y: cy + Math.sin(angle) * innerR * config.squashY
        });
        topPts.push({
          x: cx + Math.cos(angle) * outerR,
          y: cy + Math.sin(angle) * outerR * config.squashY
        });
      }

      ctx.beginPath();
      ctx.moveTo(basePts[0].x, basePts[0].y);
      for (let i = 1; i < basePts.length; i++) {
        ctx.lineTo(basePts[i].x, basePts[i].y);
      }
      for (let i = topPts.length - 1; i >= 0; i--) {
        ctx.lineTo(topPts[i].x, topPts[i].y);
      }
      ctx.closePath();

      const midAngle = (baseAngleStart + baseAngleEnd) * 0.5;
      const gradStartX = cx + Math.cos(midAngle) * (radius + config.offset);
      const gradStartY = cy + Math.sin(midAngle) * (radius + config.offset) * config.squashY;
      const gradEndX = cx + Math.cos(midAngle) * (radius + config.offset + config.height * 1.25);
      const gradEndY = cy + Math.sin(midAngle) * (radius + config.offset + config.height * 1.25) * config.squashY;

      const grad = ctx.createLinearGradient(gradStartX, gradStartY, gradEndX, gradEndY);
      const layerAlpha = config.alpha * (1 - layer * 0.2);
      grad.addColorStop(0, `rgba(${config.c1}, 0)`);
      grad.addColorStop(0.22, `rgba(${config.c1}, ${layerAlpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(${config.c2}, ${(layerAlpha * 0.72).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${config.c3}, 0)`);

      ctx.fillStyle = grad;
      ctx.fill();
    }

    ctx.restore();
  }

  function drawGlobe(time, cx, cy, radius) {
    const tiltLat = 16 * DEG + pointerOffsetY * 0.09;
    const rotLon = rotation + pointerOffsetX * 0.14;

    const halo = ctx.createRadialGradient(cx, cy, radius * 0.86, cx, cy, radius * 1.46);
    halo.addColorStop(0, 'rgba(104, 224, 158, 0.24)');
    halo.addColorStop(0.32, 'rgba(90, 198, 210, 0.14)');
    halo.addColorStop(0.65, 'rgba(29, 81, 40, 0.06)');
    halo.addColorStop(1, 'rgba(16, 21, 16, 0)');

    ctx.beginPath();
    ctx.fillStyle = halo;
    ctx.arc(cx, cy, radius * 1.46, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();

    const oceanGrad = ctx.createRadialGradient(
      cx - radius * 0.28,
      cy - radius * 0.34,
      radius * 0.08,
      cx,
      cy,
      radius * 1.04
    );
    oceanGrad.addColorStop(0, '#1f4b4a');
    oceanGrad.addColorStop(0.38, '#133136');
    oceanGrad.addColorStop(0.72, '#0d201f');
    oceanGrad.addColorStop(1, '#070e0b');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    ctx.strokeStyle = 'rgba(156, 212, 159, 0.11)';
    ctx.lineWidth = 0.85;

    for (let lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      let started = false;
      for (let lon = -180; lon <= 180; lon += 4) {
        const p = project(lat, lon, rotLon, tiltLat, cx, cy, radius);
        if (p.z > 0) {
          if (!started) {
            ctx.moveTo(p.x, p.y);
            started = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }

    for (let lon = -180; lon < 180; lon += 30) {
      ctx.beginPath();
      let started = false;
      for (let lat = -84; lat <= 84; lat += 4) {
        const p = project(lat, lon, rotLon, tiltLat, cx, cy, radius);
        if (p.z > 0) {
          if (!started) {
            ctx.moveTo(p.x, p.y);
            started = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }

    const landFill = 'rgba(104, 196, 134, 0.28)';
    const landStroke = 'rgba(156, 224, 168, 0.54)';

    for (let c = 0; c < CONTINENTS.length; c++) {
      const poly = CONTINENTS[c];
      let visibleCount = 0;
      const projected = [];

      for (let i = 0; i < poly.length; i++) {
        const [lon, lat] = poly[i];
        const p = project(lat, lon, rotLon, tiltLat, cx, cy, radius);
        projected.push(p);
        if (p.z > 0) {
          visibleCount++;
        }
      }

      if (visibleCount < 2) {
        continue;
      }

      ctx.beginPath();
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (p.z <= 0) {
          const dx = p.x - cx;
          const dy = p.y - cy;
          const dist = Math.hypot(dx, dy) || 1;
          const ex = cx + (dx / dist) * radius;
          const ey = cy + (dy / dist) * radius;
          if (i === 0) {
            ctx.moveTo(ex, ey);
          } else {
            ctx.lineTo(ex, ey);
          }
        } else if (i === 0) {
          ctx.moveTo(p.x, p.y);
        } else {
          ctx.lineTo(p.x, p.y);
        }
      }
      ctx.closePath();
      ctx.fillStyle = landFill;
      ctx.fill();

      ctx.beginPath();
      let drawing = false;
      for (let i = 0; i <= projected.length; i++) {
        const p = projected[i % projected.length];
        if (p.z > 0.02) {
          if (!drawing) {
            ctx.moveTo(p.x, p.y);
            drawing = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        } else {
          drawing = false;
        }
      }
      ctx.strokeStyle = landStroke;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < CITY_CLUSTERS.length; i++) {
      const [lon, lat] = CITY_CLUSTERS[i];
      const p = project(lat, lon, rotLon, tiltLat, cx, cy, radius);
      if (p.z > 0.14) {
        const pulse = 0.65 + 0.35 * Math.sin(time * 2.2 + i * 1.7);
        const alpha = Math.min(1, p.z * 1.2) * 0.72 * pulse;
        ctx.beginPath();
        ctx.fillStyle = `rgba(183, 241, 186, ${alpha.toFixed(3)})`;
        ctx.arc(p.x, p.y, 1.85, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = `rgba(161, 206, 215, ${(alpha * 0.35).toFixed(3)})`;
        ctx.arc(p.x, p.y, 4.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    const polarGlow = ctx.createRadialGradient(cx, cy - radius * 0.85, radius * 0.06, cx, cy - radius * 0.78, radius * 0.62);
    polarGlow.addColorStop(0, 'rgba(130, 245, 185, 0.34)');
    polarGlow.addColorStop(0.5, 'rgba(104, 210, 224, 0.16)');
    polarGlow.addColorStop(1, 'rgba(16, 21, 16, 0)');
    ctx.fillStyle = polarGlow;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    const shadeGrad = ctx.createRadialGradient(
      cx - radius * 0.42,
      cy - radius * 0.36,
      radius * 0.25,
      cx + radius * 0.2,
      cy + radius * 0.25,
      radius * 1.12
    );
    shadeGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    shadeGrad.addColorStop(0.62, 'rgba(8, 12, 9, 0.22)');
    shadeGrad.addColorStop(1, 'rgba(4, 7, 5, 0.78)');
    ctx.fillStyle = shadeGrad;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    ctx.restore();

    const rimGrad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    rimGrad.addColorStop(0, 'rgba(161, 206, 215, 0.78)');
    rimGrad.addColorStop(0.32, 'rgba(132, 236, 176, 0.64)');
    rimGrad.addColorStop(0.7, 'rgba(54, 105, 62, 0.28)');
    rimGrad.addColorStop(1, 'rgba(16, 21, 16, 0.1)');

    ctx.beginPath();
    ctx.strokeStyle = rimGrad;
    ctx.lineWidth = 2.2;
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(128, 240, 188, 0.42)';
    ctx.lineWidth = 5;
    ctx.filter = 'blur(6px)';
    ctx.arc(cx, cy, radius + 1.5, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    ctx.restore();
  }

  function render(time) {
    ctx.clearRect(0, 0, width, height);

    drawStarfield(time);

    const minDim = Math.min(width, height);
    const radius = Math.max(165, Math.min(minDim * 0.41, 355));
    const cx = width * 0.5 + pointerOffsetX * 14;
    const cy = height * 0.55 + pointerOffsetY * 10;

    drawAuroraRibbon(time, cx, cy, radius, {
      startAngle: Math.PI * 1.04,
      endAngle: Math.PI * 1.96,
      offset: -10,
      layers: 3,
      freq: 2.3,
      speed: 0.62,
      amp: 14,
      phase: 0.8,
      squashY: 1,
      height: radius * 0.36,
      alpha: 0.24,
      blur: 14,
      c1: '104, 242, 168',
      c2: '98, 214, 228',
      c3: '52, 168, 142'
    });

    drawGlobe(time, cx, cy, radius);

    drawAuroraRibbon(time, cx, cy, radius, {
      startAngle: Math.PI * 1.14,
      endAngle: Math.PI * 1.86,
      offset: -16,
      layers: 2,
      freq: 3.1,
      speed: 0.8,
      amp: 10,
      phase: 2.4,
      squashY: 0.99,
      height: radius * 0.24,
      alpha: 0.16,
      blur: 18,
      c1: '156, 248, 192',
      c2: '112, 228, 236',
      c3: '48, 152, 118'
    });

    drawAuroraRibbon(time, cx, cy, radius, {
      startAngle: Math.PI * 0.14,
      endAngle: Math.PI * 0.86,
      offset: -8,
      layers: 2,
      freq: 2.4,
      speed: -0.5,
      amp: 8,
      phase: 1.5,
      squashY: 1,
      height: radius * 0.18,
      alpha: 0.16,
      blur: 14,
      c1: '102, 216, 170',
      c2: '94, 178, 198',
      c3: '29, 81, 40'
    });
  }

  function tick(now) {
    if (!lastTime) {
      lastTime = now;
    }
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;

    rotation += dt * 0.055;
    pointerOffsetX += (targetOffsetX - pointerOffsetX) * 0.05;
    pointerOffsetY += (targetOffsetY - pointerOffsetY) * 0.05;

    render(elapsed);
    rafId = window.requestAnimationFrame(tick);
  }

  function start() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = 0;
    if (reducedMotionQuery.matches) {
      render(0.8);
      return;
    }
    rafId = window.requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (event) => {
    if (width === 0 || height === 0) {
      return;
    }
    targetOffsetX = (event.clientX / width - 0.5) * 2;
    targetOffsetY = (event.clientY / height - 0.5) * 2;
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    targetOffsetX = 0;
    targetOffsetY = 0;
  });

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', start);
  }

  resize();
  start();
})();

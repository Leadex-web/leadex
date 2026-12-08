// Фон первого экрана «Нейросеть»: светящиеся нити тянутся из ядра за собираемым сайтом,
// по ним к ядру бегут огоньки — заявки клиентов. Включается в v2.js: HERO_BG = 'neuro'.
(function () {
  if (typeof HERO_BG === 'undefined' || HERO_BG !== 'neuro') return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, lite = document.documentElement.classList.contains('lite');
  const hero = document.getElementById('top'), box = document.createElement('div'), cv = document.createElement('canvas');
  box.className = 'neuro'; box.setAttribute('aria-hidden', 'true'); box.appendChild(cv);
  document.getElementById('strands').before(box);
  const c = cv.getContext('2d'), small = innerWidth < 700, SEG = 24;
  const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v) => Math.max(0, Math.min(1, v)), out = (k) => 1 - Math.pow(1 - k, 3);

  // нити: короткие у ядра, длинные через экран, свободные вдали
  const n = lite ? [50, 14, 8] : small ? [80, 24, 14] : [150, 50, 44];
  const F = [];
  const add = (kind) => F.push({
    kind, th: rnd(0, 6.283), len: kind === 0 ? 0.08 + 0.26 * Math.pow(Math.random(), 1.4) : kind === 1 ? rnd(0.45, 1.1) : rnd(0.12, 0.4),
    ox: Math.random(), oy: Math.random(), a1: rnd(0.15, 0.6), f1: rnd(1.5, 4), p1: rnd(0, 6.28), a2: rnd(0.2, 0.9), f2: rnd(4, 8), p2: rnd(0, 6.28), sp: rnd(0.25, 0.7),
    hue: Math.random() < 0.25 ? rnd(150, 172) : rnd(70, 84), tip: Math.random() < 0.5 ? rnd(155, 180) : rnd(74, 90),
    al: kind === 0 ? rnd(0.2, 0.5) : kind === 1 ? rnd(0.16, 0.36) : rnd(0.13, 0.28), wide: Math.random() < 0.3, late: Math.random() * 0.4, pts: new Float32Array((SEG + 1) * 2)
  });
  n.forEach((q, kind) => { for (let i = 0; i < q; i++) add(kind); });
  const runners = F.filter((f) => f.kind < 2);
  const sparks = Array.from({ length: lite ? 5 : small ? 9 : 18 }, () => ({ f: runners[Math.random() * runners.length | 0], k: Math.random(), v: rnd(0.22, 0.45) }));
  const dot = document.createElement('canvas'); dot.width = dot.height = 64;
  { const g = dot.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(225,255,130,.85)'); r.addColorStop(0.5, 'rgba(200,242,59,.18)'); r.addColorStop(1, 'rgba(200,242,59,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }

  let W, H, D, mx = 0, my = 0, tx = 0, ty = 0, flash = 0, born = 0, t = 0, prev = 0, on = true;
  function size() {
    W = innerWidth; H = box.clientHeight || innerHeight; D = lite ? 1 : Math.min(devicePixelRatio || 1, 1.5);
    cv.width = W * D; cv.height = H * D;
    if (reduce) draw(1, 0);
  }
  function draw(grow, spread) {
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    const mob = W < 1000, R = mob ? Math.max(W, H * 0.6) : Math.max(H, W * 0.62);
    const cx = W * (mob ? 0.66 : 0.71) + mx * 26, cy = H * (mob ? 0.8 : 0.52) + my * 18;
    for (const f of F) {
      const k = out(clamp((grow - f.late) / 0.6)); if (k <= 0) continue;
      const step = f.len * R * k * (1 + spread * 0.35) / SEG, p = f.pts;
      let x = f.kind === 2 ? f.ox * W + mx * 10 : cx, y = f.kind === 2 ? f.oy * H + my * 8 : cy;
      p[0] = x; p[1] = y;
      for (let j = 1; j <= SEG; j++) {
        const s = j / SEG, h = f.th + f.a1 * Math.sin(f.f1 * s + f.p1 + t * f.sp * 0.5) + f.a2 * s * Math.sin(f.f2 * s + f.p2 - t * f.sp);
        x += Math.cos(h) * step; y += Math.sin(h) * step; p[j * 2] = x; p[j * 2 + 1] = y;
      }
      // три части: ярче у ядра, тише в середине, цветной кончик
      for (let q = 0; q < 3; q++) {
        const a = f.al * (f.kind === 2 ? [0.5, 1, 0.6] : f.kind === 1 ? [0.9, 0.75, 1] : [1, 0.75, 0.9])[q], from = q * 8;
        c.beginPath(); c.moveTo(p[from * 2], p[from * 2 + 1]);
        for (let j = from + 1; j <= from + 8; j++) c.lineTo(p[j * 2], p[j * 2 + 1]);
        const col = `hsla(${(q === 2 ? f.tip : f.hue).toFixed(0)},85%,${q === 0 && f.kind === 0 ? 70 : 58}%,`;
        if (f.wide && !lite) { c.strokeStyle = col + a * 0.22 + ')'; c.lineWidth = 5; c.stroke(); }
        c.strokeStyle = col + a + ')'; c.lineWidth = q === 2 ? 0.8 : 1.2; c.stroke();
      }
    }
    const pop = 1 + flash * 0.5, glow = (r, a) => { c.globalAlpha = a * grow; c.drawImage(dot, cx - r, cy - r, r * 2, r * 2); };
    glow(R * 0.16 * pop, 0.35); glow(46 * pop, 0.9);
    if (grow > 0.8) for (const s of sparks) {
      const u = (1 - s.k) * SEG, j = Math.min(SEG - 1, u | 0), m = u - j, p = s.f.pts, r = 7 + 4 * s.k;
      c.globalAlpha = Math.min(1, s.k * 6) * 0.95;
      c.drawImage(dot, p[j * 2] + (p[j * 2 + 2] - p[j * 2]) * m - r, p[j * 2 + 1] + (p[j * 2 + 3] - p[j * 2 + 1]) * m - r, r * 2, r * 2);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  function frame(ts) {
    requestAnimationFrame(frame);
    const r = hero.getBoundingClientRect(), vis = clamp(r.bottom / innerHeight);
    if (vis <= 0.01) { if (on) { on = false; box.style.visibility = 'hidden'; } prev = ts; return; }
    if (!on) { on = true; box.style.visibility = ''; }
    const dt = Math.min(0.05, (ts - prev) / 1000 || 0); prev = ts;
    box.style.opacity = Math.pow(vis, 1.6).toFixed(3);
    box.style.transform = r.bottom < innerHeight ? `translate3d(0,${(r.bottom - innerHeight).toFixed(1)}px,0)` : 'none'; // уезжает вместе с первым экраном
    if (!born) return;
    t += dt; mx += (tx - mx) * 0.04; my += (ty - my) * 0.04; flash *= Math.exp(-dt * 4);
    for (const s of sparks) { s.k += s.v * dt; if (s.k >= 1) { s.k = 0; s.f = runners[Math.random() * runners.length | 0]; flash = Math.min(1, flash + 0.35); } }
    draw(clamp((ts - born) / 2600), clamp(-r.top / Math.max(1, r.height - H)));
  }
  let last = innerWidth; size();
  addEventListener('resize', () => { if (innerWidth !== last || innerWidth >= 1000) { last = innerWidth; size(); } });
  if (reduce) return;
  addEventListener('pointermove', (e) => { tx = e.clientX / W - 0.5; ty = e.clientY / H - 0.5; }, { passive: true });
  const go = () => { if (!born) born = performance.now(); };
  if (window.lxIntro) { addEventListener('lx:reveal', go); addEventListener('lx:intro-end', go); } else go(); // вырастает, когда заставка открывает сайт
  requestAnimationFrame(frame);
})();

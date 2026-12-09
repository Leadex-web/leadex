// Фон «Нейросеть → северное сияние». На первом экране — яркая звезда из нитей за собираемым сайтом.
// Когда начинают листать, нити собираются в ленту, и дальше она сама плавает мутной дымкой
// на фоне всего сайта: змейкой, за край экрана и обратно. От прокрутки не зависит. Включается в v2.js: HERO_BG = 'neuro'.
(function () {
  if (typeof HERO_BG !== 'undefined' && HERO_BG !== 'neuro') return; // на страницах работ v2.js нет — фон включён
  const AURORA = 0.5; // яркость дымки: 0 — не видно, 1 — ярко
  const BLUR = 12;    // мутность дымки, пикселей
  const DRIFT = 0.09; // скорость дымки: сколько экранов проплывает за секунду

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, lite = document.documentElement.classList.contains('lite'), SF = document.documentElement.classList.contains('sf');
  const $ = (id) => document.getElementById(id);
  const hero = $('top'), about = $('ab'), box = document.createElement('div'), cv = document.createElement('canvas');
  box.className = 'neuro'; box.setAttribute('aria-hidden', 'true'); box.appendChild(cv);
  if (reduce) box.style.position = 'absolute';
  $('strands').before(box);
  const c = cv.getContext('2d'), small = innerWidth < 700, SEG = 36, PART = SEG / 3;
  const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v) => Math.max(0, Math.min(1, v));
  const out = (k) => 1 - Math.pow(1 - k, 3), io = (k) => k * k * (3 - 2 * k), mix = (a, b, k) => a + (b - a) * k;

  // ---------- Нити: короткие у ядра, длинные через экран, свободные вдали ----------
  const n = lite ? [40, 14, 8] : small ? [64, 24, 14] : [130, 50, 40], F = [];
  const add = (kind) => F.push({
    kind, th: rnd(0, 6.283), len: kind === 0 ? 0.08 + 0.26 * Math.pow(Math.random(), 1.4) : kind === 1 ? rnd(0.45, 1.1) : rnd(0.12, 0.4),
    ox: Math.random(), oy: Math.random(), a1: rnd(0.15, 0.6), f1: rnd(1.5, 4), p1: rnd(0, 6.28), a2: rnd(0.2, 0.9), f2: rnd(4, 8), p2: rnd(0, 6.28), sp: rnd(0.25, 0.7),
    hue: Math.random() < 0.25 ? rnd(150, 172) : rnd(70, 84), tip: Math.random() < 0.5 ? rnd(155, 180) : rnd(74, 90),
    al: kind === 0 ? rnd(0.2, 0.5) : kind === 1 ? rnd(0.16, 0.36) : rnd(0.13, 0.28), wide: Math.random() < 0.3, late: Math.random() * 0.4,
    lane: rnd(-1, 1), head: rnd(0.95, 1.3), ral: rnd(0.14, 0.42), // место в ленте, длина и яркость в ней
    pts: new Float32Array((SEG + 1) * 2)
  });
  n.forEach((q, kind) => { for (let i = 0; i < q; i++) add(kind); });
  const runners = F.filter((f) => f.kind < 2);
  const sparks = Array.from({ length: lite ? 5 : small ? 9 : 18 }, () => ({ f: runners[Math.random() * runners.length | 0], k: Math.random(), v: rnd(0.22, 0.45) }));
  const dot = document.createElement('canvas'); dot.width = dot.height = 64;
  { const g = dot.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(225,255,130,.85)'); r.addColorStop(0.5, 'rgba(200,242,59,.18)'); r.addColorStop(1, 'rgba(200,242,59,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }

  let hSet = '', abY = 0, abH = 0, lv = 0, half = false, W, H, D, mob, mx = 0, my = 0, tx = 0, ty = 0, flash = 0, born = 0, t = 0, prev = 0, s = scrollY, foggy = false, fogSet = -1;

  // ---------- Путь змейки: плавает сама, за край экрана и обратно ----------
  let S1 = 1; // S1 — прокрутка, к которой звезда полностью стала лентой
  const route = () => { S1 = mob ? H * 0.7 : Math.max(H * 0.5, hero ? hero.getBoundingClientRect().height - innerHeight : 0); };
  const pathX = (y) => W * (0.5 + 0.5 * Math.sin(y / H * 1.7 + 2.6) + 0.22 * Math.sin(y / H * 0.73 + t * 0.05));

  // где блок «О нас» на странице: меряем при изменении раскладки, а не в каждом кадре — замер в кадре заставляет браузер пересчитывать всю страницу
  function measure() { if (about) { const r = about.getBoundingClientRect(); abY = r.top + scrollY; abH = r.height; } }
  // Safari: размытие дымки делаем сами — уменьшаем картинку в 4–8 раз и растягиваем обратно с сглаживанием.
  // Это почти бесплатно, в отличие от CSS-размытия перерисовываемого холста, и не даёт «пикселей».
  const pyr = [0, 1, 2].map(() => document.createElement('canvas')), pc = pyr.map((x) => { const g = x.getContext('2d'); g.imageSmoothingQuality = 'high'; return g; });
  function soften(n) {
    let src = cv;
    for (let i = 0; i < n; i++) { pc[i].clearRect(0, 0, pyr[i].width, pyr[i].height); pc[i].drawImage(src, 0, 0, pyr[i].width, pyr[i].height); src = pyr[i]; }
    for (let i = n - 2; i >= 0; i--) { pc[i].clearRect(0, 0, pyr[i].width, pyr[i].height); pc[i].drawImage(pyr[i + 1], 0, 0, pyr[i].width, pyr[i].height); }
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.imageSmoothingQuality = 'high'; c.drawImage(pyr[0], 0, 0, cv.width, cv.height);
  }
  function size() {
    W = innerWidth; H = box.clientHeight || innerHeight; D = lv ? [0, 0.6, 0.4, 0.3][lv] : foggy ? 0.5 : lite || small ? 1.25 : Math.min(devicePixelRatio || 1, SF ? 1 : 1.5); mob = W < 1000;
    cv.width = W * D; cv.height = H * D; route(); measure();
    if (lv) for (let i = 0, w = cv.width, h = cv.height; i < 3; i++) { w = Math.ceil(w / 2); h = Math.ceil(h / 2); pyr[i].width = w; pyr[i].height = h; }
    if (reduce) draw(1);
  }

  // ---------- Кадр ----------
  const M = 72, RX = new Float32Array(M + 1), RY = new Float32Array(M + 1), NX = new Float32Array(M + 1), NY = new Float32Array(M + 1), WD = new Float32Array(M + 1);
  function draw(grow) {
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; c.lineCap = c.lineJoin = 'round';
    const R = mob ? Math.max(W, H * 0.6) : Math.max(H, W * 0.62), p = reduce ? 0 : s / S1;
    const cx = W * (mob ? 0.66 : 0.71) + mx * 26, cy = H * (mob ? 0.8 : 0.52) + my * 18;
    const ribbon = p > 0.04, base = t * DRIFT * H;
    const tail = mix(cy, -H * 0.3, io(clamp((p - 0.85) / 0.55))), reach = H * 1.35; // хвост ленты держится за ядро, потом отпускает
    if (ribbon) {
      for (let j = 0; j <= M; j++) {
        const v = tail + (reach - tail) * j / M, Y = base + v;
        RX[j] = pathX(Y) + Math.sin(Y * 0.0032 + t * 0.55) * W * 0.035 + Math.sin(Y * 0.0071 - t * 0.8) * 12 + mx * 26; RY[j] = v;
        // лента то сжимается в жгут, то раскрывается занавесом
        const f = Math.sin(Y / H * 2.1 + t * 0.22); WD[j] = Math.min(W, H) * (0.05 + 0.17 * f * f);
      }
      if (p < 1.4) { const k = 1 - io(clamp((p - 0.85) / 0.55)), dx = (cx - RX[0]) * k; for (let j = 0; j <= M; j++) { const q = Math.pow(1 - j / M, 2); RX[j] += dx * q; WD[j] *= 1 - k * q * q; } }
      for (let j = 0; j <= M; j++) {
        const a = Math.max(0, j - 1), b = Math.min(M, j + 1), dx = RX[b] - RX[a], dy = RY[b] - RY[a], l = Math.hypot(dx, dy) || 1;
        NX[j] = dy / l; NY[j] = -dx / l;
      }
      // мягкое сияние вокруг ленты
      const gm = io(clamp((p - 0.3) / 0.6)) * grow;
      if (!lite && gm > 0.01) for (let i = -1; i <= 1; i++) {
        c.beginPath();
        for (let j = 0; j <= M; j += 2) { const o = i * WD[j] * (0.7 + 0.2 * Math.sin(t * 0.5 + j * 0.1 + i)); j ? c.lineTo(RX[j] + NX[j] * o, RY[j] + NY[j] * o) : c.moveTo(RX[0] + NX[0] * o, RY[0] + NY[0] * o); }
        const hue = (i ? 158 : 78) + Math.sin(t * 0.3 + i * 2) * 14;
        for (const w of [0.2, 0.11, 0.05]) { c.lineWidth = Math.min(W, H) * w; c.strokeStyle = `hsla(${hue.toFixed(0)},80%,50%,${(0.016 * gm).toFixed(4)})`; c.stroke(); }
      }
    }
    for (const f of F) {
      const k = out(clamp((grow - f.late) / 0.6)); if (k <= 0) continue;
      const m = ribbon ? io(clamp((p - 0.06 - f.late * 0.5) / 0.75)) : 0, P = f.pts;
      if (m < 1) {
        const step = f.len * R * k / SEG;
        let x = f.kind === 2 ? f.ox * W + mx * 10 : cx, y = f.kind === 2 ? f.oy * H + my * 8 : cy;
        P[0] = x; P[1] = y;
        for (let j = 1; j <= SEG; j++) {
          const q = j / SEG, h = f.th + f.a1 * Math.sin(f.f1 * q + f.p1 + t * f.sp * 0.5) + f.a2 * q * Math.sin(f.f2 * q + f.p2 - t * f.sp);
          x += Math.cos(h) * step; y += Math.sin(h) * step; P[j * 2] = x; P[j * 2 + 1] = y;
        }
      }
      if (m > 0) for (let j = 0; j <= SEG; j++) {
        const u = Math.min(M, j / SEG * M * Math.min(1, f.head)), a = Math.min(M - 1, u | 0), w = u - a;
        const o = WD[a] * (f.lane + 0.22 * Math.sin(j * 0.16 + f.p1 + t * f.sp * 1.2)) + 8 * f.lane;
        // начало нити чуть раньше, конец чуть позже — лента сужается, как хвост
        const gx = mix(RX[a], RX[a + 1], w) + mix(NX[a], NX[a + 1], w) * o, gy = mix(RY[a], RY[a + 1], w) + mix(NY[a], NY[a + 1], w) * o;
        // сначала подтягивается конец у ядра, кончик догоняет
        const e = m >= 1 ? 1 : io(clamp(m * 1.5 - 0.5 * j / SEG));
        P[j * 2] = e >= 1 ? gx : mix(P[j * 2], gx, e); P[j * 2 + 1] = e >= 1 ? gy : mix(P[j * 2 + 1], gy, e);
      }
      const hs = m * Math.sin(t * 0.35 + f.p1) * 16;
      // звезда рисуется тремя частями с цветным кончиком, лента — одной ровной линией
      const parts = m >= 1 ? 1 : 3, N = m >= 1 ? SEG : PART;
      for (let q = 0; q < parts; q++) {
        const star = f.al * (f.kind === 2 ? [0.5, 1, 0.6] : f.kind === 1 ? [0.9, 0.75, 1] : [1, 0.75, 0.9])[q];
        const a = m > 0 ? mix(star, f.ral * AURORA * k, m) : star, from = q * N;
        c.beginPath(); c.moveTo(P[from * 2], P[from * 2 + 1]);
        for (let j = from + 1; j <= from + N; j++) c.lineTo(P[j * 2], P[j * 2 + 1]);
        const col = `hsla(${((q === 2 ? mix(f.tip, f.hue, m) : f.hue) + hs).toFixed(0)},85%,${q === 0 && f.kind === 0 ? 70 - 10 * m : 60}%,`;
        if (f.wide && !lite) { c.strokeStyle = col + (a * 0.2).toFixed(3) + ')'; c.lineWidth = 5; c.stroke(); }
        c.strokeStyle = col + a.toFixed(3) + ')'; c.lineWidth = q === 2 ? 0.8 + 0.4 * m : 1.2; c.stroke();
      }
    }
    const core = grow * (1 - io(clamp((p - 0.25) / 0.6)));
    if (core > 0.01) { const pop = 1 + flash * 0.5, glow = (r, a) => { c.globalAlpha = a * core; c.drawImage(dot, cx - r, cy - r, r * 2, r * 2); }; glow(R * 0.16 * pop, 0.35); glow(46 * pop * (0.5 + 0.5 * core), 0.9); }
    const sa = 0.95 * (1 - clamp(p * 1.2 - 0.2)); // в дымке огоньков нет
    if (grow > 0.8 && sa > 0.01) for (const q of sparks) {
      const u = (1 - q.k) * SEG, j = Math.min(SEG - 1, u | 0), m = u - j, P = q.f.pts, r = 7 + 4 * q.k * (1 - clamp(p));
      c.globalAlpha = Math.min(1, q.k * 6) * sa;
      c.drawImage(dot, mix(P[j * 2], P[j * 2 + 2], m) - r, mix(P[j * 2 + 1], P[j * 2 + 3], m) - r, r * 2, r * 2);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    const hv = (1 - io(clamp((p - 0.5) / 0.7))).toFixed(3); // затемнение под заголовком — только на первом экране
    if (hv !== hSet) { hSet = hv; box.style.setProperty('--h', hv); } // стиль трогаем, только когда значение изменилось
  }
  // Safari: пока идёт заставка, звезда рисуется через кадр, чтобы не отнимать время у частиц; потом решаем по замеру
  let slow = SF && !!window.lxIntro, probe = SF ? [] : null, pt = 0, sy = scrollY, scrolled = -1e9;
  addEventListener('lx:intro-end', () => { if (SF) { slow = false; pt = 0; } });
  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (ts - prev) / 1000 || 0); prev = ts;
    s += (scrollY - s) * Math.min(1, dt * 6);
    if (!born) return;
    t += dt; mx += (tx - mx) * 0.04; my += (ty - my) * 0.04; flash *= Math.exp(-dt * 4);
    for (const q of sparks) { q.k += q.v * dt; if (q.k >= 1) { q.k = 0; q.f = runners[Math.random() * runners.length | 0]; flash = Math.min(1, flash + 0.35); } }
    if (about) { const top = abY - scrollY; if (top + abH > H && -top / (abH - innerHeight) > 0.4) return; } // под лаймовым экраном «О нас» не видно
    // дымка: чем дальше от первого экрана, тем мутнее и прозрачнее; в полной дымке рисуем мельче — мягче и легче для телефона
    const fog = io(clamp((s / S1 - 0.35) / 0.75));
    // Safari: CSS-размытие перерисовываемого холста очень дорогое — рисуем дымку мельче и размываем сами (soften)
    const nl = SF ? (fog < 0.15 ? 0 : fog < 0.5 ? 1 : fog < 1 ? 2 : 3) : 0;
    if ((fog >= 1) !== foggy || nl !== lv) { foggy = fog >= 1; lv = nl; size(); }
    if (fog !== fogSet) { fogSet = fog; cv.style.filter = fog > 0.01 && !SF ? `blur(${(BLUR * fog).toFixed(1)}px)` : ''; cv.style.opacity = (1 - 0.3 * fog).toFixed(3); cv.style.transform = fog > 0.01 ? `scale(${(1 + 0.06 * fog).toFixed(4)})` : ''; }
    // Safari не успевает рисовать каждый кадр (видно по первым полутора секундам после заставки) — тоже рисуем через кадр:
    // ровные 30 к/с выглядят плавнее, чем рваные 40
    if (probe && !slow && pt) { probe.push(ts - pt); if (probe.length === 90) { probe.sort((a, b) => a - b); slow = probe[45] > 20; probe = null; } }
    pt = ts;
    if (SF && Math.abs(scrollY - sy) > 0.5) scrolled = ts; sy = scrollY;
    // Safari: пока листают, фон рисуем через кадр — время нужнее блокам, которые двигаются вместе с прокруткой
    if ((foggy || slow || (SF && ts - scrolled < 200)) && (half = !half)) return; // в дымке картинка плывёт медленно — рисуем через кадр (30 к/с), вдвое меньше работы
    draw(clamp((ts - born) / 2600));
    if (SF && lv) soften(lv > 1 ? 3 : 2);
  }
  let last = innerWidth; size();
  if (window.ResizeObserver) new ResizeObserver(measure).observe(document.body); else addEventListener('load', measure);
  addEventListener('resize', () => { if (innerWidth !== last || innerWidth >= 1000) { last = innerWidth; size(); } });
  if (reduce) return;
  addEventListener('pointermove', (e) => { tx = e.clientX / W - 0.5; ty = e.clientY / H - 0.5; }, { passive: true });
  const go = () => { if (!born) born = performance.now(); };
  if (window.lxIntro) { addEventListener('lx:reveal', go); addEventListener('lx:intro-end', go); } else go(); // вырастает, когда заставка открывает сайт
  requestAnimationFrame(frame);
})();

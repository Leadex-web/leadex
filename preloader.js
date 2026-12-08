// Заставка «Матрица»: слэш → код с числом 2331 → LEADEX → слово осыпается пикселями.
// Первый заход — 4,7 с, повторный — 2,5 с (числа в строке «const T», мс). Сайт грузится под ней.
(function () {
  const get = (s, k) => { try { return s.getItem(k); } catch (e) { return null; } };
  const nav = (performance.getEntriesByType('navigation')[0] || {}).type;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || get(sessionStorage, 'lx-restore') || nav === 'back_forward') return;
  const again = get(localStorage, 'lx-intro');
  try { localStorage.setItem('lx-intro', '1'); } catch (e) {}

  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:9999;background:#07080A;cursor:pointer';
  document.body.appendChild(cv);
  const c = cv.getContext('2d'), D = Math.min(devicePixelRatio || 1, 1.5);
  const W = innerWidth, H = innerHeight;
  cv.width = W * D; cv.height = H * D; c.scale(D, D);

  // время, мс
  const T = again ? { rain: 0, word: 0, lock: 1100, fall: 1450, end: 2500 } : { rain: 500, word: 1800, lock: 3100, fall: 3500, end: 4700 };
  const clamp = (v) => Math.max(0, Math.min(1, v)), out = (k) => 1 - Math.pow(1 - k, 3);
  const MONO = "'JetBrains Mono',Menlo,Consolas,monospace", AB = '0123456789{}<>/=;:+*$#ABCDEFLX', rnd = (s) => s[Math.random() * s.length | 0];
  const FS = W < 600 ? 14 : 16, cols = Array.from({ length: Math.ceil(W / FS / 1.15) }, (_, i) => {
    const n = Math.ceil(H / FS) + 6; let s = '';
    while (s.length < n) s += Math.random() < 0.16 ? '2331' : rnd(AB);
    return { x: i * FS * 1.15, y: -Math.random() * H * 0.7, v: 350 + Math.random() * 500, s };
  });
  const TAGS = ['build_id: 2331', 'v.2331', 'port 2331', '<site id="2331">', 'leads += 2331', 'GET /2331 200'].map((t, i) => ({
    t, x: (W < 600 ? 0.06 : 0.08 + (i % 3) * 0.3) * W + (W < 600 ? (i % 2) * W * 0.36 : 0), y: H * [0.14, 0.24, 0.17, 0.8, 0.87, 0.77][i], at: T.rain + 120 + i * 110
  }));
  const WORD = 'LEADEX', FW = Math.min(W / 6.2, 150), wordFont = `800 ${FW}px 'Manrope','Inter',system-ui,sans-serif`, step = FW * 0.82, x0 = W / 2 - step * 2.5;
  let bits = null, mixAt = -1, mix = [];

  function word(now) {
    c.font = wordFont; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (now - mixAt > 75) { mixAt = now; mix = Array.from(WORD, () => rnd(AB)); } // буквы меняются спокойно, не каждый кадр
    for (let i = 0; i < 6; i++) {
      const lock = T.word + (T.lock - T.word) * (i + 1) / 6, ok = now >= lock;
      if (!ok && now < T.word) continue;
      c.fillStyle = ok ? '#fff' : 'rgba(200,242,59,.85)';
      if (ok && now - lock < 120) c.fillStyle = '#C8F23B';
      c.fillText(ok ? WORD[i] : mix[i], x0 + i * step, H / 2);
    }
  }
  function shatter() {
    const o = document.createElement('canvas'), bh = Math.ceil(FW * 1.3), bw = Math.ceil(step * 6.4);
    o.width = bw; o.height = bh;
    const g = o.getContext('2d'); g.font = wordFont; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
    for (let i = 0; i < 6; i++) g.fillText(WORD[i], bw / 2 + (i - 2.5) * step, bh / 2);
    const px = g.getImageData(0, 0, bw, bh).data, q = W < 600 ? 4 : 6; bits = [];
    for (let y = 0; y < bh; y += q) for (let x = 0; x < bw; x += q) {
      if (px[(y * bw + x) * 4 + 3] > 120) bits.push({ x: W / 2 - bw / 2 + x, y: H / 2 - bh / 2 + y, q, vx: (Math.random() - 0.5) * 160, w: Math.random() * 0.35 + (1 - y / bh) * 0.15, lime: Math.random() < 0.3 });
    }
  }

  let t0 = 0, over = false, prev = 0;
  function finish() { if (over) return; over = true; cv.remove(); dispatchEvent(new Event('lx:intro-end')); }
  function frame(ts) {
    if (over) return;
    if (!t0) t0 = prev = ts;
    const now = ts - t0, dt = Math.min(0.05, (ts - prev) / 1000); prev = ts;
    if (now >= T.end) return finish();
    const f = clamp((now - T.fall) / (T.end - T.fall));
    c.clearRect(0, 0, W, H);
    if (f > 0) { cv.style.background = 'none'; cv.style.pointerEvents = 'none'; c.globalAlpha = 1 - out(clamp(f * 1.25)); c.fillStyle = '#07080A'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }

    if (!again && now > T.rain && f < 1) { // код столбцами
      c.font = `500 ${FS}px ${MONO}`; c.textAlign = 'left'; c.textBaseline = 'top';
      const a = clamp((now - T.rain) / 200) * (1 - clamp((now - T.lock + 150) / 350));
      if (a > 0) for (const k of cols) {
        k.y += k.v * dt;
        for (let j = 0; j < 22; j++) {
          const row = Math.floor(k.y / FS) - j; if (row < 0 || row * FS > H) continue;
          const ch = k.s[row % k.s.length], hot = k.s.indexOf('2331', Math.max(0, row - 3)), in2331 = hot >= 0 && hot <= row && row < hot + 4;
          c.fillStyle = j === 0 ? `rgba(255,255,255,${a})` : in2331 ? `rgba(220,255,110,${a * (1 - j / 26)})` : `rgba(140,180,40,${a * 0.55 * (1 - j / 22)})`;
          c.fillText(ch, k.x, row * FS);
        }
      }
      c.font = `600 ${W < 600 ? 16 : 24}px ${MONO}`;
      for (const g of TAGS) if (now > g.at && a > 0) {
        const s = g.t.slice(0, Math.ceil((now - g.at) / 22)), w = c.measureText(s).width;
        c.fillStyle = `rgba(7,8,10,${0.85 * a})`; c.fillRect(g.x - 8, g.y - 6, w + 16, (W < 600 ? 16 : 24) + 12);
        c.fillStyle = `rgba(200,242,59,${a})`; c.fillText(s, g.x, g.y);
      }
    }
    if (!again && now < T.word + 250) { // слэш
      const k = out(clamp(now / 600)), a = 1 - clamp((now - T.word) / 250), h = Math.min(H * 0.34, 260);
      c.save(); c.globalAlpha = a; c.translate(W / 2 + (1 - k) * W * 0.6, H / 2 - (1 - k) * H * 0.9); c.scale(h / 20, h / 20);
      c.shadowColor = '#C8F23B'; c.shadowBlur = 40; c.fillStyle = '#C8F23B';
      c.beginPath(); c.moveTo(-6, 10); c.lineTo(2, -10); c.lineTo(6, -10); c.lineTo(-2, 10); c.fill(); c.restore();
    }
    if (f <= 0) word(now);
    else { // слово осыпается
      if (!bits) shatter();
      const t = (now - T.fall) / 1000;
      for (const b of bits) {
        const u = Math.max(0, t - b.w * 0.5), y = b.y + 1100 * u * u; if (y > H) continue;
        c.fillStyle = b.lime && u > 0 ? '#C8F23B' : '#fff'; c.globalAlpha = 1 - clamp((f - 0.8) / 0.2);
        c.fillRect(b.x + b.vx * u, y, b.q - 1, b.q - 1);
      }
      c.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  cv.addEventListener('click', finish);
  addEventListener('keydown', finish, { once: true });
  setTimeout(finish, T.end + 1200); // страховка
})();

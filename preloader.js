// Заставка «Матрица»: слэш → код с числом 2331 → /LEADEX → «/» становится логотипом →
// слово осыпается, частицы снова собираются в логотип с буквами и улетают в шапку.
// Сайт открывается на 6,5 с (повторный заход, без кода, — на 4,5 с), потом частицы ещё 4 с летят поверх него (числа в строке «const T», мс). Сайт грузится под ней.
(function () {
  const get = (s, k) => { try { return s.getItem(k); } catch (e) { return null; } };
  const nav = (performance.getEntriesByType('navigation')[0] || {}).type;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || get(sessionStorage, 'lx-restore') || nav === 'back_forward') return;
  const again = get(localStorage, 'lx-intro');
  try { localStorage.setItem('lx-intro', '1'); } catch (e) {}

  window.lxIntro = true;
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:9999;background:#07080A;cursor:pointer';
  document.body.appendChild(cv);
  const c = cv.getContext('2d'), D = Math.min(devicePixelRatio || 1, 1.5);
  const W = innerWidth, H = innerHeight;
  cv.width = W * D; cv.height = H * D; c.scale(D, D);

  // время, мс
  const T = again ? { rain: 0, word: 1500, lock: 3000, logo: 3200, fall: 4500, gather: 5900, fly: 7200, end: 8500 } : { rain: 1000, word: 3100, lock: 5000, logo: 5200, fall: 6500, gather: 7900, fly: 9200, end: 10500 };
  const clamp = (v) => Math.max(0, Math.min(1, v)), out = (k) => 1 - Math.pow(1 - k, 3);
  const MONO = "'JetBrains Mono',Menlo,Consolas,monospace", AB = '0123456789{}<>/=;:+*$#ABCDEFLX', rnd = (s) => s[Math.random() * s.length | 0];
  const FS = W < 600 ? 14 : 16, cols = Array.from({ length: Math.ceil(W / FS / 1.15) }, (_, i) => {
    const n = Math.ceil(H / FS) + 6; let s = '';
    while (s.length < n) s += Math.random() < 0.16 ? '2331' : rnd(AB);
    return { x: i * FS * 1.15, y: -Math.random() * H * 0.7, v: 220 + Math.random() * 330, s };
  });
  const TAGS = ['build_id: 2331', 'v.2331', 'port 2331', '<site id="2331">', 'leads += 2331', 'GET /2331 200'].map((t, i) => ({
    t, x: (W < 600 ? 0.06 : 0.08 + (i % 3) * 0.3) * W + (W < 600 ? (i % 2) * W * 0.36 : 0), y: H * [0.14, 0.24, 0.17, 0.8, 0.87, 0.77][i], at: T.rain + 150 + i * 200
  }));
  const WORD = 'LEADEX', FW = Math.min(W / 6.6, 150), wordFont = `800 ${FW}px 'Manrope','Inter',system-ui,sans-serif`, step = FW * 0.82, x0 = W / 2 - FW * 1.56, SX = W / 2 - FW * 2.62, SH = FW * 0.85; // SX, SH — место и высота слэша перед словом
  let bits = null, L0 = 0, L1 = 1, mixAt = -1, mix = [];

  // слэш; при m > 0 превращается в логотип: белеет, из-за него выезжает лаймовый треугольник
  function slash(g, x, y, h, m) {
    g.save(); g.translate(x, y); g.scale(h / 20, h / 20);
    if (m > 0) {
      const k = 1 + 2.4 * Math.pow(m - 1, 3) + 1.4 * Math.pow(m - 1, 2), tx = 8.5 * k, w = 3.5 * k; // с лёгкой отдачей
      g.fillStyle = '#C8F23B'; g.beginPath(); g.moveTo(tx - w, 10); g.lineTo(tx + w, 10); g.lineTo(tx, 10 - 9 * k); g.fill();
    }
    g.fillStyle = `rgb(${200 + 55 * m | 0},${242 + 13 * m | 0},${59 + 196 * m | 0})`;
    g.beginPath(); g.moveTo(-6, 10); g.lineTo(2, -10); g.lineTo(6, -10); g.lineTo(-2, 10); g.fill(); g.restore();
  }
  function word(now) {
    c.font = wordFont; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (now - mixAt > 110) { mixAt = now; mix = Array.from(WORD, () => rnd(AB)); } // буквы меняются спокойно, не каждый кадр
    for (let i = 0; i < 6; i++) {
      const lock = T.word + (T.lock - T.word) * (i + 1) / 6, ok = now >= lock;
      if (!ok && now < T.word) continue;
      c.fillStyle = ok ? '#fff' : 'rgba(200,242,59,.85)';
      if (ok && now - lock < 200) c.fillStyle = '#C8F23B';
      c.fillText(ok ? WORD[i] : mix[i], x0 + i * step, H / 2);
    }
  }
  function shatter() {
    const o = document.createElement('canvas'), bh = Math.ceil(FW * 1.3), bw = Math.ceil(FW * 6.4);
    o.width = bw; o.height = bh;
    const g = o.getContext('2d'); g.font = wordFont; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
    for (let i = 0; i < 6; i++) g.fillText(WORD[i], bw / 2 + x0 - W / 2 + i * step, bh / 2);
    slash(g, bw / 2 + SX - W / 2, bh / 2, SH, 1);
    const px = g.getImageData(0, 0, bw, bh).data, q = W < 600 ? 4 : 6; bits = [];
    for (let y = 0; y < bh; y += q) for (let x = 0; x < bw; x += q) {
      const p = (y * bw + x) * 4; if (px[p + 3] < 120) continue;
      const X = W / 2 - bw / 2 + x, Y = H / 2 - bh / 2 + y, logo = X < W / 2 - FW * 1.95;
      bits.push({ x: X, y: Y, q, vx: (Math.random() - 0.5) * 160, w: Math.random() * 0.35 + (1 - y / bh) * 0.15, logo, sl: px[p + 2] < 150, lime: Math.random() < 0.3,
        floor: H - 4 - Math.random() * Math.random() * H * 0.07, d: 0.55 * x / bw + 0.45 * Math.random(), a: Math.random() * 6.28 });
    }
    const xs = bits.filter((b) => !b.logo).map((b) => b.x); L0 = Math.min(...xs); L1 = Math.max(...xs) + q; // края слова
  }

  let t0 = 0, over = false, prev = 0;
  const io = (k) => k * k * (3 - 2 * k), mark = () => document.querySelector('.header .logo');
  // пока частицы не долетели, логотип в шапке скрыт
  const css = document.createElement('style'); css.textContent = '.header .logo>*{opacity:0}'; document.head.appendChild(css);
  function finish() { if (over) return; over = true; cv.remove(); css.remove();
    const m = mark();
    if (m && m.animate) m.animate([{ transform: 'scale(1.12)', filter: 'drop-shadow(0 0 14px #C8F23B)' }, { transform: 'scale(.98)', filter: 'drop-shadow(0 0 6px #C8F23B)', offset: 0.5 }, { transform: 'none', filter: 'drop-shadow(0 0 0 rgba(200,242,59,0))' }], { duration: 700, easing: 'ease-out' });
    dispatchEvent(new Event('lx:intro-end')); }
  function frame(ts) {
    if (over) return;
    if (!t0) t0 = prev = ts;
    const now = ts - t0, dt = Math.min(0.05, (ts - prev) / 1000); prev = ts;
    if (now >= T.end) return finish();
    const f = clamp((now - T.fall) / 1400);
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
        const s = g.t.slice(0, Math.ceil((now - g.at) / 45)), w = c.measureText(s).width;
        c.fillStyle = `rgba(7,8,10,${0.85 * a})`; c.fillRect(g.x - 8, g.y - 6, w + 16, (W < 600 ? 16 : 24) + 12);
        c.fillStyle = `rgba(200,242,59,${a})`; c.fillText(s, g.x, g.y);
      }
    }
    if (f <= 0) { // слэш: влетает в центр, потом встаёт перед словом
      const k = out(clamp(now / 1000)), m = clamp((now - T.word + 600) / 600), e = m * m * (3 - 2 * m), big = Math.min(H * 0.34, 260);
      c.shadowColor = '#C8F23B'; c.shadowBlur = 40 * (1 - e);
      slash(c, W / 2 + (1 - k) * W * 0.6 + (SX - W / 2) * e, H / 2 - (1 - k) * H * 0.9, big + (SH - big) * e, io(clamp((now - T.logo) / 800)));
      c.shadowBlur = 0;
    }
    if (f <= 0) word(now);
    else { // слово осыпается → частицы собираются в логотип → логотип улетает в шапку
      if (!bits) { shatter(); dispatchEvent(new Event('lx:reveal')); }
      const t = (now - T.fall) / 1000, gt = (now - T.gather) / (T.fly - T.gather - 150), ft = (now - T.fly) / (T.end - T.fly);
      const cx = W / 2, cy = H * 0.52, Z = 0.8, m = mark();
      const R = m ? m.querySelector('svg').getBoundingClientRect() : { left: 16, top: 16, width: 28, height: 28 };
      const tx = m && m.querySelector('span'), S = tx ? tx.getBoundingClientRect() : { left: 54, top: 18, width: 76, height: 24 };
      const cs = tx ? getComputedStyle(tx) : {}, fs = parseFloat(cs.fontSize) || 17, SW = S.width - (parseFloat(cs.letterSpacing) || 0);
      const E = R.width / 28, K = E / (SH / 20);
      for (const b of bits) {
        const u = Math.max(0, t - b.w * 0.5), g = io(clamp((gt - b.d * 0.3) / 0.7));
        let x = b.x + b.vx * Math.min(u, 1.2), y = Math.min(b.floor, b.y + 750 * u * u), z = b.q - 1;
        const hx = cx + (b.x - cx) * Z, hy = cy + (b.y - H / 2) * Z;
        if (g > 0) { // по дуге обратно в логотип и буквы
          const sw = Math.sin(g * Math.PI) * 70;
          x += (hx - x) * g + Math.cos(b.a + g * 5) * sw; y += (hy - y) * g + Math.sin(b.a + g * 5) * sw; z += (b.q * Z - z) * g;
        }
        const k = io(clamp((ft - b.d * 0.35) / 0.65));
        if (k > 0) { // по кривой в шапку: значок к значку, буквы к буквам
          const ex = b.logo ? R.left + 10 * E + (b.x - SX) * K : S.left + (b.x - L0) / (L1 - L0) * SW;
          const ey = b.logo ? R.top + 14 * E + (b.y - H / 2) * K : S.top + S.height / 2 + (b.y - H / 2) * fs / FW;
          const o = Math.sin(k * Math.PI) * 18, n = 1 - k, qx = ex + (hx - ex) * 0.6, qy = ey + (cy - ey) * 0.1;
          x = n * n * hx + 2 * n * k * qx + k * k * ex + Math.cos(b.a) * o;
          y = n * n * hy + 2 * n * k * qy + k * k * ey + Math.sin(b.a) * o;
          z += (1.3 - z) * k;
        }
        c.fillStyle = (g > 0.5 ? b.sl : b.sl || (b.lime && u > 0)) ? '#C8F23B' : '#fff';
        c.fillRect(x, y, z, z);
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  cv.addEventListener('click', finish);
  addEventListener('keydown', finish, { once: true });
  setTimeout(finish, T.end + 1200); // страховка
})();

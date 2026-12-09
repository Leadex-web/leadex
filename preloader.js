// Заставка «Матрица»: слэш → код с числом 2331 → /LEADEX → «/» становится логотипом →
// слово осыпается, частицы падают вниз, лежат там 1 с и летят прямо на место логотипа в шапке.
// Показывается при первом заходе на сайт снаружи (по ссылке, вводом адреса, из закладки) и потом не чаще раза в 30 дней (SEEN_DAYS).
// Не показывается: при переходе внутри сайта (логотип и меню на странице работы, «← Назад»), кнопками браузера «Назад/Вперёд»
// и если на устройстве отключены анимации. Пропускается кликом, клавишей, колесом мыши или касанием.
// Начало (код, слово, логотип) идёт в SPEED раз быстрее чисел в «const T»: сайт открывается через ~1,9 с.
// Потом частицы падают, лежат REST и за FLY летят в шапку — это настоящие мс, SPEED на них не влияет. Сайт грузится под заставкой.
(function () {
  const get = (s, k) => { try { return s.getItem(k); } catch (e) { return null; } };
  const nav = (performance.getEntriesByType('navigation')[0] || {}).type;
  // пришли с другой страницы этого же сайта (сравниваем по папке: на leadex-web.github.io лежат и сайты клиентов)
  let inside = false;
  try { inside = nav === 'navigate' && document.referrer.startsWith(new URL('.', location.href).href); } catch (e) {}
  if (nav === 'back_forward' || inside) return;
  run();

  function run() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || get(sessionStorage, 'lx-restore')) return;
  // Заставку видят один раз: при повторных визитах в течение SEEN_DAYS дней и при обновлении страницы её нет.
  // Посмотреть её снова: добавьте к адресу ?intro (например, https://leadex-web.github.io/leadex/?intro).
  const SEEN_DAYS = 30, seen = +get(localStorage, 'lx-intro') || 0;
  if (!/[?&]intro\b/.test(location.search) && Date.now() - seen < SEEN_DAYS * 864e5) return;
  try { localStorage.setItem('lx-intro', String(Date.now())); } catch (e) {}

  window.lxIntro = true;
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:9999;background:#07080A;cursor:pointer';
  document.body.appendChild(cv);
  const c = cv.getContext('2d'), D = Math.min(devicePixelRatio || 1, 1.5);
  const W = innerWidth, H = innerHeight;
  cv.width = W * D; cv.height = H * D; c.scale(D, D);

  // время, мс
  const SPEED = 1.6; // во сколько раз быстрее исходной заставки идут код, слово и падение
  const T = { rain: 300, word: 1300, lock: 2300, logo: 2400, fall: 3000, fly: 5200, end: 6200 }; // fly/end пересчитываются в shatter(): последняя частица легла + REST
  const REST = 1000 * SPEED, FLY = 1000 * SPEED; // частицы лежат внизу 1 с и летят в шапку 1 с (в настоящих мс)
  const clamp = (v) => Math.max(0, Math.min(1, v)), out = (k) => 1 - Math.pow(1 - k, 3);
  const MONO = "'JetBrains Mono',Menlo,Consolas,monospace", AB = '0123456789{}<>/=;:+*$#ABCDEFLX', rnd = (s) => s[Math.random() * s.length | 0];
  // «Матрица»: катакана вперемешку с кодом, символы мигают и меняются, у столбцов разная глубина
  const KANA = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ', GL = AB + KANA + KANA;
  const LITE = /\b(lite|sf)\b/.test(document.documentElement.className); // в Safari свечение canvas (shadowBlur) и копия холста в самого себя очень дорогие
  const FS = W < 600 ? 14 : 16, cols = Array.from({ length: Math.ceil(W / FS / 1.15) }, (_, i) => {
    const n = Math.ceil(H / FS) + 6, a = [], hot = [];
    while (a.length < n) if (Math.random() < 0.16) for (const ch of '2331') { a.push(ch); hot.push(true); } else { a.push(rnd(GL)); hot.push(false); }
    const z = 0.55 + Math.random() * 0.45;
    return { x: i * FS * 1.15, y: -Math.random() * H * 0.7, v: (220 + Math.random() * 330) * z, a, hot, z, len: 14 + Math.random() * 14 | 0, fs: FS * z | 0 };
  }).sort((p, q) => p.fs - q.fs); // по размеру шрифта: шрифт холста меняем только при смене размера — в Safari это дорого
  // сканлайны как на старом мониторе и затемнение по краям: рисуем один раз в отдельный холст, потом кладём его целиком каждый кадр
  const veil = (() => {
    const o = document.createElement('canvas'); o.width = W * D; o.height = H * D;
    const g = o.getContext('2d'), s = document.createElement('canvas'); g.scale(D, D);
    s.width = 1; s.height = 3; const sg = s.getContext('2d'); sg.fillStyle = 'rgba(0,0,0,.35)'; sg.fillRect(0, 0, 1, 1);
    g.fillStyle = g.createPattern(s, 'repeat'); g.fillRect(0, 0, W, H);
    const vg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75);
    vg.addColorStop(0, 'rgba(7,8,10,0)'); vg.addColorStop(1, 'rgba(7,8,10,.75)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    return o;
  })();
  let glitchAt = 0, glitchY = 0, glitchH = 0, glitchDX = 0;
  const TAGS = ['build_id: 2331', 'v.2331', 'port 2331', '<site id="2331">', 'leads += 2331', 'GET /2331 200'].map((t, i) => ({
    t, x: (W < 600 ? 0.06 : 0.08 + (i % 3) * 0.3) * W + (W < 600 ? (i % 2) * W * 0.36 : 0), y: H * [0.14, 0.24, 0.17, 0.8, 0.87, 0.77][i], at: T.rain + 100 + i * 120
  }));
  const WORD = 'LEADEX', FW = Math.min(W / 6.6, 150), wordFont = `800 ${FW}px 'Manrope','Inter',system-ui,sans-serif`, step = FW * 0.82, x0 = W / 2 - FW * 1.56, SX = W / 2 - FW * 2.62;
  // SY, SH — середина и высота слэша: ровно по заглавным буквам слова (меряем по шрифту, пока он грузится — пересчитываем)
  let SH = FW * 0.72, SY = H / 2 - FW * 0.02;
  function fit() {
    c.font = wordFont; c.textBaseline = 'middle';
    const m = c.measureText('LEADEX'), up = m.actualBoundingBoxAscent, dn = m.actualBoundingBoxDescent;
    if (up > 0 && dn >= 0) { SH = up + dn; SY = H / 2 + (dn - up) / 2; }
  }
  fit();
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
    slash(g, bw / 2 + SX - W / 2, bh / 2 + SY - H / 2, SH, 1);
    const px = g.getImageData(0, 0, bw, bh).data, q = W < 600 ? 4 : 6; bits = [];
    for (let y = 0; y < bh; y += q) for (let x = 0; x < bw; x += q) {
      const p = (y * bw + x) * 4; if (px[p + 3] < 120) continue;
      const X = W / 2 - bw / 2 + x, Y = H / 2 - bh / 2 + y, logo = X < W / 2 - FW * 1.95;
      bits.push({ x: X, y: Y, q, vx: (Math.random() - 0.5) * 160, w: Math.random() * 0.35 + (1 - y / bh) * 0.15, logo, sl: px[p + 2] < 150, lime: Math.random() < 0.3,
        floor: H - 4 - Math.random() * Math.random() * H * 0.07, d: 0.55 * x / bw + 0.45 * Math.random(), a: Math.random() * 6.28 });
    }
    let land = 0; // когда приземлилась последняя частица (с), от начала падения
    for (const b of bits) { b.u = Math.sqrt(Math.max(0, b.floor - b.y) / 750); land = Math.max(land, b.w * 0.5 + b.u); }
    T.fly = T.fall + land * 1000 + REST; T.end = T.fly + FLY;
    clearTimeout(guard); guard = setTimeout(finish, T.end / SPEED - (performance.now() - t0) + 1200);
    const xs = bits.filter((b) => !b.logo).map((b) => b.x); L0 = Math.min(...xs); L1 = Math.max(...xs) + q; // края слова
  }

  let t0 = 0, over = false, prev = 0, opened = false, fitted = false, rects = null, rectsAt = -1e9;
  const io = (k) => k * k * (3 - 2 * k), mark = () => document.querySelector('.header .logo');
  // пока частицы не долетели, логотип в шапке скрыт
  const css = document.createElement('style'); css.textContent = '.header .logo>*{opacity:0}'; document.head.appendChild(css);
  function finish() { if (over) return; over = true; cv.remove(); css.remove();
    const m = mark();
    if (m && m.animate) m.animate([{ transform: 'scale(1.12)', filter: 'drop-shadow(0 0 14px #C8F23B)' }, { transform: 'scale(.98)', filter: 'drop-shadow(0 0 6px #C8F23B)', offset: 0.5 }, { transform: 'none', filter: 'drop-shadow(0 0 0 rgba(200,242,59,0))' }], { duration: 700, easing: 'ease-out' });
    dispatchEvent(new Event('lx:intro-end')); }
  function where() {
    const m = mark(), R = m ? m.querySelector('svg').getBoundingClientRect() : { left: 16, top: 16, width: 28, height: 28 };
    const tx = m && m.querySelector('span'), S = tx ? tx.getBoundingClientRect() : { left: 54, top: 18, width: 76, height: 24 };
    const cs = tx ? getComputedStyle(tx) : {};
    return { R, S, fs: parseFloat(cs.fontSize) || 17, SW: S.width - (parseFloat(cs.letterSpacing) || 0) };
  }
  function frame(ts) {
    if (over) return;
    if (!t0) t0 = prev = ts;
    const now = (ts - t0) * SPEED, dt = Math.min(0.05, (ts - prev) / 1000) * SPEED; prev = ts;
    if (now >= T.end) return finish();
    const f = clamp((now - T.fall) / 700);
    c.clearRect(0, 0, W, H);
    if (f > 0) { if (!opened) { opened = true; cv.style.background = 'none'; cv.style.pointerEvents = 'none'; } c.globalAlpha = 1 - out(clamp(f * 1.25)); c.fillStyle = '#07080A'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }

    if (now > T.rain && f < 1) { // код столбцами
      c.textAlign = 'left'; c.textBaseline = 'top';
      const a = clamp((now - T.rain) / 200) * (1 - clamp((now - T.lock + 150) / 350));
      let cf = 0;
      if (a > 0) for (const k of cols) {
        const fs = k.fs, L = k.a.length;
        if (fs !== cf) { cf = fs; c.font = `500 ${fs}px ${MONO}`; }
        k.y += k.v * dt;
        if (Math.floor(k.y / fs) - k.len > H / fs + 1) { k.y = -Math.random() * H * 0.3; k.v = (220 + Math.random() * 330) * k.z; } // столбец ушёл вниз — падает заново
        for (let m = 0; m < 2; m++) { const r = Math.random() * L | 0; if (!k.hot[r]) k.a[r] = rnd(GL); } // символы меняются на лету
        for (let j = 0; j < k.len; j++) {
          const row = Math.floor(k.y / fs) - j; if (row < 0 || row * fs > H) continue;
          const r = row % L, fade = 1 - j / k.len, dim = 0.45 + 0.55 * k.z;
          if (j === 0) { // яркая «голова» столбца со свечением
            if (!LITE) { c.shadowColor = '#C8F23B'; c.shadowBlur = 10 * k.z; }
            c.fillStyle = `rgba(235,255,200,${a})`; c.fillText(Math.random() < 0.3 ? rnd(GL) : k.a[r], k.x, row * fs);
            c.shadowBlur = 0; continue;
          }
          const ch = k.a[r];
          c.fillStyle = k.hot[r] ? `rgba(220,255,110,${a * fade})` : j < 3 ? `rgba(200,242,59,${a * 0.9 * dim})` : `rgba(140,180,40,${a * 0.55 * fade * dim})`;
          c.fillText(ch, k.x, row * fs);
        }
      }
      c.font = `600 ${W < 600 ? 16 : 24}px ${MONO}`;
      const TH = W < 600 ? 16 : 24, blink = (now / 400 | 0) % 2;
      for (const g of TAGS) if (now > g.at && a > 0) {
        const n = Math.ceil((now - g.at) / 30), done = n >= g.t.length;
        let s = g.t.slice(0, n);
        if (!done) s = s.slice(0, -2) + rnd(GL) + rnd(GL); // последние буквы ещё «расшифровываются»
        const w = c.measureText(s).width, jit = Math.random() < 0.04 ? (Math.random() - 0.5) * 8 : 0;
        c.fillStyle = `rgba(7,8,10,${0.85 * a})`; c.fillRect(g.x - 8, g.y - 6, w + 30, TH + 12);
        if (jit) { // глитч: цветное расслоение текста
          c.fillStyle = `rgba(255,40,90,${0.6 * a})`; c.fillText(s, g.x + jit, g.y);
          c.fillStyle = `rgba(40,220,255,${0.6 * a})`; c.fillText(s, g.x - jit, g.y);
        }
        c.fillStyle = `rgba(200,242,59,${a})`; c.fillText(s, g.x + jit / 3, g.y);
        if (!done || blink) c.fillRect(g.x + w + 4, g.y, TH * 0.55, TH); // мигающий курсор
      }
      if (a > 0) {
        if (now - glitchAt > 90 && Math.random() < 0.03) { glitchAt = now; glitchY = Math.random() * H; glitchH = 6 + Math.random() * 40; glitchDX = (Math.random() - 0.5) * 50; }
        if (now - glitchAt < 90 && !LITE) c.drawImage(cv, 0, glitchY * D, W * D, glitchH * D, glitchDX, glitchY, W, glitchH); // сдвиг полосы экрана
        c.globalAlpha = a; c.drawImage(veil, 0, 0, W, H); c.globalAlpha = 1;
      }
    }
    if (f <= 0) { // слэш: влетает в центр, потом встаёт перед словом
      const k = out(clamp(now / 600)), m = clamp((now - T.word + 400) / 400), e = m * m * (3 - 2 * m), big = Math.min(H * 0.34, 260);
      if (!LITE) { c.shadowColor = '#C8F23B'; c.shadowBlur = 40 * (1 - e); }
      if (!fitted) { fit(); fitted = !document.fonts || document.fonts.status === 'loaded'; } // шрифт загрузился — мерить больше не нужно
      slash(c, W / 2 + (1 - k) * W * 0.6 + (SX - W / 2) * e, H / 2 + (SY - H / 2) * e - (1 - k) * H * 0.9, big + (SH - big) * e, io(clamp((now - T.logo) / 500)));
      c.shadowBlur = 0;
    }
    if (f <= 0) word(now);
    else { // слово осыпается → частицы лежат внизу → летят прямо в логотип в шапке
      if (!bits) { shatter(); dispatchEvent(new Event('lx:reveal')); }
      const t = (now - T.fall) / 1000, ft = (now - T.fly) / (T.end - T.fly);
      // где логотип в шапке: меряем раз в 0,3 с, а не каждый кадр — под заставкой собирается сайт, и каждый замер заставляет браузер пересчитывать страницу
      if (now - rectsAt > 300) { rectsAt = now; rects = where(); }
      const { R, S, fs, SW } = rects, E = R.width / 28, K = E / (SH / 20);
      const pw = new Path2D(), pl = new Path2D(); // белые и лаймовые частицы — двумя вызовами вместо тысяч
      for (const b of bits) {
        const u = Math.max(0, t - b.w * 0.5);
        let x = b.x + b.vx * Math.min(u, b.u), // по полу не скользят: снос вбок только пока падают
            y = Math.min(b.floor, b.y + 750 * u * u), z = b.q - 1;
        const k = io(clamp((ft - b.d * 0.35) / 0.65));
        if (k > 0) { // с пола по дуге в шапку: значок к значку, буквы к буквам
          const ex = b.logo ? R.left + 10 * E + (b.x - SX) * K : S.left + (b.x - L0) / (L1 - L0) * SW;
          const ey = b.logo ? R.top + 14 * E + (b.y - SY) * K : S.top + S.height / 2 + (b.y - H / 2) * fs / FW;
          // дуга «налево и наверх»: сначала уходят влево вдоль низа, у левого края загибаются вверх к логотипу
          const o = Math.sin(k * Math.PI) * 18, n = 1 - k, sx = x, sy = y;
          const p1x = sx + (ex - sx) * 0.75, p1y = sy - (sy - ey) * 0.05; // почти горизонтально влево
          const p2x = ex - W * 0.04, p2y = ey + (sy - ey) * 0.45;          // у левого края вверх
          const a3 = n * n * n, b3 = 3 * n * n * k, c3 = 3 * n * k * k, d3 = k * k * k;
          x = a3 * sx + b3 * p1x + c3 * p2x + d3 * ex + Math.cos(b.a) * o;
          y = a3 * sy + b3 * p1y + c3 * p2y + d3 * ey + Math.sin(b.a) * o;
          z += (1.3 - z) * k;
        }
        ((k > 0.3 ? b.sl : b.sl || (b.lime && u > 0)) ? pl : pw).rect(x, y, z, z);
      }
      c.fillStyle = '#fff'; c.fill(pw); c.fillStyle = '#C8F23B'; c.fill(pl);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  cv.addEventListener('click', finish);
  addEventListener('keydown', finish, { once: true });
  addEventListener('wheel', finish, { once: true, passive: true });
  addEventListener('touchstart', finish, { once: true, passive: true });
  let guard = setTimeout(finish, T.end / SPEED + 1200); // страховка, переставляется в shatter()
  }
})();

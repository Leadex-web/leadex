// Фон «Нейросеть → северное сияние». На первом экране — яркая звезда из нитей за собираемым сайтом.
// Когда начинают листать, нити собираются в ленту, и дальше она сама плавает мутной дымкой
// на фоне всего сайта: змейкой, за край экрана и обратно. От прокрутки не зависит. Включается в v2.js: HERO_BG = 'neuro'.
(function () {
  if (typeof HERO_BG !== 'undefined' && HERO_BG !== 'neuro') return; // на страницах работ v2.js нет — фон включён
  const AURORA = 0.5; // яркость дымки: 0 — не видно, 1 — ярко
  const BLUR = 12;    // мутность дымки, пикселей
  const DRIFT = 0.09; // скорость дымки: сколько экранов проплывает за секунду

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, lite = document.documentElement.classList.contains('lite');
  const $ = (id) => document.getElementById(id);
  const hero = $('top'), about = $('ab'), box = document.createElement('div'), cv = document.createElement('canvas');
  box.className = 'neuro'; box.setAttribute('aria-hidden', 'true'); box.appendChild(cv);
  if (reduce) box.style.position = 'absolute';
  $('strands').before(box);
  const gl = document.documentElement.classList.contains('sf') && !reduce ? glPen() : null; // Safari: все нити одним заходом через видеокарту, иначе блоки сайта дёргаются
  const c = gl ? null : cv.getContext('2d'), small = innerWidth < 700, SEG = 36, PART = SEG / 3;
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
  const dot = gl ? null : dotImage();
  function dotImage() { const dot = document.createElement('canvas'); dot.width = dot.height = 64; const g = dot.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(225,255,130,.85)'); r.addColorStop(0.5, 'rgba(200,242,59,.18)'); r.addColorStop(1, 'rgba(200,242,59,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return dot; }

  // ---------- Рисование для Safari (WebGL): та же картинка, что и на обычном холсте ----------
  function glPen() {
    const g = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!g) return null;
    const F9 = 9, data = new Float32Array(26000 * F9), q = [0, 0, 0];
    let n = 0, dots = [], prog, dprog, buf, dbuf, dead = false;
    const make = (vs, fs, names) => {
      const p = g.createProgram();
      [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, 'precision highp float;' + fs]].forEach(([t, src]) => { const s = g.createShader(t); g.shaderSource(s, src); g.compileShader(s); g.attachShader(p, s); });
      names.forEach((name, i) => g.bindAttribLocation(p, i, name)); g.linkProgram(p);
      return g.getProgramParameter(p, g.LINK_STATUS) ? { p, size: g.getUniformLocation(p, 'size'), d: g.getUniformLocation(p, 'dpr') } : null;
    };
    const POS = 'gl_Position=vec4(pos.x/size.x*2.-1.,1.-pos.y/size.y*2.,0.,1.);';
    function init() {
      // край линии сглаживаем сами: доля пикселя, которую закрывает линия
      prog = make('attribute vec2 pos;attribute vec3 ln;attribute vec4 col;uniform vec2 size;varying vec3 l;varying vec4 c;void main(){l=ln;c=col;' + POS + '}',
        'uniform float dpr;varying vec3 l;varying vec4 c;float cov(float w){float d=l.x*dpr,h=w*dpr*.5;return clamp(min(d+h,.5)-max(d-h,-.5),0.,1.);}void main(){gl_FragColor=c*(cov(l.y)+(l.z>0.?l.z*cov(5.):0.));}', ['pos', 'ln', 'col']);
      dprog = make('attribute vec2 pos;attribute vec3 uv;uniform vec2 size;varying vec3 u;void main(){u=uv;' + POS + '}', 'uniform sampler2D tex;varying vec3 u;void main(){gl_FragColor=texture2D(tex,u.xy)*u.z;}', ['pos', 'uv']);
      buf = g.createBuffer(); dbuf = g.createBuffer();
      g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, dotImage());
      [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T].forEach((k) => g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE)); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); // то же, что «lighter» на обычном холсте
      return prog && dprog;
    }
    if (!init()) return null;
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); dead = true; });
    cv.addEventListener('webglcontextrestored', () => { dead = !init(); });
    const rgb = (h, s, l) => { const a = s * Math.min(l, 1 - l); h = ((h % 360) + 360) % 360 / 30; for (let i = 0; i < 3; i++) { const k = ([0, 8, 4][i] + h) % 12; q[i] = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); } };
    const put = (x, y, d, w, wide, a) => { const o = n++ * F9; data[o] = x; data[o + 1] = y; data[o + 2] = d; data[o + 3] = w; data[o + 4] = wide; data[o + 5] = q[0] * a; data[o + 6] = q[1] * a; data[o + 7] = q[2] * a; data[o + 8] = a; };
    const attrs = (sizes, total) => { let o = 0; sizes.forEach((z, i) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, z, g.FLOAT, false, total * 4, o * 4); o += z; }); };
    return {
      // линия по точкам P с номера a по b: цвет, прозрачность, толщина; wide — яркость широкого ореола
      line(P, a, b, h, s, l, al, w, wide) {
        if ((n + (b - a) * 2 + 6) * F9 > data.length) return;
        rgb(h, s, l);
        const e = Math.max(w, wide ? 5 : 0) / 2 + 1 / D;
        for (let j = a; j <= b; j++) {
          const i = Math.max(a, j - 1) * 2, k = Math.min(b, j + 1) * 2, dx = P[k] - P[i], dy = P[k + 1] - P[i + 1], z = e / (Math.hypot(dx, dy) || 1), nx = dy * z, ny = -dx * z, x = P[j * 2], y = P[j * 2 + 1];
          if (j === a) put(x + nx, y + ny, e, w, wide, al);
          put(x + nx, y + ny, e, w, wide, al); put(x - nx, y - ny, -e, w, wide, al);
          if (j === b) put(x - nx, y - ny, -e, w, wide, al);
        }
      },
      dot(x, y, r, a) { const A = [x - r, y - r, 0, 0, a], B = [x + r, y - r, 1, 0, a], C = [x - r, y + r, 0, 1, a], E = [x + r, y + r, 1, 1, a]; dots.push(...A, ...B, ...C, ...C, ...B, ...E); },
      flush() {
        if (!dead) {
          g.viewport(0, 0, cv.width, cv.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
          g.useProgram(prog.p); g.uniform2f(prog.size, W, H); g.uniform1f(prog.d, D);
          g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferData(g.ARRAY_BUFFER, data.subarray(0, n * F9), g.STREAM_DRAW); attrs([2, 3, 4], F9); g.drawArrays(g.TRIANGLE_STRIP, 0, n);
          if (dots.length) { g.useProgram(dprog.p); g.uniform2f(dprog.size, W, H); g.disableVertexAttribArray(2); g.bindBuffer(g.ARRAY_BUFFER, dbuf); g.bufferData(g.ARRAY_BUFFER, new Float32Array(dots), g.STREAM_DRAW); attrs([2, 3], 5); g.drawArrays(g.TRIANGLES, 0, dots.length / 5); }
        }
        n = 0; dots = [];
      }
    };
  }

  let half = false, W, H, D, mob, mx = 0, my = 0, tx = 0, ty = 0, flash = 0, born = 0, t = 0, prev = 0, s = scrollY, foggy = false, fogSet = -1, hSet = '';

  // ---------- Путь змейки: плавает сама, за край экрана и обратно ----------
  let S1 = 1; // S1 — прокрутка, к которой звезда полностью стала лентой
  const route = () => { S1 = mob ? H * 0.7 : Math.max(H * 0.5, hero ? hero.getBoundingClientRect().height - innerHeight : 0); };
  const pathX = (y) => W * (0.5 + 0.5 * Math.sin(y / H * 1.7 + 2.6) + 0.22 * Math.sin(y / H * 0.73 + t * 0.05));

  function size() {
    W = innerWidth; H = box.clientHeight || innerHeight; D = foggy ? 0.5 : lite || small ? 1.25 : Math.min(devicePixelRatio || 1, 1.5); mob = W < 1000;
    cv.width = W * D; cv.height = H * D; route();
    if (reduce) draw(1);
  }

  // ---------- Кадр ----------
  const M = 72, RX = new Float32Array(M + 1), RY = new Float32Array(M + 1), NX = new Float32Array(M + 1), NY = new Float32Array(M + 1), WD = new Float32Array(M + 1);
  const GP = new Float32Array((M / 2 + 1) * 2);
  function draw(grow) {
    if (c) { c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; c.lineCap = c.lineJoin = 'round'; }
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
        if (c) c.beginPath();
        for (let j = 0; j <= M; j += 2) { const o = i * WD[j] * (0.7 + 0.2 * Math.sin(t * 0.5 + j * 0.1 + i)); GP[j] = RX[j] + NX[j] * o; GP[j + 1] = RY[j] + NY[j] * o; if (c) c.lineTo(GP[j], GP[j + 1]); }
        const hue = (i ? 158 : 78) + Math.sin(t * 0.3 + i * 2) * 14;
        for (const w of [0.2, 0.11, 0.05]) if (gl) gl.line(GP, 0, M / 2, hue, 0.8, 0.5, 0.016 * gm, Math.min(W, H) * w, 0); else { c.lineWidth = Math.min(W, H) * w; c.strokeStyle = `hsla(${hue.toFixed(0)},80%,50%,${(0.016 * gm).toFixed(4)})`; c.stroke(); }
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
        if (gl) { gl.line(P, from, from + N, (q === 2 ? mix(f.tip, f.hue, m) : f.hue) + hs, 0.85, q === 0 && f.kind === 0 ? 0.7 - 0.1 * m : 0.6, a, q === 2 ? 0.8 + 0.4 * m : 1.2, f.wide && !lite ? 0.2 : 0); continue; }
        c.beginPath(); c.moveTo(P[from * 2], P[from * 2 + 1]);
        for (let j = from + 1; j <= from + N; j++) c.lineTo(P[j * 2], P[j * 2 + 1]);
        const col = `hsla(${((q === 2 ? mix(f.tip, f.hue, m) : f.hue) + hs).toFixed(0)},85%,${q === 0 && f.kind === 0 ? 70 - 10 * m : 60}%,`;
        if (f.wide && !lite) { c.strokeStyle = col + (a * 0.2).toFixed(3) + ')'; c.lineWidth = 5; c.stroke(); }
        c.strokeStyle = col + a.toFixed(3) + ')'; c.lineWidth = q === 2 ? 0.8 + 0.4 * m : 1.2; c.stroke();
      }
    }
    const core = grow * (1 - io(clamp((p - 0.25) / 0.6)));
    if (core > 0.01) { const pop = 1 + flash * 0.5, glow = (r, a) => { if (gl) return gl.dot(cx, cy, r, a * core); c.globalAlpha = a * core; c.drawImage(dot, cx - r, cy - r, r * 2, r * 2); }; glow(R * 0.16 * pop, 0.35); glow(46 * pop * (0.5 + 0.5 * core), 0.9); }
    const sa = 0.95 * (1 - clamp(p * 1.2 - 0.2)); // в дымке огоньков нет
    if (grow > 0.8 && sa > 0.01) for (const q of sparks) {
      const u = (1 - q.k) * SEG, j = Math.min(SEG - 1, u | 0), m = u - j, P = q.f.pts, r = 7 + 4 * q.k * (1 - clamp(p));
      const x = mix(P[j * 2], P[j * 2 + 2], m), y = mix(P[j * 2 + 1], P[j * 2 + 3], m), a = Math.min(1, q.k * 6) * sa;
      if (gl) { gl.dot(x, y, r, a); continue; }
      c.globalAlpha = a; c.drawImage(dot, x - r, y - r, r * 2, r * 2);
    }
    if (gl) gl.flush(); else { c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
    const hv = (1 - io(clamp((p - 0.5) / 0.7))).toFixed(3); if (hv !== hSet) box.style.setProperty('--h', hSet = hv); // затемнение под заголовком — только на первом экране
  }
  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (ts - prev) / 1000 || 0); prev = ts;
    s += (scrollY - s) * Math.min(1, dt * 6);
    if (!born) return;
    t += dt; mx += (tx - mx) * 0.04; my += (ty - my) * 0.04; flash *= Math.exp(-dt * 4);
    for (const q of sparks) { q.k += q.v * dt; if (q.k >= 1) { q.k = 0; q.f = runners[Math.random() * runners.length | 0]; flash = Math.min(1, flash + 0.35); } }
    if (about) { const r = (window.LX && LX.abBox) || about.getBoundingClientRect(); if (r.bottom > H && -r.top / (r.height - innerHeight) > 0.4) return; } // под лаймовым экраном «О нас» не видно
    // дымка: чем дальше от первого экрана, тем мутнее и прозрачнее; в полной дымке рисуем мельче — мягче и легче для телефона
    const fog = io(clamp((s / S1 - 0.35) / 0.75));
    if ((fog >= 1) !== foggy) { foggy = fog >= 1; size(); half = true; } // после смены размера холст пуст — рисуем сразу, без мигания
    if (fog !== fogSet) { fogSet = fog; cv.style.filter = fog > 0.01 ? `blur(${(BLUR * fog).toFixed(1)}px)` : ''; cv.style.opacity = (1 - 0.3 * fog).toFixed(3); cv.style.transform = fog > 0.01 ? `scale(${(1 + 0.06 * fog).toFixed(4)})` : ''; }
    if (foggy && (half = !half)) return; // в дымке картинка плывёт медленно — рисуем через кадр (30 к/с), вдвое меньше работы
    draw(clamp((ts - born) / 2600));
  }
  let last = innerWidth; size();
  addEventListener('resize', () => { if (innerWidth !== last || innerWidth >= 1000) { last = innerWidth; size(); } });
  if (reduce) return;
  addEventListener('pointermove', (e) => { tx = e.clientX / W - 0.5; ty = e.clientY / H - 0.5; }, { passive: true });
  const go = () => { if (!born) born = performance.now(); };
  if (window.lxIntro) { addEventListener('lx:reveal', go); addEventListener('lx:intro-end', go); } else go(); // вырастает, когда заставка открывает сайт
  requestAnimationFrame(frame);
})();

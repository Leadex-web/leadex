// Новая главная: световые струи, живая схема заявки, вспышка при прокрутке, счётчики.
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (id) => document.getElementById(id);
  const esc = LX.esc;
  const d = () => LX.t();

  // ---------- Световые струи ----------
  const cv = $('strands'), ctx = cv.getContext('2d');
  let heroK = 1, W = 0, H = 0, DPR = 1, mx = 0, my = 0, tmx = 0, tmy = 0, born = performance.now(), dim = 1;
  const N = 54;
  const S = Array.from({ length: N }, (_, i) => {
    const k = i / (N - 1);
    const r = Math.random();
    const hue = r < 0.14 ? 190 + Math.random() * 25 : r < 0.24 ? 160 : 72 + Math.random() * 14;
    return { k, hue, lum: 55 + Math.random() * 25, a: 0.16 + Math.random() * 0.28, ph: Math.random() * 6.28, sp: 0.25 + Math.random() * 0.5 };
  });
  function size() {
    DPR = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR;
  }
  function strandPts(s, t) {
    const mob = W < 1000;
    const tipX = W * (mob ? 0.62 : 0.4) + mx * 30, tipY = H * (mob ? 0.9 : 0.7) + my * 20;
    const off = (s.k - 0.5);
    const c = (mob ? 1.8 : 1.5) + off * 1.6;               // раскрытие «рукавов»
    const dx = Math.abs(off) * W * 0.05 + Math.sin(t * s.sp + s.ph) * 6;
    const rot = 0.12 + off * 0.18, cr = Math.cos(rot), sr = Math.sin(rot);
    const pts = [];
    for (let j = 0; j <= 46; j++) {
      const v = (j / 46 - 0.5) * 2.4;                      // -1.2..1.2
      let y = v * H * 0.75;
      let x = dx + c * (y * y) / H + Math.sin(v * 2.2 + t * 0.6 + s.ph) * 10 * (0.3 + Math.abs(v));
      y += off * 140 * v;
      pts.push([tipX + x * cr - y * sr, tipY + x * sr + y * cr]);
    }
    return pts;
  }
  function draw(now) {
    const t = now / 1000;
    mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    const grow = reduce ? 1 : Math.min(1, (now - born) / 1800);
    const e = 1 - Math.pow(1 - grow, 3);
    for (const s of S) {
      const p = strandPts(s, t);
      const mid = 23, span = Math.max(2, Math.round(23 * e));
      ctx.beginPath();
      for (let j = mid - span; j <= mid + span; j++) {
        const q = p[Math.max(0, Math.min(46, j))];
        j === mid - span ? ctx.moveTo(q[0], q[1]) : ctx.lineTo(q[0], q[1]);
      }
      const col = `hsla(${s.hue},90%,${s.lum}%,`;
      ctx.strokeStyle = col + (s.a * 0.16 * dim) + ')'; ctx.lineWidth = 7; ctx.stroke();
      ctx.strokeStyle = col + (s.a * dim) + ')'; ctx.lineWidth = 1; ctx.stroke();
    }
    // яркий узел в точке поворота
    const tp = strandPts(S[N >> 1], t)[23];
    const g = ctx.createRadialGradient(tp[0], tp[1], 0, tp[0], tp[1], 160);
    const gk = e * dim * heroK; g.addColorStop(0, `rgba(235,255,170,${0.32 * gk})`); g.addColorStop(0.3, `rgba(200,242,59,${0.12 * gk})`); g.addColorStop(1, 'rgba(200,242,59,0)');
    ctx.fillStyle = g; ctx.fillRect(tp[0] - 160, tp[1] - 160, 320, 320);
    ctx.globalCompositeOperation = 'source-over';
    if (!reduce) requestAnimationFrame(draw);
  }
  size(); addEventListener('resize', size);
  addEventListener('pointermove', (ev) => { tmx = ev.clientX / W - 0.5; tmy = ev.clientY / H - 0.5; });
  requestAnimationFrame(draw);

  // ---------- Схема заявки на первом экране ----------
  const body = document.querySelector('.flow-body'), pulse = $('pulse');
  const nodes = ['.n1', '.n2', '.n3', '.n4'].map((q) => document.querySelector(q));
  const path = (id) => $(id);
  function along(p, dur) {
    return new Promise((res) => {
      const L = p.getTotalLength(), t0 = performance.now();
      (function step(now) {
        const k = Math.min(1, (now - t0) / dur), pt = p.getPointAtLength(L * k);
        pulse.style.left = (pt.x / 520 * body.clientWidth) + 'px';
        pulse.style.top = (pt.y / 250 * body.clientHeight) + 'px';
        k < 1 ? requestAnimationFrame(step) : res();
      })(t0);
    });
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const hot = (i) => nodes.forEach((n, j) => n.classList.toggle('hot', j === i));
  let li = 0;
  function addLead() {
    const L = d().v_leads, x = L[li++ % L.length];
    const now = new Date(), tm = now.toTimeString().slice(0, 8);
    const ul = $('leadlog');
    ul.insertAdjacentHTML('afterbegin', `<li><span>${tm}</span><span>${esc(x[0])} · ${esc(x[1])}</span></li>`);
    while (ul.children.length > 3) ul.lastElementChild.remove();
  }
  async function loop() {
    if (getComputedStyle(path('e1')).display === 'none' || reduce) { setInterval(addLead, 2600); return; }
    let yes = true;
    for (;;) {
      hot(0); pulse.style.opacity = 1; await wait(500);
      await along(path('e1'), 700); hot(1); await wait(450);
      await along(path(yes ? 'e2' : 'e3'), 700); hot(yes ? 2 : 3);
      pulse.style.opacity = 0; addLead(); await wait(1100);
      yes = !yes;
    }
  }

  // ---------- Динамические блоки (зависят от языка) ----------
  const CONN = [['TG', 'Telegram'], ['IG', 'Instagram'], ['WA', 'WhatsApp'], ['GS', 'Sheets'], ['Я', 'Яндекс'], ['G', 'Google'], ['CL', 'Click'], ['PM', 'Payme']];
  const BARS = [14, 19, 16, 23, 21, 31, 11];
  function render() {
    const t = d();
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t[el.dataset.i18nPh] || ''; });
    $('conn').innerHTML = CONN.map(([a, b]) => `<span><b>${esc(a)}</b>${esc(b)}</span>`).join('');
    $('runlist').innerHTML = t.v_run.map((s) => `<li><span class="ck">✓</span><span>${esc(s)}</span><span class="bar"><i></i></span><span class="ms">—</span></li>`).join('');
    const mxv = Math.max(...BARS);
    $('iso').innerHTML = BARS.map((v, i) => `<div><span class="col${v === mxv ? ' max' : ''}" data-h="${v / mxv * 150}"></span><small>${esc(t.v_days[i])}</small></div>`).join('');
    $('speed').innerHTML = t.v_speed.map((s, i) => `<div><span>${esc(s)}</span><span class="tr"><i data-w="${[96, 100, 98][i]}"></i></span><b>${[96, 100, 98][i]}</b></div>`).join('');
    $('stats').innerHTML = t.v_stats.map(([n, u, p], i) => `<div class="reveal"><b><span data-n="${esc(n)}">${/^\d+$/.test(n) ? 0 : esc(n)}</span><small>${esc(u)}</small></b><p>${esc(p)}</p><div class="line"><i data-w="${[45, 70, 100, 30][i]}"></i></div></div>`).join('');
    seen.forEach((fn) => fn(true));
    LX.reveal();
  }

  // Запуск анимаций, когда блок виден
  const seen = new Set();
  function onView(el, fn) {
    if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { io.disconnect(); seen.add(fn); fn(); }
    }), { threshold: 0.35 });
    io.observe(el);
  }
  onView($('runcard'), async function run(again) {
    if (again) return;
    const card = $('runcard');
    for (;;) {
      const lis = card.querySelectorAll('li'); card.classList.remove('done');
      lis.forEach((l) => { l.classList.remove('on'); l.querySelector('.bar i').style.width = 0; l.querySelector('.ms').textContent = '—'; });
      for (let i = 0; i < lis.length; i++) {
        await wait(450);
        const l = card.querySelectorAll('li')[i]; if (!l) break;
        l.classList.add('on'); l.querySelector('.bar i').style.width = [22, 38, 64, 88][i] + '%';
        l.querySelector('.ms').textContent = [120, 180, 640, 260][i] + ' ms';
      }
      card.classList.add('done'); await wait(3800);
    }
  });
  onView($('bars'), () => {
    requestAnimationFrame(() => document.querySelectorAll('#iso .col').forEach((c, i) => setTimeout(() => { c.style.height = c.dataset.h + 'px'; }, i * 90)));
    count($('bars-sum'), BARS.reduce((a, b) => a + b, 0), 1400);
  });
  onView($('speed'), () => requestAnimationFrame(() => document.querySelectorAll('#speed i').forEach((i) => { i.style.width = i.dataset.w + '%'; })));
  onView(document.querySelector('.ring'), () => { $('ring').style.strokeDashoffset = 0; count($('ring-n'), 100, 1600, '%'); });
  onView($('stats'), () => requestAnimationFrame(() => {
    document.querySelectorAll('#stats [data-n]').forEach((s) => { if (/^\d+$/.test(s.dataset.n)) count(s, +s.dataset.n, 1200); });
    document.querySelectorAll('#stats .line i').forEach((i) => { i.style.width = i.dataset.w + '%'; });
  }));
  function count(el, to, ms, suf = '') {
    if (reduce) { el.textContent = to + suf; return; }
    const t0 = performance.now();
    (function s(now) { const k = Math.min(1, (now - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(s); })(t0);
  }
  setInterval(() => { const l = $('langdemo'); if (l) l.classList.toggle('uz'); }, 2200);

  // ---------- Лаймовая вспышка ----------
  const wipe = $('wipe'), panel = $('wipe-panel'), hero = $('top');
  function onScroll() {
    const r = wipe.getBoundingClientRect(), vh = innerHeight;
    const p = Math.max(0, Math.min(1, -r.top / (r.height - vh)));
    const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const mob = innerWidth < 700;
    panel.style.width = ((mob ? 88 : 62) + (100 - (mob ? 88 : 62)) * e) + 'vw';
    panel.style.height = ((mob ? 26 : 32) + (100 - (mob ? 26 : 32)) * e) + 'vh';
    panel.style.borderRadius = (22 * (1 - e)) + 'px';
    panel.firstElementChild.style.transform = `scale(${1 + e * 0.5})`;
    const hb = hero.getBoundingClientRect().bottom;
    heroK = Math.max(0, Math.min(1, hb / vh));
    dim = Math.max(0.35, Math.min(1, hb / vh + 0.2)) * (1 - e * 0.9);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ---------- Форма в призыве: открывает квиз ----------
  $('cta-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = e.target.contact.value.trim();
    try { if (v) sessionStorage.setItem('lx-contact', v); } catch (_) {}
    document.querySelector('.head-cta').click();
  });

  LX.onLang(render);
  render();
  loop();
})();

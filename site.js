// Главная в светлом стиле: устройства на первом экране, интеграции, бонусы,
// заявка летит в таблицу, «О нас», цифры, этапы и плавная прокрутка.
// Блоки НЕ привязаны к колесу мыши: они просто мягко появляются, когда доходят до экрана.
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (id) => document.getElementById(id);
  const esc = LX.esc, d = () => LX.t();
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const out3 = (k) => 1 - Math.pow(1 - k, 3);
  const io3 = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const sm = (src) => String(src || '').replace(/\.webp$/, '-sm.webp'); // уменьшенная копия для телефонов
  const LOGO = LX.LOGO;

  // ---------- Первый экран: последний проект на MacBook и iPhone ----------
  function buildHero() {
    const w = (window.WORKS || [])[0], el = $('devices');
    if (!w) { el.hidden = true; return; }
    const x = w[LX.lang()];
    const img = (src, cls) => (src ? `<img src="${esc(src)}" alt="" ${cls}>` : '<span class="ph"></span>');
    el.href = 'case.html?id=' + encodeURIComponent(w.id);
    el.setAttribute('aria-label', x.name + ' — ' + x.niche);
    el.innerHTML = `<div class="mac"><div class="scr">${img(w.shot || w.cover, 'fetchpriority="high"')}</div><div class="base"></div></div>
      <div class="iph">${img(sm((w.phones || [])[0]), '')}</div>
      <div class="dtag"><i>✓</i><div><b>${esc(x.name)}</b>${esc(x.niche)}</div></div>`;
  }

  // ---------- Что получит бизнес ----------
  const GAIN_ICON = ['<path d="M3 12h4l3 8 4-16 3 8h4"/>', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>', '<path d="M4 19V9m6 10V5m6 14v-7m4 7H2"/>'];

  // ---------- Интеграции ----------
  const CONN = ['telegram', 'instagram', 'whatsapp', 'google-sheets', 'google', 'yandex', '2gis', 'click', 'payme', 'uzum', 'amocrm', 'bitrix24', '1c', 'moysklad', 'iiko', 'sms'];
  function buildMarquee() {
    const set = `<div class="mset">${d().marquee.map((m) => `<span>${esc(m)}${LX.TRI}</span>`).join('')}</div>`;
    const tr = $('track'); tr.innerHTML = set;
    const one = tr.firstElementChild.offsetWidth || 1;
    const n = Math.max(1, Math.ceil($('marquee').offsetWidth / one)); // одна половина ленты должна быть шире экрана
    tr.innerHTML = set.repeat(n * 2); // две одинаковые половины — бесшовный круг (CSS сдвигает на -50%)
  }

  // ---------- Бонусы ----------
  const ICON = ['<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>', '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M11 9v12"/>', '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>', '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>', '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2M20 14v6h-6"/>', '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', '<path d="M4 20h16M7 16v-5M12 16V6M17 16v-8"/>'];

  // ---------- Заявка летит в таблицу (крутится сама, пока блок на экране) ----------
  const lf = $('lf');
  let lfI = 0, lfSeen = false, lfRun = 0;
  const today = () => { const n = new Date(); return String(n.getDate()).padStart(2, '0') + '.' + String(n.getMonth() + 1).padStart(2, '0'); };
  const lfRow = (x, fresh) => `<div class="lf-row${fresh ? ' new' : ''}"><span>${today()}</span><span>${esc(x[1])}</span><span>${esc(x[2])}</span><span>${esc(x[3])}</span><span><em${fresh ? '' : ' class="w"'}>${esc(fresh ? d().sh_new : d().sh_work)}</em></span></div>`;
  function lfCard(x) {
    const t = d();
    lf.querySelector('.lf-msg').innerHTML = `<p class="tg-title">${esc(t.v_tg_msg)} · ${esc(x[0])}</p><dl><dt>${esc(t.v_tg_lwho)}</dt><dd>${esc(x[1])}, ${esc(x[2])}</dd><dt>${esc(t.v_tg_lwhat)}</dt><dd>${esc(x[3])}</dd></dl>`;
  }
  function buildLf() {
    const t = d(), L = t.sh_leads, n = L.length, at = (i) => L[((i % n) + n) % n];
    lf.innerHTML = `<div class="lf-card glass tg-msg"><div class="tg-top"><span class="tg-ava">${LOGO}</span><b>${esc(t.v_tg_from)}</b><small class="mono">${esc(t.v_tg_now)}</small></div><div class="lf-msg"></div></div>
      <svg class="lf-line" viewBox="0 0 300 90" preserveAspectRatio="none"><path d="M70 0 C70 60 230 30 230 90"/><path class="hot" d="M70 0 C70 60 230 30 230 90" pathLength="100"/></svg><i class="lf-dot"></i>
      <div class="lf-sheet glass"><p><img src="logos/google-sheets.svg" alt="" width="16" height="16">${esc(t.sh_title)}</p>
      <div class="lf-row lf-h">${t.sh_cols.map((c) => `<span>${esc(c)}</span>`).join('')}</div><div class="lf-rows">${[1, 2, 3].map((k) => lfRow(at(lfI - k), false)).join('')}</div></div>`;
    lfCard(at(lfI));
    if (reduce) lf.querySelector('.lf-rows').insertAdjacentHTML('afterbegin', lfRow(at(0), true));
    lfLoop(++lfRun);
  }
  async function lfLoop(run) {
    if (reduce) return;
    const ok = () => run === lfRun;
    for (;;) {
      while (ok() && (!lfSeen || document.hidden)) await wait(400);
      if (!ok()) return;
      const L = d().sh_leads, x = L[lfI % L.length];
      const card = lf.querySelector('.lf-card');
      lfCard(x); card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop');
      await wait(900); if (!ok()) return;
      const svg = lf.querySelector('.lf-line'), path = svg.querySelector('path'), dot = lf.querySelector('.lf-dot');
      const len = path.getTotalLength(); lf.classList.add('fly');
      await new Promise((res) => {
        const t0 = performance.now(), stop = setTimeout(res, 1600);
        (function step(now) {
          if (!ok()) return res();
          const k = clamp((now - t0) / 900), pt = path.getPointAtLength(len * io3(k));
          const sr = svg.getBoundingClientRect(), br = lf.getBoundingClientRect();
          dot.style.transform = `translate(${sr.left - br.left + pt.x / 300 * sr.width}px,${sr.top - br.top + pt.y / 90 * sr.height}px)`;
          svg.style.setProperty('--k', io3(k) * 100);
          if (k < 1) requestAnimationFrame(step); else { clearTimeout(stop); res(); }
        })(t0);
      });
      if (!ok()) return;
      lf.classList.remove('fly');
      const rows = lf.querySelector('.lf-rows');
      rows.insertAdjacentHTML('afterbegin', lfRow(x, true));
      while (rows.children.length > 4) rows.lastElementChild.remove();
      lfI++;
      await wait(2600); if (!ok()) return;
      const em = rows.querySelector('.new em'); if (em) { em.textContent = d().sh_work; em.className = 'w'; em.closest('.lf-row').classList.remove('new'); }
    }
  }
  new IntersectionObserver((es) => { lfSeen = es[es.length - 1].isIntersecting; }, { threshold: 0.3 }).observe(lf);

  // ---------- Анимации, когда блок появился на экране ----------
  const seen = new Set();
  function onView(el, fn) {
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { io.disconnect(); seen.add(fn); fn(); }
    }), { threshold: 0.3 });
    io.observe(el);
  }
  const grow = (sel) => setTimeout(() => document.querySelectorAll(sel).forEach((i) => { i.style.width = i.dataset.w + '%'; }), 30);
  function count(el, text, ms) { // цифры от нуля вверх; «24/7» — обе части сразу
    if (reduce) { el.textContent = text; return; }
    const t0 = performance.now();
    (function s(now) {
      const k = out3(clamp((now - t0) / ms));
      el.textContent = text.replace(/\d+/g, (n) => Math.round(+n * k));
      if (k < 1) requestAnimationFrame(s);
    })(t0);
    setTimeout(() => { el.textContent = text; }, ms + 300);
  }
  onView($('speed'), () => grow('#speed i'));
  onView($('stats'), () => {
    grow('#stats .line i');
    document.querySelectorAll('#stats [data-n]').forEach((s) => count(s, s.dataset.n, 1400));
  });
  onView($('steps-grid'), () => $('steps-grid').classList.add('go'));
  if (!reduce) {
    let tick = 0;
    setInterval(() => { tick++; $('langdemo').dataset.i = tick % 3; $('dev').dataset.i = tick % 3; }, 2200);
  }

  // ---------- Тексты, которые зависят от языка ----------
  function render() {
    const t = d();
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t[el.dataset.i18nPh] || ''; });
    buildHero();
    $('trust').innerHTML = t.trust.map(([n, a, p]) => `<div><b>${esc(n)}${a ? `<em>${esc(a)}</em>` : ''}</b>${esc(p)}</div>`).join('');
    $('gains').innerHTML = t.gains.map(([h, p], i) => `<div class="gain reveal"><svg viewBox="0 0 24 24" aria-hidden="true">${GAIN_ICON[i % GAIN_ICON.length]}</svg><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('');
    $('conn').innerHTML = CONN.map((f, i) => `<span><b><i style="--m:url(logos/${f}.svg)"></i></b>${esc(t.conn[i])}</span>`).join('');
    buildMarquee();
    $('bn-grid').innerHTML = t.bn.map(([h, p], i) => `<div class="bn-c reveal"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[i % ICON.length]}</svg><b>${esc(h)}</b><small>${esc(p)}</small></div>`).join('');
    buildLf();
    $('ab-cards').innerHTML = t.ab.map(([h, p]) => `<div class="ab-c reveal"><b>${esc(h)}</b>${esc(p)}</div>`).join('');
    $('speed').innerHTML = t.v_speed.map((s, i) => `<div><span>${esc(s)}</span><span class="tr"><i data-w="${[96, 100, 98][i]}"></i></span><b>${[96, 100, 98][i]}</b></div>`).join('');
    $('stats').innerHTML = t.v_stats.map(([n, u, p], i) => `<div class="reveal"><b><span data-n="${esc(n)}">${esc(n)}</span><small>${esc(u)}</small></b><p>${esc(p)}</p><div class="line"><i data-w="${[45, 60, 100, 80, 70][i]}"></i></div></div>`).join('');
    seen.forEach((fn) => fn());
    LX.reveal();
  }

  // ---------- Форма в призыве: открывает квиз ----------
  $('cta-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = e.target.contact.value.trim();
    try { if (v) sessionStorage.setItem('lx-contact', v); } catch (_) {}
    LX.openQuiz();
  });

  LX.onLang(render);
  render();
  let lw = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== lw) { lw = innerWidth; buildMarquee(); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildMarquee);
})();

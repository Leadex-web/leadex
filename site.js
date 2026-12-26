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

  // ---------- Первый экран: живая воронка. Клики из Instagram, Google, Telegram → сайт → новая заявка в Telegram, таблицу, CRM ----------
  // Координаты в единицах viewBox 500×560; HTML-плашки стоят в процентах от тех же размеров.
  function buildHero() {
    const f = d().fn, el = $('fnl'), P = (x, y) => `left:${x / 5}%;top:${y / 5.6}%`;
    const SRC = ['instagram', 'google', 'telegram'], X = [86, 250, 414];
    const paths = X.map((x) => `M${x} 66 C${x} 150 250 120 250 214`);
    const dots = reduce ? '' : paths.map((p, i) => [0, 1].map((k) => `<circle r="6" class="fd"><animateMotion dur="2.4s" begin="${(i * 0.8 + k * 1.2).toFixed(1)}s" repeatCount="indefinite" path="${p}" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .55 1"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="2.4s" begin="${(i * 0.8 + k * 1.2).toFixed(1)}s" repeatCount="indefinite"/></circle>`).join('')).join('')
      + `<circle r="7" class="fd fd-out"><animateMotion dur="2.4s" begin="1.4s" repeatCount="indefinite" path="M250 408 L250 438" keyPoints="0;1;1" keyTimes="0;.35;1"/><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.1;.35;1" dur="2.4s" begin="1.4s" repeatCount="indefinite"/></circle>`;
    el.innerHTML = `<div class="fnl-in"><svg class="fnl-svg" viewBox="0 0 500 560">
        <path class="fnl-shape" d="M14 84 H486 L392 214 H108 Z"/>
        ${paths.map((p) => `<path class="fnl-path" d="${p}"/>`).join('')}<path class="fnl-path" d="M250 408 L250 438"/>${dots}</svg>
      ${f.src.map((n, i) => `<span class="fs" style="${P(X[i], 42)}"><i style="--m:url(logos/${SRC[i]}.svg)"></i>${esc(n)}</span>`).join('')}
      <div class="fnl-site" style="${P(108, 214)}"><div class="fnl-bar"><i></i><i></i><i></i><span>${esc(f.url)}</span></div>
        <div class="fnl-pg"><i class="g1"></i><i class="g2"></i><i class="g3"></i><span class="fnl-btn">${esc(f.btn)}<i class="fnl-cur"><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.5L10 19z"/></svg></i></span>
        <span class="fnl-cards"><i></i><i></i><i></i></span></div></div>
      <div class="fnl-lead" style="${P(50, 438)}"><span class="fnl-ava"><i style="--m:url(logos/telegram.svg)"></i></span><span><b>${esc(f.lead)}</b><small>${esc(f.who)}</small></span><em>${CHK}</em></div>
      <div class="fnl-out" style="${P(250, 530)}">${f.out.map((o, i) => `<span style="--i:${i}">${CHK}${esc(o)}</span>`).join('')}</div></div>`;
  }
  const CHK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';

  // ---------- Что получит бизнес ----------
  const GAIN_ICON = ['<path d="M3 12h4l3 8 4-16 3 8h4"/>', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>', '<path d="M4 19V9m6 10V5m6 14v-7m4 7H2"/>'];

  // ---------- Интеграции ----------
  const CONN = ['telegram', 'instagram', 'whatsapp', 'google-sheets', 'google', 'yandex', '2gis', 'click', 'payme', 'uzum', 'amocrm', 'bitrix24', '1c', 'moysklad', 'sms'];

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
    lf.innerHTML = `<div class="lf-card glass tg-msg"><div class="tg-top"><span class="tg-ava">${LOGO}</span><b>${esc(t.v_tg_from)}</b><small class="lf-ex">${esc(t.lf_ex)}</small></div><div class="lf-msg"></div></div>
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

  // ---------- Какие сайты мы делаем: вкладки + живой пример каждого типа ----------
  // Пример нарисован блоками (координаты в процентах ширины экрана, см. .dm в site.css).
  // Анимация идёт по кругу, только пока блок на экране; полоска на вкладке — таймер, по ней переключаемся на следующий тип.
  const B = (cls, x, y, w, h, html = '') => `<i class="b ${cls}" style="--x:${x};--y:${y};--w:${w};--h:${h}">${html}</i>`;
  const CUR = '<i class="cur" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.5L10 19z"/></svg></i>';
  const TGI = '<svg viewBox="0 0 24 24"><path d="M21 4L3 11l5 2 2 6 3-4 5 4z"/></svg>';
  // Свои рисованные примеры (решение Наиля, круг 2): лендинг, каталог, магазин в окне браузера чуть боком; бот — один iPhone
  const WIN = (url, body) => `<div class="mkw"><div class="mkw-bar"><i></i><i></i><i></i><span>${esc(url)}</span></div><div class="mkw-pg">${body}</div></div>`;
  const NAV = '<div class="mk-nav"><b></b><i></i><i></i><i></i></div>';
  function demos() {
    const m = d().dm, k = d().mk;
    const dm1 = WIN(m.url[0], `${NAV}<div class="mk-hero"><div><small>${esc(k.land[0])}</small><h4>${esc(k.land[1])}</h4><i class="ln"></i><i class="ln s"></i><span class="mk-btn">${esc(k.land[2])}</span></div><span class="mk-img"><i></i></span></div>
      <div class="mk-row">${[0, 1, 2].map((i) => `<span class="mk-c" style="--i:${i}"><i class="ic"></i><i class="ln"></i><i class="ln s"></i></span>`).join('')}</div>`);
    const dm2 = WIN(m.url[1], `${NAV}<h4 class="mk-t">${esc(k.cat[1])} · ${esc(k.cat[0])}</h4><div class="mk-chips">${k.cat.slice(2).map((c, i) => `<span${i === 0 ? ' class="on"' : ''}>${esc(c)}</span>`).join('')}</div>
      <div class="mk-grid">${[0, 1, 2, 3, 4, 5].map((i) => `<span class="mk-p" style="--i:${i}"><i class="ph"></i><i class="ln"></i><b>${[290, 450, 380, 520, 240, 610][i]} $</b></span>`).join('')}</div>`);
    const dm3 = WIN(m.url[2], `<div class="mk-nav"><b></b><i></i><i></i><span class="mk-cart"><svg viewBox="0 0 24 24"><path d="M4 5h2l2 11h10l2-8H7"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg><em>3</em></span></div>
      <div class="mk-shop"><div class="mk-grid g3">${[0, 1, 2].map((i) => `<span class="mk-p" style="--i:${i}"><i class="ph"></i><i class="ln"></i><span class="mk-add">${esc(k.shop[1])}</span></span>`).join('')}</div>
      <div class="mk-pay"><i class="ln"></i><i class="ln s"></i><b>1 140 $</b><span class="mk-btn">${esc(k.shop[2])}</span><span class="mk-logos"><img src="logos/click.svg" alt=""><img src="logos/payme.svg" alt=""><img src="logos/uzum.svg" alt=""></span></div></div>`);
    const dm4 = `<div class="iph18"><i class="iph-btn a"></i><i class="iph-btn b"></i><i class="iph-btn c"></i><i class="iph-btn d"></i><i class="iph-btn e"></i><div class="iph-scr"><i class="iph-isl"></i><span class="iph-sb"><span data-clock>${LX_CLOCK()}</span><svg viewBox="0 0 66 12"><path d="M1 9h2.4v2H1zM5 7h2.4v4H5zM9 4.5h2.4V11H9zM13 2h2.4v9H13z"/><path d="M28.5 3.2a9 9 0 0 1 11 0l-1.3 1.5a7 7 0 0 0-8.4 0zM31 6a5 5 0 0 1 6 0l-1.3 1.5a3 3 0 0 0-3.4 0zM34 11l-1.6-1.9a2.4 2.4 0 0 1 3.2 0z"/><rect x="45.5" y="1.5" width="17" height="9" rx="2.6" fill="none" stroke="currentColor" opacity=".4"/><rect x="47" y="3" width="12" height="6" rx="1.4"/><path d="M63.6 4.6v2.8a1.5 1.5 0 0 0 0-2.8z" opacity=".4"/></svg></span>
      <div class="ch-hd"><span class="ch-ava">L</span><span><b>${esc(m.bot)}</b><small>bot</small></span></div>
      <div class="ch"><p class="bb" style="--i:0">${esc(m.bot1)}</p><p class="kb" style="--i:1"><span>${esc(m.cat)}</span><span class="on">${esc(m.bot2)}</span></p><p class="ub" style="--i:2">${esc(m.bot2)}</p>
      <p class="bb" style="--i:3">${esc(m.bot3)}</p><p class="kb" style="--i:4"><span>10:00</span><span>12:30</span><span class="on">15:00</span></p><p class="ub" style="--i:5">15:00</p><p class="bb ok" style="--i:6">✓ ${esc(m.bot4)}</p></div>
      <div class="ch-in"><i></i></div><i class="iph-home"></i></div></div>`;
    return [dm1, dm2, dm3, dm4].map((h, i) => `<div class="mk mk${i + 1}">${h}</div>`).join('');
  }
  // Часы в строке статуса демо-iPhone: время посетителя в его часовом поясе, без AM/PM, обновляются каждую минуту
  const H12 = new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions().hourCycle?.startsWith('h1');
  function LX_CLOCK() { const n = new Date(), h = n.getHours(); return `${H12 ? h % 12 || 12 : h}:${String(n.getMinutes()).padStart(2, '0')}`; }
  (function tick() {
    document.querySelectorAll('[data-clock]').forEach((e) => { e.textContent = LX_CLOCK(); });
    const n = new Date(); setTimeout(tick, 60000 - n.getSeconds() * 1000 - n.getMilliseconds() + 50);
  })();
  let tyK = 0, tyAuto = true;
  function buildTypes() {
    const t = d();
    $('ty').innerHTML = `<div class="ty-side"><div class="ty-tabs" role="tablist">${t.types.map(([h, m], i) => `<button type="button" role="tab" data-ty="${i}" aria-selected="false"><b>${esc(h)}</b><small>${esc(m)}</small><u><i></i></u></button>`).join('')}</div>
      <div class="ty-info" role="tabpanel" aria-live="polite"></div></div>
      <div class="mks" aria-hidden="true"><div class="mks-in" id="ty-scr">${demos()}</div></div>`;
    showType(tyK);
  }
  function showType(i) {
    const t = d(), x = t.types[i], scr = $('ty-scr');
    tyK = i;
    $('ty').querySelectorAll('[data-ty]').forEach((b) => b.setAttribute('aria-selected', 'false'));
    scr.dataset.k = ''; void scr.offsetWidth; // перезапуск анимаций
    scr.dataset.k = i;
    $('ty').querySelector(`[data-ty="${i}"]`).setAttribute('aria-selected', 'true');
    const tb = $('ty').querySelector(`[data-ty="${i}"]`), row = tb.parentNode; // на телефоне вкладки в ленте — подвинуть активную в видимую часть
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: tb.offsetLeft - row.offsetLeft - 18, behavior: 'smooth' });
    $('ty').querySelector('.ty-info').innerHTML = `<p>${esc(x[2])}</p><ul>${x[3].map((li) => `<li>${LX.CHECK}<span>${esc(li)}</span></li>`).join('')}</ul>
      <button type="button" class="btn btn-line" data-quiz data-qty="${i}">${esc(t.types_btn)} <span aria-hidden="true">→</span></button>`;
  }
  $('ty').addEventListener('click', (e) => { const b = e.target.closest('[data-ty]'); if (b) { tyAuto = false; showType(+b.dataset.ty); } });
  $('ty').addEventListener('animationend', (e) => { if (e.animationName === 'ty-prog') showType(tyAuto ? (tyK + 1) % d().types.length : tyK); });
  new IntersectionObserver((es) => { $('ty').classList.toggle('vis', es[es.length - 1].isIntersecting); }, { threshold: 0.25 }).observe($('ty'));

  // ---------- Отрасли: плитки; где есть наша работа — ссылка на неё ----------
  const IND_ICON = ['<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>', '<path d="M7 3C4.5 3 3 5 3 7.5c0 3 1.5 4.5 2 7 .5 2.5 1 6.5 3 6.5s2-4 4-4 2 4 4 4 2.5-4 3-6.5 2-4 2-7C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z"/>', '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>', '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>', '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>', '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3"/>', '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>', '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.5-.7-.7-2.5z"/>', '<path d="M3 11l9-7 9 7v10H3z"/><path d="M9 21v-6h6v6"/>', '<path d="M4 21V3h10v18M14 9h6v12h-6M7 7h1M10 7h1M7 11h1M10 11h1M7 15h1M10 15h1M2 21h20"/>', '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', '<path d="M3 21V10l6 4V10l6 4V6h6v15z"/>'];
  const IND_CASE = { 0: 'lesya-haircolor', 4: 'psshop', 10: 'aroma-team' }; // номер плитки → работа из works.js
  function buildInd() {
    const t = d(), urls = Object.fromEntries((window.WORKS || []).filter((w) => w.url).map((w) => [w.id, w.url]));
    $('ind').innerHTML = t.ind.map((name, i) => {
      const id = IND_CASE[i], inner = `<svg viewBox="0 0 24 24" aria-hidden="true">${IND_ICON[i]}</svg><b>${esc(name)}</b>`;
      return id && urls[id] ? `<a class="it reveal case" href="${esc(urls[id])}" target="_blank" rel="noopener">${inner}<em>${esc(t.ind_case)} ↗</em></a>` : `<div class="it reveal">${inner}</div>`;
    }).join('');
  }

  // ---------- Этапы: стрелки листают ленту на одну карточку ----------
  const stgL = $('steps-grid');
  const stgArr = () => document.querySelectorAll('[data-stg]').forEach((b) => {
    b.disabled = +b.dataset.stg < 0 ? stgL.scrollLeft < 8 : stgL.scrollLeft > stgL.scrollWidth - stgL.clientWidth - 8;
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-stg]'); if (!b) return;
    const c = stgL.firstElementChild; if (!c) return;
    stgL.scrollBy({ left: +b.dataset.stg * (c.offsetWidth + 16), behavior: reduce ? 'auto' : 'smooth' });
  });
  const stgDots = () => { const c = stgL.firstElementChild, n = stgL.children.length; if (!c) return;
    const k = Math.round(stgL.scrollLeft / (c.offsetWidth + 16));
    $('stg-dots').innerHTML = Array.from({ length: n }, (_, i) => `<i${i === Math.min(k, n - 1) ? ' class="on"' : ''}></i>`).join(''); };
  stgL.addEventListener('scroll', () => { stgArr(); stgDots(); }, { passive: true });
  // Колесо и тачпад: вбок листаем ленту сами, вверх-вниз — всегда страница (раньше блок держал прокрутку на MacBook)
  stgL.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault(); e.stopPropagation(); stgL.scrollLeft += e.deltaX;
  }, { passive: false });
  addEventListener('resize', stgArr);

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
  // ---------- Тексты, которые зависят от языка ----------
  function render() {
    const t = d();
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t[el.dataset.i18nPh] || ''; });
    buildHero();
    $('trust').innerHTML = t.trust.map(([n, a, p]) => `<div><b>${esc(n)}${a ? `<em>${esc(a)}</em>` : ''}</b>${esc(p)}</div>`).join('');
    $('gains').innerHTML = t.gains.map(([h, p], i) => `<div class="gain reveal"><svg viewBox="0 0 24 24" aria-hidden="true">${GAIN_ICON[i % GAIN_ICON.length]}</svg><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('');
    $('conn').innerHTML = CONN.map((f, i) => `<span><b><i style="--m:url(logos/${f}.svg)"></i></b>${esc(t.conn[i])}</span>`).join('');
    $('bn-grid').innerHTML = t.bn.map(([h, p], i) => `<div class="bn-c reveal"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[i % ICON.length]}</svg><b>${esc(h)}</b><small>${esc(p)}</small></div>`).join('');
    buildLf();
    buildTypes();
    buildInd();
    seen.forEach((fn) => fn());
    document.querySelectorAll('[data-stg]').forEach((b) => b.setAttribute('aria-label', +b.dataset.stg < 0 ? t.steps_prev : t.steps_next));
    stgArr(); stgDots();
    buildForm();
    LX.reveal();
  }

  // ---------- Форма «Оставить заявку»: заявка сразу уходит в Telegram ----------
  const fm = $('lead-form');
  const FM = { need: 0, biz: '', name: '', phone: '', ok: true, state: 'ask', err: '', bad: {} }; // bad — какие поля не заполнены
  function buildForm() {
    const t = d();
    if (FM.state === 'done') {
      fm.innerHTML = `<div class="fm-done" role="status"><b aria-hidden="true">✓</b><h2 tabindex="-1">${esc(t.fm_done)}</h2><p>${esc(t.fm_done_p)}</p><button type="button" class="btn btn-line" data-fm-again>${esc(t.fm_again)}</button></div>`;
      return;
    }
    const busy = FM.state === 'sending';
    fm.innerHTML = `<div class="fm-two">
        <label class="fm-f"><span>${esc(t.fm_name)}<i>*</i></span><input name="name" type="text" maxlength="60" autocomplete="name" placeholder="${esc(t.fm_name_ph)}" value="${esc(FM.name)}" required${FM.bad.name ? ' aria-invalid="true" aria-describedby="fm-e-name"' : ''}>${FM.bad.name ? `<small class="fm-e" id="fm-e-name">${esc(t.fm_e_name)}</small>` : ''}</label>
        <label class="fm-f"><span>${esc(t.fm_phone)}<i>*</i></span><input name="phone" type="tel" maxlength="24" autocomplete="tel" inputmode="tel" placeholder="${esc(t.fm_phone_ph)}" value="${esc(FM.phone)}" required${FM.bad.phone ? ' aria-invalid="true" aria-describedby="fm-e-phone"' : ''}>${FM.bad.phone ? `<small class="fm-e" id="fm-e-phone">${esc(t.fm_e_phone)}</small>` : ''}</label>
      </div>
      <fieldset class="fm-f fm-chips"><legend>${esc(t.fm_need)}</legend><div>${t.fm_opts.map((o, i) => `<label><input type="radio" name="need" value="${i}"${i === FM.need ? ' checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div></fieldset>
      <label class="fm-f"><span>${esc(t.fm_biz)}</span><input name="biz" type="text" maxlength="150" placeholder="${esc(t.fm_biz_ph)}" value="${esc(FM.biz)}"></label>
      <input name="website" type="text" tabindex="-1" autocomplete="off" class="fm-trap" aria-hidden="true">
      <label class="fm-ok"><input name="ok" type="checkbox"${FM.ok ? ' checked' : ''}><span>${esc(t.fm_ok)}</span></label>
      ${FM.err ? `<p class="fm-err" role="alert">${esc(FM.err)}</p>` : ''}
      <button type="submit" class="btn btn-acc fm-btn"${busy ? ' disabled' : ''}>${esc(busy ? t.q_sending : t.fm_btn)}</button>
      <small class="fm-note">*${esc(t.fm_note)}</small>`;
  }
  fm.addEventListener('input', (e) => {
    const n = e.target.name;
    if (e.target.getAttribute('aria-invalid')) { e.target.removeAttribute('aria-invalid'); const m = e.target.parentNode.querySelector('.fm-e'); if (m) m.remove(); delete FM.bad[n]; }
    if (n === 'phone') { // вставили номер целиком поверх подставленного +998 — убираем повтор
      const v = e.target.value.replace(/^\+998\s*\+?\s*998/, '+998');
      if (v !== e.target.value) e.target.value = v;
    }
    if (n === 'need') FM.need = +e.target.value; else if (n === 'ok') FM.ok = e.target.checked; else if (n in FM) FM[n] = e.target.value;
  });
  fm.addEventListener('change', (e) => { if (e.target.name === 'need') FM.need = +e.target.value; if (e.target.name === 'ok') FM.ok = e.target.checked; });
  fm.addEventListener('focusin', (e) => { if (e.target.name === 'phone' && !e.target.value) { e.target.value = FM.phone = '+998 '; } });
  fm.addEventListener('click', (e) => { if (e.target.closest('[data-fm-again]')) { FM.state = 'ask'; buildForm(); } });
  fm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (FM.state === 'sending') return;
    const t = d(), fail = (msg, field, bad = {}) => { FM.err = msg; FM.bad = bad; buildForm(); const f = field && fm.querySelector(`[name="${field}"]`); if (f) f.focus(); };
    if (fm.website.value) { FM.state = 'done'; return buildForm(); } // бот-ловушка
    const name = FM.name.trim(), phone = FM.phone.trim();
    const bad = { name: !name, phone: phone.replace(/\D/g, '').length < 9 };
    if (bad.name || bad.phone) return fail('', bad.name ? 'name' : 'phone', bad);
    if (!FM.ok) return fail(t.fm_need_ok, 'ok');
    if (LX.sentRecently()) return fail(t.q_wait);
    FM.state = 'sending'; FM.err = ''; FM.bad = {}; buildForm();
    try {
      await LX.sendLead({
        need: window.I18N.ru.fm_opts[FM.need], business: FM.biz.trim().slice(0, 150), when: 'Форма «Оставить заявку»', pack: '',
        name: name.slice(0, 100), contact: phone.slice(0, 100), lang: LX.lang(), page: location.pathname + location.search, website: ''
      });
      FM.state = 'done'; FM.biz = FM.name = FM.phone = ''; buildForm();
      fm.querySelector('h2').focus();
    } catch (_) { FM.state = 'ask'; fail(t.q_fail); }
  });

  LX.onLang(render);
  render();
})();

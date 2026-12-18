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

  // ---------- Какие сайты мы делаем: вкладки + живой пример каждого типа ----------
  // Пример нарисован блоками (координаты в процентах ширины экрана, см. .dm в site.css).
  // Анимация идёт по кругу, только пока блок на экране; полоска на вкладке — таймер, по ней переключаемся на следующий тип.
  const B = (cls, x, y, w, h, html = '') => `<i class="b ${cls}" style="--x:${x};--y:${y};--w:${w};--h:${h}">${html}</i>`;
  const CUR = '<i class="cur" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.5L10 19z"/></svg></i>';
  const TGI = '<svg viewBox="0 0 24 24"><path d="M21 4L3 11l5 2 2 6 3-4 5 4z"/></svg>';
  function demos() {
    const m = d().dm;
    const cards1 = [5, 36, 67].map((x) => B('card', x, 57, 28, 16) + B('ci', x + 3, 60, 5, 5) + B('g', x + 3, 67, 20, 1.3) + B('g', x + 3, 70, 14, 1.3)).join('');
    const dm1 = `<div class="dm dm1"><div class="pg">${B('k', 5, 2.6, 10, 2)}${[58, 69, 80].map((x) => B('g', x, 3, 8, 1.2)).join('')}
      ${B('k2', 5, 13, 40, 3.6)}${B('k2', 5, 18.4, 30, 3.6)}${B('g', 5, 25, 36, 1.3)}${B('g', 5, 27.6, 28, 1.3)}${B('btn', 5, 32, 18, 5, esc(m.order))}
      ${B('ph', 52, 10, 43, 34)}${B('k2', 5, 51, 26, 2.6)}${cards1}
      ${B('fm', 5, 78, 90, 30)}${B('k2', 10, 83, 34, 3)}${B('g', 10, 88, 26, 1.3)}${B('in', 10, 93, 26, 5)}${B('in', 38, 93, 26, 5)}${B('btn fb', 66, 93, 24, 5, esc(m.order))}</div>
      <i class="toast">${TGI}<span>${esc(m.sent)}</span></i>${CUR}</div>`;
    const cards2 = [[5, 23], [36, 23], [67, 23], [5, 42], [36, 42], [67, 42]].map(([x, y], i) => `<i class="b cd cd${i}" style="--x:${x};--y:${y};--w:28;--h:17.5">${B('ph p' + i, 1.2, 1.2, 9, 15.1)}${B('k2', 12, 2, 14, 1.5)}${B('g', 12, 5, 10, 1.2)}${B('k', 12, 9, 8, 1.6)}${B('btn sm' + (i ? '' : ' fb'), 15.5, 12.5, 11, 3.6, esc(m.buy))}</i>`).join('');
    const dm2 = `<div class="dm dm2">${B('k', 5, 2.6, 10, 2)}${[58, 69, 80].map((x) => B('g', x, 3, 8, 1.2)).join('')}${B('k2', 5, 10, 30, 3.2)}
      ${B('fl c1', 5, 16, 9, 4.4, esc(m.all))}${B('fl c2', 15.5, 16, 13, 4.4, esc(m.f1))}${B('fl', 30, 16, 11, 4.4, esc(m.f2))}${cards2}
      <i class="toast">${TGI}<span>${esc(m.sent)}</span></i>${CUR}</div>`;
    const bag = '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
    const dm3 = `<div class="dm dm3">${B('k', 5, 2.6, 12, 2)}${B('in', 35, 2, 30, 3.4)}${B('cart', 88, 1.6, 4, 4, bag)}${B('bd', 91, .8, 2.6, 2.6, '1')}
      ${B('g', 5, 9, 22, 1.2)}${B('ph', 5, 13, 40, 46)}${B('k2', 50, 14, 38, 3.4)}${B('k2', 50, 19, 26, 3.4)}${B('g', 50, 25, 16, 1.3)}
      ${B('pr', 50, 29, 40, 4, `299 000 <small>${esc(m.sum)}</small>`)}${B('g', 50, 35, 40, 1.3)}${B('g', 50, 37.6, 34, 1.3)}${B('btn fb', 50, 42, 24, 5.4, esc(m.cart))}
      <i class="b dr" style="--x:58;--y:0;--w:42;--h:62.5">${B('k2', 4, 4, 20, 2.6)}${B('ph', 4, 10, 8, 8)}${B('k2', 14, 11, 20, 1.4)}${B('g', 14, 14.5, 12, 1.3)}${B('ln', 4, 22, 34, .2)}
        ${B('tx', 4, 25, 16, 2.4, esc(m.total))}${B('tx r', 20, 25, 18, 2.4, '299 000')}${B('tx mu', 4, 31, 20, 2, esc(m.pay))}
        ${B('py click', 4, 35, 34, 5, 'Click')}${B('py payme', 4, 41.5, 34, 5, 'Payme')}${B('py uzum', 4, 48, 34, 5, 'Uzum')}
        <i class="b paid" style="--x:0;--y:0;--w:42;--h:62.5"><b>✓</b><span>${esc(m.paid)}</span></i></i>${CUR}</div>`;
    const dm4 = `<div class="dm dm4">${B('phn', 33, 1.5, 34, 59.5)}${B('chat', 34, 2.5, 32, 57.5)}${B('hd', 34, 2.5, 32, 6.5)}${B('ava', 36, 3.8, 4, 4, 'L')}${B('tx', 41.5, 3.7, 20, 2.2, esc(m.bot))}${B('g', 41.5, 6.3, 10, 1)}
      ${B('bb a1', 36, 11, 25, 6, esc(m.bot1))}${B('kb a2', 36, 18, 13, 4, esc(m.cat))}${B('kb a2 fb', 50, 18, 13, 4, esc(m.bot2))}${B('ub a3', 49, 24.5, 15, 4.4, esc(m.bot2))}
      ${B('bb a4', 36, 30.5, 22, 4.4, esc(m.bot3))}${['10:00', '12:30', '15:00'].map((t, i) => B('kb a5' + (i === 2 ? ' fb2' : ''), 36 + i * 9.2, 36, 8.4, 4, t)).join('')}
      ${B('ub a6', 55, 42, 9, 4.4, '15:00')}${B('bb ok a7', 36, 48, 26, 5, '✓ ' + esc(m.bot4))}${B('foot', 34, 54.5, 32, 5)}${B('g', 36, 56.6, 16, 1.2)}${CUR}</div>`;
    return dm1 + dm2 + dm3 + dm4;
  }
  let tyK = 0, tyAuto = true;
  function buildTypes() {
    const t = d();
    $('ty').innerHTML = `<div class="ty-side"><div class="ty-tabs" role="tablist">${t.types.map(([h, m], i) => `<button type="button" role="tab" data-ty="${i}" aria-selected="false"><b>${esc(h)}</b><small>${esc(m)}</small><u><i></i></u></button>`).join('')}</div>
      <div class="ty-info" role="tabpanel" aria-live="polite"></div></div>
      <div class="bw" aria-hidden="true"><div class="bw-bar"><i></i><i></i><i></i><span class="bw-url"></span></div><div class="scr" id="ty-scr">${demos()}</div></div>`;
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
    $('ty').querySelector('.bw-url').textContent = t.dm.url[i];
    $('ty').querySelector('.ty-info').innerHTML = `<p>${esc(x[2])}</p><ul>${x[3].map((li) => `<li>${LX.CHECK}<span>${esc(li)}</span></li>`).join('')}</ul>
      <button type="button" class="btn btn-acc" data-quiz>${esc(t.types_btn)} <span aria-hidden="true">→</span></button>`;
  }
  $('ty').addEventListener('click', (e) => { const b = e.target.closest('[data-ty]'); if (b) { tyAuto = false; showType(+b.dataset.ty); } });
  $('ty').addEventListener('animationend', (e) => { if (e.animationName === 'ty-prog') showType(tyAuto ? (tyK + 1) % d().types.length : tyK); });
  new IntersectionObserver((es) => { $('ty').classList.toggle('vis', es[es.length - 1].isIntersecting); }, { threshold: 0.25 }).observe($('ty'));

  // ---------- Отрасли: плитки; где есть наша работа — ссылка на неё ----------
  const IND_ICON = ['<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>', '<path d="M7 3C4.5 3 3 5 3 7.5c0 3 1.5 4.5 2 7 .5 2.5 1 6.5 3 6.5s2-4 4-4 2 4 4 4 2.5-4 3-6.5 2-4 2-7C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z"/>', '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>', '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>', '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>', '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3"/>', '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>', '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.5-.7-.7-2.5z"/>', '<path d="M3 11l9-7 9 7v10H3z"/><path d="M9 21v-6h6v6"/>', '<path d="M4 21V3h10v18M14 9h6v12h-6M7 7h1M10 7h1M7 11h1M10 11h1M7 15h1M10 15h1M2 21h20"/>', '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', '<path d="M3 21V10l6 4V10l6 4V6h6v15z"/>'];
  const IND_CASE = { 0: 'lesya-haircolor', 4: 'psshop', 10: 'aroma-team' }; // номер плитки → работа из works.js
  function buildInd() {
    const t = d(), ids = new Set((window.WORKS || []).map((w) => w.id));
    $('ind').innerHTML = t.ind.map((name, i) => {
      const id = IND_CASE[i], inner = `<svg viewBox="0 0 24 24" aria-hidden="true">${IND_ICON[i]}</svg><b>${esc(name)}</b>`;
      return id && ids.has(id) ? `<a class="it reveal case" href="case.html?id=${encodeURIComponent(id)}">${inner}<em>${esc(t.ind_case)} ↗</em></a>` : `<div class="it reveal">${inner}</div>`;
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
  stgL.addEventListener('scroll', stgArr, { passive: true });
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
  onView($('speed'), () => grow('#speed i'));
  onView($('stats'), () => {
    grow('#stats .line i');
    document.querySelectorAll('#stats [data-n]').forEach((s) => count(s, s.dataset.n, 1400));
  });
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
    buildTypes();
    buildInd();
    $('ab-cards').innerHTML = t.ab.map(([h, p]) => `<div class="ab-c reveal"><b>${esc(h)}</b>${esc(p)}</div>`).join('');
    $('speed').innerHTML = t.v_speed.map((s, i) => `<div><span>${esc(s)}</span><span class="tr"><i data-w="${[96, 100, 98][i]}"></i></span><b>${[96, 100, 98][i]}</b></div>`).join('');
    $('stats').innerHTML = t.v_stats.map(([n, u, p], i) => `<div class="reveal"><b><span data-n="${esc(n)}">${esc(n)}</span><small>${esc(u)}</small></b><p>${esc(p)}</p><div class="line"><i data-w="${[45, 60, 100, 80, 70][i]}"></i></div></div>`).join('');
    seen.forEach((fn) => fn());
    document.querySelectorAll('[data-stg]').forEach((b) => b.setAttribute('aria-label', +b.dataset.stg < 0 ? t.steps_prev : t.steps_next));
    stgArr();
    buildForm();
    LX.reveal();
  }

  // ---------- Форма «Оставить заявку»: заявка сразу уходит в Telegram ----------
  const fm = $('lead-form');
  const FM = { need: 0, biz: '', name: '', phone: '', ok: true, state: 'ask', err: '' };
  function buildForm() {
    const t = d();
    if (FM.state === 'done') {
      fm.innerHTML = `<div class="fm-done" role="status"><b aria-hidden="true">✓</b><h2 tabindex="-1">${esc(t.fm_done)}</h2><p>${esc(t.fm_done_p)}</p><button type="button" class="btn btn-line" data-fm-again>${esc(t.fm_again)}</button></div>`;
      return;
    }
    const busy = FM.state === 'sending';
    fm.innerHTML = `<div class="fm-two">
        <label class="fm-f"><span>${esc(t.fm_name)}<i>*</i></span><input name="name" type="text" maxlength="60" autocomplete="name" placeholder="${esc(t.fm_name_ph)}" value="${esc(FM.name)}" required></label>
        <label class="fm-f"><span>${esc(t.fm_phone)}<i>*</i></span><input name="phone" type="tel" maxlength="24" autocomplete="tel" inputmode="tel" placeholder="${esc(t.fm_phone_ph)}" value="${esc(FM.phone)}" required></label>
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
    const t = d(), fail = (msg, field) => { FM.err = msg; buildForm(); const f = field && fm.querySelector(`[name="${field}"]`); if (f) f.focus(); };
    if (fm.website.value) { FM.state = 'done'; return buildForm(); } // бот-ловушка
    const name = FM.name.trim(), phone = FM.phone.trim();
    if (!name) return fail(t.fm_need_in, 'name');
    if (phone.replace(/\D/g, '').length < 9) return fail(t.fm_need_in, 'phone');
    if (!FM.ok) return fail(t.fm_need_ok, 'ok');
    if (LX.sentRecently()) return fail(t.q_wait);
    FM.state = 'sending'; FM.err = ''; buildForm();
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
  let lw = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== lw) { lw = innerWidth; buildMarquee(); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildMarquee);
})();

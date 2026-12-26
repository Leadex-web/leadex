// Конструктор сайта (builder.html): клиент выбирает тип, блоки, стиль и функции,
// справа видит живое превью и примерную цену, в конце оставляет заявку.
// Цены берутся из тарифов и блока «Интеграции и доп. услуги» (i18n.js + правки админки в content.js → window.LX_PRICE).
// Вся сборка хранится в адресе страницы (?t=…&b=…), поэтому в заявке менеджеру приходит ссылка,
// по которой открывается ровно то, что собрал клиент.
(() => {
  const { esc } = LX;
  const $ = (id) => document.getElementById(id);
  const d = () => window.I18N[LX.lang()];

  // По умолчанию сайт собирается по частям: цена типа + каждая функция отдельно (S.m = 0).
  // «Перейти на тариф» включает S.m = 1: функции из inc и pay входят в цену.
  // Тип сайта = база тарифа. inc — что уже входит в тариф (отдельно не платится), pay — сколько систем оплаты входит
  const PR = window.LX_PRICE || { plan: {}, x: {} };
  const pr = (k, def) => (PR.x[k] != null ? PR.x[k] : def);
  const TYPES = [
    { id: 'landing', plan: 'Silver', price: 399, days: 7, pay: 0, inc: ['maps', 'gmaps', 'insta'], blocks: ['hero', 'about', 'services', 'reviews', 'contacts'] },
    { id: 'company', plan: 'Gold', price: 749, days: 14, pay: 1, inc: ['crm', 'sms', 'calc', 'maps', 'gmaps', 'insta'], blocks: ['hero', 'about', 'services', 'catalog', 'gallery', 'team', 'faq', 'contacts'] },
    { id: 'shop', plan: 'Platinum', price: 1299, days: 30, pay: 3, inc: ['cart', 'cabinet', 'bot', 'crm', 'sms', 'calc', 'maps', 'gmaps', 'insta'], blocks: ['hero', 'promo', 'catalog', 'reviews', 'faq', 'contacts'] }
  ];
  TYPES.forEach((t) => { if (PR.plan[t.plan] != null) t.price = PR.plan[t.plan]; });
  const VIP = PR.plan.VIP != null ? PR.plan.VIP : 3199;
  const BLOCKS = ['hero', 'about', 'services', 'catalog', 'gallery', 'reviews', 'team', 'promo', 'faq', 'contacts'];
  const LAND_MAX = 7;
  const PAYS = ['click', 'payme', 'uzum'], PAY_NAMES = { click: 'Click', payme: 'Payme', uzum: 'Uzum' };
  const X = { cart: 29, cabinet: 139, calc: 49, gmaps: 29, maps: 49, insta: 6, bot: 299, ai: 399, crm: 89, sms: 39, onec: 199 };
  Object.keys(X).forEach((k) => { X[k] = pr(k, X[k]); });
  const PAY1 = pr('pay1', 79), PAYN = pr('payN', 19);
  const payText = (s) => { let i = 0; return String(s).replace(/\d+/g, (m) => (i++ ? PAYN : PAY1)); };
  const FROM = ['calc', 'onec']; // цена «от»
  // Короткие названия функций для заявки менеджеру
  const SHORT = { cart: 'корзина', cabinet: 'кабинет', calc: 'калькулятор', gmaps: 'отзывы Google', maps: 'карты', insta: 'Instagram', bot: 'TG-бот', ai: 'ИИ-консультант', crm: 'CRM', sms: 'SMS', onec: '1С' };
  const GROUPS = [['pay', 'cart', 'cabinet', 'calc'], ['gmaps', 'maps', 'insta', 'bot', 'ai'], ['crm', 'sms', 'onec']];
  const BACKGROUND = ['crm', 'sms', 'onec']; // не видно на сайте — показываем подписью под превью
  const COLORS = ['#E01628', '#2563EB', '#16A34A', '#7C3AED', '#EA580C', '#1A1A1A'];
  const FONTS = ['var(--body)', 'var(--head)', 'var(--serif)'];

  const S = { m: 0, step: 0, t: 1, b: new Set(TYPES[1].blocks), c: 0, th: 0, f: 1, x: new Set(), dev: 'desk', sent: false, busy: false, err: '', bad: {}, name: '', phone: '', biz: '', ok: true };

  // ---------- сборка в адресе страницы ----------
  function readUrl() {
    const q = new URLSearchParams(location.search), t = TYPES.findIndex((x) => x.id === q.get('t'));
    if (t < 0) return;
    S.t = t;
    S.m = q.get('m') === '1' ? 1 : 0;
    S.b = new Set(TYPES[t].blocks);
    if (q.get('b')) S.b = new Set(q.get('b').split('.').filter((b) => BLOCKS.includes(b)));
    S.c = Math.min(COLORS.length - 1, Math.max(0, +q.get('c') || 0));
    S.th = q.get('th') === '1' ? 1 : 0;
    S.f = Math.min(2, Math.max(0, q.has('f') ? +q.get('f') : 1));
    S.x = new Set((q.get('x') || '').split('.').filter((x) => x in X || PAYS.includes(x)));
    fixBlocks();
  }
  const query = () => `?t=${TYPES[S.t].id}&b=${[...S.b].join('.')}&c=${S.c}&th=${S.th}&f=${S.f}${S.m ? '&m=1' : ''}${S.x.size ? '&x=' + [...S.x].join('.') : ''}`;
  const syncUrl = () => { try { history.replaceState(null, '', location.pathname + query()); } catch (e) {} };

  // ---------- правила и цена ----------
  const fixed = (b) => b === 'hero' || b === 'contacts' || (b === 'catalog' && S.t === 2);
  function fixBlocks() {
    ['hero', 'contacts'].forEach((b) => S.b.add(b));
    if (S.t === 2) S.b.add('catalog');
    if (S.t === 0) {
      S.b.delete('catalog');
      const extra = BLOCKS.filter((b) => S.b.has(b) && !fixed(b));
      while (S.b.size > LAND_MAX && extra.length) S.b.delete(extra.pop());
    }
  }
  const included = (k, t = S.t, m = S.m) => !!m && !PAYS.includes(k) && TYPES[t].inc.includes(k);
  const payInc = (t = S.t, m = S.m) => (m ? TYPES[t].pay : 0); // сколько систем оплаты уже в цене
  const payCost = (t = S.t, m = S.m) => {
    const n = PAYS.filter((p) => S.x.has(p)).length, extra = Math.max(0, n - payInc(t, m));
    return extra ? (payInc(t, m) ? PAYN * extra : PAY1 + PAYN * (extra - 1)) : 0;
  };
  function price(t = S.t, m = S.m) {
    let sum = TYPES[t].price + payCost(t, m), from = false;
    for (const k in X) if (S.x.has(k) && !included(k, t, m)) { sum += X[k]; if (FROM.includes(k)) from = true; }
    return { sum, from };
  }
  // включено в превью: выбрано клиентом или входит в тип
  const on = (k) => S.x.has(k) || included(k) || (PAYS.includes(k) && payInc() >= PAYS.length);
  const money = (n) => (LX.lang() === 'en' ? `$${n}` : `${n} $`);
  const pdisc = (n) => Math.round(n * 0.95);

  // ---------- шаги ----------
  function stepTypes(t) {
    return `<div class="bd-types">${t.bd_types.map(([h, p, days], i) => `
      <button type="button" class="bd-type" data-type="${i}" aria-pressed="${S.t === i}">
        <span class="bd-ty-top"><b>${esc(h)}</b>${S.m ? `<i>${esc(TYPES[i].plan)}</i>` : ''}</span>
        <span class="bd-ty-p">${esc(p)}</span>
        <span class="bd-ty-m"><strong>${esc(t.bd_from + money(TYPES[i].price))}</strong><small>${esc(days)}</small></span>
      </button>`).join('')}</div>`;
  }
  function stepBlocks(t) {
    const land = S.t === 0, full = land && S.b.size >= LAND_MAX;
    return `<div class="bd-list">${BLOCKS.map((b) => {
      const fx = fixed(b), noCat = b === 'catalog' && land, dis = fx || noCat || (full && !S.b.has(b));
      return `<label class="bd-opt${dis && !fx ? ' off' : ''}"><input type="checkbox" data-block="${b}"${S.b.has(b) ? ' checked' : ''}${dis ? ' disabled' : ''}>
        <span class="bd-box" aria-hidden="true"></span><span class="bd-o-t">${esc(t.bd_blocks[b])}</span>
        ${fx ? `<small>${esc(t.bd_always)}</small>` : noCat ? `<small>${esc(t.bd_cat_need)}</small>` : ''}</label>`;
    }).join('')}</div>${land ? `<p class="bd-hint">${esc(t.bd_land_max)}</p>` : ''}`;
  }
  function stepStyle(t) {
    return `<div class="bd-style">
      <fieldset><legend>${esc(t.bd_color)}</legend><div class="bd-sw">${COLORS.map((c, i) => `<label title="${esc(t.bd_colors[i])}"><input type="radio" name="bd-c" value="${i}"${S.c === i ? ' checked' : ''} aria-label="${esc(t.bd_colors[i])}"><span style="--sw:${c}"></span></label>`).join('')}</div></fieldset>
      <fieldset><legend>${esc(t.bd_theme)}</legend><div class="bd-seg">${t.bd_themes.map((n, i) => `<label><input type="radio" name="bd-th" value="${i}"${S.th === i ? ' checked' : ''}><span>${esc(n)}</span></label>`).join('')}</div></fieldset>
      <fieldset><legend>${esc(t.bd_font)}</legend><div class="bd-seg bd-fonts">${t.bd_fonts.map((n, i) => `<label><input type="radio" name="bd-f" value="${i}"${S.f === i ? ' checked' : ''}><span style="font-family:${FONTS[i]}">Aa · ${esc(n)}</span></label>`).join('')}</div></fieldset>
    </div>`;
  }
  function stepExtras(t) {
    const row = (k) => {
      if (k === 'pay') {
        const c = payCost(), inc = payInc();
        return `<div class="bd-pay"><div class="bd-pay-h"><span><b>${esc(t.bd_pay)}</b><small>${esc(inc >= PAYS.length ? t.bd_pay_all : inc ? t.bd_pay_one.replace('{n}', money(PAYN)) : payText(t.bd_pay_sub))}</small></span><em>${c ? '+' + esc(money(c)) : inc ? esc(t.bd_inc) : ''}</em></div>
          <div class="bd-pay-o">${PAYS.map((p) => `<label><input type="checkbox" data-x="${p}"${on(p) ? ' checked' : ''}${inc >= PAYS.length ? ' disabled' : ''}><span>${PAY_NAMES[p]}</span></label>`).join('')}</div></div>`;
      }
      const inc = included(k), [n, sub] = t.bd_x[k];
      return `<label class="bd-opt bd-x"><input type="checkbox" data-x="${k}"${on(k) ? ' checked' : ''}${inc ? ' disabled' : ''}>
        <span class="bd-box" aria-hidden="true"></span><span class="bd-o-t">${esc(n)}<small>${esc(sub)}</small></span>
        <em>${inc ? esc(t.bd_inc) : '+' + esc((FROM.includes(k) ? t.bd_from : '') + money(X[k]))}</em></label>`;
    };
    return GROUPS.map((g, i) => `<div class="bd-grp"><p class="bd-g">${esc(t.bd_groups[i])}</p>${g.map(row).join('')}</div>`).join('');
  }
  function stepSend(t) {
    if (S.sent) return `<div class="fm-done" role="status"><b aria-hidden="true">✓</b><h2 tabindex="-1">${esc(t.fm_done)}</h2><p>${esc(t.fm_done_p)}</p></div>`;
    return `<h3 class="bd-sh">${esc(t.bd_send_h)}</h3><p class="bd-sp">${esc(t.bd_send_p)}</p>
      <form class="bd-form" id="bd-form" novalidate>
        <div class="fm-two">
          <label class="fm-f"><span>${esc(t.fm_name)}<i>*</i></span><input name="name" type="text" maxlength="60" autocomplete="name" placeholder="${esc(t.fm_name_ph)}" value="${esc(S.name)}"${S.bad.name ? ' aria-invalid="true" aria-describedby="bd-e-name"' : ''}>${S.bad.name ? `<small class="fm-e" id="bd-e-name">${esc(t.fm_e_name)}</small>` : ''}</label>
          <label class="fm-f"><span>${esc(t.fm_phone)}<i>*</i></span><input name="phone" type="tel" maxlength="24" autocomplete="tel" inputmode="tel" placeholder="${esc(t.fm_phone_ph)}" value="${esc(S.phone)}"${S.bad.phone ? ' aria-invalid="true" aria-describedby="bd-e-phone"' : ''}>${S.bad.phone ? `<small class="fm-e" id="bd-e-phone">${esc(t.fm_e_phone)}</small>` : ''}</label>
        </div>
        <label class="fm-f"><span>${esc(t.fm_biz)}</span><input name="biz" type="text" maxlength="100" placeholder="${esc(t.fm_biz_ph)}" value="${esc(S.biz)}"></label>
        <input name="website" type="text" tabindex="-1" autocomplete="off" class="fm-trap" aria-hidden="true">
        <label class="fm-ok"><input name="ok" type="checkbox"${S.ok ? ' checked' : ''}><span>${esc(t.fm_ok)}</span></label>
        ${S.err ? `<p class="fm-err" role="alert">${esc(S.err)}</p>` : ''}
        <button type="submit" class="btn btn-acc fm-btn"${S.busy ? ' disabled' : ''}>${esc(S.busy ? t.q_sending : t.fm_btn)}</button>
        <small class="fm-note">*${esc(t.fm_note)}</small>
      </form>`;
  }

  // ---------- превью ----------
  const ICON = {
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    tg: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M21 4 2.8 11.1c-1 .4-1 1.6 0 1.9l4.6 1.5 1.8 5.5c.2.7 1.1.9 1.6.4l2.6-2.4 4.7 3.5c.6.4 1.4.1 1.6-.6L22.4 5.2C22.7 4.3 21.9 3.6 21 4Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>'
  };
  const bars = (n, cls = '') => Array.from({ length: n }, (_, i) => `<i class="mk-l ${cls}" style="width:${[92, 78, 64, 85, 55][i % 5]}%"></i>`).join('');
  function mock(t) {
    const m = t.bd_mk, B = t.bd_blocks, shop = S.t === 2, pays = PAYS.filter(on);
    const head = (b, extra = '') => `<div class="mk-sh"><b>${esc(B[b])}</b>${extra}</div>`;
    const parts = {
      hero: () => `<div class="mk-hero"><div><p class="mk-kick">${esc(m.site)}</p><h4>${esc(m.hero)}</h4><p class="mk-sub">${esc(m.sub)}</p>
        <span class="mk-btns"><span class="mk-btn">${esc(m.btn)}</span><span class="mk-btn ghost">${esc(m.more)}</span></span></div><div class="mk-img big"></div></div>`,
      about: () => `${head('about')}<div class="mk-about"><div class="mk-img"></div><div>${bars(4)}<div class="mk-stats"><b>5+</b><b>300</b><b>24/7</b></div></div></div>`,
      services: () => `${head('services')}<div class="mk-cards">${[50, 90, 140].map((p) => `<div class="mk-card"><span class="mk-ico"></span>${bars(2)}<b class="mk-price">${esc(money(p))}</b></div>`).join('')}</div>` +
        (on('calc') ? `<div class="mk-calc"><div><i class="mk-range"><span style="width:62%"></span></i><i class="mk-range"><span style="width:35%"></span></i></div><b class="mk-price">${esc(money(240))}</b><span class="mk-btn">${esc(m.calc)}</span></div>` : ''),
      catalog: () => `${head('catalog', `<span class="mk-chips"><i class="on"></i><i></i><i></i></span>`)}<div class="mk-prods">${[12, 24, 18, 36].map((p) => `<div class="mk-prod"><div class="mk-img"></div>${bars(1)}<b class="mk-price">${esc(money(p))}</b><span class="mk-btn sm">${esc(on('cart') ? m.cart : m.order)}</span></div>`).join('')}</div>` +
        (pays.length ? `<div class="mk-pays">${pays.map((p) => `<span>${PAY_NAMES[p]}</span>`).join('')}</div>` : ''),
      gallery: () => `${head('gallery')}<div class="mk-gal">${Array.from({ length: 6 }, (_, i) => `<i class="mk-img" style="--o:${[0.16, 0.3, 0.22, 0.36, 0.12, 0.26][i]}"></i>`).join('')}</div>`,
      reviews: () => `${head('reviews', on('gmaps') ? '<span class="mk-rate">Google 4.9 ★ · Yandex 5.0 ★</span>' : '')}<div class="mk-cards">${[0, 1, 2].map(() => `<div class="mk-card"><span class="mk-stars">★★★★★</span>${bars(3)}<span class="mk-who"><i></i>${bars(1)}</span></div>`).join('')}</div>`,
      team: () => `${head('team')}<div class="mk-team">${[0, 1, 2, 3].map(() => `<div><i class="mk-ava"></i>${bars(2)}</div>`).join('')}</div>`,
      promo: () => `<div class="mk-promo"><b>${esc(m.promo)}</b><span class="mk-btn inv">${esc(m.order)}</span></div>`,
      faq: () => `${head('faq')}<div class="mk-faq">${[0, 1, 2, 3].map(() => `<div>${bars(1)}<b>+</b></div>`).join('')}</div>`,
      contacts: () => (on('insta') ? `<div class="mk-sh"><b>${esc(m.insta)}</b></div><div class="mk-insta">${Array.from({ length: 6 }, () => '<i class="mk-img"></i>').join('')}</div>` : '') +
        `${head('contacts', on('maps') ? '<span class="mk-rate">Google · Yandex · 2GIS</span>' : '')}<div class="mk-cont"><div class="mk-map"><span class="mk-pin">${ICON.pin}</span></div><div class="mk-form"><i class="mk-in"></i><i class="mk-in"></i><span class="mk-btn">${esc(m.send)}</span></div></div>`
    };
    const order = BLOCKS.filter((b) => S.b.has(b));
    return `<div class="mk" style="--a:${COLORS[S.c]};--hf:${FONTS[S.f]}" data-th="${S.th}">
      <div class="mk-h"><b class="mk-logo"><i></i>${esc(m.brand)}</b><span class="mk-nav"><i></i><i></i><i></i><i></i></span>
        <span class="mk-hr">${on('cabinet') ? `<span class="mk-i">${ICON.user}</span>` : ''}${on('cart') || shop ? `<span class="mk-i">${ICON.cart}<em>2</em></span>` : ''}<span class="mk-btn sm">${esc(m.btn)}</span></span></div>
      ${order.map((b) => `<section class="mk-s" data-b="${b}">${parts[b]()}</section>`).join('')}
      <div class="mk-foot"><b class="mk-logo"><i></i>${esc(m.brand)}</b>${bars(1)}</div>
      ${on('ai') ? `<div class="mk-ai"><i class="mk-dot"></i>${bars(2)}</div>` : ''}
      ${on('bot') ? `<span class="mk-bot">${ICON.tg}</span>` : ''}
    </div>`;
  }

  // ---------- сводка: цена, срок, подсказка про тариф ----------
  function summary(t) {
    const p = price(), T = TYPES[S.t];
    let better = '';
    // Самый выгодный тариф: свой или старше, если с теми же функциями он дешевле сборки по частям
    let best = null;
    for (let i = S.t + S.m; i < TYPES.length; i++) { const q = price(i, 1); if (q.sum < p.sum && (!best || q.sum < best.sum)) best = { i, sum: q.sum }; }
    if (best) {
      const i = best.i, q = best;
      better = `<p class="bd-better">${esc(t.bd_better(TYPES[i].plan, q.sum, p.sum - q.sum))} <button type="button" class="bd-link" data-up="${i}">${esc(t.bd_switch(TYPES[i].plan))}</button></p>`;
    }
    if (S.m) better = `<p class="bd-better">${esc(t.bd_mode(T.plan))} <button type="button" class="bd-link" data-parts>${esc(t.bd_mode_b)}</button></p>` + better;
    if (!best && p.sum >= VIP) better = `<p class="bd-better">${esc(t.bd_vip)}</p>`;
    const bg = BACKGROUND.filter((k) => on(k));
    return `<div class="bd-sum-row"><div><small>${esc(t.bd_total)}</small><b class="bd-price">${p.from ? `<span>${esc(t.bd_from)}</span>` : '≈ '}${esc(money(p.sum))}</b></div>
      <div class="bd-sum-meta"><span>${esc(t.bd_days(T.days))}</span><span>${esc(t.bd_disc(pdisc(p.sum)))}</span></div></div>
      ${bg.length ? `<p class="bd-under">${esc(t.bd_under)} ${bg.map((k) => `<span>${esc(t.bd_x[k][0])}</span>`).join('')}</p>` : ''}
      ${better}`;
  }

  // ---------- отрисовка ----------
  function render(focusStep) {
    const t = d();
    document.title = t.bd_title;
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = t.bd_descr;
    $('bd-steps').innerHTML = t.bd_steps.map((s, i) => `<button type="button" data-step="${i}" aria-current="${S.step === i ? 'step' : 'false'}"${i === 4 && S.sent ? ' disabled' : ''}><i>${i + 1}</i><span>${esc(s)}</span></button>`).join('');
    $('bd-panel').innerHTML = [stepTypes, stepBlocks, stepStyle, stepExtras, stepSend][S.step](t) +
      (S.sent ? '' : `<div class="bd-nav">${S.step ? `<button type="button" class="btn btn-line" data-go="-1">${esc(t.bd_prev)}</button>` : '<span></span>'}${S.step < 4 ? `<button type="button" class="btn btn-acc" data-go="1">${esc(t.bd_next)}</button>` : ''}</div>`);
    $('bd-dev').innerHTML = ['desk', 'phone'].map((k) => `<button type="button" data-dev="${k}" aria-pressed="${S.dev === k}">${esc(k === 'desk' ? t.bd_desk : t.bd_phone)}</button>`).join('');
    $('bd-site').textContent = t.bd_mk.site;
    paint();
    if (focusStep) { const h = $('bd-panel').querySelector('h3, button, input'); if (h && S.step === 4) h.focus({ preventScroll: true }); }
  }
  // Часы в строке статуса iPhone: текущее время посетителя в его часовом поясе, как на настоящем телефоне (без AM/PM)
  const H12 = new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions().hourCycle?.startsWith('h1');
  function tick() {
    const n = new Date(), h = n.getHours();
    $('bd-clock').textContent = `${H12 ? h % 12 || 12 : h}:${String(n.getMinutes()).padStart(2, '0')}`;
    setTimeout(tick, 60000 - n.getSeconds() * 1000 - n.getMilliseconds() + 50);
  }
  tick();
  const NARROW = matchMedia('(max-width: 1000px)');
  NARROW.addEventListener('change', () => paint());
  function paint(flash) {
    const t = d(), view = $('bd-view'), y = view.scrollTop;
    $('bd-frame').classList.toggle('phone', S.dev === 'phone' || NARROW.matches); // на телефоне и планшете превью всегда в корпусе iPhone
    view.innerHTML = mock(t);
    view.scrollTop = y;
    $('bd-sum').innerHTML = summary(t);
    $('bd-mbar').innerHTML = `<b>${price().from ? esc(t.bd_from) : '≈ '}${esc(money(price().sum))}</b><small>${esc(t.bd_days(TYPES[S.t].days))}</small>`;
    syncUrl();
    if (flash) {
      const el = view.querySelector(`[data-b="${flash}"]`);
      if (el) { view.scrollTo({ top: el.offsetTop - 12, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); el.classList.add('flash'); }
    }
  }
  const refresh = (flash) => { const st = $('bd-panel').scrollTop; render(); $('bd-panel').scrollTop = st; if (flash) paint(flash); };

  // ---------- события ----------
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-step]');
    if (g && !g.disabled) { S.step = +g.dataset.step; render(true); return; }
    const go = e.target.closest('[data-go]');
    if (go) { S.step = Math.max(0, Math.min(4, S.step + +go.dataset.go)); render(true); if (innerWidth < 1000) $('bd-steps').scrollIntoView({ block: 'nearest' }); return; }
    const ty = e.target.closest('[data-type]');
    if (ty) { S.t = +ty.dataset.type; S.b = new Set(TYPES[S.t].blocks); fixBlocks(); refresh(); return; }
    const up = e.target.closest('[data-up]');
    if (up) { S.m = 1; S.t = +up.dataset.up; fixBlocks(); refresh(); return; }
    if (e.target.closest('[data-parts]')) { S.m = 0; refresh(); return; }
    const dv = e.target.closest('[data-dev]');
    if (dv) { S.dev = dv.dataset.dev; render(); }
  });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset.block) { el.checked ? S.b.add(el.dataset.block) : S.b.delete(el.dataset.block); fixBlocks(); refresh(el.checked && el.dataset.block); return; }
    if (el.dataset.x) {
      const k = el.dataset.x; el.checked ? S.x.add(k) : S.x.delete(k);
      const flash = el.checked && ({ calc: 'services', cart: 'catalog', gmaps: 'reviews', maps: 'contacts', insta: 'contacts' }[k] || (PAYS.includes(k) && 'catalog'));
      refresh(flash && S.b.has(flash) ? flash : false); return;
    }
    if (el.name === 'bd-c') { S.c = +el.value; paint(); }
    if (el.name === 'bd-th') { S.th = +el.value; paint(); }
    if (el.name === 'bd-f') { S.f = +el.value; paint(); }
  });
  document.addEventListener('input', (e) => {
    const n = e.target.name;
    if (!e.target.closest('#bd-form')) return;
    if (e.target.getAttribute('aria-invalid')) { e.target.removeAttribute('aria-invalid'); const m = e.target.parentNode.querySelector('.fm-e'); if (m) m.remove(); delete S.bad[n]; }
    if (n === 'phone') { const v = e.target.value.replace(/^\+998\s*\+?\s*998/, '+998'); if (v !== e.target.value) e.target.value = v; }
    if (n === 'ok') S.ok = e.target.checked; else if (n in S) S[n] = e.target.value;
  });
  document.addEventListener('focusin', (e) => { if (e.target.closest('#bd-form') && e.target.name === 'phone' && !e.target.value) e.target.value = S.phone = '+998 '; });
  document.addEventListener('submit', async (e) => {
    if (e.target.id !== 'bd-form') return;
    e.preventDefault();
    if (S.busy) return;
    const t = d(), f = e.target, fail = (msg, field, bad = {}) => { S.err = msg; S.bad = bad; S.busy = false; render(); const x = field && $('bd-form') && $('bd-form').querySelector(`[name="${field}"]`); if (x) x.focus(); };
    if (f.website.value) { S.sent = true; return render(); }
    S.ok = f.ok.checked;
    const name = S.name.trim(), phone = S.phone.trim();
    const bad = { name: !name, phone: phone.replace(/\D/g, '').length < 9 };
    if (bad.name || bad.phone) return fail('', bad.name ? 'name' : 'phone', bad);
    if (!S.ok) return fail(t.fm_need_ok, 'ok');
    if (LX.sentRecently()) return fail(t.q_wait);
    S.busy = true; S.err = ''; S.bad = {}; render();
    const ru = window.I18N.ru, p = price();
    // Что нужно — тип, цена, блоки, цвет; доп. функции — отдельным полем extras (сервер заявок выводит их строкой «Доп. функции»).
    // when — то же для базы и админки («Детали», до 100 символов); полную сборку открывает ссылка page.
    const pays = PAYS.filter((k) => S.x.has(k)).map((k) => PAY_NAMES[k]).join('/');
    const extras = [...(pays ? [pays] : []), ...Object.keys(X).filter((k) => S.x.has(k) && !included(k)).map((k) => SHORT[k])].join(', ') || 'нет';
    const need = `Конструктор: ${ru.bd_types[S.t][0]} · ${p.from ? 'от ' : '≈ '}${p.sum} $ · блоков: ${S.b.size} · ${ru.bd_colors[S.c]}, ${ru.bd_themes[S.th].toLowerCase()}`;
    try {
      await LX.sendLead({
        need: need.slice(0, 100), extras: extras.slice(0, 400),
        business: S.biz.trim().slice(0, 100),
        when: ('Доп.: ' + extras).slice(0, 100),
        pack: S.m ? TYPES[S.t].plan : 'По частям',
        name: name.slice(0, 100), contact: phone.slice(0, 100), lang: LX.lang(),
        page: (location.origin + location.pathname + query()).slice(0, 300), website: ''
      });
      S.sent = true; S.busy = false; render();
      const h = $('bd-panel').querySelector('h2'); if (h) h.focus();
    } catch (_) { fail(t.q_fail); }
  });

  readUrl();
  LX.init(false);
  LX.onLang(() => render());
  LX.applyStatic();
  render();
})();

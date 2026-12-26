// Общее для всех страниц: язык, шапка, подвал, анимации, квиз.
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CHECK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';
  // Логотип: тёмная плашка, белый слэш, красный треугольник
  const LOGO = '<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="7" fill="#0E0E0E"/><path d="M4 24 L12 4 L16 4 L8 24 Z" fill="#FFFFFF"/><path d="M15 24 L22 24 L18.5 15 Z" fill="#E01628"/></svg>';
  const TRI = '<svg width="14" height="14" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 24 L21 24 L14 6 Z" fill="#E01628"/></svg>';

  const TEL = 'tel:' + window.LEADEX.phone.replace(/\s/g, '');

  // У главной свой адрес на каждый язык: / (RU), /uz/, /en/ — язык страницы задан в <html data-page-lang>.
  // Страница кейса одна на все языки — там язык переключается на месте и запоминается.
  const PAGE_LANG = document.documentElement.dataset.pageLang || '';
  const homeUrl = (l) => (l === 'ru' ? 'index.html' : l + '/'); // относительно корня сайта
  const here = PAGE_LANG && PAGE_LANG !== 'ru' ? PAGE_LANG + '/' : ''; // ссылки на разделы своей главной
  function getLang() {
    if (PAGE_LANG) { try { localStorage.setItem('lx-lang', PAGE_LANG); } catch (e) {} return PAGE_LANG; }
    try { const l = localStorage.getItem('lx-lang'); if (window.I18N[l]) return l; } catch (e) {}
    return 'ru';
  }
  let lang = getLang();
  const listeners = [];
  const t = () => window.I18N[lang];

  function setLang(l) {
    if (PAGE_LANG) { // на главной — переходим на страницу нужного языка, к тому же разделу
      if (l === lang) return;
      try { localStorage.setItem('lx-lang', l); } catch (e) {}
      const sec = [...document.querySelectorAll('main section[id]')].filter((s) => s.getBoundingClientRect().top < innerHeight / 2).pop();
      location.href = new URL(homeUrl(l), document.baseURI).href.replace(/index\.html$/, '') + (sec && scrollY > 200 ? '#' + sec.id : '');
      return;
    }
    lang = l;
    try { localStorage.setItem('lx-lang', l); } catch (e) {}
    document.documentElement.lang = l;
    applyStatic();
    listeners.forEach((fn) => fn());
  }

  function applyStatic() {
    const d = t();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = d[el.dataset.i18n]; if (typeof v === 'string') el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const v = d[el.dataset.i18nHtml]; if (typeof v === 'string') el.innerHTML = v;
    });
    if (document.body.classList.contains('home')) { // заголовок вкладки и описание — только на главной
      document.title = d.title;
      const m = document.querySelector('meta[name="description"]'); if (m) m.content = d.descr;
    }
    document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const burger = document.querySelector('.burger'); if (burger) burger.setAttribute('aria-label', d.menu);
    if (!PAGE_LANG) document.querySelectorAll('a[data-sec]').forEach((a) => { a.href = homeUrl(lang) + '#' + a.dataset.sec; }); // со страницы кейса — на главную своего языка
  }

  function header(home) {
    const p = home ? here : homeUrl(lang), sec = (id) => `href="${p}#${id}" data-sec="${id}"`;
    return `
    <header class="header"><div class="wrap">
      <a class="logo" ${sec('top')}>${LOGO}<span>LEADEX</span></a>
      <nav class="nav" id="nav">
        <a ${sec('about')} data-i18n="nav_about"></a>
        <a ${sec('works')} data-i18n="nav_works"></a>
        <a ${sec('prices')} data-i18n="nav_prices"></a>
        <a ${sec('steps')} data-i18n="nav_steps"></a>
        <a class="btn btn-line nav-call" href="${esc(window.LEADEX.manager)}" target="_blank" rel="noopener" data-i18n="discuss"></a>
      </nav>
      <div class="head-right">
        <div class="lang" role="group" aria-label="Language">
          <button type="button" data-lang="ru">RU</button>
          <button type="button" data-lang="uz">UZ</button>
          <button type="button" data-lang="en">EN</button>
        </div>
        <a class="btn btn-line btn-sm head-cta" href="${esc(window.LEADEX.manager)}" target="_blank" rel="noopener" data-i18n="discuss"></a>
        <button type="button" class="burger" aria-expanded="false" aria-controls="nav">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div></header>`;
  }

  // Ссылка на соцсеть. Пока в i18n.js стоит '#', клик ничего не делает.
  const link = (url, html, cls = '') => (url === '#'
    ? `<a href="#" data-soon class="${cls}">${html}</a>`
    : `<a href="${esc(url)}" target="_blank" rel="noopener" class="${cls}">${html}</a>`);

  // Кнопка «Связаться с менеджером»: на телефоне звонит, на компьютере показывает номер
  function callPop(a) {
    const old = document.querySelector('.callpop');
    if (old) { old.remove(); if (old._for === a) return; }
    const d = t(), p = document.createElement('div');
    p.className = 'callpop lg'; p._for = a; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', d.call_title);
    p.innerHTML = `<small>${esc(d.call_title)}</small><b>${esc(window.LEADEX.phone)}</b><button type="button" class="btn btn-acc btn-sm">${esc(d.copy_btn)}</button>`;
    document.body.appendChild(p);
    const r = a.getBoundingClientRect();
    p.style.top = r.bottom + 12 + 'px';
    p.style.left = Math.max(16, Math.min(r.right - p.offsetWidth, innerWidth - p.offsetWidth - 16)) + 'px';
    const b = p.querySelector('button'); b.focus();
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(window.LEADEX.phone); } catch (e) {
        const i = document.createElement('textarea'); i.value = window.LEADEX.phone; document.body.appendChild(i); i.select(); document.execCommand('copy'); i.remove();
      }
      b.textContent = t().copied; setTimeout(() => p.remove(), 1400);
    });
  }

  function footer() {
    const L = window.LEADEX;
    // Черта из знака режет слово LEADEX: второй слой .ft-cut повторяет слово белым внутри чёрной черты
    return `
    <footer class="footer">
      <div class="ft-line" aria-hidden="true"><div class="ft-cut"><span class="ft-word">LEADEX</span></div></div>
      <div class="wrap ft-top">
        <div class="ft-main"><h2 data-i18n-html="foot_h"></h2><p data-i18n="foot_p"></p>${link(L.manager, '<svg class="ft-tg" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg><span data-i18n="foot_btn"></span> <span aria-hidden="true">→</span>', 'btn btn-line')}</div>
        <div class="ft-links"><a href="${TEL}">${esc(L.phone)}</a>${link(L.manager, '@' + esc(L.manager.split('/').pop()))}${link(L.telegram, '<span data-i18n="foot_ch"></span>')}${link(L.instagram, 'Instagram')}<small>© ${new Date().getFullYear()} Leadex, <span data-i18n="foot_city"></span></small></div>
      </div>
      <span class="ft-word" aria-hidden="true">LEADEX</span>
    </footer>`;
  }

  // Плавное появление при прокрутке
  let io;
  function reveal(root) {
    const els = (root || document).querySelectorAll('.reveal:not(.seen)');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((e) => e.classList.add('seen')); return;
    }
    io = io || new IntersectionObserver((list) => list.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('seen'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
  }

  // ---------- Квиз ----------
  const Q = { step: 0, answers: [], state: 'ask', error: '', bad: {}, name: '', contact: '' };
  function pack() {
    if (Q.pre) return Q.pre; // нажали «Выбрать <тариф>» или «Узнать цену» у типа сайта — берём выбранное, а не подбираем по ответам
    const i = Q.answers[1] == null ? -1 : Q.answers[1]; // номер ответа на вопрос «Что вам нужно?»
    const usd = t().usd;
    if (i === 0) return ['Silver', usd(399)];
    if (i === 2) return ['Platinum', usd(1299)];
    return ['Gold', usd(749)];
  }

  function quizHTML() {
    const d = t();
    const shown = Q.state === 'done' ? 4 : Q.step + 1;
    const label = Q.state === 'done' ? d.q_done_label : d.q_step(Q.step + 1);
    let body = '';
    if (Q.state === 'done') {
      body = `<div class="done"><div class="ok">${CHECK.replace('stroke-width="2.6"', 'stroke="#FFFFFF" stroke-width="3"').replace('width="20" height="20"', 'width="28" height="28"')}</div>
        <h2 id="quiz-title">${esc(d.q_thanks)}</h2><p class="soft" style="margin:0">${esc(d.q_thanks_sub)}</p></div>`;
    } else if (Q.step < 3) {
      const cur = d.quiz[Q.step];
      body = `<h2 id="quiz-title">${esc(cur.q)}</h2><div class="opts">` +
        cur.o.map((o, i) => `<button type="button" class="opt" data-opt="${i}" aria-pressed="${Q.answers[Q.step] === i}">${esc(o)}</button>`).join('') + '</div>';
    } else {
      const [p, price] = pack();
      const busy = Q.state === 'sending';
      body = `<h2 id="quiz-title" style="margin-bottom:8px">${esc(d.q_pack(p))}</h2>
        <p class="soft" style="margin:0 0 20px">${esc(d.q_price(price))}</p>
        <form id="quiz-form" novalidate>
          <label class="field"><span>${esc(d.q_name)}</span><input name="name" autocomplete="name" placeholder="${esc(d.q_name_ph)}" value="${esc(Q.name)}" required${Q.bad.name ? ' aria-invalid="true" aria-describedby="q-e-name"' : ''}>${Q.bad.name ? `<small class="fm-e" id="q-e-name">${esc(d.fm_e_name)}</small>` : ''}</label>
          <label class="field"><span>${esc(d.q_contact)}</span><input name="contact" autocomplete="tel" placeholder="${esc(d.q_contact_ph)}" value="${esc(Q.contact)}" required${Q.bad.contact ? ' aria-invalid="true" aria-describedby="q-e-contact"' : ''}>${Q.bad.contact ? `<small class="fm-e" id="q-e-contact">${esc(d.fm_e_contact)}</small>` : ''}</label>
          <label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          ${Q.error ? `<p class="err" role="alert">${esc(Q.error)}</p>` : ''}
          ${Q.error === d.q_fail ? `<a class="btn btn-line" style="width:100%;margin-bottom:12px" href="${TEL}">${esc(window.LEADEX.phone)}</a>` : ''}
          <button type="submit" class="btn btn-acc" style="width:100%" ${busy ? 'disabled' : ''}>${esc(busy ? d.q_sending : d.q_send)}</button>
        </form>`;
    }
    const back = Q.state !== 'done' && Q.step > 0 ? `<button type="button" class="back" data-back>${esc(d.q_back)}</button>` : '';
    return `<div class="quiz" role="dialog" aria-modal="true" aria-labelledby="quiz-title">
      <button type="button" class="quiz-close" data-close aria-label="${esc(d.q_close)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <div class="quiz-meta"><span>${esc(label)}</span><span>${esc(d.q_time)}</span></div>
      <div class="bar"><div style="width:${Math.round((shown / 4) * 100)}%"></div></div>
      ${body}${back}</div>`;
  }

  let modal, lastFocus;
  function renderQuiz(focusFirst) {
    if (!modal || modal.hidden) return;
    const a = document.activeElement, had = modal.contains(a), field = had && a.name; // где был фокус до перерисовки
    modal.innerHTML = quizHTML();
    if (focusFirst) {
      const f = modal.querySelector('.opt, input[name="name"], .done h2, .quiz-close');
      if (f) { if (f.tagName === 'H2') f.tabIndex = -1; f.focus(); }
    } else if (had) { // перерисовали окно (отправка, ошибка) — фокус остаётся внутри, иначе Esc и Tab перестают работать
      const f = modal.querySelector('[aria-invalid="true"]') || (Q.error && modal.querySelector('.quiz .btn-line')) || (field && modal.querySelector(`[name="${field}"]`)) || modal.querySelector('input[name="name"], .quiz-close');
      if (f) f.focus();
    }
  }
  // pre — [пакет, цена, пакет для заявки] из кнопки: data-qplan="<номер тарифа>" или data-qty="<номер типа сайта>"
  function presetFrom(el) {
    const d = t(), plan = (i) => d.plans && d.plans[i] && [d.plans[i].name, d.usd(d.plans[i].amount)];
    if (!el) return null;
    if (el.dataset.qplan != null) return plan(+el.dataset.qplan) || null;
    if (el.dataset.qty != null) { const i = +el.dataset.qty; return i < 3 ? plan(i) || null : [{ uz: 'Telegram-bot', en: 'Telegram bot' }[lang] || 'Telegram-бот', d.usd(299), 'Telegram-бот']; }
    return null;
  }
  function openQuiz(pre) {
    lastFocus = document.activeElement;
    Q.pre = Array.isArray(pre) ? pre : null;
    if (Q.state === 'done') { Q.step = 0; Q.answers = []; Q.state = 'ask'; }
    if (!Q.contact) { try { Q.contact = sessionStorage.getItem('lx-contact') || ''; } catch (e) {} } // контакт из формы внизу страницы
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    dispatchEvent(new Event('lx:quiz-open'));
    renderQuiz(true);
  }
  function closeQuiz() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lenis) lenis.start();
    dispatchEvent(new Event('lx:quiz-close'));
    if (lastFocus) lastFocus.focus();
  }

  // Отправка заявки в Telegram (общая для квиза и формы внизу главной). Не чаще раза в минуту.
  const LEAD_URL = 'https://157-90-237-64.sslip.io/lead';
  const sentRecently = () => { let last = 0; try { last = +localStorage.getItem('lx-sent') || 0; } catch (e) {} return Date.now() - last < 60000; };
  // Заявка уходит в Telegram и (если настроен Supabase, файл supabase.js) в базу — её видно в админке.
  // Считаем отправленной, если дошла хотя бы куда-то одна.
  // Не ответил или ошибка сервера — пробуем ещё 3 раза; если страницу закрыли в паузе, отправляем последний раз вдогонку.
  const RETRY = [1000, 3000, 8000];
  const postLead = (payload, signal) => fetch(LEAD_URL, { method: 'POST', keepalive: true, signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const toTelegram = async (payload) => {
    for (let i = 0; ; i++) {
      const c = new AbortController(), timer = setTimeout(() => c.abort(), 12000);
      let err, again = true;
      try {
        const r = await postLead(payload, c.signal);
        if (r.ok) return;
        err = new Error('HTTP ' + r.status);
        again = r.status >= 500 || r.status === 429; // остальные ошибки повтор не исправит
      } catch (e) { err = e; } finally { clearTimeout(timer); }
      if (!again || i >= RETRY.length) throw err;
      const last = () => { postLead(payload).catch(() => {}); };
      addEventListener('pagehide', last, { once: true });
      await new Promise((r) => setTimeout(r, RETRY[i]));
      removeEventListener('pagehide', last);
    }
  };
  const toBase = async (p) => {
    const S = window.LX_SUPA || {};
    if (!S.url || !S.anon) throw new Error('no base');
    if (p.website) return; // бот-ловушка
    const cut = (v, n = 100) => String(v || '').trim().slice(0, n);
    const r = await fetch(S.url + '/rest/v1/leads', {
      method: 'POST', keepalive: true,
      headers: { apikey: S.anon, Authorization: 'Bearer ' + S.anon, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ name: cut(p.name), contact: cut(p.contact), business: cut(p.business), need: cut(p.need), when: cut(p.when), pack: cut(p.pack, 20), lang: cut(p.lang, 5), page: cut(p.page, 300) })
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
  };
  async function sendLead(payload) {
    // Ждём первого, кто принял заявку: второй досылается в фоне (keepalive — даже если страницу закрыли).
    await new Promise((ok, fail) => {
      let left = 2;
      [toTelegram(payload), toBase(payload)].forEach((p) => p.then(ok, (e) => { if (!--left) fail(e); }));
    });
    try { localStorage.setItem('lx-sent', String(Date.now())); } catch (e) {}
    try { if (window.ym) window.ym(115437880, 'reachGoal', 'lead'); } catch (e) {} // цель «Заявка» в Яндекс.Метрике
  }

  async function submit(form) {
    const d = t();
    const fd = new FormData(form);
    Q.name = String(fd.get('name') || '').trim();
    Q.contact = String(fd.get('contact') || '').trim();
    if (fd.get('website')) { Q.state = 'done'; renderQuiz(true); return; } // бот-ловушка
    Q.error = ''; Q.bad = {};
    if (!Q.name || Q.contact.length < 4) { Q.bad = { name: !Q.name, contact: Q.contact.length < 4 }; renderQuiz(); return; }
    if (sentRecently()) { Q.error = d.q_wait; renderQuiz(); return; }

    const ru = window.I18N.ru.quiz;
    const payload = {
      business: ru[0].o[Q.answers[0]], need: ru[1].o[Q.answers[1]], when: ru[2].o[Q.answers[2]],
      pack: pack()[2] || pack()[0], name: Q.name.slice(0, 100), contact: Q.contact.slice(0, 100),
      lang, page: location.pathname + location.search, website: ''
    };
    Q.state = 'sending'; Q.error = ''; renderQuiz();
    try {
      await sendLead(payload);
      Q.state = 'done'; Q.name = ''; Q.contact = '';
      renderQuiz(true);
    } catch (e) {
      Q.state = 'ask'; Q.error = d.q_fail; renderQuiz();
    }
  }

  function initQuiz() {
    modal = document.createElement('div');
    modal.className = 'modal'; modal.hidden = true;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-close]')) return closeQuiz();
      const o = e.target.closest('[data-opt]');
      if (o) { Q.answers = Q.answers.slice(0, Q.step); Q.answers[Q.step] = +o.dataset.opt; Q.step++; Q.error = ''; return renderQuiz(true); }
      if (e.target.closest('[data-back]')) { Q.step = Math.max(0, Q.step - 1); Q.error = ''; Q.bad = {}; return renderQuiz(true); }
    });
    modal.addEventListener('submit', (e) => { e.preventDefault(); submit(e.target); });
    modal.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid')) { e.target.removeAttribute('aria-invalid'); const m = e.target.parentNode.querySelector('.fm-e'); if (m) m.remove(); delete Q.bad[e.target.name]; } if (e.target.name === 'name') Q.name = e.target.value; if (e.target.name === 'contact') Q.contact = e.target.value; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeQuiz(); }); // Esc закрывает окно, где бы ни был фокус
    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') { // держим фокус внутри окна
        const f = [...modal.querySelectorAll('button:not([disabled]), input:not([tabindex="-1"]), a[href]')];
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    document.addEventListener('click', (e) => { const q = e.target.closest('[data-quiz]'); if (q) { e.preventDefault(); openQuiz(presetFrom(q)); } });
    if (location.hash === '#quiz') setTimeout(openQuiz, 300);
  }

  // Плавный скролл (Lenis, как на webtik.uz: lerp 0.1). При «уменьшить движение» в системе — обычный скролл.
  let lenis = null;
  function smooth() {
    if (!window.Lenis || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true, allowNestedScroll: true, autoRaf: true });
    // Ссылки на разделы (#works, #prices…) — плавно; отступ под шапку берётся из scroll-margin-top секций
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href*="#"]');
      if (!a || e.defaultPrevented || a.hasAttribute('data-quiz') || a.origin !== location.origin || a.pathname !== location.pathname) return;
      const el = a.hash.length > 1 && document.getElementById(decodeURIComponent(a.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el);
      history.pushState(null, '', location.pathname + location.search + a.hash);
    });
  }
  const scrollToY = (y) => (lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' }));

  function init(home) {
    document.body.insertAdjacentHTML('afterbegin', header(home));
    document.body.insertAdjacentHTML('beforeend', footer());
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-soon]')) e.preventDefault();
      const call = e.target.closest('[data-call]');
      if (call && matchMedia('(pointer: fine)').matches) { e.preventDefault(); callPop(call); }
      else if (!e.target.closest('.callpop')) { const p = document.querySelector('.callpop'); if (p) p.remove(); }
      const b = e.target.closest('.lang button'); if (b) setLang(b.dataset.lang);
      const burger = e.target.closest('.burger');
      const nav = document.getElementById('nav');
      if (burger) { const open = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', String(open)); }
      else if (e.target.closest('.nav a')) { nav.classList.remove('open'); document.querySelector('.burger').setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', (e) => { const p = e.key === 'Escape' && document.querySelector('.callpop'); if (p) { p.remove(); p._for.focus(); } });
    smooth();
    initQuiz();
    listeners.push(() => renderQuiz());
    document.documentElement.lang = lang;
  }

  window.LX = { home: () => homeUrl(lang), openQuiz, sendLead, sentRecently, link, TEL, esc, CHECK, TRI, LOGO, t, lang: () => lang, onLang: (fn) => listeners.push(fn), applyStatic, reveal, init, scrollTo: scrollToY };
})();

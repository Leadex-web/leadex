// Админ-панель Leadex (leadex.uz/admin/).
// Вход — по ссылке из письма (Supabase Auth). Пускает только адреса из таблицы admins в Supabase.
// Файлы сайта (i18n.js, content.js, works.js) админка читает и сохраняет через функцию Supabase «admin»,
// у которой есть ключ GitHub, — сам ключ в браузер не попадает. «Сохранить на сайт» = один коммит.
// После коммита GitHub Pages обновляет сайт за 1–2 минуты, а действие «Пересборка страниц»
// (.github/workflows/prerender.yml) пересобирает uz/, en/ и карту сайта.
//   Тексты, контакты и цены → content.js (правки поверх i18n.js; сам i18n.js админка не трогает).
//   Проекты → works.js, картинки → img/ (переводятся в WebP прямо в браузере, рядом кладётся копия -sm).
//   Заявки → таблица leads в Supabase (сайт только добавляет, читать и менять могут админы).
// Адрес и публичный ключ Supabase — в ../supabase.js, код функции и базы — в папке supabase/.
(() => {
  'use strict';

  // ---------- настройки ----------
  const SUPA = window.LX_SUPA || {};
  const cfg = { repo: 'leadex-web/leadex', branch: 'main', site: 'https://leadex.uz/' }; // repo и branch уточняются у функции после входа
  const SESSION_KEY = 'lx-admin-session';
  let session = readJson(localStorage.getItem(SESSION_KEY)); // { access_token, refresh_token, expires_at, email }
  const LANGS = ['ru', 'uz', 'en'], LNAME = { ru: 'Русский', uz: 'Узбекский', en: 'Английский' };
  const PACKS = ['', 'Silver', 'Gold', 'Platinum', 'VIP'];
  const XIDS = [['pay1', 'payN', 'cart', 'crm', 'onec', 'cabinet', 'calc'], ['bot', 'ai', 'sms', 'maps', 'gmaps', 'insta']];
  const STATUSES = [['new', 'Новая'], ['work', 'В работе'], ['done', 'Закрыта'], ['spam', 'Спам']];
  const LOGO = '<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="7" fill="#0E0E0E"/><path d="M4 24 L12 4 L16 4 L8 24 Z" fill="#FFFFFF"/><path d="M15 24 L22 24 L18.5 15 Z" fill="#E01628"/></svg>';

  // Разделы текстов: в каком порядке и под каким названием показывать ключи из i18n.js
  const SECTIONS = [
    ['menu', 'Шапка и меню', /^(nav_|discuss$|call_title$|copy|copied$|menu$|phone$)/],
    ['hero', 'Первый экран', /^(v_h1|v_lead|v_btn1|v_conn|trust$|conn$|marquee$)/],
    ['about', 'О нас и преимущества', /^(v_|ab_|ab$|gains|bn$|sh_)/],
    ['types', 'Какие сайты делаем', /^(types|dm$)/],
    ['ind', 'Отрасли', /^ind/],
    ['works', 'Проекты', /^(works_|sc_case$)/],
    ['prices', 'Тарифы и интеграции', /^(prices_|pay_|from$|recommend$|gifts_title$|plans$|free_all$|parts$|extras|bonus|monthly|perks$|table_|cmp$)/],
    ['steps', 'Этапы работы', /^steps/],
    ['faq', 'Частые вопросы', /^faq/],
    ['lead', 'Заявка и квиз', /^(cta_|q_|quiz$|fm_|cs_)/],
    ['case', 'Страница проекта', /^(c_|shot$)/],
    ['builder', 'Конструктор', /^bd_/],
    ['foot', 'Подвал', /^foot_/],
    ['seo', 'Поиск (заголовок и описание)', /^(title|descr)$/],
    ['other', 'Прочее', /./]
  ];
  // Ключи, которых нет на сайте (остались от старых версий) — не показываем
  const UNUSED = new Set('hero_eyebrow hero_h1 hero_lead hero_btn1 hero_btn2 f1b f1s f2b f2s f3b f3s f4b f4s manifesto edits cta_title cta_sub c_open_cursor c_title v_btn2 asm_nav asm_h asm_p asm_btn asm_cards asm_form bn_on v_cta_h v_cta_p v_cta_ph v_cta_btn fm_h'.split(' '));
  // Пути, которые правятся в других разделах (цены, названия тарифов — по ним связаны цены)
  const SKIP = [/^extras\.\d+\.items\.\d+\.1$/, /^plans\.\d+\.name$/];

  // ---------- состояние ----------
  const ST = {
    user: null, view: 'works', busy: false,
    files: {}, base: null, edits: null, editsJson: '', works: null, worksJson: '',
    uploads: new Map(), sel: -1, wlang: 'ru', tsec: 'menu', tq: '',
    leads: null, leadsErr: '', lfilter: 'new', lq: '', lmore: 100, newCount: 0
  };

  // ---------- мелочи ----------
  function readJson(s) { try { return JSON.parse(s) || {}; } catch (e) { return {}; } }
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const encPath = (p) => p.split('/').map(encodeURIComponent).join('/');
  const b64ToText = (b) => new TextDecoder().decode(Uint8Array.from(atob(String(b).replace(/\s/g, '')), (c) => c.charCodeAt(0)));
  const bytesToB64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const textToB64 = (t) => bytesToB64(new TextEncoder().encode(t));
  const getPath = (o, p) => p.split('.').reduce((a, k) => (a == null ? undefined : a[k]), o);
  function setPath(o, p, v) {
    const ks = p.split('.'); let a = o;
    for (let i = 0; i < ks.length - 1; i++) {
      if (a[ks[i]] == null) a[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {};
      a = a[ks[i]];
    }
    a[ks[ks.length - 1]] = v;
  }
  const rawUrl = (p) => `https://raw.githubusercontent.com/${cfg.repo}/${encodeURIComponent(cfg.branch)}/${encPath(p)}`;
  const imgSrc = (p) => (!p ? '' : ST.uploads.has(p) ? ST.uploads.get(p).url : /^https?:/.test(p) ? p : rawUrl(p));
  const fmtDate = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
  const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c; };

  function toast(msg, kind = '') {
    let t = $('.ad-toast');
    if (!t) { t = document.createElement('div'); t.className = 'ad-toast'; document.body.appendChild(t); }
    t.className = 'ad-toast on ' + kind; t.innerHTML = msg;
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), kind === 'err' ? 9000 : 5000);
  }

  // ---------- вход и запросы к Supabase ----------
  async function supa(path, opt = {}) {
    const r = await fetch(SUPA.url + path, {
      method: opt.method || 'GET', cache: 'no-store',
      headers: { apikey: SUPA.anon, 'Content-Type': 'application/json', ...(opt.auth ? { Authorization: 'Bearer ' + opt.auth } : { Authorization: 'Bearer ' + SUPA.anon }), ...(opt.headers || {}) },
      body: opt.body ? JSON.stringify(opt.body) : undefined
    });
    const txt = await r.text(); const j = txt ? readJson(txt) : {};
    if (!r.ok) { const e = new Error(j.message || j.msg || j.error_description || 'HTTP ' + r.status); e.status = r.status; throw e; }
    return j;
  }
  function keepSession(j, email) {
    session = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + (j.expires_in || 3600) * 1000, email: (j.user && j.user.email) || email || session.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
  // Действующий ключ сессии; за минуту до конца — обновляем (вход держится, пока не нажмёте «Выйти»)
  async function accessToken() {
    if (!session.refresh_token) { const e = new Error('Нужно войти'); e.status = 401; throw e; }
    if (Date.now() > (session.expires_at || 0) - 60000) {
      try { keepSession(await supa('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: session.refresh_token } })); }
      catch (e) { if (e.status === 400 || e.status === 401) { e.status = 401; } throw e; }
    }
    return session.access_token;
  }
  const fn = async (body) => supa('/functions/v1/admin', { method: 'POST', body, auth: await accessToken() });

  // ---------- GitHub (через функцию admin) ----------
  async function gh(path, opt = {}) {
    return fn({ action: 'gh', path, method: opt.method || 'GET', body: opt.body });
  }
  async function getFile(repo, path, ref) {
    const j = await gh(`repos/${repo}/contents/${encPath(path)}?ref=${encodeURIComponent(ref)}`);
    return { text: b64ToText(j.content), sha: j.sha };
  }
  // Один коммит из нескольких файлов. baseSha — какой файл мы загружали: если его за это время поменяли, не перезаписываем.
  async function commitFiles(files, message) {
    const R = `repos/${cfg.repo}/git`;
    const ref = await gh(`${R}/ref/heads/${encodeURIComponent(cfg.branch)}`);
    const head = await gh(`${R}/commits/${ref.object.sha}`);
    const tree = await gh(`${R}/trees/${head.tree.sha}?recursive=1`);
    const shaOf = new Map(tree.tree.map((x) => [x.path, x.sha]));
    for (const f of files) {
      if (f.baseSha && shaOf.get(f.path) !== f.baseSha) { const e = new Error('conflict'); e.conflict = f.path; throw e; }
    }
    const items = [];
    for (const f of files) {
      const blob = await gh(`${R}/blobs`, { method: 'POST', body: f.b64 != null ? { content: f.b64, encoding: 'base64' } : { content: f.text, encoding: 'utf-8' } });
      items.push({ path: f.path, mode: '100644', type: 'blob', sha: blob.sha });
    }
    const t = await gh(`${R}/trees`, { method: 'POST', body: { base_tree: head.tree.sha, tree: items } });
    const c = await gh(`${R}/commits`, { method: 'POST', body: { message, tree: t.sha, parents: [ref.object.sha] } });
    await gh(`${R}/refs/heads/${encodeURIComponent(cfg.branch)}`, { method: 'PATCH', body: { sha: c.sha } });
    return c;
  }

  // ---------- загрузка данных сайта ----------
  function run(codes) { const win = {}; codes.forEach((c) => new Function('window', c)(win)); return win; }
  function emptyEdits() { return { contacts: {}, prices: { plans: {}, x: {} }, texts: { ru: {}, uz: {}, en: {} } }; }
  function normEdits(e) {
    const d = emptyEdits(); e = e || {};
    d.contacts = { ...(e.contacts || {}) };
    d.prices.plans = { ...((e.prices || {}).plans || {}) }; d.prices.x = { ...((e.prices || {}).x || {}) };
    LANGS.forEach((l) => { d.texts[l] = { ...((e.texts || {})[l] || {}) }; });
    return d;
  }
  async function loadSite() {
    const [i18n, content, works] = await Promise.all(['i18n.js', 'content.js', 'works.js'].map((p) => getFile(cfg.repo, p, cfg.branch)));
    if (!/window\.LX_EDITS = [\s\S]*?\n\};\n/.test(content.text)) throw new Error('В content.js не найден блок window.LX_EDITS');
    ST.files = { i18n, content, works };
    ST.base = run([i18n.text]);
    ST.edits = normEdits(run([i18n.text, content.text]).LX_EDITS);
    ST.editsJson = JSON.stringify(ST.edits);
    ST.works = clone(run([works.text]).WORKS || []);
    ST.worksJson = JSON.stringify(ST.works);
    ST.uploads.clear();
  }

  // ---------- запись файлов ----------
  function writeContent(text, e) {
    const out = { contacts: e.contacts, prices: e.prices, texts: e.texts };
    return text.replace(/window\.LX_EDITS = [\s\S]*?\n\};\n/, () => 'window.LX_EDITS = ' + JSON.stringify(out, null, 2) + ';\n');
  }
  const PRIM = String.raw`(?:"(?:[^"\\]|\\.)*"|-?\d[\d.e+-]*|true|false|null)`;
  const SHORT_ARR = new RegExp(String.raw`\[\s*(${PRIM}(?:,\s*${PRIM})*)\s*\]`, 'g');
  function pretty(v) { return JSON.stringify(v, null, 2).replace(SHORT_ARR, (m, inner) => '[' + inner.replace(/,\s*\n\s*/g, ', ') + ']'); }
  function writeWorks(text, works) {
    const i = text.indexOf('window.WORKS');
    return (i >= 0 ? text.slice(0, i) : '') + 'window.WORKS = ' + pretty(works) + ';\n';
  }

  const editsDirty = () => ST.edits && JSON.stringify(ST.edits) !== ST.editsJson;
  const worksDirty = () => ST.works && (JSON.stringify(ST.works) !== ST.worksJson || ST.uploads.size > 0);
  function dirtyParts() {
    const p = [];
    if (worksDirty()) p.push('проекты');
    if (editsDirty()) {
      const a = JSON.parse(ST.editsJson), b = ST.edits;
      if (JSON.stringify(a.prices) !== JSON.stringify(b.prices)) p.push('цены');
      if (JSON.stringify(a.texts) !== JSON.stringify(b.texts)) p.push('тексты');
      if (JSON.stringify(a.contacts) !== JSON.stringify(b.contacts)) p.push('контакты');
    }
    return p;
  }

  function validateWorks() {
    const ids = new Set();
    for (const [i, w] of ST.works.entries()) {
      const n = `Проект №${i + 1}`;
      if (!w.id || !/^[a-z0-9-]+$/.test(w.id)) return `${n}: адрес кейса — только латиница, цифры и дефис`;
      if (ids.has(w.id)) return `${n}: адрес «${w.id}» уже занят другим проектом`;
      ids.add(w.id);
      if (!(w.ru && w.ru.name)) return `${n}: впишите название на русском`;
    }
    return '';
  }

  async function save() {
    if (ST.busy) return;
    const parts = dirtyParts();
    if (!parts.length) return;
    if (worksDirty()) { const err = validateWorks(); if (err) { toast(esc(err), 'err'); return; } }
    const files = [];
    if (editsDirty()) files.push({ path: 'content.js', text: writeContent(ST.files.content.text, ST.edits), baseSha: ST.files.content.sha });
    if (worksDirty()) {
      const json = JSON.stringify(ST.works);
      files.push({ path: 'works.js', text: writeWorks(ST.files.works.text, ST.works), baseSha: ST.files.works.sha });
      for (const [p, u] of ST.uploads) if (json.includes(JSON.stringify(u.main))) files.push({ path: p, b64: u.b64 });
    }
    ST.busy = true; renderBar();
    try {
      const c = await commitFiles(files, 'Админка: ' + parts.join(', '));
      await loadSite();
      render();
      toast(`Сохранено. Сайт обновится через 1–2 минуты. <a href="${esc(c.html_url || '')}" target="_blank" rel="noopener">Что изменилось</a>`, 'ok');
    } catch (e) {
      if (e.conflict) toast(`Пока вы редактировали, файл ${esc(e.conflict)} кто-то сохранил. Скопируйте свои правки, нажмите «Отменить» и внесите их заново.`, 'err');
      else toast('Не сохранилось: ' + esc(e.message), 'err');
    } finally { ST.busy = false; renderBar(); }
  }
  function discard() {
    if (!confirm('Отменить все несохранённые изменения?')) return;
    ST.edits = normEdits(JSON.parse(ST.editsJson)); ST.works = JSON.parse(ST.worksJson); ST.uploads.clear();
    if (ST.sel >= ST.works.length) ST.sel = -1;
    render();
  }

  // ---------- вход ----------
  // Шаг 1: почта → функция admin присылает письмо со ссылкой (только адресам из таблицы admins).
  // Шаг 2: ссылка из письма возвращает сюда с ключами сессии в адресе (#access_token=…) — их подхватывает fromLink().
  // Если в письме есть код (когда в Supabase настроен свой шаблон письма), его можно ввести вручную.
  function viewLogin(err = '', step = 'email', email = '') {
    const notReady = !SUPA.url || !SUPA.anon;
    $('#app').innerHTML = `<div class="ad-login">
      <form class="ad-card ad-login-card" id="login" data-step="${step}">
        <div class="ad-brand">${LOGO}<b>LEADEX</b><span>админ-панель</span></div>
        <h1>Вход</h1>
        ${notReady ? '<p class="ad-err">Админка ещё не подключена: в файле supabase.js не указан адрес Supabase.</p>' : step === 'email'
          ? `<p class="ad-mute">Введите рабочую почту — пришлём ссылку для входа.</p>
             <label class="ad-f"><span>Почта</span><input type="email" name="email" autocomplete="email" inputmode="email" value="${esc(email)}" placeholder="you@example.com" required></label>`
          : `<p>Письмо отправили на <b>${esc(email)}</b>.</p>
             <p class="ad-mute">Откройте его <b>на этом устройстве</b> и нажмите ссылку для входа — админка откроется сама. Письмо может идти пару минут и попасть в «Спам».</p>
             <details class="ad-help"><summary>В письме есть код?</summary>
             <label class="ad-f"><span>Код из письма</span><input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="123456"></label>
             <button class="ad-btn ad-acc" type="submit">Войти по коду</button></details>`}
        ${err ? `<p class="ad-err">${esc(err)}</p>` : ''}
        ${notReady || step !== 'email' ? '' : '<button class="ad-btn ad-acc" type="submit">Получить ссылку</button>'}
        ${step === 'code' ? '<button class="ad-link" type="button" data-act="login-back">Другая почта или новое письмо</button>' : ''}
      </form></div>`;
    const f = $('#login'); if (!f) return;
    const first = step === 'email' && f.querySelector('input'); if (first) first.focus();
    f.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Секунду…';
      if (step === 'email') {
        const em = f.email.value.trim().toLowerCase();
        try { await supa('/functions/v1/admin', { method: 'POST', body: { action: 'login', email: em } }); viewLogin('', 'code', em); }
        catch (e) { viewLogin(e.message || 'Не получилось отправить письмо', 'email', em); }
        return;
      }
      try {
        keepSession(await supa('/auth/v1/verify', { method: 'POST', body: { type: 'email', email, token: f.code.value.replace(/\s/g, '') } }), email);
        const err2 = await signIn();
        if (err2) viewLogin(err2, 'email', email); else loadLeads();
      } catch (e) {
        viewLogin(e.status === 403 || e.status === 400 ? 'Код не подошёл или устарел. Запросите новый.' : 'Не получилось войти: ' + e.message, 'code', email);
      }
    });
  }
  async function signIn() {
    try {
      const me = await fn({ action: 'me' });
      ST.user = { email: me.email };
      cfg.repo = me.repo || cfg.repo; cfg.branch = me.branch || cfg.branch;
      if (!me.github) return 'Вход работает, но в Supabase не задан секрет GITHUB_TOKEN — без него админка не может сохранять сайт.';
      await loadSite();
      render();
      return '';
    } catch (e) {
      if (e.status === 401) { localStorage.removeItem(SESSION_KEY); session = {}; return 'Этой почты нет в списке админов или вход устарел. Войдите заново.'; }
      return 'Не получилось загрузить сайт: ' + e.message;
    }
  }
  function logout() {
    if ((editsDirty() || worksDirty()) && !confirm('Есть несохранённые изменения. Всё равно выйти?')) return;
    const t = session.access_token;
    if (t) fetch(SUPA.url + '/auth/v1/logout', { method: 'POST', headers: { apikey: SUPA.anon, Authorization: 'Bearer ' + t } }).catch(() => {});
    localStorage.removeItem(SESSION_KEY); session = {}; ST.user = null; ST.edits = null; ST.works = null; ST.leads = null;
    viewLogin();
  }

  // ---------- каркас ----------
  const NAV = [['works', 'Проекты'], ['prices', 'Цены'], ['texts', 'Тексты'], ['contacts', 'Контакты'], ['leads', 'Заявки']];
  function render() {
    if (!$('#shell')) {
      $('#app').innerHTML = `<div id="shell">
        <header class="ad-top">
          <a class="ad-brand" href="${esc(cfg.site)}" target="_blank" rel="noopener" title="Открыть сайт">${LOGO}<b>LEADEX</b><span>админ</span></a>
          <nav class="ad-nav" id="nav"></nav>
          <div class="ad-user"><i class="ad-ava">${esc(ST.user.email.slice(0, 1).toUpperCase())}</i><span>${esc(ST.user.email)}</span><button class="ad-link" data-act="logout">Выйти</button></div>
        </header>
        <main class="ad-main" id="main"></main>
        <div class="ad-bar" id="bar"></div>
      </div>`;
    }
    renderNav();
    const v = { works: viewWorks, prices: viewPrices, texts: viewTexts, contacts: viewContacts, leads: viewLeads }[ST.view];
    $('#main').innerHTML = v();
    autoGrow($('#main'));
    renderBar();
    if (ST.view === 'leads' && !ST.leads && !ST.leadsErr && !ST.leadsLoading) loadLeads();
  }
  function renderNav() {
    const nav = $('#nav'); if (!nav) return;
    nav.innerHTML = NAV.map(([k, n]) => `<button class="${ST.view === k ? 'on' : ''}" data-nav="${k}">${n}${k === 'leads' ? countNew() : ''}</button>`).join('');
  }
  function renderBar() {
    const bar = $('#bar'); if (!bar) return;
    const p = dirtyParts();
    bar.className = 'ad-bar' + (p.length ? ' on' : '');
    bar.innerHTML = p.length ? `<span>Не сохранено: <b>${esc(p.join(', '))}</b></span>
      <button class="ad-btn" data-act="discard" ${ST.busy ? 'disabled' : ''}>Отменить</button>
      <button class="ad-btn ad-acc" data-act="save" ${ST.busy ? 'disabled' : ''}>${ST.busy ? 'Сохраняю…' : 'Сохранить на сайт'}</button>` : '';
  }
  function autoGrow(root) { root.querySelectorAll('textarea').forEach(grow); }
  function grow(t) { t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight + 2, 420) + 'px'; }

  // ---------- проекты ----------
  function viewWorks() {
    if (ST.sel >= 0 && ST.works[ST.sel]) return viewWork(ST.works[ST.sel], ST.sel);
    return `<div class="ad-head"><div><h1>Проекты</h1><p class="ad-mute">Первые 5 показываются на главной в «Наших последних проектах», первый — ещё и на первом экране. Порядок меняется стрелками.</p></div>
      <button class="ad-btn ad-acc" data-act="w-add">+ Добавить проект</button></div>
      <div class="ad-works">${ST.works.map((w, i) => `<article class="ad-card ad-work">
        <div class="ad-work-img">${w.shot || w.cover ? `<img src="${esc(imgSrc(w.shot || w.cover))}" alt="" loading="lazy">` : '<span>нет картинки</span>'}</div>
        <div class="ad-work-b">
          <small class="ad-mute">№${i + 1}${i < 5 ? ' · на главной' : ''}</small>
          <h3>${esc((w.ru || {}).name || 'Без названия')}</h3>
          <p class="ad-mute">${esc((w.ru || {}).niche || '')}</p>
          <div class="ad-row">
            <button class="ad-btn ad-sm" data-act="w-edit" data-i="${i}">Изменить</button>
            <button class="ad-icon" data-act="w-up" data-i="${i}" ${i === 0 ? 'disabled' : ''} title="Выше">↑</button>
            <button class="ad-icon" data-act="w-down" data-i="${i}" ${i === ST.works.length - 1 ? 'disabled' : ''} title="Ниже">↓</button>
            <button class="ad-icon ad-del" data-act="w-del" data-i="${i}" title="Удалить">✕</button>
          </div>
        </div></article>`).join('') || '<p class="ad-mute">Проектов пока нет.</p>'}</div>`;
  }
  const inp = (label, path, val, o = {}) => `<label class="ad-f${o.wide ? ' ad-wide' : ''}"><span>${label}</span>${o.area
    ? `<textarea data-w="${path}" rows="2" placeholder="${esc(o.ph || '')}">${esc(val ?? '')}</textarea>`
    : `<input data-w="${path}" value="${esc(val ?? '')}" placeholder="${esc(o.ph || '')}"${o.type ? ` type="${o.type}"` : ''}>`}${o.hint ? `<small>${o.hint}</small>` : ''}</label>`;
  function pairs(label, path, list, a, b) {
    list = list || [];
    return `<div class="ad-f ad-wide"><span>${label}</span><div class="ad-pairs">${list.map((p, i) => `<div class="ad-pair">
      <input data-w="${path}.${i}.0" value="${esc(p[0])}" placeholder="${esc(a)}"><input data-w="${path}.${i}.1" value="${esc(p[1])}" placeholder="${esc(b)}">
      <button class="ad-icon ad-del" data-act="w-pdel" data-p="${path}" data-i="${i}" title="Убрать">✕</button></div>`).join('')}
      <button class="ad-btn ad-sm" data-act="w-padd" data-p="${path}">+ Добавить строку</button></div></div>`;
  }
  function imgField(label, path, val, hint) {
    return `<div class="ad-f ad-imgf"><span>${label}</span>
      <div class="ad-img">${val ? `<img src="${esc(imgSrc(val))}" alt="">` : '<em>нет</em>'}</div>
      <div class="ad-row"><label class="ad-btn ad-sm ad-file">${val ? 'Заменить' : 'Загрузить'}<input type="file" accept="image/*" data-img="${path}"></label>
      ${val ? `<button class="ad-link" data-act="w-imgdel" data-p="${path}">убрать</button>` : ''}</div>
      ${hint ? `<small>${hint}</small>` : ''}</div>`;
  }
  function viewWork(w, i) {
    const l = ST.wlang, x = w[l] || {};
    return `<div class="ad-head"><div><button class="ad-link" data-act="w-back">← Все проекты</button><h1>${esc((w.ru || {}).name || 'Новый проект')}</h1></div>
      ${w.id ? `<a class="ad-btn" href="${esc(cfg.site)}case.html?id=${encodeURIComponent(w.id)}" target="_blank" rel="noopener">Открыть на сайте ↗</a>` : ''}</div>
      <section class="ad-card ad-sec"><h2>Основное</h2><div class="ad-grid">
        ${inp('Адрес кейса', 'id', w.id, { ph: 'aroma-team', hint: 'Латиница и дефис. Страница будет case.html?id=…' })}
        ${inp('Ссылка на сайт клиента', 'url', w.url, { ph: 'https://…' })}
        ${inp('Языки сайта', 'langs', w.langs, { ph: 'RU · UZ · EN' })}
        <label class="ad-f"><span>Тариф</span><select data-w="pack">${PACKS.map((p) => `<option value="${p}"${(w.pack || '') === p ? ' selected' : ''}>${p || '— не показывать'}</option>`).join('')}</select></label>
        ${inp('Срок, дней', 'days', w.days, { type: 'number', ph: '14' })}
      </div></section>
      <section class="ad-card ad-sec"><div class="ad-head ad-head-s"><h2>Тексты</h2>
        <div class="ad-tabs">${LANGS.map((k) => `<button class="${k === l ? 'on' : ''}" data-act="w-lang" data-l="${k}">${k.toUpperCase()}</button>`).join('')}</div></div>
        <div class="ad-grid">
        ${inp('Название', l + '.name', x.name)}
        ${inp('Ниша', l + '.niche', x.niche, { ph: 'Стоматология' })}
        ${inp('Коротко о клиенте', l + '.about', x.about, { area: true, wide: true })}
        ${inp('Задача (заголовок)', l + '.task', x.task, { area: true, wide: true, hint: 'Пусто — блок «Задача» не показывается' })}
        ${inp('Что было до нас', l + '.before', x.before, { area: true, wide: true })}
        ${pairs('Что сделали', 'done.' + l, (w.done || {})[l], 'Каталог товаров', 'Фильтр по цене и бренду')}
        ${pairs('Результаты (цифры)', l + '.results', x.results, '+40%', 'заявок за первый месяц')}
        ${inp('Отзыв клиента', l + '.review', x.review, { area: true, wide: true, hint: 'Только настоящий отзыв. Пусто — блок не показывается' })}
        </div></section>
      <section class="ad-card ad-sec"><h2>Картинки</h2>
        <p class="ad-mute">Можно загружать JPG или PNG — админка сама переведёт в WebP и сделает уменьшенную копию для телефонов.</p>
        <div class="ad-imgs">
        ${imgField('Главный скриншот', 'shot', w.shot, 'Первый экран сайта на компьютере, лучше 2016×1134')}
        ${imgField('Обложка', 'cover', w.cover, 'Если пусто — берётся главный скриншот')}
        ${(w.phones || []).map((p, k) => imgField('Телефон ' + (k + 1), 'phones.' + k, p, '')).join('')}
        <div class="ad-f ad-imgf ad-add"><span>&nbsp;</span><button class="ad-btn ad-sm" data-act="w-phone">+ Скрин с телефона</button></div>
        </div></section>
      <section class="ad-card ad-sec"><h2>Логотип</h2><div class="ad-grid">
        ${imgField('Картинка', 'logo.img', (w.logo || {}).img, 'Квадратная, до 240 px')}
        <div class="ad-grid ad-sub">
        ${inp('Подпись', 'logo.name', (w.logo || {}).name)}
        ${inp('Вторая строка', 'logo.sub', (w.logo || {}).sub)}
        ${inp('Цвет свечения', 'logo.glow', (w.logo || {}).glow || '#E01628', { type: 'color' })}
        <label class="ad-f ad-check"><input type="checkbox" data-w="logo.round" ${(w.logo || {}).round ? 'checked' : ''}><span>Круглый логотип</span></label>
        </div></div></section>
      <p class="ad-mute">Изменения попадут на сайт после кнопки «Сохранить на сайт» внизу.</p>`;
  }
  function newWork() {
    const t = { name: '', niche: '', about: '' };
    return { id: '', url: '', langs: 'RU · UZ · EN', logo: { img: '', name: '', sub: '', round: false, glow: '#E01628' }, cover: '', shot: '', phones: [], ru: { ...t }, uz: { ...t }, en: { ...t }, done: { ru: [], uz: [], en: [] } };
  }
  // Адрес кейса из названия: новый проект получает его сам, пока адрес не поправили руками
  const AUTO = new WeakSet();
  const TR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h' };
  const slug = (s) => String(s).toLowerCase().replace(/[а-яёўқғҳ]/g, (c) => TR[c] ?? '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

  async function toImage(file, maxW, kind) {
    const bmp = await createImageBitmap(file);
    const w = Math.min(bmp.width, maxW), h = Math.round(bmp.height * w / bmp.width);
    let type = 'image/webp', ext = 'webp';
    const draw = async (W, H, t) => {
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      c.getContext('2d').drawImage(bmp, 0, 0, W, H);
      return new Promise((r) => c.toBlob(r, t, 0.82));
    };
    let full = await draw(w, h, type);
    if (!full || full.type !== 'image/webp') { // старый Safari не умеет WebP
      type = kind === 'logo' ? 'image/png' : 'image/jpeg'; ext = kind === 'logo' ? 'png' : 'jpg';
      full = await draw(w, h, type);
    }
    const sm = ext === 'webp' ? await draw(Math.max(1, Math.round(w / 2)), Math.max(1, Math.round(h / 2)), type) : null;
    return { full, sm, ext };
  }
  async function upload(input) {
    const file = input.files && input.files[0]; if (!file) return;
    const w = ST.works[ST.sel], path = input.dataset.img;
    const kind = path.startsWith('logo') ? 'logo' : path.startsWith('phones') ? 'phone' : path;
    const max = { logo: 240, phone: 900, shot: 2016, cover: 2016 }[kind] || 2016;
    const box = input.closest('.ad-imgf'); box.classList.add('busy');
    try {
      const r = await toImage(file, max, kind);
      const base = `img/${slug(w.id || (w.ru || {}).name || 'work') || 'work'}-${kind}${kind === 'phone' ? '-' + (+path.split('.')[1] + 1) : ''}-${Date.now().toString(36)}`;
      const main = `${base}.${r.ext}`;
      const add = async (p, blob) => ST.uploads.set(p, { b64: bytesToB64(new Uint8Array(await blob.arrayBuffer())), url: URL.createObjectURL(blob), main: main });
      await add(main, r.full);
      if (r.sm) await add(`${base}-sm.${r.ext}`, r.sm);
      setPath(w, path, main);
      toast(`Картинка готова: ${Math.round(r.full.size / 1024)} КБ`);
    } catch (e) { toast('Не получилось обработать картинку: ' + esc(e.message), 'err'); }
    render();
  }

  // ---------- цены ----------
  function basePlans() { return ST.base.I18N.ru.plans || []; }
  function baseX() {
    const o = {}, rows = {};
    (ST.base.I18N.ru.extras || []).forEach((g, gi) => (g.items || []).forEach((row, ri) => {
      const id = (XIDS[gi] || [])[ri]; if (!id) return;
      const m = String(row[1]).match(/\d+/); o[id] = m ? +m[0] : 0; rows[id] = row;
    }));
    return { o, rows };
  }
  const priceNow = (kind, key, field) => {
    if (kind === 'plan') { const e = ST.edits.prices.plans[key] || {}; const b = basePlans().find((p) => p.name === key) || {}; return e[field] != null ? e[field] : b[field]; }
    const e = ST.edits.prices.x[key]; return e != null ? e : baseX().o[key];
  };
  function viewPrices() {
    const { rows } = baseX();
    const plan = (p) => `<tr><th>${esc(p.name)}<small>${esc(p.type || '')}</small></th>
      <td><label class="ad-money"><input type="number" min="0" data-price="plan|${esc(p.name)}|amount" value="${esc(priceNow('plan', p.name, 'amount'))}"><i>$</i></label></td>
      <td><label class="ad-money"><input type="number" min="0" data-price="plan|${esc(p.name)}|old" value="${esc(priceNow('plan', p.name, 'old') ?? '')}" placeholder="нет"><i>$</i></label></td></tr>`;
    const group = (g, gi) => `<tr class="ad-gh"><th colspan="2">${esc(g.g)}</th></tr>` + (g.items || []).map((row, ri) => {
      const id = (XIDS[gi] || [])[ri]; if (!id) return '';
      const from = /^\D*от|dan|from/i.test(rows[id][1]) ? '<em>от</em>' : '';
      return `<tr><th>${esc(row[0])}${row[2] ? `<small>${esc(row[2])}</small>` : ''}</th><td><label class="ad-money">${from}<input type="number" min="0" data-price="x|${id}" value="${esc(priceNow('x', id))}"><i>$</i></label></td></tr>`;
    }).join('');
    return `<div class="ad-head"><div><h1>Цены</h1><p class="ad-mute">Цены меняются сразу на трёх языках, в тарифах, в блоке «Интеграции» и в конструкторе.</p></div></div>
      <section class="ad-card ad-sec"><h2>Тарифы</h2>
        <table class="ad-tbl"><thead><tr><th></th><th>Цена</th><th>Старая (зачёркнутая)</th></tr></thead><tbody>${basePlans().map(plan).join('')}</tbody></table></section>
      <section class="ad-card ad-sec"><h2>Интеграции и доп. услуги</h2>
        <table class="ad-tbl"><tbody>${(ST.base.I18N.ru.extras || []).map(group).join('')}</tbody></table></section>
      <div id="mentions">${mentionsHtml()}</div>`;
  }
  function setPrice(spec, v) {
    const [kind, key, field] = spec.split('|');
    const num = v === '' ? null : Math.max(0, Math.round(+v));
    if (kind === 'plan') {
      const b = basePlans().find((p) => p.name === key) || {};
      const e = { ...(ST.edits.prices.plans[key] || {}) };
      if (num == null ? b[field] == null : num === b[field]) delete e[field];
      else e[field] = num == null ? 0 : num; // 0 у старой цены = не показывать
      if (Object.keys(e).length) ST.edits.prices.plans[key] = e; else delete ST.edits.prices.plans[key];
    } else {
      const b = baseX().o[key];
      if (num == null || num === b) delete ST.edits.prices.x[key]; else ST.edits.prices.x[key] = num;
    }
    const m = $('#mentions'); if (m) m.innerHTML = mentionsHtml();
  }
  // Цена упоминается и в обычных текстах (заголовок для поиска, «от 399 $» на первом экране…) — подсказываем, где поправить
  function priceChanges() {
    const out = [];
    basePlans().forEach((p) => { const n = priceNow('plan', p.name, 'amount'); if (n !== p.amount) out.push([p.amount, n, p.name]); });
    const { o, rows } = baseX();
    Object.keys(o).forEach((id) => { const n = priceNow('x', id); if (n !== o[id]) out.push([o[id], n, rows[id][0]]); });
    return out;
  }
  function mentionsHtml() {
    const ch = priceChanges(); if (!ch.length) return '';
    const hits = [];
    ch.forEach(([from, to, what]) => {
      const re = new RegExp(`(^|[^\\d])${from}(?=[^\\d]|$)`);
      LANGS.forEach((l) => allLeaves(l).forEach((p) => {
        const s = curText(l, p);
        if (p !== 'bd_pay_sub' && typeof s === 'string' && /\$/.test(s) && re.test(s)) hits.push({ l, p, s, from, to, what });
      }));
    });
    if (!hits.length) return '';
    return `<section class="ad-card ad-sec ad-warn"><h2>Цена встречается ещё в текстах</h2>
      <p class="ad-mute">Проверьте эти места — их можно поправить одной кнопкой.</p>
      ${hits.map((h, i) => `<div class="ad-hit"><span class="ad-tag">${h.l.toUpperCase()}</span><div><small class="ad-mute">${esc(h.what)}: ${h.from} → ${h.to} · ${esc(h.p)}</small><p>${esc(h.s)}</p></div>
        <button class="ad-btn ad-sm" data-act="p-fix" data-l="${h.l}" data-p="${esc(h.p)}" data-from="${h.from}" data-to="${h.to}">Заменить на ${h.to}</button></div>`).join('')}
      </section>`;
  }

  // ---------- тексты ----------
  const leafCache = {};
  function allLeaves(l) {
    if (leafCache[l]) return leafCache[l];
    const out = [], src = ST.base.I18N[l] || {};
    const walk = (o, p) => {
      if (typeof o === 'string') { if (!SKIP.some((r) => r.test(p))) out.push(p); }
      else if (Array.isArray(o)) o.forEach((v, i) => walk(v, p + '.' + i));
      else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
    };
    Object.keys(src).forEach((k) => { if (!UNUSED.has(k) && typeof src[k] !== 'function') walk(src[k], k); });
    return (leafCache[l] = out);
  }
  const curText = (l, p) => (Object.prototype.hasOwnProperty.call(ST.edits.texts[l], p) ? ST.edits.texts[l][p] : getPath(ST.base.I18N[l], p));
  function setText(l, p, v) {
    const b = getPath(ST.base.I18N[l], p);
    if (v === (b ?? '')) delete ST.edits.texts[l][p]; else ST.edits.texts[l][p] = v;
  }
  const secOf = (p) => SECTIONS.find((s) => s[2].test(p.split('.')[0]))[0];
  function viewTexts() {
    const ru = allLeaves('ru'), counts = {};
    ru.forEach((p) => { const s = secOf(p); counts[s] = (counts[s] || 0) + 1; });
    const changed = (p) => LANGS.some((l) => Object.prototype.hasOwnProperty.call(ST.edits.texts[l], p));
    const q = ST.tq.trim().toLowerCase();
    let list = q ? ru.filter((p) => p.toLowerCase().includes(q) || LANGS.some((l) => String(curText(l, p) ?? '').toLowerCase().includes(q)))
      : ST.tsec === '_changed' ? ru.filter(changed) : ru.filter((p) => secOf(p) === ST.tsec);
    const total = list.length; list = list.slice(0, 150);
    const nChanged = ru.filter(changed).length;
    return `<div class="ad-head"><div><h1>Тексты</h1><p class="ad-mute">Каждый текст — на трёх языках. Слова в &lt;em&gt;…&lt;/em&gt; на сайте выделены — эти метки не удаляйте.</p></div>
      <input class="ad-search" type="search" id="tq" placeholder="Поиск по текстам…" value="${esc(ST.tq)}"></div>
      <div class="ad-split">
        <aside class="ad-secs">${SECTIONS.filter((s) => counts[s[0]]).map((s) => `<button class="${!q && ST.tsec === s[0] ? 'on' : ''}" data-act="t-sec" data-s="${s[0]}">${s[1]}<i>${counts[s[0]]}</i></button>`).join('')}
          ${nChanged ? `<button class="${!q && ST.tsec === '_changed' ? 'on' : ''} ad-chg" data-act="t-sec" data-s="_changed">Изменённые<i>${nChanged}</i></button>` : ''}</aside>
        <div class="ad-texts">${list.map((p) => `<div class="ad-card ad-text${changed(p) ? ' chg' : ''}">
          <div class="ad-text-h"><code>${esc(p.replace(/\./g, ' › '))}</code>${changed(p) ? `<button class="ad-link" data-act="t-reset" data-p="${esc(p)}">вернуть как было</button>` : ''}</div>
          ${LANGS.map((l) => { const v = curText(l, p); return `<label class="ad-tl"><span>${l.toUpperCase()}</span><textarea rows="1" data-t="${l}|${esc(p)}" placeholder="${v === undefined ? 'нет перевода' : ''}">${esc(v ?? '')}</textarea></label>`; }).join('')}
          </div>`).join('') || '<p class="ad-mute">Ничего не нашлось.</p>'}
          ${total > list.length ? `<p class="ad-mute">Показаны первые ${list.length} из ${total}. Уточните поиск.</p>` : ''}</div>
      </div>`;
  }

  // ---------- контакты ----------
  const CONTACTS = [
    ['phone', 'Телефон', '+998 95 067 23 31', ''],
    ['telegram', 'Telegram', 'https://t.me/leadex_uz', ''],
    ['instagram', 'Instagram', 'https://www.instagram.com/leadex_uz/', ''],
    ['whatsapp', 'WhatsApp', 'https://wa.me/998950672331', 'Впишите # — плитка WhatsApp на сайте не показывается']
  ];
  const contactNow = (k) => (ST.edits.contacts[k] != null ? ST.edits.contacts[k] : ST.base.LEADEX[k]);
  function viewContacts() {
    return `<div class="ad-head"><div><h1>Контакты</h1><p class="ad-mute">Показываются в шапке, в блоке заявки, на страницах проектов и в данных для поиска.</p></div></div>
      <section class="ad-card ad-sec"><div class="ad-grid">${CONTACTS.map(([k, n, ph, hint]) => `<label class="ad-f ad-wide"><span>${n}</span>
        <input data-c="${k}" value="${esc(contactNow(k) ?? '')}" placeholder="${esc(ph)}">${hint ? `<small>${hint}</small>` : ''}</label>`).join('')}</div></section>`;
  }

  // ---------- заявки (таблица leads в Supabase) ----------
  const countNew = () => (ST.newCount ? `<i class="ad-badge">${ST.newCount}</i>` : '');
  const rest = async (path, opt = {}) => supa('/rest/v1/' + path, { ...opt, auth: await accessToken() });
  async function loadLeads() {
    if (ST.leadsLoading) return;
    ST.leadsLoading = true; ST.leadsErr = ''; ST.leads = null;
    try {
      ST.leads = await rest(`leads?select=*&order=created_at.desc&limit=${ST.lmore}`);
      ST.leadsAll = ST.leads.length >= ST.lmore ? null : ST.leads.length; // null — есть ещё
      ST.newCount = (await rest('leads?select=id&status=eq.new&limit=1000')).length;
    } catch (e) {
      ST.leadsErr = e.status === 404 || /relation|does not exist/i.test(e.message) ? 'nobase' : e.message;
    }
    ST.leadsLoading = false;
    if (ST.view === 'leads') render(); else renderNav();
  }
  function contactLinks(c) {
    const s = String(c || '').trim(), digits = s.replace(/[^\d+]/g, '');
    const out = [];
    if (/^@[\w.]+$/.test(s)) out.push(`<a href="https://t.me/${esc(s.slice(1))}" target="_blank" rel="noopener">Telegram</a>`);
    if (digits.replace(/\D/g, '').length >= 9) {
      out.push(`<a href="tel:${esc(digits)}">Позвонить</a>`);
      out.push(`<a href="https://t.me/${esc(digits.startsWith('+') ? digits : '+' + digits)}" target="_blank" rel="noopener">Telegram</a>`);
    }
    return out.join('');
  }
  function viewLeads() {
    if (ST.leadsErr === 'nobase') return `<div class="ad-head"><div><h1>Заявки</h1></div></div>
      <section class="ad-card ad-sec ad-warn"><h2>В базе ещё нет таблицы заявок</h2>
      <p>Запустите в Supabase → SQL Editor файл <code>supabase/migrations/20261218000000_admin.sql</code> из репозитория сайта. Пока этого нет, заявки как и раньше приходят в Telegram.</p>
      <button class="ad-btn" data-act="l-reload">Проверить ещё раз</button></section>`;
    if (ST.leadsErr) return `<div class="ad-head"><h1>Заявки</h1></div><p class="ad-err">Не получилось загрузить заявки: ${esc(ST.leadsErr)}</p><button class="ad-btn" data-act="l-reload">Ещё раз</button>`;
    if (!ST.leads) return `<div class="ad-head"><h1>Заявки</h1></div><p class="ad-mute">Загружаю заявки…</p>`;
    const q = ST.lq.trim().toLowerCase();
    const list = ST.leads.filter((x) => (ST.lfilter === 'all' || x.status === ST.lfilter) &&
      (!q || ['name', 'contact', 'business', 'need', 'note'].some((k) => String(x[k] || '').toLowerCase().includes(q))));
    const cnt = (s) => ST.leads.filter((x) => x.status === s).length;
    return `<div class="ad-head"><div><h1>Заявки</h1><p class="ad-mute">С формы, квиза и конструктора. Статус и заметка сохраняются сразу.</p></div>
      <div class="ad-row"><input class="ad-search" type="search" id="lq" placeholder="Имя, телефон, бизнес…" value="${esc(ST.lq)}"><button class="ad-btn" data-act="l-reload">Обновить</button></div></div>
      <div class="ad-tabs ad-tabs-l">${[['all', 'Все', ST.leads.length], ...STATUSES.map(([k, n]) => [k, n, cnt(k)])].map(([k, n, c]) => `<button class="${ST.lfilter === k ? 'on' : ''}" data-act="l-filter" data-f="${k}">${n} <i>${c}</i></button>`).join('')}</div>
      <div class="ad-leads">${list.map((x) => `<article class="ad-card ad-lead st-${esc(x.status)}">
        <div class="ad-lead-h"><b>${esc(x.name || 'Без имени')}</b><span class="ad-mute">${esc(fmtDate(x.created_at))}</span>
          <select data-ls="${x.id}">${STATUSES.map(([k, n]) => `<option value="${k}"${x.status === k ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
        <p class="ad-lead-c"><span>${esc(x.contact)}</span>${contactLinks(x.contact)}</p>
        <dl>${[['Что нужно', x.need], ['Бизнес', x.business], ['Детали', x.when], ['Тариф', x.pack], ['Язык', String(x.lang || '').toUpperCase()]].filter((r) => r[1]).map((r) => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}
          ${x.page ? `<dt>Страница</dt><dd>${/builder\.html\?/.test(x.page) ? `<a href="${esc(String(x.page).replace(/^https?:\/\/[^/]+\//, cfg.site))}" target="_blank" rel="noopener">Открыть сборку в конструкторе ↗</a>` : esc(x.page)}</dd>` : ''}</dl>
        <textarea data-ln="${x.id}" rows="1" placeholder="Заметка: созвонились, отправили КП…">${esc(x.note || '')}</textarea>
      </article>`).join('') || '<p class="ad-mute">Здесь пусто.</p>'}</div>
      ${ST.leadsAll === null ? `<button class="ad-btn" data-act="l-more">Показать более ранние</button>` : ''}`;
  }
  async function saveLead(id, patch) {
    const x = ST.leads.find((l) => String(l.id) === String(id)); if (!x) return;
    try {
      await rest(`leads?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: patch, headers: { Prefer: 'return=minimal' } });
      Object.assign(x, patch);
      ST.newCount = ST.leads.filter((l) => l.status === 'new').length;
      renderNav();
      toast('Сохранено');
    } catch (e) { toast('Не сохранилось: ' + esc(e.message), 'err'); }
  }

  // ---------- события ----------
  document.addEventListener('click', (ev) => {
    const nav = ev.target.closest('[data-nav]');
    if (nav) { ST.view = nav.dataset.nav; if (ST.view !== 'works') ST.sel = -1; render(); window.scrollTo(0, 0); return; }
    const b = ev.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act, i = +b.dataset.i, W = ST.works;
    const w = W && W[ST.sel];
    switch (a) {
      case 'logout': return logout();
      case 'save': return save();
      case 'discard': return discard();
      case 'w-add': W.unshift(newWork()); AUTO.add(W[0]); ST.sel = 0; ST.wlang = 'ru'; break;
      case 'w-edit': ST.sel = i; ST.wlang = 'ru'; window.scrollTo(0, 0); break;
      case 'w-back': ST.sel = -1; break;
      case 'w-up': [W[i - 1], W[i]] = [W[i], W[i - 1]]; break;
      case 'w-down': [W[i + 1], W[i]] = [W[i], W[i + 1]]; break;
      case 'w-del': if (!confirm(`Удалить проект «${(W[i].ru || {}).name || ''}»? Он пропадёт с сайта после сохранения.`)) return; W.splice(i, 1); break;
      case 'w-lang': ST.wlang = b.dataset.l; break;
      case 'w-padd': { const l = getPath(w, b.dataset.p) || []; l.push(['', '']); setPath(w, b.dataset.p, l); break; }
      case 'w-pdel': { const l = getPath(w, b.dataset.p) || []; l.splice(i, 1); if (!l.length && /\.results$/.test(b.dataset.p)) { const [lg] = b.dataset.p.split('.'); delete w[lg].results; } break; }
      case 'w-phone': (w.phones = w.phones || []).push(''); break;
      case 'w-imgdel': {
        const p = b.dataset.p;
        if (/^phones\.\d+$/.test(p)) w.phones.splice(+p.split('.')[1], 1); else setPath(w, p, '');
        break;
      }
      case 'p-fix': {
        const { l, p, from, to } = b.dataset;
        setText(l, p, String(curText(l, p)).replace(new RegExp(`(^|[^\\d])${from}(?=[^\\d]|$)`, 'g'), `$1${to}`));
        $('#mentions').innerHTML = mentionsHtml(); renderBar(); return;
      }
      case 't-sec': ST.tsec = b.dataset.s; ST.tq = ''; break;
      case 't-reset': LANGS.forEach((l) => delete ST.edits.texts[l][b.dataset.p]); break;
      case 'l-reload': ST.lmore = 100; loadLeads(); break;
      case 'l-more': ST.lmore += 100; loadLeads(); return;
      case 'login-back': return viewLogin();
      case 'l-filter': ST.lfilter = b.dataset.f; break;
      default: return;
    }
    render();
  });
  let searchT;
  document.addEventListener('input', (ev) => {
    const t = ev.target;
    if (t.tagName === 'TEXTAREA') grow(t);
    if (t.dataset.w != null) {
      const w = ST.works[ST.sel]; let v = t.type === 'checkbox' ? t.checked : t.value;
      if (t.dataset.w === 'days') { v = v === '' ? undefined : Math.max(0, Math.round(+v)); if (v === undefined) { delete w.days; renderBar(); return; } }
      if (t.dataset.w === 'id') v = v.toLowerCase().replace(/[^a-z0-9-]/g, '');
      // необязательные поля: пусто — убираем, чтобы блок не показывался на сайте
      if (v === '' && /^(pack|ru\.(task|before|review)|uz\.(task|before|review)|en\.(task|before|review))$/.test(t.dataset.w)) {
        const ks = t.dataset.w.split('.'); const o = ks.length > 1 ? w[ks[0]] : w; delete o[ks[ks.length - 1]];
      } else setPath(w, t.dataset.w, v);
      if (t.dataset.w === 'id') AUTO.delete(w);
      if (t.dataset.w === 'ru.name' && AUTO.has(w)) { w.id = slug(v); const idIn = $('[data-w="id"]'); if (idIn) idIn.value = w.id; }
      renderBar(); return;
    }
    if (t.dataset.t) { const [l, p] = t.dataset.t.split('|'); setText(l, p, t.value); t.closest('.ad-text').classList.add('chg'); renderBar(); return; }
    if (t.dataset.price) { setPrice(t.dataset.price, t.value); renderBar(); return; }
    if (t.dataset.c) {
      const k = t.dataset.c, b = ST.base.LEADEX[k];
      if (t.value.trim() === '' || t.value.trim() === b) delete ST.edits.contacts[k]; else ST.edits.contacts[k] = t.value.trim();
      renderBar(); return;
    }
    if (t.id === 'tq') { clearTimeout(searchT); searchT = setTimeout(() => { ST.tq = t.value; render(); const n = $('#tq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); return; }
    if (t.id === 'lq') { clearTimeout(searchT); searchT = setTimeout(() => { ST.lq = t.value; render(); const n = $('#lq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); }
  });
  document.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.dataset.img) return upload(t);
    if (t.dataset.w === 'pack') render();
    if (t.dataset.ls) { saveLead(t.dataset.ls, { status: t.value }); t.closest('.ad-lead').className = 'ad-card ad-lead st-' + t.value; }
    if (t.dataset.ln) { const x = ST.leads.find((l) => String(l.id) === t.dataset.ln); if (x && (x.note || '') !== t.value) saveLead(t.dataset.ln, { note: t.value.slice(0, 2000) }); }
  });
  window.addEventListener('beforeunload', (ev) => { if (editsDirty() || worksDirty()) { ev.preventDefault(); ev.returnValue = ''; } });

  // ---------- старт ----------
  // Вернулись по ссылке из письма: #access_token=…&refresh_token=…&expires_in=… или #error_description=…
  function fromLink() {
    const h = new URLSearchParams(location.hash.slice(1));
    if (!h.has('access_token') && !h.has('error_description')) return '';
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (h.has('access_token')) {
      let email = '';
      try { email = JSON.parse(atob(h.get('access_token').split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).email || ''; } catch (e) {}
      keepSession({ access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_in: +h.get('expires_in') || 3600 }, email);
      return '';
    }
    return /expired|invalid/i.test(h.get('error_description')) ? 'Ссылка устарела или уже использована. Запросите новое письмо.' : h.get('error_description');
  }

  // ссылку открыли во вкладке, где админка уже была открыта — перечитать страницу
  addEventListener('hashchange', () => { if (/access_token|error_description/.test(location.hash)) location.reload(); });

  (async () => {
    const linkErr = fromLink();
    if (linkErr) return viewLogin(linkErr);
    if (!session.refresh_token) return viewLogin();
    const err = await signIn();
    if (err) viewLogin(err);
    else loadLeads(); // чтобы на вкладке «Заявки» сразу было видно число новых
  })();

  // для проверки в тестах
  window.LXA = { writeContent, writeWorks, pretty };
})();

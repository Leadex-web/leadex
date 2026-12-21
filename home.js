// Главная страница: рисует работы, тарифы, таблицу, вопросы, шаги.
(function () {
  const { esc, CHECK, TRI, t } = LX;
  const S = { work: 0, pay: 'full', table: false, faq: 0, plan: 1, closed: {} };
  let first = true; // анимация появления только при первой отрисовке
  const $ = (id) => document.getElementById(id);

  function render() {
    const d = t(), lang = LX.lang();
    const rv = first ? 'reveal' : 'reveal seen';

    // Наши последние проекты: витрина — выбранный проект на MacBook и iPhone, слева список (до 5 работ)
    renderShowcase(rv);

    // Тарифы
    $('pay-switch').setAttribute('aria-label', d.pay_label);
    $('plans').innerHTML = d.plans.map((p, i) => {
      const tag = p.old ? d.save(p.old - p.amount) : p.badge || '';
      return `<div class="plan ${rv}${p.hot ? ' hot' : ''}">
        <div class="plan-top"><span class="plan-name">${esc(p.name)}</span>${p.hot ? `<span class="badge">${esc(d.recommend)}</span>` : ''}</div>
        <p class="ptype">${esc(p.type)}</p>
        <div class="price"><b data-price="${i}"></b><s data-old="${i}"></s></div>
        <span class="save">${esc(tag)}</span>
        <p class="term">${esc(p.term)}</p>
        <p class="who">${esc(p.who)}</p>
        <p class="note" data-note="${i}"></p>
        <div class="plan-more"><button type="button" class="pm-btn" data-more="${i}" aria-expanded="false" aria-controls="pm-${i}">${esc(d.plan_more)}<span class="faq-ic" aria-hidden="true"></span></button>
        <div class="pm-pop" id="pm-${i}" aria-hidden="true"><div><div class="pm-in">
        <p class="lead-in">${esc(p.lead)}</p>
        <ul class="checks">${p.items.map((x) => `<li>${CHECK}<span>${esc(x)}</span></li>`).join('')}</ul>
        <p class="gift">${esc(d.gifts_title)}</p>
        <ul class="checks">${p.gifts.map((x) => `<li>${CHECK}<span>${esc(x)}</span></li>`).join('')}</ul></div></div></div></div>
        <button type="button" class="btn" data-quiz>${esc(d.choose(p.name))}</button>
      </div>`;
    }).join('');
    $('prices-note').textContent = d.prices_note;

    // Интеграции отдельно
    $('extras').innerHTML = d.extras.map((g) => `<div class="xg"><p class="xg-t">${esc(g.g)}</p>${g.items.map(([n, pr, sub, inc]) =>
      `<div class="xrow"><div><b>${esc(n)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}<small class="xinc">✓ ${esc(d.inc(inc))}</small></div><i>${esc(pr)}</i></div>`).join('')}</div>`).join('');

    // Бонусы, ежемесячные услуги, выгоды
    $('monthly').innerHTML = `<h4>${esc(d.monthly_title)}</h4>${d.monthly.map(([n, pr, sub, acc]) =>
      `<div class="xrow${acc ? ' acc' : ''}"><div><b>${esc(n)}</b><small>${esc(sub)}</small></div><i>${esc(pr)}</i></div>`).join('')}`;
    $('perks').innerHTML = d.perks.map(([b, t2]) => `<p><b>${esc(b)}</b> — ${esc(t2)}</p>`).join('');

    renderTable();
    renderFaq();
    updatePay(false);

    // Шаги
    $('steps-grid').innerHTML = d.steps.map(([h, p, get], i) =>
      `<li class="stg-c ${rv}"><b aria-label="${i + 1}/${d.steps.length}">0${i + 1}</b><h3>${esc(h)}</h3><p>${esc(p)}</p>${get ? `<div class="stg-get"><small>${esc(d.steps_get)}</small>${esc(get)}</div>` : ''}</li>`).join('');

    // Контакты в финальном блоке
    const L = window.LEADEX, handle = (u) => '@' + u.replace(/\/+$/, '').split('/').pop();
    const tile = (n, label, value) => `<i aria-hidden="true"><img src="logos/${n}.svg" alt="" width="20" height="20"></i><span><small>${esc(label)}</small>${esc(value)}</span>`;
    $('contacts').innerHTML = LX.link(L.manager, tile('telegram', 'Telegram', handle(L.manager)), 'cbtn cbtn-w') + LX.link(L.instagram, tile('instagram', 'Instagram', handle(L.instagram)), 'cbtn') +
      (L.whatsapp && L.whatsapp !== '#' ? LX.link(L.whatsapp, tile('whatsapp', 'WhatsApp', d.cs_write), 'cbtn') : '') + `<a class="cbtn" href="${LX.TEL}">${tile('phone', d.cs_phone, L.phone)}</a>`;

    LX.reveal();
    first = false;
  }

  // Витрина проектов. Список слева, устройства справа; переключение без перезагрузки картинок других проектов
  function renderShowcase(rv) {
    const d = t(), lang = LX.lang(), list = window.WORKS.slice(0, 5);
    if (!list.length) { $('sc').hidden = true; return; }
    const host = (u) => String(u || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
    $('sc').innerHTML = list.map((w, i) => {
      const x = w[lang], href = `case.html?id=${encodeURIComponent(w.id)}`;
      return `<li class="pj-i ${rv}">
        <a class="pj-shot" href="${href}" aria-label="${esc(d.sc_case)}: ${esc(x.name)}" tabindex="-1">
          <span class="pj-bar" aria-hidden="true"><i></i><i></i><i></i><em>${esc(/github\.io/.test(w.url) ? x.name : host(w.url) || x.name)}</em></span>
          <img src="${esc(w.shot || w.cover || '')}" alt="" loading="lazy" width="2016" height="1134">
        </a>
        <div class="pj-info">
          <p class="pj-meta"><b>0${i + 1}</b><span aria-hidden="true"></span>${esc(x.niche)}</p>
          <h3>${esc(x.name)}</h3>
          <p class="pj-about">${esc(x.about || '')}</p>
          <div class="pj-btns"><a class="btn btn-acc" href="${href}">${esc(d.sc_case)} <span aria-hidden="true">→</span></a>${w.url ? LX.link(w.url, `${esc(/github\.io/.test(w.url) ? d.pj_open : host(w.url))} <span aria-hidden="true">↗</span>`, 'pj-url') : ''}</div>
        </div>
      </li>`;
    }).join('');
  }

  // Цены: «Сразу 100%» — со скидкой 5%, «Частями» — полная
  const shown = {};
  function updatePay(anim) {
    const d = t(), full = S.pay === 'full';
    document.querySelectorAll('[data-pay]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pay === S.pay)));
    d.plans.forEach((p, i) => {
      const to = full ? Math.round(p.amount * 0.95) : p.amount, from = shown[i] ?? to;
      shown[i] = to;
      const els = document.querySelectorAll(`[data-price="${i}"]`);
      document.querySelectorAll(`[data-old="${i}"]`).forEach((e) => { e.textContent = d.usd(p.amount); e.classList.toggle('off', !full); });
      document.querySelectorAll(`[data-note="${i}"]`).forEach((e) => { e.textContent = full ? d.note_full(p.amount) : d.note_split(p.amount / 2); });
      if (!anim || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach((e) => { e.textContent = d.usd(to); }); return; }
      els.forEach((e) => { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); });
      const t0 = performance.now();
      (function step(now) {
        if (shown[i] !== to) return; // уже переключили обратно
        const k = Math.min(1, Math.max(0, (now - t0) / 500)), v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
        els.forEach((e) => { e.textContent = t().usd(v); });
        if (k < 1) requestAnimationFrame(step);
      })(t0);
      setTimeout(() => { if (shown[i] === to) els.forEach((e) => { e.textContent = t().usd(to); }); }, 650);
    });
  }

  // Сравнение тарифов: группы сворачиваются, на телефоне виден один выбранный тариф
  const cell = (c) => (c === '✓' ? '<span class="yes" role="img" aria-label="✓">' + CHECK + '</span>' : c === '—' ? '<span class="no">—</span>' : esc(c));
  function renderTable() {
    const d = t(), hot = d.plans.findIndex((p) => p.hot);
    $('table-btn').textContent = S.table ? d.table_hide : d.table_show;
    $('table-btn').setAttribute('aria-expanded', String(S.table));
    $('table-box').hidden = !S.table;
    $('table-box').dataset.sel = S.plan;
    $('table-box').innerHTML = `<div class="cmp-tabs" role="group" aria-label="${esc(d.prices_eyebrow)}">${d.plans.map((p, i) => `<button type="button" data-plan="${i}" aria-pressed="${i === S.plan}">${esc(p.name)}</button>`).join('')}</div>
      <table><thead><tr><th scope="col">${esc(d.table_what)}</th>${d.plans.map((p, i) => `<th scope="col"${i === hot ? ' class="g"' : ''}>${esc(p.name)}<small data-price="${i}"></small></th>`).join('')}</tr></thead>` +
      d.cmp.map((g, gi) => `<tbody${S.closed[gi] ? ' class="shut"' : ''}><tr class="grp"><th colspan="5"><button type="button" data-grp="${gi}" aria-expanded="${!S.closed[gi]}">${esc(g.g)}<span aria-hidden="true"></span></button></th></tr>` +
        g.rows.map((r) => `<tr>${r.map((c, i) => `<td${i === hot + 1 ? ' class="g"' : ''}>${i ? cell(c) : esc(c)}</td>`).join('')}</tr>`).join('') + '</tbody>').join('') + '</table>';
  }

  function renderFaq() {
    $('faq').innerHTML = t().faq.map(([q, a], i) => {
      const open = S.faq === i;
      return `<div class="faq-item lg${open ? ' open' : ''}"><button type="button" data-faq="${i}" aria-expanded="${open}" aria-controls="faq-${i}"><span>${esc(q)}</span><span class="faq-ic" aria-hidden="true"></span></button>
        <div class="faq-a" id="faq-${i}" role="region" aria-hidden="${!open}"><div><p>${esc(a)}</p></div></div></div>`;
    }).join('');
  }
  // Открыть/закрыть ответ без перерисовки — так работает плавная анимация из site.css
  function setFaq(i) {
    S.faq = S.faq === i ? -1 : i;
    document.querySelectorAll('#faq .faq-item').forEach((el, k) => {
      const open = S.faq === k;
      el.classList.toggle('open', open);
      el.querySelector('button').setAttribute('aria-expanded', open);
      el.querySelector('.faq-a').setAttribute('aria-hidden', !open);
    });
  }

  // Тарифы: «Что входит» выезжает панелью поверх карточки, карточки не растягиваются. Открыт один список за раз.
  function setMore(i) {
    document.querySelectorAll('#plans .plan').forEach((card, k) => {
      const open = k === i;
      card.classList.toggle('more-open', open);
      card.querySelector('[data-more]').setAttribute('aria-expanded', open);
      card.querySelector('.pm-pop').setAttribute('aria-hidden', !open);
    });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.querySelector('#plans .more-open')) setMore(-1); });

  // «Интеграции и доп. услуги»: блок плавно раскрывается и сворачивается по высоте (как ответы в «Условиях работы»)
  document.querySelectorAll('details.extras').forEach((el) => {
    const sum = el.querySelector('summary');
    el.classList.toggle('is-open', el.open);
    sum.addEventListener('click', (e) => {
      e.preventDefault();
      if (el._anim) el._anim.cancel();
      const opening = !el.classList.contains('is-open');
      const from = el.offsetHeight;
      el.classList.toggle('is-open', opening);
      if (opening) el.open = true;
      el.open = false; const closedH = el.offsetHeight; el.open = true;
      const to = opening ? el.offsetHeight : closedH;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.open = opening; return; }
      el.style.overflow = 'hidden';
      el._anim = el.animate({ height: [from + 'px', to + 'px'] }, { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
      el._anim.onfinish = () => { el._anim = null; el.style.overflow = ''; el.open = opening; };
      el._anim.oncancel = () => { el._anim = null; el.style.overflow = ''; };
    });
  });

  document.addEventListener('click', (e) => {
    const more = e.target.closest('[data-more]');
    if (more) { setMore(more.closest('.plan').classList.contains('more-open') ? -1 : +more.dataset.more); return; }
    if (!e.target.closest('.pm-pop') && document.querySelector('#plans .more-open')) setMore(-1);
    const card = e.target.closest('#sc a[href^="case.html"]');
    if (card) { // запомнить место, чтобы кнопка «Назад» вернула сюда же
      try { sessionStorage.setItem('lx-home-y', String(Math.round(scrollY - $('works').offsetTop))); } catch (_) {}
    }
    const pay = e.target.closest('[data-pay]');
    if (pay) { S.pay = pay.dataset.pay; updatePay(true); return; }
    if (e.target.closest('#table-btn')) { S.table = !S.table; renderTable(); updatePay(false); return; }
    const g = e.target.closest('[data-grp]');
    if (g) { const i = +g.dataset.grp; S.closed[i] = !S.closed[i]; renderTable(); updatePay(false); document.querySelector(`[data-grp="${i}"]`).focus(); return; }
    const pl = e.target.closest('[data-plan]');
    if (pl) { S.plan = +pl.dataset.plan; renderTable(); updatePay(false); document.querySelector(`[data-plan="${S.plan}"]`).focus(); return; }
    const f = e.target.closest('[data-faq]');
    if (f) setFaq(+f.dataset.faq);
  });

  LX.init(true);
  LX.onLang(render);
  LX.applyStatic();
  render();

  // Возврат со страницы проекта — в то же место
  try {
    if (sessionStorage.getItem('lx-restore')) {
      sessionStorage.removeItem('lx-restore');
      history.scrollRestoration = 'manual';
      const back = () => LX.scrollTo($('works').offsetTop + +sessionStorage.getItem('lx-home-y'));
      back(); setTimeout(back, 60); addEventListener('load', () => { back(); setTimeout(() => { history.scrollRestoration = 'auto'; }, 500); });
    }
  } catch (_) {}
})();

// Главная страница: рисует работы, тарифы, таблицу, вопросы, шаги, команду.
(function () {
  const { esc, CHECK, TRI, t } = LX;
  const S = { pay: 'full', table: false, faq: 0 };
  let first = true; // анимация появления только при первой отрисовке
  const $ = (id) => document.getElementById(id);

  function render() {
    const d = t(), lang = LX.lang();
    const rv = first ? 'reveal' : 'reveal seen';

    // Бегущая строка (дважды, чтобы крутилась без шва)
    const items = d.marquee.map((m) => `<span>${esc(m)}${TRI}</span>`).join('');
    $('track').innerHTML = `<div style="display:flex">${items}</div><div style="display:flex">${items}</div>`;

    // Работы
    $('works-grid').innerHTML = window.WORKS.map((w) => {
      const x = w[lang];
      const img = w.cover ? `<img src="${esc(w.cover)}" alt="${esc(x.name)}" loading="lazy">` : esc(d.shot);
      return `<a class="card ${rv}" href="case.html?id=${encodeURIComponent(w.id)}">
        <div class="shot">${img}</div>
        <div class="card-body"><div><b>${esc(x.name)}</b><small>${esc(x.niche)}</small></div><span class="pill">${esc(w.pack)}</span></div>
      </a>`;
    }).join('');

    // Переключатель оплаты
    $('pay-switch').setAttribute('aria-label', d.pay_label);
    document.querySelectorAll('[data-pay]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pay === S.pay)));

    // Тарифы
    $('plans').innerHTML = d.plans.map((p) => {
      const note = S.pay === 'split' ? d.note_split(p.amount / 2) : d.note_full(p.amount);
      const old = p.old ? `<s>${p.old} $</s>` : '';
      const tag = p.old ? `<span class="save">${esc(d.save(p.old - p.amount))}</span>` : `<span class="save">${esc(p.badge || '')}</span>`;
      return `<div class="plan ${rv}${p.hot ? ' hot' : ''}">
        <div class="plan-top"><span class="plan-name">${esc(p.name)}</span>${p.hot ? `<span class="badge">${esc(d.recommend)}</span>` : ''}</div>
        <p class="ptype">${esc(p.type)}</p>
        <div class="price"><b>${p.amount} $</b>${old}</div>
        ${tag}
        <p class="term">${esc(p.term)}</p>
        <p class="who">${esc(p.who)}</p>
        <p class="note">${esc(note)}</p>
        <button type="button" class="btn" data-quiz>${esc(d.choose(p.name))}</button>
        <hr>
        <p class="lead-in">${esc(p.lead)}</p>
        <ul class="checks">${p.items.map((i) => `<li>${CHECK}<span>${esc(i)}</span></li>`).join('')}</ul>
        <p class="gift">${esc(d.gifts_title)}</p>
        <ul class="checks">${p.gifts.map((i) => `<li>${CHECK}<span>${esc(i)}</span></li>`).join('')}</ul>
      </div>`;
    }).join('');
    $('free-all').textContent = d.free_all;
    $('prices-note').textContent = d.prices_note;

    // Интеграции отдельно
    $('extras').innerHTML = d.extras.map((g) => `<div class="xg"><p class="xg-t">${esc(g.g)}</p>${g.items.map(([n, pr, sub]) =>
      `<div class="xrow"><div><b>${esc(n)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</div><i>${esc(pr)}</i></div>`).join('')}</div>`).join('');

    // Бонусы, ежемесячные услуги, выгоды
    $('bonus').innerHTML = `<h4>${esc(d.bonus_title)}</h4><ul>${d.bonus.map((b) => `<li>${CHECK}<span>${esc(b)}</span></li>`).join('')}</ul>`;
    $('monthly').innerHTML = `<h4>${esc(d.monthly_title)}</h4>${d.monthly.map(([n, pr, sub, acc]) =>
      `<div class="xrow${acc ? ' acc' : ''}"><div><b>${esc(n)}</b><small>${esc(sub)}</small></div><i>${esc(pr)}</i></div>`).join('')}`;
    $('perks').innerHTML = d.perks.map(([b, t2]) => `<p><b>${esc(b)}</b> — ${esc(t2)}</p>`).join('');

    // Таблица
    $('table-btn').textContent = S.table ? d.table_hide : d.table_show;
    $('table-btn').setAttribute('aria-expanded', String(S.table));
    $('table-box').hidden = !S.table;
    const hotI = d.plans.findIndex((p) => p.hot) + 1;
    const cls = (i) => (i === hotI ? ' class="g"' : '');
    $('table-box').innerHTML = `<table><thead><tr><th scope="col">${esc(d.table_what)}</th>${d.plans.map((p, i) => `<th scope="col"${cls(i + 1)}>${esc(p.name)}</th>`).join('')}</tr></thead><tbody>` +
      d.rows.map((r) => `<tr>${r.map((c, i) => `<td${cls(i)}>${esc(c)}</td>`).join('')}</tr>`).join('') + '</tbody></table>';

    // Вопросы
    $('faq').innerHTML = d.faq.map(([q, a], i) => {
      const open = S.faq === i;
      return `<div class="faq-item"><button type="button" data-faq="${i}" aria-expanded="${open}" aria-controls="faq-${i}"><span>${esc(q)}</span><span aria-hidden="true">${open ? '−' : '+'}</span></button>
        <p id="faq-${i}" ${open ? '' : 'hidden'}>${esc(a)}</p></div>`;
    }).join('');

    // Шаги
    $('steps-grid').innerHTML = d.steps.map(([h, p], i) =>
      `<div class="step ${rv}"><b>0${i + 1}</b><h4>${esc(h)}</h4><p>${esc(p)}</p></div>`).join('');

    // Команда (фото: положите img/rishat.jpg и img/nail.jpg и впишите пути ниже)
    const photos = ['', ''];
    $('team-grid').innerHTML = d.team.map(([n, r, p], i) =>
      `<div class="person ${rv}"><div class="photo">${photos[i] ? `<img src="${photos[i]}" alt="${esc(n)}">` : esc(d.photo)}</div>
        <div><h4>${esc(n)}</h4><div class="role">${esc(r)}</div><p>${esc(p)}</p></div></div>`).join('');

    LX.reveal();
    first = false;
  }

  document.addEventListener('click', (e) => {
    const pay = e.target.closest('[data-pay]');
    if (pay) { S.pay = pay.dataset.pay; render(); return; }
    if (e.target.closest('#table-btn')) { S.table = !S.table; render(); return; }
    const f = e.target.closest('[data-faq]');
    if (f) { const i = +f.dataset.faq; S.faq = S.faq === i ? -1 : i; render(); document.querySelector(`[data-faq="${i}"]`).focus(); }
  });

  LX.init(true);
  LX.onLang(render);
  LX.applyStatic();
  render();
})();

// Страница одной работы: case.html?id=dental-1
(function () {
  const { esc, CHECK, t } = LX;
  const list = window.WORKS;
  const id = new URLSearchParams(location.search).get('id');
  const idx = Math.max(0, list.findIndex((w) => w.id === id));
  const w = list[idx];
  const next = list[(idx + 1) % list.length];
  const img = (src, alt, ph) => (src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : esc(ph));

  function render() {
    const d = t(), lang = LX.lang(), x = w[lang], nx = next[lang];
    document.title = `${x.name} — Leadex`;
    let no = 0;
    const num = (s) => s.replace(/^\d+/, () => String(++no).padStart(2, '0')); // номера разделов по порядку
    const lab = (s) => `<p class="eyebrow" style="margin:0">${esc(num(s))}</p>`;

    document.getElementById('case').innerHTML = `
    <section class="wrap case-top">
      <a class="back-fix lg" href="index.html#works" data-home>${esc(d.c_back)}</a>
      <div class="tags"><span class="pill-line">${esc(x.niche)}</span>${w.pack ? `<span class="pill" style="font-size:14px;padding:6px 14px">${esc(w.pack)}</span>` : ''}</div>
      <h1>${esc(x.name)}</h1>
      <p class="soft" style="margin:24px 0 0;font-size:20px;line-height:1.55;max-width:680px">${esc(x.about)}</p>
      <div class="facts small" style="margin-top:56px">
        <div><span>${esc(d.c_niche)}</span><b>${esc(x.niche)}</b></div>
        ${w.pack ? `<div><span>${esc(d.c_pack)}</span><b>${esc(w.pack)}</b></div>` : ''}
        ${w.days ? `<div><span>${esc(d.c_term)}</span><b>${esc(w.days)} ${esc(d.c_days)}</b></div>` : ''}
        <div><span>${esc(d.c_langs)}</span><b>${esc(w.langs || 'RU · UZ · EN')}</b></div>
      </div>
    </section>

    <section class="wrap" style="padding-bottom:80px">
      <div class="big-shot">${img(w.shot, x.name, d.c_shot)}</div>
      ${w.url ? `<div style="margin-top:16px;display:flex;justify-content:flex-end"><a class="btn btn-line" href="${esc(w.url)}" target="_blank" rel="noopener">${esc(d.c_open)}</a></div>` : ''}
    </section>

    ${x.task ? `<section class="wrap sec row">
      <div>${lab(d.c_task)}</div>
      <div><h2>${esc(x.task)}</h2><p class="soft">${esc(x.before || '')}</p></div>
    </section>` : ''}

    <section class="wrap sec row">
      <div>${lab(d.c_did)}</div>
      <div class="done-grid">${w.done[lang].map(([a, b]) => `<div>${CHECK.replace('<svg', '<svg stroke="#C8F23B" style="flex-shrink:0;margin-top:2px"')}<div><b>${esc(a)}</b><small>${esc(b)}</small></div></div>`).join('')}</div>
    </section>

    <section class="wrap sec" style="border-top:1px solid var(--line)">
      <p class="eyebrow" style="margin-bottom:32px">${esc(num(d.c_phone))}</p>
      <div class="phones">${w.phones.map((p, i) => `<div class="phone">${img(p, x.name, d.c_screen(i + 1))}</div>`).join('')}</div>
    </section>

    ${x.results || x.review ? `<section class="wrap sec" style="border-top:1px solid var(--line)">
      <p class="eyebrow" style="margin-bottom:32px">${esc(num(d.c_result))}</p>
      <div class="results">
        ${(x.results || []).map(([n, s]) => `<div><b>${esc(n)}</b><span>${esc(s)}</span></div>`).join('')}
        ${w.days ? `<div><b>${esc(w.days)} ${esc(d.c_days)}</b><span>${esc(d.c_from_brief)}</span></div>` : ''}
      </div>
      ${x.review ? `<figure class="quote">
        <blockquote>«${esc(x.review)}»</blockquote>
        <figcaption><div class="ava">${w.avatar ? `<img src="${esc(w.avatar)}" alt="">` : '[…]'}</div><div><div style="font-weight:600">${esc(x.person)}</div><div class="muted" style="font-size:15px">${esc(x.role)}</div></div></figcaption>
      </figure>` : ''}
    </section>` : ''}

    <section class="wrap sec" style="border-top:1px solid var(--line)">
      <a class="next" href="case.html?id=${encodeURIComponent(next.id)}">
        <div><div class="muted" style="font-size:15px">${esc(d.c_next)}</div><b>${esc(nx.name)} · ${esc(nx.niche)}</b></div>
        <span class="h" style="font-size:40px;color:var(--acc)" aria-hidden="true">→</span>
      </a>
    </section>

    <section class="wrap" style="padding-bottom:80px">
      <div style="margin-bottom:32px"><a class="btn btn-glass" href="index.html#works" data-home>${esc(d.c_all)}</a></div>
      <div class="cta">
        <div><h2>${esc(d.c_cta)}</h2><p>${esc(d.c_cta_sub)}</p></div>
        <button type="button" class="btn btn-dark" data-quiz style="font-size:17px;padding:18px 32px"><span>${esc(d.cta_btn)}</span> <span class="arrow" aria-hidden="true">→</span></button>
      </div>
    </section>`;
  }

  // «Назад» и «Все проекты»: на главную, в то же место, откуда ушли
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-home]');
    if (!a) return;
    try { if (sessionStorage.getItem('lx-home-y') !== null) { sessionStorage.setItem('lx-restore', '1'); a.href = 'index.html'; } } catch (_) {}
  });

  LX.init(false);
  LX.onLang(render);
  LX.applyStatic();
  render();
})();

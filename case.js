// Страница одной работы: case.html?id=dental-1
(function () {
  const { esc, CHECK, t } = LX;
  const list = window.WORKS;
  const id = new URLSearchParams(location.search).get('id');
  const idx = Math.max(0, list.findIndex((w) => w.id === id));
  const w = list[idx];
  const next = list[(idx + 1) % list.length];
  // Для .webp рядом лежит уменьшенная копия «-sm.webp» (делает tools/webp.py) — телефон грузит её. Нет копии — берётся обычная.
  const img = (src, alt, ph, o = {}) => {
    if (!src) return esc(ph);
    const sm = /\.webp$/.test(src) && o.w ? ` srcset="${esc(src.replace(/\.webp$/, '-sm.webp'))} ${o.w / 2}w, ${esc(src)} ${o.w}w" sizes="${o.sizes}" onerror="if(this.srcset)this.removeAttribute('srcset')"` : '';
    return `<img src="${esc(src)}"${sm} alt="${esc(alt)}"${o.first ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  };
  const SHOT = { w: 2016, sizes: '(max-width: 1240px) 100vw, 1200px', first: true }, PHONE = { w: 780, sizes: '(max-width: 560px) 90vw, 360px' };

  function render() {
    const d = t(), lang = LX.lang(), x = w[lang], nx = next[lang];
    document.title = `${x.name} — ${x.niche} — Leadex`;
    const md = document.querySelector('meta[name="description"]'); if (md && x.about) md.content = x.about;
    let no = 0;
    const num = (s) => s.replace(/^\d+/, () => String(++no).padStart(2, '0')); // номера разделов по порядку
    const lab = (s) => `<p class="chip" style="margin:0"><i></i><span>${esc(num(s))}</span></p>`;
    const accent = (s) => esc(s).replace(/(\S+)$/, '<i>$1</i>'); // последнее слово — курсивом, как на главной
    const host = /github\.io/.test(w.url) ? x.name : w.url ? w.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : x.name.toLowerCase().replace(/\s+/g, '') + '.uz';

    document.getElementById('case').innerHTML = `
    <section class="wrap case-top">
      <a class="back-fix" href="${LX.home()}#works" data-home>${esc(d.c_back)}</a>
      <div class="tags"><p class="chip"><i></i><span>${esc(d.works_title)}</span></p>${w.pack ? `<span class="pill" style="font-size:14px;padding:6px 14px">${esc(w.pack)}</span>` : ''}</div>
      <h1 class="in">${esc(x.name)}<span class="sub"><i>${esc(x.niche)}.</i></span></h1>
      <p class="v-lead in" style="animation-delay:.15s">${esc(x.about)}</p>
      <div class="facts small in" style="margin-top:56px;animation-delay:.3s">
        <div><span>${esc(d.c_niche)}</span><b>${esc(x.niche)}</b></div>
        ${w.pack ? `<div><span>${esc(d.c_pack)}</span><b>${esc(w.pack)}</b></div>` : ''}
        ${w.days ? `<div><span>${esc(d.c_term)}</span><b>${esc(w.days)} ${esc(d.c_days)}</b></div>` : ''}
        <div><span>${esc(d.c_langs)}</span><b>${esc(w.langs || 'RU · UZ · EN')}</b></div>
      </div>
    </section>

    <section class="wrap" style="padding-bottom:80px">
      <div class="shot-frame">
        <div class="shot-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(host)}</span></div>
        <div class="big-shot">${img(w.shot, x.name, d.c_shot, SHOT)}</div>
      </div>
      ${w.url ? `<div style="margin-top:20px;display:flex;justify-content:flex-end"><a class="btn btn-acc" href="${esc(w.url)}" target="_blank" rel="noopener">${esc(d.c_open)}</a></div>` : ''}
    </section>

    ${x.task ? `<section class="wrap sec row">
      <div>${lab(d.c_task)}</div>
      <div><h2>${esc(x.task)}</h2><p class="soft">${esc(x.before || '')}</p></div>
    </section>` : ''}

    <section class="wrap sec row">
      <div>${lab(d.c_did)}</div>
      <div class="done-grid">${w.done[lang].map(([a, b]) => `<div>${CHECK.replace('<svg', '<svg style="flex-shrink:0;margin-top:2px"')}<div><b>${esc(a)}</b><small>${esc(b)}</small></div></div>`).join('')}</div>
    </section>

    <section class="wrap sec" style="border-top:1px solid var(--line)">
      <p class="chip" style="margin-bottom:32px"><i></i><span>${esc(num(d.c_phone))}</span></p>
      <div class="phones">${w.phones.map((p, i) => `<div class="phone">${img(p, x.name, d.c_screen(i + 1), PHONE)}</div>`).join('')}</div>
    </section>

    ${x.results || x.review ? `<section class="wrap sec" style="border-top:1px solid var(--line)">
      <p class="chip" style="margin-bottom:32px"><i></i><span>${esc(num(d.c_result))}</span></p>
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
      <div style="margin-bottom:32px"><a class="btn btn-line" href="${LX.home()}#works" data-home>${esc(d.c_all)}</a></div>
      <div class="cta">
        <div><h2>${accent(d.c_cta)}</h2><p>${esc(d.c_cta_sub)}</p></div>
        <button type="button" class="btn" data-quiz><span>${esc(d.cta_btn)}</span> <span class="arrow" aria-hidden="true">→</span></button>
      </div>
    </section>`;
  }

  // «Назад» и «Все проекты»: на главную, в то же место, откуда ушли
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-home]');
    if (!a) return;
    try { if (sessionStorage.getItem('lx-home-y') !== null) { sessionStorage.setItem('lx-restore', '1'); a.href = LX.home(); } } catch (_) {}
  });

  LX.init(false);
  LX.onLang(render);
  LX.applyStatic();
  render();
})();

// Анимации в духе библиотеки motionsites: заголовки по словам, свет за курсором,
// 3D-наклон карточек, магнитные кнопки, текст загорается при прокрутке.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fine = matchMedia('(pointer: fine)').matches;

  // 1. Заголовки проявляются по словам из размытия
  const SPLIT = '.v-hero h1, .v-h, .v-h3, .v-cta-main h2';
  function split(el) {
    let n = 0;
    (function walk(node) {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const s = document.createElement('span'); s.className = 'sw'; s.style.setProperty('--i', n++); s.textContent = p;
            frag.appendChild(s);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && !c.classList.contains('sw')) walk(c);
      });
    })(el);
    el.classList.add('split');
  }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('go'); io.unobserve(e.target); }
  }), { threshold: 0.3 });
  function prepare(instant) {
    document.querySelectorAll(SPLIT).forEach((el) => {
      if (el.querySelector('.sw')) return;
      split(el);
      if (instant) el.classList.add('go'); else io.observe(el);
    });
  }
  prepare(false);
  LX.onLang(() => prepare(true));

  // 2. Текст загорается по словам при прокрутке
  document.querySelectorAll('.v-p').forEach((p) => p.classList.add('lit'));
  function litWords() {
    document.querySelectorAll('.v-p.lit').forEach((p) => {
      if (!p.querySelector('.lw')) p.innerHTML = p.textContent.split(/(\s+)/).map((w) => /^\s+$/.test(w) ? w : `<span class="lw">${LX.esc(w)}</span>`).join('');
    });
  }
  litWords(); LX.onLang(() => setTimeout(litWords, 0));
  function onScroll() {
    const vh = innerHeight;
    document.querySelectorAll('.v-p.lit').forEach((p) => {
      const r = p.getBoundingClientRect();
      const k = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.45)));
      const ws = p.querySelectorAll('.lw'), on = Math.round(ws.length * k);
      ws.forEach((w, i) => w.classList.toggle('on', i < on));
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  if (!fine) return;

  // 3. Свет за курсором на стеклянных карточках + 3D-наклон
  const LIGHT = '.glass, .plan, .card, .extras, .person';
  const TILT = '.plan, .card, .bc';
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest(LIGHT);
    if (el) {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
    const t = e.target.closest(TILT);
    if (t) {
      const r = t.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      t.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    }
    // 4. Магнитные кнопки
    const b = e.target.closest('.btn-acc, .head-cta, .cta-form .btn');
    if (b) {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * 10}px, ${((e.clientY - r.top) / r.height - 0.5) * 8}px)`;
    }
  }, { passive: true });
  document.addEventListener('pointerout', (e) => {
    const t = e.target.closest(TILT); if (t && !t.contains(e.relatedTarget)) t.style.transform = '';
    const b = e.target.closest('.btn-acc, .head-cta, .cta-form .btn'); if (b && !b.contains(e.relatedTarget)) b.style.transform = '';
  });
})();

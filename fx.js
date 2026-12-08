// Эффекты Leadex: заставка, поле точек, курсор, наклон карточек, магнитные кнопки,
// бегущая строка от прокрутки, счётчики, переходы между страницами.
(function () {
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ss = {
    get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} },
    del: (k) => { try { sessionStorage.removeItem(k); } catch (e) {} }
  };
  const done = () => { html.classList.remove('fx-cover', 'fx-cover-lime', 'fx-hold'); html.classList.add('fx-go'); };
  if (reduce) { done(); return; }
  html.classList.add('fx');

  const fine = matchMedia('(pointer: fine)').matches;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const lang = () => (window.LX ? LX.lang() : 'ru');

  // ---------- Заголовок по словам ----------
  function split(el) {
    if (!el || el.dataset.fxSplit === el.innerHTML) return;
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'fx-w';
            const wi = document.createElement('span'); wi.className = 'fx-wi'; wi.style.setProperty('--i', i++); wi.textContent = part;
            w.appendChild(wi); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('fx-w')) walk(n);
      });
    };
    walk(el);
    el.dataset.fxSplit = el.innerHTML;
  }
  const splitAll = () => document.querySelectorAll('.hero h1, .case-top h1').forEach(split);

  // ---------- Счётчики цифр ----------
  function counters() {
    document.querySelectorAll('.hero .facts b').forEach((el, k) => {
      const text = el.textContent; const nums = text.match(/\d+/g);
      if (!nums) return;
      const t0 = performance.now() + k * 120, dur = 1400;
      const tick = (now) => {
        const p = Math.min(1, Math.max(0, (now - t0) / dur));
        let j = 0;
        el.textContent = text.replace(/\d+/g, () => Math.round(+nums[j++] * ease(p)));
        if (p < 1) requestAnimationFrame(tick); else el.textContent = text;
      };
      requestAnimationFrame(tick);
    });
  }

  function go() { done(); setTimeout(counters, 500); }

  // ---------- Заставка / переход ----------
  function intro() {
    const fromLink = ss.get('fx-trans');
    ss.del('fx-trans');
    if (fromLink) {
      const w = document.createElement('div'); w.className = 'fx-wipe'; w.style.transform = 'none';
      document.body.appendChild(w); html.classList.remove('fx-cover', 'fx-cover-lime');
      w.animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: 650, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).onfinish = () => w.remove();
      setTimeout(go, 250);
      return;
    }
    if (ss.get('fx-intro')) { go(); return; }
    ss.set('fx-intro', '1');

    const ov = document.createElement('div'); ov.className = 'fx-ov'; ov.setAttribute('aria-hidden', 'true');
    ov.innerHTML = '<svg width="64" height="64" viewBox="0 0 28 28"><path class="a" d="M4 24 L12 4 L16 4 L8 24 Z" fill="#fff"/><path class="b" d="M15 24 L22 24 L18.5 15 Z" fill="#C8F23B"/></svg>' +
      '<div class="fx-word">' + 'LEADEX'.split('').map((c, i) => `<span style="animation-delay:${0.45 + i * 0.06}s">${c}</span>`).join('') + '</div>' +
      '<div class="fx-count"><span>0</span><i>%</i></div>';
    const wipe = document.createElement('div'); wipe.className = 'fx-wipe';
    document.body.append(ov, wipe);
    html.classList.remove('fx-cover', 'fx-cover-lime');

    const num = ov.querySelector('.fx-count span'), t0 = performance.now();
    const count = (now) => { const p = Math.min(1, (now - t0) / 1300); num.textContent = Math.round(ease(p) * 100); if (p < 1) requestAnimationFrame(count); };
    requestAnimationFrame(count);

    setTimeout(() => {
      wipe.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).onfinish = () => {
        ov.remove();
        go();
        wipe.animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: 650, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).onfinish = () => wipe.remove();
      };
    }, 1450);
  }

  // Уход на другую страницу — салатовая шторка
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
    e.preventDefault();
    const w = document.createElement('div'); w.className = 'fx-wipe'; document.body.appendChild(w);
    w.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).onfinish = () => {
      ss.set('fx-trans', '1'); location.href = url.href;
    };
  });
  addEventListener('pageshow', (e) => { if (e.persisted) { document.querySelectorAll('.fx-wipe').forEach((w) => w.remove()); done(); } });

  // ---------- Поле точек ----------
  function field() {
    const hero = document.getElementById('top');
    if (!hero || !hero.classList.contains('hero')) return;
    const c = document.createElement('canvas'); c.className = 'fx-field'; c.setAttribute('aria-hidden', 'true');
    document.body.prepend(c);
    const ctx = c.getContext('2d');
    let W = 0, H = 0, dpr = 1, dots = [], visible = true;
    const P = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const waves = [];
    const GAP = innerWidth < 600 ? 26 : 32;

    function size() {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = document.documentElement.clientWidth;
      H = hero.offsetTop + hero.offsetHeight + 60;
      c.width = W * dpr; c.height = H * dpr; c.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < H; y += GAP) for (let x = GAP / 2; x < W; x += GAP) dots.push(x, y);
    }
    size(); addEventListener('resize', size);
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(hero);

    addEventListener('pointermove', (e) => { P.tx = e.pageX; P.ty = e.pageY; if (P.x < -1000) { P.x = P.tx; P.y = P.ty; } }, { passive: true });
    addEventListener('pointerdown', (e) => { if (e.pageY < H) waves.push({ x: e.pageX, y: e.pageY, t: performance.now() }); });
    // Сама «стреляет» волной, если человек не двигает мышь (и на телефоне)
    setInterval(() => { if (visible && !document.hidden) waves.push({ x: W * (0.2 + Math.random() * 0.6), y: H * (0.25 + Math.random() * 0.4), t: performance.now() }); }, 3200);

    const R = 190;
    function frame(now) {
      if (!c.isConnected) return; // 3D включился — поле точек больше не нужно
      requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      P.x += (P.tx - P.x) * 0.12; P.y += (P.ty - P.y) * 0.12;
      ctx.clearRect(0, 0, W, H);
      for (let k = waves.length - 1; k >= 0; k--) if (now - waves[k].t > 2200) waves.splice(k, 1);
      const t = now / 1000;
      for (let i = 0; i < dots.length; i += 2) {
        let x = dots[i], y = dots[i + 1];
        const dx = x - P.x, dy = y - P.y, d = Math.sqrt(dx * dx + dy * dy);
        let f = d < R ? 1 - d / R : 0;
        let w = 0;
        for (const wv of waves) {
          const r = (now - wv.t) * 0.55, ex = x - wv.x, ey = y - wv.y, dd = Math.sqrt(ex * ex + ey * ey);
          const band = 1 - Math.abs(dd - r) / 60;
          if (band > 0) {
            const life = 1 - (now - wv.t) / 2200;
            w = Math.max(w, band * life);
            x += (ex / (dd || 1)) * band * life * 10; y += (ey / (dd || 1)) * band * life * 10;
          }
        }
        if (f > 0) { const push = f * f * 22; x += (dx / (d || 1)) * push; y += (dy / (d || 1)) * push; }
        const shimmer = 0.5 + 0.5 * Math.sin(dots[i] * 0.015 + dots[i + 1] * 0.01 - t * 1.2);
        const e = Math.max(f, w);
        const rad = 1 + e * 2.6;
        ctx.fillStyle = e > 0.02 ? `rgba(200,242,59,${0.18 + e * 0.82})` : `rgba(255,255,255,${0.06 + shimmer * 0.07})`;
        ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.2832); ctx.fill();
      }
    }
    requestAnimationFrame(frame);
  }

  // ---------- Курсор ----------
  function cursor() {
    if (!fine) return;
    html.classList.add('fx-cursor');
    const dot = document.createElement('div'); dot.className = 'fx-dot';
    const ring = document.createElement('div'); ring.className = 'fx-ring'; ring.innerHTML = '<b></b><span></span>';
    document.body.append(dot, ring);
    const label = ring.querySelector('span');
    let x = -100, y = -100, rx = -100, ry = -100;
    addEventListener('pointermove', (e) => {
      x = e.clientX; y = e.clientY; html.classList.add('fx-cursor-on');
      const view = e.target.closest('.card, .next');
      const link = !view && e.target.closest('a, button, input, label');
      ring.classList.toggle('is-view', !!view); dot.classList.toggle('is-view', !!view);
      ring.classList.toggle('is-link', !!link);
      if (view) label.textContent = lang() === 'uz' ? 'Ochish' : 'Открыть';
    }, { passive: true });
    document.addEventListener('pointerleave', () => html.classList.remove('fx-cursor-on'));
    addEventListener('pointerdown', () => ring.classList.add('is-down'));
    addEventListener('pointerup', () => ring.classList.remove('is-down'));
    (function loop() {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      dot.style.transform = `translate(${x}px,${y}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(loop);
    })();
  }

  // ---------- Наклон карточек и магнитные кнопки ----------
  function tilt() {
    if (!fine) return;
    let cur = null, btn = null;
    const reset = (el) => { el.style.transform = ''; el.classList.remove('fx-tilt', 'fx-mag'); };
    addEventListener('pointermove', (e) => {
      const el = e.target.closest('.card, .plan, .person, .next');
      if (cur && cur !== el) reset(cur);
      cur = el;
      if (el) {
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        const k = el.classList.contains('plan') ? 6 : 9;
        el.classList.add('fx-tilt');
        el.style.transform = `perspective(1000px) rotateX(${(0.5 - py) * k}deg) rotateY(${(px - 0.5) * k}deg) translateY(-6px)`;
        el.style.setProperty('--mx', px * 100 + '%'); el.style.setProperty('--my', py * 100 + '%');
      }
      const b = e.target.closest('.btn');
      if (btn && btn !== b) reset(btn);
      btn = b;
      if (b) {
        const r = b.getBoundingClientRect();
        b.classList.add('fx-mag');
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px, ${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
      }
    }, { passive: true });
  }

  // ---------- Прокрутка: полоса, бегущая строка, параллакс ----------
  function scrollFx() {
    const bar = document.createElement('div'); bar.className = 'fx-progress'; document.body.appendChild(bar);
    const track = document.getElementById('track');
    if (track) track.style.animation = 'none';
    let x = 0, v = 0, dir = 1, lastY = scrollY, half = 0;
    const measure = () => { if (track) half = track.scrollWidth / 2; };
    measure(); addEventListener('resize', measure);
    if (window.LX) LX.onLang(() => setTimeout(measure, 50));
    (function loop() {
      const y = scrollY, dy = y - lastY; lastY = y;
      if (dy) dir = dy > 0 ? 1 : -1;
      v += (dy - v) * 0.12;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (track && half) {
        x -= (0.7 + Math.min(Math.abs(v), 60) * 0.35) * dir;
        if (x <= -half) x += half; if (x > 0) x -= half;
        const skew = Math.max(-14, Math.min(14, -v * 0.5));
        track.style.transform = `translateX(${x}px) skewX(${skew}deg)`;
      }
      const h1 = document.querySelector('.hero h1');
      if (h1 && y < 1000) { const o = Math.max(0, 1 - y / 650); h1.style.transform = `translateY(${y * 0.28}px)`; h1.style.filter = o < 1 ? `opacity(${o}) blur(${(1 - o) * 6}px)` : ''; }
      requestAnimationFrame(loop);
    })();
  }

  // ---------- Запуск ----------
  function start() {
    splitAll();
    if (window.LX) LX.onLang(splitAll);
    field(); cursor(); tilt(); scrollFx();
    intro();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

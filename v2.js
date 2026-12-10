// ===== ПЕРЕКЛЮЧАТЕЛИ АНИМАЦИЙ — поменяйте слово в кавычках =====
const BONUS_ANIMATION = 'magnet';    // блок бонусов: 'magnet' (магнит) или 'phone' (смартфон)
const REVEAL_ANIMATION = 'app'; // раскрытие «О нас»: 'app' (иконка раскрывается, как приложение на iPhone), 'triangle' (треугольник) или 'slash' (лезвие)
const HERO_BG = 'neuro';             // фон сайта: 'neuro' (нейросеть и северное сияние) или 'lines' (прежние световые линии)

// Анимации главной: световые линии, сборка сайта, интеграции, бегущая строка,
// бонусы, заявка летит в таблицу, «О нас», счётчики, шаги.
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lite = document.documentElement.classList.contains('lite');
  const $ = (id) => document.getElementById(id);
  const esc = LX.esc, d = () => LX.t();
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const out3 = (k) => 1 - Math.pow(1 - k, 3);
  const io3 = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const ease = (k) => k * k * (3 - 2 * k); // мягкий старт и мягкая остановка
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const LOGO = '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 24 L12 4 L16 4 L8 24 Z" fill="#fff"/><path d="M15 24 L22 24 L18.5 15 Z" fill="#C8F23B"/></svg>';
  if (reduce) document.documentElement.classList.add('still');

  // ---------- Прокрутка: скорость и «энергия» (0..1) ----------
  let W = innerWidth, H = innerHeight, vel = 0, energy = 0, dir = 1;
  const topOf = (el) => el.getBoundingClientRect().top;
  // замеры за кадр: всё меряем в начале кадра, до того как анимации меняют стили, — иначе браузер пересчитывает раскладку по нескольку раз
  let RC = new Map();
  const box = (el) => { let r = RC.get(el); if (!r) { r = el.getBoundingClientRect(); RC.set(el, r); } return r; };

  // Плавность: блоки не прыгают за каждым рывком колеса, а мягко догоняют прокрутку (пружина без отскока).
  // SOFT — упругость: меньше — мягче и дольше, больше — резче и ближе к пальцу.
  const SOFT = 12;
  const soft = (o, to, dt) => {
    if (o.v === undefined) { o.v = to; o.s = 0; return to; }
    const x = o.v - to, e = Math.exp(-SOFT * dt), q = (o.s + SOFT * x) * dt;
    o.v = to + (x + q) * e; o.s = (o.s - SOFT * q) * e;
    if (Math.abs(o.v - to) < 0.0003 && Math.abs(o.s) < 0.003) { o.v = to; o.s = 0; }
    return clamp(o.v);
  };
  const snap = (o, to) => { o.v = to; o.s = 0; }; // блок за экраном — сразу на место

  // ---------- Световые линии ----------
  const cv = $('strands'), ctx = cv.getContext('2d');
  const hero = $('top'), about = $('ab');
  if (HERO_BG === 'neuro') cv.style.display = 'none'; // линии выключены — холст не нужен
  let stClear = false, heroK = 1, DPR = 1, mx = 0, my = 0, tmx = 0, tmy = 0, dim = 1, st = 0, born = 0;
  const small = innerWidth < 700, N = lite ? 18 : small ? 30 : 54, SEG = small || lite ? 30 : 46;
  const S = Array.from({ length: N }, (_, i) => {
    const r = Math.random();
    const hue = r < 0.14 ? 190 + Math.random() * 25 : r < 0.24 ? 160 : 72 + Math.random() * 14;
    return { k: i / (N - 1), hue, lum: 55 + Math.random() * 25, a: 0.16 + Math.random() * 0.28, ph: Math.random() * 6.28, sp: 0.25 + Math.random() * 0.5 };
  });
  function size() {
    W = innerWidth; H = innerHeight;
    DPR = lite || small ? 1 : Math.min(devicePixelRatio || 1, 1.5);
    cv.width = W * DPR; cv.height = H * DPR;
  }
  function strandPt(s, t, j, amp) {
    const mob = W < 1000, off = s.k - 0.5;
    const tipX = W * (mob ? 0.62 : 0.4) + mx * 30, tipY = H * (mob ? 0.9 : 0.7) + my * 20;
    const c = (mob ? 1.8 : 1.5) + off * 1.6 + energy * 0.35 * Math.sin(t * 0.9 + s.ph); // раскрытие «рукавов»
    const dx = Math.abs(off) * W * 0.05 + Math.sin(t * s.sp + s.ph) * 6 * amp;
    const rot = 0.12 + off * 0.18 + Math.sin(t * 0.35) * 0.05 * energy, cr = Math.cos(rot), sr = Math.sin(rot);
    const v = (j / SEG - 0.5) * 2.4;
    let y = v * H * 0.75;
    const x = dx + c * (y * y) / H + Math.sin(v * 2.2 + t * 0.6 + s.ph) * 10 * amp * (0.3 + Math.abs(v));
    y += off * 140 * v;
    return [tipX + x * cr - y * sr, tipY + x * sr + y * cr];
  }
  function drawStrands(now, dt) {
    st += dt * (1 + energy * 7);            // быстрее листаешь — быстрее бегут
    const amp = 1 + energy * 3.2;
    mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
    const lit = HERO_BG === 'neuro' ? 0 : dim; // вместо линий — нейросеть и северное сияние (neuro.js)
    if (lit < 0.02) { if (!stClear) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); stClear = true; } return; } // пустой холст не стираем каждый кадр
    stClear = false;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    if (!born) born = now;
    const e = out3(clamp((now - born) / 1800));
    const mid = SEG / 2, span = Math.max(2, Math.round(mid * e));
    for (const s of S) {
      ctx.beginPath();
      for (let j = mid - span; j <= mid + span; j++) {
        const q = strandPt(s, st, j, amp);
        j === mid - span ? ctx.moveTo(q[0], q[1]) : ctx.lineTo(q[0], q[1]);
      }
      const hue = s.hue + Math.sin(st * 0.8 + s.ph) * 45 * energy; // перелив
      const col = `hsla(${hue.toFixed(0)},90%,${s.lum.toFixed(0)}%,`, a = s.a * (1 + energy * 0.9) * lit;
      if (!lite) { ctx.strokeStyle = col + (a * 0.16) + ')'; ctx.lineWidth = 7; ctx.stroke(); }
      ctx.strokeStyle = col + a + ')'; ctx.lineWidth = 1 + energy * 0.5; ctx.stroke();
    }
    const tp = strandPt(S[N >> 1], st, mid, amp), gk = e * lit * heroK;
    const g = ctx.createRadialGradient(tp[0], tp[1], 0, tp[0], tp[1], 160);
    g.addColorStop(0, `rgba(235,255,170,${0.32 * gk})`); g.addColorStop(0.3, `rgba(200,242,59,${0.12 * gk})`); g.addColorStop(1, 'rgba(200,242,59,0)');
    ctx.fillStyle = g; ctx.fillRect(tp[0] - 160, tp[1] - 160, 320, 320);
    ctx.globalCompositeOperation = 'source-over';
  }
  addEventListener('pointermove', (ev) => { tmx = ev.clientX / W - 0.5; tmy = ev.clientY / H - 0.5; }, { passive: true });

  // ---------- Первый экран: сайт собирается ----------
  // [класс, x, y (в долях сцены), поворот, масштаб, начало]
  const PIECES = [
    ['a-bar', 0.16, -0.42, -10, 0.66, 0], ['a-nav', -0.16, -0.2, 13, 0.72, 0.05], ['a-copy', -0.16, 0.16, -16, 0.72, 0.12],
    ['a-img', 0.3, -0.26, 18, 0.7, 0.16], ['a-btn', 0.36, 0.06, -24, 0.9, 0.24], ['a-c1', -0.2, 0.42, 24, 0.8, 0.28],
    ['a-c2', -0.02, 0.24, -16, 0.85, 0.32], ['a-c3', 0.2, 0.06, 26, 0.8, 0.36], ['a-form', 0.24, 0.48, 10, 0.62, 0.4]
  ];
  const AIR = 0.35; // видимость разлетевшихся блоков: 0 — не видно, 1 — полностью
  let pieces = [], asmP = 0;
  function buildAsm() {
    const t = d(), card = (i) => `<div class="pc a-c${i + 1}"><svg viewBox="0 0 28 28"><path d="M7 24 L21 24 L14 6 Z" fill="#C8F23B"/></svg><b>${esc(t.asm_cards[i])}</b><u></u><u></u></div>`;
    $('asm').innerHTML = `<div class="asm-win">
      <div class="pc a-bar"><i></i><i></i><i></i><span>leadex.uz</span></div>
      <div class="pc a-nav">${LOGO}${t.asm_nav.map((n) => `<span>${esc(n)}</span>`).join('')}<em>RU</em></div>
      <div class="pc a-copy"><b>${esc(t.asm_h)}</b><p>${esc(t.asm_p)}</p></div>
      <div class="pc a-img">${LOGO}</div>
      <div class="pc a-btn">${esc(t.asm_btn)}</div>
      ${[0, 1, 2].map(card).join('')}
      <div class="pc a-form"><span>${esc(t.asm_form[0])}</span><span>${esc(t.asm_form[1])}</span><em>${esc(t.asm_form[2])}</em></div>
    </div>`;
    pieces = PIECES.map((p) => ({ el: $('asm').querySelector('.' + p[0]), x: p[1], y: p[2], r: p[3], s: p[4], a: p[5] }));
    asmDrawn = -1;
  }
  let asmDrawn = -1;
  function asm(now, dt) {
    const el = $('asm'), r = box(el);
    if (r.bottom < -H * 0.3 || r.top > H * 1.3) return;
    const hr = box(hero);
    const p = W >= 1000 ? clamp(-hr.top / ((hr.height - H) * 0.85)) : clamp(scrollY / (H * 0.5));
    asmP += (p - asmP) * Math.min(1, dt * 9);
    if (Math.abs(p - asmP) < 0.0005) asmP = p;
    if (asmP === 1 && asmDrawn === 1) return;
    asmDrawn = asmP;
    const far = W < 1000 ? 0.55 : 1, t = now / 1000;
    pieces.forEach((q, i) => {
      const e = io3(clamp((asmP - q.a) / 0.58)), k = 1 - e;
      const fx = Math.sin(t * 0.7 + i * 1.7) * 8 * k, fy = Math.cos(t * 0.6 + i * 2.1) * 8 * k;
      q.el.style.transform = k < 0.001 ? 'none' : `translate3d(${(q.x * r.width * far * k + fx).toFixed(1)}px,${(q.y * r.height * 0.6 * far * k + fy).toFixed(1)}px,0) rotate(${(q.r * k).toFixed(2)}deg) scale(${(1 + (q.s - 1) * k).toFixed(3)})`;
      q.el.style.opacity = (AIR + (1 - AIR) * e).toFixed(2);
    });
    el.style.setProperty('--win', out3(clamp((asmP - 0.3) / 0.6)).toFixed(3));
    el.classList.toggle('built', asmP > 0.97);
  }

  // ---------- Интеграции ----------
  const CONN = ['telegram', 'instagram', 'whatsapp', 'google-sheets', 'google', 'yandex', '2gis', 'click', 'payme', 'uzum', 'amocrm', 'bitrix24', '1c', 'moysklad', 'iiko', 'sms'];

  // ---------- Бегущая строка ----------
  let mSet = 0, mX = 0, mHover = false, mSlow = 1, mDir = 1;
  function buildMarquee() {
    const set = `<div class="mset">${d().marquee.map((m) => `<span><b>${esc(m)}</b>${LX.TRI}</span>`).join('')}</div>`;
    const tr = $('track'); tr.innerHTML = set;
    mSet = tr.firstElementChild.offsetWidth;
    tr.innerHTML = set.repeat(Math.ceil($('marquee').offsetWidth / Math.max(1, mSet)) + 1);
  }
  $('marquee').addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') mHover = true; });
  $('marquee').addEventListener('pointerleave', () => { mHover = false; });
  function marquee(dt) {
    if (!mSet) return;
    mSlow += ((mHover ? 0.2 : 1) - mSlow) * Math.min(1, dt * 5);
    mDir += (dir - mDir) * Math.min(1, dt * 5); // разворот строки — плавный
    mX = (mX - (60 + Math.min(Math.abs(vel) * 0.45, 900)) * mDir * dt * mSlow) % mSet;
    if (mX > 0) mX -= mSet;
    $('track').style.transform = `translate3d(${mX.toFixed(2)}px,0,0)`;
  }

  // ---------- Бонусы ----------
  const ICON = ['<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>', '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M11 9v12"/>', '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>', '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>', '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2M20 14v6h-6"/>', '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', '<path d="M4 20h16M7 16v-5M12 16V6M17 16v-8"/>'];
  // откуда магнит стягивает карточки: x, y (px), угол
  const THROW = [[-260, -160, -24], [-90, 240, 18], [160, -220, 14], [300, 120, -20], [-320, 160, 28], [120, 260, -16], [-120, -240, 22], [280, -140, -28]];
  const bn = $('bn'), stage = $('bn-stage');
  let cards = [], pushes = [], phone = null, fly = [];
  function buildBonus() {
    const t = d();
    const grid = `<div class="bn-grid">${t.bn.map(([h, p], i) => `<div class="bn-c lg"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[i]}</svg><b>${esc(h)}</b><small>${esc(p)}</small></div>`).join('')}</div>`;
    const ph = BONUS_ANIMATION === 'phone' ? `<div class="bn-phone" aria-hidden="true"><i></i><div class="bn-screen">${t.bn.map(([h]) => `<span>🎁 ${esc(h)} — ${esc(t.bn_on)}</span>`).join('')}</div></div>` : '';
    stage.className = 'bn-stage by-' + BONUS_ANIMATION;
    stage.innerHTML = ph + grid;
    cards = [...stage.querySelectorAll('.bn-c')]; pushes = [...stage.querySelectorAll('.bn-screen span')]; phone = stage.querySelector('.bn-phone');
    measureBonus();
  }
  let pin = false, bnP = {}, bnDrawn = -1;
  function measureBonus() {
    pin = !reduce && W >= 1000 && H >= 700;
    bn.classList.toggle('pin', pin);
    if (!cards.length) return;
    bnDrawn = -1;
    const mid = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    [...cards, ...pushes].forEach((c) => { c.style.transform = 'none'; });
    cards.forEach((c) => { c._top = c.offsetTop; }); // запоминаем, чтобы не мерить в каждом кадре
    fly = pushes.map((p, i) => { const a = mid(p), b = mid(cards[i]); return [b[0] - a[0], b[1] - a[1]]; });
  }
  function bonus(dt) {
    const r = box(bn), off = r.bottom < -100 || r.top > H + 100;
    const to = pin ? clamp((H * 0.35 - r.top) / (r.height - H + H * 0.25)) : 0;
    if (off) { snap(bnP, to); cards.forEach((c) => { c._k = {}; }); return; }
    const p = soft(bnP, to, dt);
    if (pin && p === bnDrawn) return; // ничего не сдвинулось
    bnDrawn = pin ? p : -1;
    if (BONUS_ANIMATION === 'phone') return bonusPhone(p);
    const gr = pin ? null : box(stage.firstElementChild);
    cards.forEach((c, i) => {
      const e = ease(pin ? clamp((p - i * 0.085) / 0.3) : soft(c._k || (c._k = {}), clamp((H * 1.02 - (gr.top + c._top)) / (H * 0.32)), dt));
      const k = 1 - e, f = W < 700 ? 0.3 : W < 1000 ? 0.5 : 1, v = THROW[i];
      c.style.transform = k < 0.002 ? '' : `translate3d(${(v[0] * k * f).toFixed(1)}px,${(v[1] * k * f).toFixed(1)}px,0) rotate(${(v[2] * k).toFixed(2)}deg) scale(${(1 - 0.12 * k).toFixed(3)})`;
      c.style.opacity = (0.2 + 0.8 * e).toFixed(2);
      c.classList.toggle('on', e > 0.985);
    });
  }
  function bonusPhone(p) {
    if (!pin) p = clamp((H * 0.75 - topOf(phone)) / (H * 0.9));
    pushes.forEach((s, i) => {
      const a = out3(clamp((p - i * 0.055) / 0.1)), f = io3(clamp((p - 0.54 - i * 0.03) / 0.22));
      s.style.transform = `translate3d(${(fly[i][0] * f).toFixed(1)}px,${(fly[i][1] * f - 60 * (1 - a)).toFixed(1)}px,0) scale(${(1 + 0.1 * f).toFixed(3)})`;
      s.style.opacity = (a * (1 - clamp((f - 0.75) / 0.25))).toFixed(2);
      const c = clamp((f - 0.7) / 0.3);
      cards[i].style.opacity = c.toFixed(2);
      cards[i].style.transform = c > 0.99 ? '' : `scale(${(0.8 + 0.2 * c).toFixed(3)})`;
      cards[i].classList.toggle('on', c > 0.98);
    });
    phone.style.opacity = 1 - clamp((p - 0.72) / 0.2);
  }

  // ---------- Заявка летит в таблицу ----------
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
        const t0 = performance.now();
        const stop = setTimeout(res, 1600);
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

  // ---------- «О нас»: раскрытие из логотипа ----------
  about.classList.add(REVEAL_ANIMATION);
  const aLime = about.querySelector('.ab-lime'), aLogo = about.querySelector('.ab-logo'), aH = about.querySelector('.ab-h');
  const aRim = about.querySelector('.ab-rim'), aSheen = about.querySelector('.ab-sheen'), aEdge = about.querySelector('.ab-edge');
  let aGlass = false;
  const aL = about.querySelector('.ab-l'), aR = about.querySelector('.ab-r'), aBlade = about.querySelector('.ab-blade'), aStick = about.querySelector('.ab-stick');
  let aCards = [], aFrom = [], aDy = 0, aX = 0, aBase = 64, abP = {}, abDrawn = -1;
  function buildAbout() {
    $('ab-cards').innerHTML = d().ab.map(([h, p]) => `<div class="ab-c"><b>${esc(h)}</b> <span>${esc(p)}</span></div>`).join('');
    aCards = [...$('ab-cards').children]; measureAbout();
  }
  function measureAbout() {
    if (reduce || !aCards.length) return;
    abDrawn = -1;
    const els = [aLogo, aH, ...aCards];
    els.forEach((e) => { e.style.transition = 'none'; e.style.transform = 'none'; }); // без перехода, иначе замер будет неверным
    const sr = aStick.getBoundingClientRect(), lr = aLogo.getBoundingClientRect();
    aBase = lr.width; aX = lr.left + lr.width / 2; const ly = lr.top - sr.top + lr.height / 2;
    aDy = sr.height / 2 - ly;
    aFrom = aCards.map((c) => { const r = c.getBoundingClientRect(); return [aX - r.left - r.width / 2, lr.top + lr.height / 2 - r.top - r.height / 2]; });
    els.forEach((e) => { e.style.transition = ''; });
  }
  function aboutFx(dt) {
    const r = box(about);
    const hb = box(hero).bottom;
    heroK = clamp(hb / H);
    if (r.bottom < 0 || r.top > H) { dim = Math.max(0.35, Math.min(1, hb / H + 0.2)); snap(abP, clamp(-r.top / (r.height - H))); return; }
    const p = soft(abP, clamp(-r.top / (r.height - H)), dt);
    dim = Math.max(0.35, Math.min(1, hb / H + 0.2)) * (p > 0.36 && r.bottom > H * 0.98 ? 0 : 1);
    if (p === abDrawn) return; // ничего не сдвинулось
    abDrawn = p;
    const up = ease(clamp((p - 0.3) / 0.16)), big = 2.4, sc = big + (1 - big) * up, dy = aDy * (1 - up);
    aLogo.style.transform = `translate3d(0,${dy.toFixed(1)}px,0) scale(${sc.toFixed(3)})`;
    if (REVEAL_ANIMATION === 'slash') {
      const b = out3(clamp(p / 0.12)), o = io3(clamp((p - 0.12) / 0.26)), far = W * 0.5 + H * 0.45;
      const on = p > 0.001;
      aBlade.style.transform = `rotate(21.8deg) scaleY(${b.toFixed(3)})`; aBlade.style.opacity = on ? 1 - o : 0;
      aLime.style.clipPath = 'none'; aLime.style.opacity = p > 0.1 ? 1 : 0;
      aL.style.opacity = aR.style.opacity = clamp(p / 0.06);
      aL.style.transform = `translate3d(${(-far * o).toFixed(1)}px,0,0)`; aR.style.transform = `translate3d(${(far * o).toFixed(1)}px,0,0)`;
      aLogo.style.setProperty('--plate', clamp((o - 0.05) * 5));
    } else if (REVEAL_ANIMATION === 'app') {
      // иконка «нажимается» и раскрывается во весь экран стеклянным окном, как приложение на iPhone
      const tap = Math.sin(Math.PI * clamp(p / 0.05)) * 0.08;
      if (tap > 0) aLogo.style.transform += ` scale(${(1 - tap).toFixed(3)})`;
      const k = clamp((p - 0.03) / 0.33), e = io3(k), s0 = aBase * sc / 2, r0 = s0 * 26 / 42;
      const lx = aX, ly = H / 2 - (aDy - dy), sw = aStick.clientWidth;
      const L = (lx - s0) * (1 - e), T = (ly - s0) * (1 - e), R = lx + s0 + (sw - lx - s0) * e, B = ly + s0 + (H - ly - s0) * e;
      const rad = e < 0.8 ? r0 + (44 - r0) * e / 0.8 : 44 * (1 - (e - 0.8) / 0.2);
      aLime.style.clipPath = k >= 1 ? 'none' : k <= 0 ? 'inset(50%)' : `inset(${T.toFixed(1)}px ${(sw - R).toFixed(1)}px ${(H - B).toFixed(1)}px ${L.toFixed(1)}px round ${rad.toFixed(1)}px)`;
      const fill = 0.26 + 0.74 * io3(clamp((k - 0.62) / 0.38)), glass = k > 0 && k < 1;
      aLime.style.setProperty('--fill', fill.toFixed(3));
      if (glass !== aGlass) { aGlass = glass; aLime.classList.toggle('frost', glass); }
      const rim = glass ? 1 - clamp((k - 0.7) / 0.3) : 0;
      aRim.style.opacity = rim.toFixed(3);
      if (rim > 0) {
        const q = Math.min(rad, (R - L) / 2, (B - T) / 2), f = (v) => v.toFixed(1);
        const dd = `M${f(L + q)} ${f(T)}H${f(R - q)}A${f(q)} ${f(q)} 0 0 1 ${f(R)} ${f(T + q)}V${f(B - q)}A${f(q)} ${f(q)} 0 0 1 ${f(R - q)} ${f(B)}H${f(L + q)}A${f(q)} ${f(q)} 0 0 1 ${f(L)} ${f(B - q)}V${f(T + q)}A${f(q)} ${f(q)} 0 0 1 ${f(L + q)} ${f(T)}Z`;
        aSheen.setAttribute('d', dd); aEdge.setAttribute('d', dd);
      }
      aLogo.style.setProperty('--plate', 1);
    } else {
      const k = clamp(p / 0.36), u0 = aBase * 0.62 * sc / 28, uMax = Math.max((1.4 * W + 1.3 * H) / 6, H / 2.6);
      const u = u0 * Math.pow(uMax / u0, io3(k));
      const cx = aX + 4.5 * u0, cy = H / 2 + 7 * u0 - (aDy - dy);
      const pts = [[cx, cy - 6 * u], [cx + 3.5 * u, cy + 3 * u], [cx - 3.5 * u, cy + 3 * u]].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`);
      aLime.style.clipPath = k >= 1 ? 'none' : `polygon(${pts.map((q) => q.replace(' ', 'px ') + 'px').join(',')})`;
      // стекло: сначала почти прозрачное и мутное, к концу раскрытия плавно заливается лаймом
      const fill = 0.26 + 0.74 * io3(clamp((k - 0.62) / 0.38)), glass = k > 0 && k < 1;
      aLime.style.setProperty('--fill', fill.toFixed(3));
      if (glass !== aGlass) { aGlass = glass; aLime.classList.toggle('frost', glass); }
      const rim = glass ? 1 - clamp((k - 0.7) / 0.3) : 0;
      aRim.style.opacity = rim.toFixed(3);
      if (rim > 0) { const pp = pts.join(' '); const dd = 'M' + pp + 'Z'; aSheen.setAttribute('d', dd); aEdge.setAttribute('d', dd); }
      aLogo.style.setProperty('--plate', clamp((k - 0.12) / 0.2));
    }
    const h = ease(clamp((p - 0.4) / 0.1));
    aH.style.opacity = h; aH.style.transform = `translate3d(0,${((1 - h) * 40).toFixed(1)}px,0)`;
    aCards.forEach((c, i) => {
      const e = ease(clamp((p - 0.45 - i * 0.06) / 0.2)), q = 1 - e, f = aFrom[i] || [0, 0];
      c.style.opacity = clamp(e * 1.6);
      c.style.transform = q < 0.002 ? '' : `translate3d(${(f[0] * q).toFixed(1)}px,${(f[1] * q).toFixed(1)}px,0) scale(${(0.2 + 0.8 * e).toFixed(3)}) rotate(${((i % 2 ? 14 : -14) * q).toFixed(1)}deg)`;
    });
  }

  // ---------- Шаги: полоски заполняются по очереди ----------
  const sg = $('steps-grid');
  let stepP = -1;
  const sgP = {};
  function steps(dt) {
    const r = box(sg);
    if (r.bottom < 0 || r.top > H) { if (r.top > H && stepP === 0) return; }
    const p = reduce ? 1 : soft(sgP, clamp((H * 0.88 - r.top) / (H * 0.4 + r.height * 0.6)), dt);
    if (p === stepP && sg.dataset.k === String(sg.children.length)) return;
    stepP = p;
    const n = sg.children.length;
    [...sg.children].forEach((s, i) => {
      const k = clamp(p * n - i);
      s.querySelector('.sbar i').style.transform = `scaleX(${k.toFixed(3)})`;
      s.classList.toggle('full', k >= 1);
    });
  }

  // ---------- Динамические блоки (зависят от языка) ----------
  function render() {
    const t = d();
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t[el.dataset.i18nPh] || ''; });
    buildAsm(); buildMarquee(); buildBonus(); buildLf(); buildAbout();
    $('conn').innerHTML = CONN.map((f, i) => `<span><b class="lg"><img src="logos/${f}.svg" alt="" loading="lazy"></b>${esc(t.conn[i])}</span>`).join('');
    $('speed').innerHTML = t.v_speed.map((s, i) => `<div><span>${esc(s)}</span><span class="tr"><i data-w="${[96, 100, 98][i]}"></i></span><b>${[96, 100, 98][i]}</b></div>`).join('');
    $('stats').innerHTML = t.v_stats.map(([n, u, p], i) => `<div class="reveal"><b><span data-n="${esc(n)}">${esc(n)}</span><small>${esc(u)}</small></b><p>${esc(p)}</p><div class="line"><i data-w="${[45, 60, 100, 80, 70][i]}"></i></div></div>`).join('');
    stepP = -1;
    seen.forEach((fn) => fn());
    LX.reveal();
    if (reduce) steps();
  }

  // Запуск анимаций, когда блок виден
  const seen = new Set();
  function onView(el, fn) {
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { io.disconnect(); seen.add(fn); fn(); }
    }), { threshold: 0.35 });
    io.observe(el);
  }
  const grow = (sel) => setTimeout(() => document.querySelectorAll(sel).forEach((i) => { i.style.width = i.dataset.w + '%'; }), 30);
  onView($('speed'), () => grow('#speed i'));
  onView($('stats'), () => {
    grow('#stats .line i');
    document.querySelectorAll('#stats [data-n]').forEach((s) => count(s, s.dataset.n, 1400));
  });
  // цифры от нуля вверх; «24/7» — обе части сразу
  function count(el, text, ms) {
    if (reduce) { el.textContent = text; return; }
    const t0 = performance.now();
    (function s(now) {
      const k = out3(clamp((now - t0) / ms));
      el.textContent = text.replace(/\d+/g, (n) => Math.round(+n * k));
      if (k < 1) requestAnimationFrame(s);
    })(t0);
    setTimeout(() => { el.textContent = text; }, ms + 300);
  }
  let tick = 0;
  if (!reduce) setInterval(() => {
    tick++;
    $('langdemo').dataset.i = tick % 3;
    $('dev').dataset.i = tick % 3;
  }, 2200);

  // ---------- Форма в призыве: открывает квиз ----------
  $('cta-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = e.target.contact.value.trim();
    try { if (v) sessionStorage.setItem('lx-contact', v); } catch (_) {}
    LX.openQuiz();
  });

  // ---------- Запуск ----------
  let lw = 0;
  function resize() { size(); if (W !== lw) { lw = W; buildMarquee(); } measureBonus(); measureAbout(); }
  size(); lw = W;
  LX.onLang(render);
  render();
  addEventListener('resize', resize);
  addEventListener('load', resize);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { buildMarquee(); resize(); });

  if (!reduce) {
    let ly = scrollY, lt = performance.now(), avg = 16, eco = false;
    const sf = document.documentElement.classList.contains('sf');
    (function frame(now) {
      requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0.001, (now - lt) / 1000));
      // энергосбережение на iPhone: сайт обновляется 30 раз в секунду — промежуточные положения блоков дорисовывает сам телефон (v3.css: html.eco)
      avg += (Math.min(60, now - lt) - avg) * 0.05; lt = now;
      if (sf && (eco ? avg < 21 : avg > 28)) document.documentElement.classList.toggle('eco', eco = !eco);
      const y = scrollY, raw = (y - ly) / dt; ly = y;
      vel += (raw - vel) * Math.min(1, dt * 8);
      if (Math.abs(raw) > 20) dir = raw > 0 ? 1 : -1;
      const e = Math.min(1, Math.abs(vel) / 2200);
      energy += (e - energy) * Math.min(1, dt * (e > energy ? 7 : 1.6)); // вспыхивает быстро, успокаивается плавно
      RC = new Map(); [about, hero, $('asm'), bn, sg, stage.firstElementChild].forEach((el) => el && box(el)); // сначала все замеры
      LX.abBox = box(about); // этот же замер берёт фон (neuro.js)
      aboutFx(dt); asm(now, dt); marquee(dt); bonus(dt); steps(dt); drawStrands(now, dt);
    })(lt);
  }
})();

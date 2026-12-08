// Первый экран: сайт собирается из деталей, как конструктор / трансформер.
// Корпус окна разворачивается из линии → детали прилетают с разных сторон, крутятся в 3D,
// светятся в полёте и со вспышкой встают на место → луч «включает» сайт → курсор жмёт кнопку →
// прилетает заявка → сайт разлетается на детали и собирается заново для другого бизнеса.
(function () {
  const hero = document.getElementById('top');
  if (!hero) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lang = () => (window.LX ? LX.lang() : 'ru');

  const NICHES = [
    { url: 'salon.leadex.uz', ru: ['Салон красоты', 'Записаться'], uz: ['Go‘zallik saloni', 'Yozilish'], img: 'linear-gradient(140deg,#C8F23B,#6E8E12 50%,#1A1A1A)' },
    { url: 'dental.leadex.uz', ru: ['Стоматология', 'Записаться'], uz: ['Stomatologiya', 'Yozilish'], img: 'linear-gradient(140deg,#EDEDED,#9AB0B8 50%,#1A1A1A)' },
    { url: 'cafe.leadex.uz', ru: ['Кафе у дома', 'Заказать'], uz: ['Uy yonidagi kafe', 'Buyurtma'], img: 'linear-gradient(140deg,#F2C14E,#B5651D 50%,#1A1A1A)' },
    { url: 'school.leadex.uz', ru: ['Учебный центр', 'Пробный урок'], uz: ['O‘quv markazi', 'Sinov dars'], img: 'linear-gradient(140deg,#8FB8FF,#3D5BA8 50%,#1A1A1A)' }
  ];
  const STATUS = {
    ru: ['Разворачиваем каркас', 'Собираем блоки', 'Запускаем сайт', 'Сайт готов — заявки идут'],
    uz: ['Karkas ochilmoqda', 'Bloklar yig‘ilmoqda', 'Sayt ishga tushmoqda', 'Sayt tayyor — arizalar kelmoqda']
  };
  const STATS = { ru: ['отзывов', 'онлайн', 'языка'], uz: ['sharh', 'onlayn', 'til'] };
  const TOAST = { ru: ['Новая заявка!', 'через сайт'], uz: ['Yangi ariza!', 'sayt orqali'] };

  // g — откуда прилетает деталь, d — когда (секунды)
  const P = (cls, g, d, inner = '') => `<div class="pc ${cls}" data-g="${g}" data-d="${d}">${inner}</div>`;
  const el = document.createElement('div');
  el.className = 'bld'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <div class="bld-stage">
      <div class="bld-status"><i></i><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8F23B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg><span></span></div>
      <div class="bld-win">
        <div class="bld-frame"></div>
        ${P('bld-bar', 'top', 0, '<i></i><i></i><i></i><div class="bld-url"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#C8F23B" stroke-width="2.5"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span class="u"></span><b class="bld-caret"></b></div>')}
        <div class="bld-page">
          <div class="bld-row bld-nav">
            ${P('bld-logo acc', 'left', 0.15)}${P('lk', 'top', 0.2)}${P('lk', 'top', 0.26)}${P('lk', 'top', 0.32)}<span class="sp"></span>${P('bld-nb', 'right', 0.3)}
          </div>
          <div class="bld-hero">
            <div class="bld-copy">
              ${P('bld-t', 'left', 0.42, '<span></span>')}
              ${P('bar w1', 'left', 0.52)}
              ${P('bar w2', 'left', 0.58)}
              ${P('bld-btn acc', 'front', 0.75, '<span></span>')}
            </div>
            ${P('bld-img', 'right', 0.48, '<b></b><u></u>')}
          </div>
          <div class="bld-row bld-stats">
            ${P('bld-st', 'bottom', 0.88, '4.9<small></small>')}${P('bld-st', 'front', 0.95, '24/7<small></small>')}${P('bld-st', 'bottom', 1.02, '2<small></small>')}
          </div>
          <div class="bld-row bld-cards">
            ${P('bld-card', 'bottom', 1.1, '<i class="acc"></i><i></i><i></i>')}${P('bld-card', 'front', 1.18, '<i class="acc"></i><i></i><i></i>')}${P('bld-card', 'bottom', 1.26, '<i class="acc"></i><i></i><i></i>')}
          </div>
          <div class="bld-row bld-foot">${P('f1', 'left', 1.36)}${P('f2', 'bottom', 1.4)}${P('f3', 'right', 1.44)}</div>
        </div>
        <div class="bld-scan"></div>
        <svg class="bld-cur" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#0A0A0A" stroke-width="1.5" stroke-linejoin="round"/></svg>
      </div>
      <div class="bld-toast">
        <div class="ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg></div>
        <div><b></b><small></small></div>
      </div>
    </div>`;
  hero.insertBefore(el, hero.querySelector('.facts'));

  const $ = (s) => el.querySelector(s);
  const pieces = [...el.querySelectorAll('.pc')];
  const url = $('.u'), title = $('.bld-t span'), btn = $('.bld-btn'), btnText = $('.bld-btn span');
  const cur = $('.bld-cur'), status = $('.bld-status span'), win = $('.bld-win');
  const toastB = $('.bld-toast b'), toastS = $('.bld-toast small');

  const r = (a, b) => a + Math.random() * (b - a);
  const sgn = () => (Math.random() < 0.5 ? -1 : 1);
  function vector(g) {
    const far = innerWidth < 700 ? 0.5 : 1;
    switch (g) {
      case 'top': return [r(-160, 160), -r(320, 520) * far, r(0, 240), -r(70, 140), r(-40, 40), r(-30, 30), 1];
      case 'left': return [-r(520, 820) * far, r(-160, 160), r(-100, 260), r(-40, 40), -r(60, 120), r(-50, 50), 1];
      case 'right': return [r(520, 820) * far, r(-160, 160), r(-100, 260), r(-40, 40), r(60, 120), r(-50, 50), 1];
      case 'bottom': return [r(-200, 200), r(320, 520) * far, r(0, 240), r(70, 140), r(-40, 40), r(-30, 30), 1];
      default: return [r(-140, 140), r(-100, 100), r(700, 1000), r(-60, 60) * sgn(), r(-60, 60), r(-90, 90), r(1.3, 1.8)]; // прямо в лицо
    }
  }
  // при разборке каждая деталь улетает в случайную сторону
  const anyDir = () => ['top', 'left', 'right', 'bottom', 'front'][Math.floor(Math.random() * 5)];
  function aim(p, g, delay) {
    const [tx, ty, tz, rx, ry, rz, s] = vector(g);
    p.style.setProperty('--tx', tx.toFixed(0) + 'px'); p.style.setProperty('--ty', ty.toFixed(0) + 'px'); p.style.setProperty('--tz', tz.toFixed(0) + 'px');
    p.style.setProperty('--rx', rx.toFixed(0) + 'deg'); p.style.setProperty('--ry', ry.toFixed(0) + 'deg'); p.style.setProperty('--rz', rz.toFixed(0) + 'deg');
    p.style.setProperty('--s', s.toFixed(2)); p.style.setProperty('--d', delay.toFixed(2) + 's');
  }

  let k = 0, timers = [], phase = 0;
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const say = (i) => { phase = i; status.textContent = STATUS[lang()][i]; };
  const move = (x, y) => { cur.style.left = x + '%'; cur.style.top = y + '%'; };
  function type(target, text, speed) {
    let i = 0; target.textContent = '';
    const step = () => { target.textContent = text.slice(0, ++i); if (i < text.length) timers.push(setTimeout(step, speed)); };
    step();
  }
  function fill(n) {
    const [t, b] = n[lang()];
    btnText.textContent = b;
    el.style.setProperty('--img', n.img);
    el.querySelectorAll('.bld-st small').forEach((s, i) => { s.textContent = STATS[lang()][i]; });
    toastB.textContent = TOAST[lang()][0]; toastS.textContent = t + ' · ' + TOAST[lang()][1];
    // задержка загорания — по высоте детали, вместе с лучом
    const h = win.offsetHeight || 1;
    el.querySelectorAll('.acc').forEach((a) => { let y = 0, e = a; while (e && e !== win) { y += e.offsetTop; e = e.offsetParent; } a.style.setProperty('--ld', Math.max(0, (y / h) * 0.9).toFixed(2) + 's'); });
    return t;
  }

  function run() {
    timers.forEach(clearTimeout); timers = [];
    const n = NICHES[k++ % NICHES.length];
    // мгновенно разложить детали по стартовым точкам
    el.classList.add('snap');
    el.classList.remove('frame', 'on', 'live', 'cur', 'done', 'out', 'jolt');
    pieces.forEach((p) => aim(p, p.dataset.g, +p.dataset.d + r(0, 0.06)));
    url.textContent = ''; title.textContent = ''; move(80, 94);
    void el.offsetWidth;
    el.classList.remove('snap');
    const t = fill(n);

    at(80, () => { el.classList.add('frame'); say(0); });
    at(900, () => { el.classList.add('on'); say(1); });
    at(1750, () => type(url, n.url, 45));
    at(1500, () => { el.classList.add('jolt'); });
    at(2200, () => el.classList.remove('jolt'));
    at(2550, () => { el.classList.add('jolt'); });
    at(3100, () => { el.classList.remove('jolt'); el.classList.add('live'); say(2); type(title, t, 45); });
    at(3900, () => { el.classList.add('cur'); move(46, 70); });
    at(4700, () => {
      const wr = win.getBoundingClientRect(), br = btn.getBoundingClientRect();
      move(((br.left + br.width * 0.6 - wr.left) / wr.width) * 100, ((br.top + br.height * 0.55 - wr.top) / wr.height) * 100);
    });
    at(5800, () => { cur.classList.add('down'); btn.classList.add('click'); });
    at(6050, () => cur.classList.remove('down'));
    at(6350, () => { btn.classList.remove('click'); el.classList.add('done'); say(3); move(86, 90); });
    at(10000, () => {
      // разборка: детали разлетаются в разные стороны
      pieces.forEach((p) => aim(p, anyDir(), r(0, 0.35)));
      el.classList.remove('on', 'cur'); el.classList.add('out');
    });
    at(11500, run);
  }

  if (reduce) {
    const n = NICHES[0];
    el.classList.add('static', 'frame', 'on', 'live', 'done');
    title.textContent = fill(n); url.textContent = n.url; say(3);
    return;
  }

  // ждём конца заставки, чтобы сборка шла на глазах у человека
  const start = () => (document.documentElement.classList.contains('fx-go') ? setTimeout(run, 500) : setTimeout(start, 150));
  start();
  if (window.LX) LX.onLang(() => { say(phase); el.querySelectorAll('.bld-st small').forEach((s, i) => { s.textContent = STATS[lang()][i]; }); });
})();

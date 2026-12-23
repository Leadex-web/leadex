// Примерка на фото своей руки. Загружается только после нажатия кнопки. Фото уходит из браузера, только когда человек сам отправляет его Анастасии.
(() => {
  const TX = {
    ru: { title: 'Примерка на своей руке', how: 'Положите руку на светлый фон ладонью вниз, чуть раздвиньте пальцы. Лучше всего получится на коротких ногтях без лака.', priv: 'Фото остаётся в вашем телефоне, пока вы сами его не отправите.', shoot: 'Сфотографировать', pick: 'Выбрать из галереи', close: 'Закрыть', cancel: 'Отмена',
      load: 'Загружаем примерку', find: 'Ищем ногти на фото', noHand: 'Не нашли руку на фото. Попробуйте при хорошем свете, чтобы пальцы были видны целиком.', noModel: 'Не получилось загрузить автоматический поиск. Ногти можно расставить самим.', dark: 'Фото тёмное. При дневном свете получится лучше.', bad: 'Не удалось открыть фото. Выберите другое.', again: 'Переснять', manual: 'Расставить вручную',
      color: 'Цвет', form: 'Форма', len: 'Длина', ba: 'До / после', edit: 'Поправить', done: 'Готово', add: 'Добавить ноготь', del: 'Убрать ноготь', reset: 'Сбросить', next: 'Следующий', tip: 'Тяните ноготь, чтобы сдвинуть. Верхняя точка: поворот и длина, боковая: ширина.', save: 'Сохранить фото', share: 'Поделиться', book: 'Отправить Анастасии', prep: 'Готовим фото для Анастасии', go: 'В Telegram нажмите «Отправить»: фото уже в сообщении.', photo: 'Фото примерки', sendFail: 'Не получилось передать фото. Проверьте интернет и попробуйте ещё раз.', attach: 'Приложите сохранённое фото к сообщению в Telegram.', stage: 'Ваша рука с маникюром', keys: 'Стрелки двигают ноготь, Shift и стрелки поворачивают и меняют длину, плюс и минус меняют ширину.' },
    uz: { title: 'O‘z qo‘lingizda sinab ko‘ring', how: 'Qo‘lingizni och rangli fonga kaftini pastga qilib qo‘ying, barmoqlarni biroz oching. Laksiz kalta tirnoqlarda eng yaxshi chiqadi.', priv: 'O‘zingiz yubormaguningizcha foto telefoningizda qoladi.', shoot: 'Suratga olish', pick: 'Galereyadan tanlash', close: 'Yopish', cancel: 'Bekor qilish',
      load: 'Yuklanmoqda', find: 'Fotoda tirnoqlarni qidiryapmiz', noHand: 'Fotoda qo‘l topilmadi. Yorug‘ joyda, barmoqlar to‘liq ko‘rinadigan qilib qayta suratga oling.', noModel: 'Avtomatik qidiruv yuklanmadi. Tirnoqlarni o‘zingiz joylashtirishingiz mumkin.', dark: 'Foto qorong‘i. Kunduzgi yorug‘likda yaxshiroq chiqadi.', bad: 'Fotoni ochib bo‘lmadi. Boshqasini tanlang.', again: 'Qayta olish', manual: 'Qo‘lda joylashtirish',
      color: 'Rang', form: 'Shakli', len: 'Uzunligi', ba: 'Oldin / keyin', edit: 'To‘g‘rilash', done: 'Tayyor', add: 'Tirnoq qo‘shish', del: 'Tirnoqni olib tashlash', reset: 'Qaytarish', next: 'Keyingisi', tip: 'Tirnoqni surish uchun torting. Yuqori nuqta: burish va uzunlik, yon nuqta: kenglik.', save: 'Fotoni saqlash', share: 'Ulashish', book: 'Anastasiyaga yuborish', prep: 'Anastasiya uchun foto tayyorlanmoqda', go: 'Telegramda «Yuborish»ni bosing: foto xabarda tayyor.', photo: 'Foto', sendFail: 'Fotoni yuborib bo‘lmadi. Internetni tekshirib, yana urinib ko‘ring.', attach: 'Saqlangan fotoni Telegramdagi xabarga qo‘shing.', stage: 'Manikyurli qo‘lingiz', keys: 'Strelkalar tirnoqni suradi, Shift va strelkalar buradi va uzunligini o‘zgartiradi, plyus va minus kenglikni o‘zgartiradi.' },
    en: { title: 'Try it on your hand', how: 'Place your hand palm down on a light background with your fingers slightly apart. Short nails without polish work best.', priv: 'The photo stays on your phone until you send it.', shoot: 'Take a photo', pick: 'Choose from gallery', close: 'Close', cancel: 'Cancel',
      load: 'Loading', find: 'Finding your nails', noHand: 'We could not find a hand. Try again in good light with your fingers fully visible.', noModel: 'Automatic search did not load. You can place the nails yourself.', dark: 'The photo is dark. Daylight works better.', bad: 'Could not open this photo. Please choose another.', again: 'Retake', manual: 'Place manually',
      color: 'Colour', form: 'Shape', len: 'Length', ba: 'Before / after', edit: 'Adjust', done: 'Done', add: 'Add a nail', del: 'Remove nail', reset: 'Reset', next: 'Next', tip: 'Drag a nail to move it. Top handle: angle and length, side handle: width.', save: 'Save photo', share: 'Share', book: 'Send to Anastasia', prep: 'Preparing your photo', go: 'Tap Send in Telegram: the photo is already in the message.', photo: 'Photo', sendFail: 'Could not send the photo. Check your connection and try again.', attach: 'Attach the saved photo to your Telegram message.', stage: 'Your hand with the manicure', keys: 'Arrow keys move the nail, Shift and arrows rotate it and change its length, plus and minus change its width.' }
  };
  let t = TX.ru;
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x, ss = (a, b, x) => { const q = clamp((x - a) / (b - a), 0, 1); return q * q * (3 - 2 * q); };

  // ---------- Форма ногтя. v: 0 у кутикулы, 1 на кончике миндаля средней длины; ширина в долях полуширины ----------
  const PROF = [[0, .05], [.004, .22], [.014, .38], [.043, .64], [.078, .78], [.1, .84], [.163, .93], [.24, .965], [.383, 1], [.525, .995], [.667, .955], [.737, .9], [.81, .82], [.88, .68], [.95, .44], [.986, .22], [1, .02]];
  const prof = v => { let i = 1; while (i < PROF.length - 1 && PROF[i][0] < v) i++; const [a, x] = PROF[i - 1], [b, y] = PROF[i]; return x + (y - x) * clamp((v - a) / (b - a), 0, 1); };
  const VS = .55, FLESH = .72; // плечо ногтя; место, где кончается палец
  const FORMS = {
    n1: { k: 1, f: q => prof(VS + (1 - VS) * q), r: 0 },
    n2: { k: .84, f: q => Math.sqrt(Math.max(0, 1 - Math.pow(q, 2.6))), r: 0 },
    n3: { k: .86, f: q => 1 - .03 * q, r: .12 },
    n4: { k: .86, f: q => 1 - .05 * q, r: .5 },
    n5: { k: 1.4, f: q => 1 - .5 * Math.pow(q, 1.5), r: .1 },
    n6: { k: 1.65, f: q => 1 - .97 * Math.pow(q, 1.8), r: 0 }
  };
  const LENS = { l1: .7, l2: 1, l3: 1.4 };
  const S = { form: 'n1', color: '#10274a', shade: '', len: 'l2', nails: [], auto: [], sel: -1, edit: false, before: false };
  const topOf = () => VS + FORMS[S.form].k * LENS[S.len] * (1 - VS);
  const half = (v, n, top) => { // полуширина в точках фото
    const h = n.w / 2; if (v <= VS) return h * prof(v);
    const F = FORMS[S.form]; let H = h * F.f(clamp((v - VS) / (top - VS), 0, 1)); const D = (top - v) * n.l, R = F.r * h;
    if (D < R) H += Math.sqrt(Math.max(0, R * R - (R - D) ** 2)) - R;
    return Math.max(.2, v < FLESH ? Math.max(H, h * prof(v)) : H);
  };
  const outline = n => { // контур в своих координатах: x поперёк, -y к кончику
    const top = topOf(), vs = [], p = new Path2D(), L = [];
    for (let i = 0; i <= 14; i++) vs.push(.2 * (i / 14) ** 2); for (let i = 1; i <= 20; i++) vs.push(.2 + (top - .28) * i / 20); for (let i = 1; i <= 16; i++) vs.push(top - .08 * (1 - i / 16) ** 2);
    for (const v of vs) L.push([half(v, n, top), -v * n.l]);
    L.forEach(([x, y], i) => i ? p.lineTo(-x, y) : p.moveTo(-x, y)); for (const [x, y] of L.reverse()) p.lineTo(x, y); p.closePath();
    return p;
  };

  // ---------- Фото и отрисовка ----------
  const photo = document.createElement('canvas'), out = document.createElement('canvas'), px = photo.getContext('2d', { willReadFrequently: true }), ox = out.getContext('2d');
  let img = null, expo = 1, side = -1; // данные фото, яркость снимка, с какой стороны свет
  const lumAt = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= img.width || y >= img.height) return -1; const o = (y * img.width + x) * 4, d = img.data; return .3 * d[o] + .59 * d[o + 1] + .11 * d[o + 2]; };
  const world = (n, x, y) => [n.x + x * Math.cos(n.a) - y * Math.sin(n.a), n.y + x * Math.sin(n.a) + y * Math.cos(n.a)];
  // Плавная светотень с фото под ногтем, чтобы лак не был плоским.
  const GX = 5, GY = 6;
  const lightMap = n => {
    const g = [], box = n.w * .09; let s = 0;
    for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { let a = 0, c = 0; for (let q = 0; q < 9; q++) { const [x, y] = world(n, (i / (GX - 1) - .5) * n.w * .7 + (q % 3 - 1) * box, -(.1 + .5 * j / (GY - 1)) * n.l + ((q / 3 | 0) - 1) * box), l = lumAt(x, y); if (l >= 0) { a += l; c++; } } g.push(c ? a / c : 128); s += g.at(-1); }
    const m = s / g.length || 1; return g.map(x => clamp(x / m, .72, 1.15));
  };
  const hex = c => [1, 3, 5].map(i => Math.pow(parseInt(c.slice(i, i + 2), 16) / 255, 2.2));
  const tile = document.createElement('canvas'), tx = tile.getContext('2d');
  const paintNail = (c, n) => {
    const top = topOf(), pad = 3, w = Math.ceil(n.w) + pad * 2, h = Math.ceil(n.l * top) + pad * 2, key = [n.x, n.y, n.a, n.w, n.l].join();
    if (n.key !== key) { n.map = lightMap(n); n.key = key; }
    tile.width = w; tile.height = h;
    const im = tx.createImageData(w, h), d = im.data, rgb = hex(S.color), white = Math.pow(expo, 2.2);
    for (let r = 0; r < h; r++) {
      const v = clamp((h - pad - r) / n.l, 0, top), H = half(v, n, top), q = v / top, j = clamp((v - .1) / .5, 0, 1) * (GY - 1), j0 = Math.min(GY - 2, j | 0), fj = j - j0;
      const win = ss(.12, .26, q) * (1 - ss(.8, .93, q));
      for (let k = 0; k < w; k++) {
        const x = k + .5 - w / 2, u = clamp(x / H, -1, 1), i = clamp((x / (n.w * .7) + .5), 0, 1) * (GX - 1), i0 = Math.min(GX - 2, i | 0), fi = i - i0, o = j0 * GX + i0, m = n.map;
        const low = 1 + ((m[o] * (1 - fi) + m[o + 1] * fi) * (1 - fj) + (m[o + GX] * (1 - fi) + m[o + GX + 1] * fi) * fj - 1) * .7;
        const us = u * -side, b = us + .4; // us < 0: сторона света
        const dif = (.66 + .4 * Math.sqrt(1 - u * u * .9) - .1 * us) * low * (.8 + .2 * ss(0, .09, v)) * (1 - .1 * ss(.85, 1, q));
        const s = clamp((.46 * (1 - ss(.1, .17, Math.abs(b + .05 * (q - .5)))) * win * (.7 + .3 * q) + .12 * (1 - ss(.04, .13, Math.abs(us - .72))) * win + .07 * ss(.75, 1, Math.abs(u)) + .05 * ss(.7, 1, q)), 0, .75);
        const z = (r * w + k) * 4;
        for (let e = 0; e < 3; e++) d[z + e] = 255 * Math.pow(clamp(rgb[e] * Math.pow(dif, 1.6) * white * (1 - s) + s * white, 0, 1), 1 / 2.2);
        d[z + 3] = 255;
      }
    }
    tx.putImageData(im, 0, 0);
    tx.globalCompositeOperation = 'destination-in'; tx.setTransform(1, 0, 0, 1, w / 2, h - pad); tx.fill(outline(n)); tx.setTransform(1, 0, 0, 1, 0, 0); tx.globalCompositeOperation = 'source-over';
    c.save(); c.translate(n.x, n.y); c.rotate(n.a);
    c.shadowColor = 'rgba(45,18,12,.5)'; c.shadowBlur = n.w * .07; c.shadowOffsetX = -side * n.w * .025; c.shadowOffsetY = n.w * .03;
    c.drawImage(tile, -w / 2, -(h - pad)); c.restore();
  };
  const render = () => { ox.drawImage(photo, 0, 0); if (!S.before) for (const n of S.nails) paintNail(ox, n); draw(); };

  // ---------- Поиск ногтей ----------
  let hands = null, abort = null;
  const getFile = async (url, type, on, signal) => {
    const r = await fetch(url, { signal }); if (!r.ok) throw new Error(url);
    const rd = r.body.getReader(), parts = [];
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); on(value.length); }
    return URL.createObjectURL(new Blob(parts, { type }));
  };
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  let files = null;
  const loadModel = async (base, on, signal) => {
    if (hands) return;
    if (!files) {
      const list = { 'hands_solution_packed_assets.data': 4326731, 'hands_solution_simd_wasm_bin.wasm': 6026259, 'hand_landmark_full.tflite': 5478688 }, all = Object.values(list).reduce((a, b) => a + b); let got = 0;
      files = Object.fromEntries(await Promise.all(Object.keys(list).map(async f => [f, await getFile(base + f, f.endsWith('wasm') ? 'application/wasm' : 'application/octet-stream', n => on((got += n) / all), signal)])));
    }
    if (!window.Hands) await script(base + 'hands.js');
    signal.throwIfAborted();
    const h = new window.Hands({ locateFile: f => files[f] || base + f });
    h.setOptions({ maxNumHands: 1, modelComplexity: 1, minDetectionConfidence: .12, minTrackingConfidence: .5, selfieMode: false });
    await h.initialize(); hands = h;
  };
  // Рука, снятая крупно и без запястья, находится хуже: добавляем поля, продолжая края фото, и пробуем повороты.
  const sane = (lm, W, H) => {
    const d = (a, b) => Math.hypot(lm[a][0] - lm[b][0], lm[a][1] - lm[b][1]), palm = d(5, 17);
    if (palm < Math.min(W, H) * .1) return false;
    let inside = 0; for (const t of [8, 12, 16, 20]) { const q = lm[t]; if (q[0] > 0 && q[1] > 0 && q[0] < W && q[1] < H && d(t, t - 2) > palm * .2) inside++; }
    return inside >= 2 && d(8, 20) > palm * .35 && d(0, 9) > palm * .6;
  };
  const detect = async signal => {
    const W = photo.width, H = photo.height, c = document.createElement('canvas'), cx = c.getContext('2d'), G = 900;
    for (const [pad, grow, rot] of [[.15, 0, 0], [.7, 1, 0], [1.3, 1, 0], [.7, 0, 0], [2.2, 1, 0], [.7, 1, 2], [.7, 1, 1], [.7, 1, 3]]) {
      signal.throwIfAborted();
      const N = Math.max(W, H) * (1 + pad), k = G / N, m = N; c.width = c.height = G;
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = '#d8d8d8'; cx.fillRect(0, 0, G, G); cx.translate(G / 2, G / 2); cx.rotate(rot * Math.PI / 2); cx.scale(k, k); cx.translate(-W / 2, -H / 2);
      if (grow) { const e = 6; cx.drawImage(photo, 0, 0, W, e, 0, -m, W, m + 1); cx.drawImage(photo, 0, H - e, W, e, 0, H - 1, W, m); cx.drawImage(photo, 0, 0, e, H, -m, 0, m + 1, H); cx.drawImage(photo, W - e, 0, e, H, W - 1, 0, m, H); }
      cx.drawImage(photo, 0, 0);
      let res; hands.onResults(r => { res = r; }); hands.reset();
      await Promise.race([hands.send({ image: c }), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 45000))]);
      const a = -rot * Math.PI / 2, lm = res?.multiHandLandmarks?.[0]?.map(q => { const x = (q.x * G - G / 2) / k, y = (q.y * G - G / 2) / k; return [x * Math.cos(a) - y * Math.sin(a) + W / 2, x * Math.sin(a) + y * Math.cos(a) + H / 2]; });
      if (lm && sane(lm, W, H)) return lm;
      await new Promise(q => setTimeout(q));
    }
    return null;
  };
  const rgbAt = (x, y) => { let r = 0, g = 0, b = 0, n = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const X = Math.round(x + i), Y = Math.round(y + j); if (X < 0 || Y < 0 || X >= img.width || Y >= img.height) continue; const o = (Y * img.width + X) * 4; r += img.data[o]; g += img.data[o + 1]; b += img.data[o + 2]; n++; } return n ? [r / n, g / n, b / n] : null; };
  // Отличие от кожи: больше по оттенку, меньше по яркости.
  const diff = (a, b) => { const A = a[0] + a[1] + a[2] + 1, B = b[0] + b[1] + b[2] + 1; return 520 * Math.hypot(a[0] / A - b[0] / B, a[1] / A - b[1] / B, a[2] / A - b[2] / B) + .16 * Math.abs(A - B) / 3; };
  const edge = (x, y, dx, dy, from, to, skin) => { let miss = 0; for (let s = from; s < to; s++) { const c = rgbAt(x + dx * s, y + dy * s); if (!c) return s; if (diff(c, skin) > 26) { if (++miss > 3) return s - 3; } else miss = 0; } return null; };
  // Край пальца: самый резкий перепад цвета поперёк пальца, ближе к ожидаемому месту.
  const side2 = (x, y, dx, dy, D, want) => {
    let best = 0, at = null; const st = Math.max(1, D * .012), w = Math.max(2, D * .025), av = q => { let c = [0, 0, 0], n = 0; for (let i = -1; i <= 1; i++) { const a = rgbAt(x + dx * (q + i * w * .5), y + dy * (q + i * w * .5)); if (a) { n++; a.forEach((v, j) => { c[j] += v; }); } } return n ? c.map(v => v / n) : null; };
    for (let q = D * .2; q < D * .72; q += st) { const a = av(q - w), b = av(q + w); if (!a || !b) break; const g = (diff(a, b) + .25 * Math.abs(a[0] + a[1] + a[2] - b[0] - b[1] - b[2]) / 3 / expo) * Math.exp(-(((q - want) / (D * .16)) ** 2)); if (g > best) { best = g; at = q; } }
    return best > 7 ? at : null;
  };
  const locate = lm => {
    const list = [], P = i => lm[i], dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), palm = dist(P(5), P(17)) || 1;
    for (const [pip, dip, tip, k] of [[2, 3, 4, 1.05], [6, 7, 8, 1], [10, 11, 12, 1.04], [14, 15, 16, 1], [18, 19, 20, .88]]) {
      const A = P(dip), T = P(tip), D = dist(A, T);
      if (T[0] < 0 || T[1] < 0 || T[0] > img.width || T[1] > img.height || D < palm * .14) continue; // вне кадра или палец согнут
      if (tip === 4) { // большой палец вне кадра модель иногда кладёт на указательный или на фон
        const hue = rgbAt(...P(6)), me = rgbAt(...T), near = [5, 6, 7].some(i => { const [a, b] = [P(i), P(i + 1)], q = clamp(((T[0] - a[0]) * (b[0] - a[0]) + (T[1] - a[1]) * (b[1] - a[1])) / (dist(a, b) ** 2 || 1), 0, 1); return dist(T, [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]) < palm * .22; });
        if (near || !hue || !me || diff(hue, me) > 34) continue;
      }
      const dx = (T[0] - A[0]) / D, dy = (T[1] - A[1]) / D, nx = -dy, ny = dx, skin = rgbAt(A[0] + dx * D * .2, A[1] + dy * D * .2); if (!skin) continue;
      // Ширина и середина пальца по фото, иначе по длине фаланги.
      const med = a => [...a].sort((x, y) => x - y)[a.length >> 1], guess = D * .83 * k, R = [], Q = [];
      for (const q of [.1, .18, .26, .34, .42, .5, .58, .66]) { const x = A[0] + dx * D * q, y = A[1] + dy * D * q, a = side2(x, y, nx, ny, D, guess / 2), b = side2(x, y, -nx, -ny, D, guess / 2); if (a) R.push(a); if (b) Q.push(b); }
      const rr = R.length > 2 ? med(R) : guess / 2, ll = Q.length > 2 ? med(Q) : guess / 2, fw = clamp(rr + ll, guess * .8, guess * 1.15), off = clamp((rr - ll) / 2, -fw * .2, fw * .2), w = fw * .595;
      // Конец пальца по фото, но не дальше, чем обычно бывает.
      const e = edge(T[0] + nx * off, T[1] + ny * off, dx, dy, 0, D * .6, rgbAt(T[0], T[1]) || skin), end = clamp(e ?? D * .2, D * .12, D * CAL.end);
      list.push({ tip, x: T[0] + nx * off + dx * end, y: T[1] + ny * off + dy * end, dx, dy, w });
    }
    // Ногти одной руки близки по ширине: отсекаем промахи.
    const four = list.filter(q => q.tip !== 4).map(q => q.w).sort((x, y) => x - y), m = four[(four.length - 1) >> 1];
    return list.map(q => { const w = m ? clamp(q.w, m * (q.tip === 20 ? .7 : .85), m * (q.tip === 4 ? 1.45 : q.tip === 12 ? 1.1 : q.tip === 20 ? .9 : 1.06)) : q.w, l = w * CAL.ratio; return { x: q.x - q.dx * l * FLESH, y: q.y - q.dy * l * FLESH, a: Math.atan2(q.dx, -q.dy), w, l }; });
  };
  const CAL = { end: .22, ratio: 1.78 };
  const manual = () => { const W = img.width, H = img.height, u = Math.min(W, H) * .085; return [[-.27, .02, -.08], [-.09, -.08, -.02], [.09, -.05, .03], [.27, .08, .1]].map(([x, y, a]) => ({ x: W * (.5 + x), y: H * (.45 + y), a, w: u, l: u * CAL.ratio })); };
  const measure = () => {
    img = px.getImageData(0, 0, photo.width, photo.height); const v = [], d = img.data; for (let i = 0; i < d.length; i += 4 * 97) v.push(.3 * d[i] + .59 * d[i + 1] + .11 * d[i + 2]);
    v.sort((a, b) => a - b); expo = clamp(v[v.length * .95 | 0] / 232, .42, 1); return v[v.length >> 1];
  };
  const findSide = () => { let s = 0; for (const n of S.nails) { const q = x => { const a = lumAt(...world(n, x * n.w, -.2 * n.l)); return a < 0 ? 0 : a; }; s += q(-.68) - q(.68); } side = s >= 0 ? -1 : 1; };

  // ---------- Окно ----------
  let dlg, $, cv, cx, opts, view = { x: 0, y: 0, s: 1 }, drag = null, lastFocus;
  const btn = (id, text, cls = '') => `<button type="button" class="${cls}" data-a="${id}">${text}</button>`;
  const shut = el => {
    if (dlg !== el) return; // уже закрыто
    dlg = null; abort?.abort(); abort = null; S.edit = S.before = false; drag = null; photo.width = out.width = 1; img = null; S.nails = []; S.auto = []; S.lm = null;
    if (el.open) el.close(); el.remove(); document.documentElement.classList.remove('to-open'); lastFocus?.focus({ preventScroll: true });
  };
  const build = () => {
    const ins = n => [...document.querySelectorAll(`[name=${n}]`)], name = r => r.closest('label').querySelector('span').textContent;
    dlg = document.createElement('dialog'); dlg.className = 'tryon'; dlg.setAttribute('aria-label', t.title);
    dlg.innerHTML = `<div class="to-head"><h2>${t.title}</h2><button type="button" class="to-x" data-a="close" aria-label="${t.close}">×</button></div>
<div class="to-intro" data-step="intro"><figure><img src="${opts.example}" alt=""></figure><div><p>${t.how}</p><p class="to-msg" role="alert"></p><div class="to-col">${btn('shoot', t.shoot, 'to-main')}${btn('pick', t.pick)}<span class="to-alt" hidden>${btn('manual', t.manual)}</span></div><p class="to-priv">${t.priv}</p></div></div>
<div class="to-work" data-step="work" aria-live="polite"><p></p><progress max="1"></progress>${btn('cancel', t.cancel)}</div>
<div class="to-app" data-step="app"><div class="to-stage"><canvas tabindex="0" role="img" aria-label="${t.stage}"></canvas><p class="to-note" role="status"></p></div>
<div class="to-panel"><div class="to-pick">
<fieldset class="to-colors"><legend>${t.color}: <b></b></legend>${ins('shade').map(r => `<label style="--c:${r.dataset.c}"><input type="radio" name="to-shade" value="${r.value}" aria-label="${name(r)}"${r.checked ? ' checked' : ''}><i></i></label>`).join('')}</fieldset>
<fieldset class="to-forms"><legend>${t.form}: <b></b></legend>${ins('form').map(r => { const s = r.nextElementSibling.cloneNode(true); return `<label><input type="radio" name="to-form" value="${r.value}" aria-label="${name(r)}"${r.checked ? ' checked' : ''}>${s.outerHTML}</label>`; }).join('')}</fieldset>
<fieldset class="to-len"><legend>${t.len}</legend>${Object.keys(LENS).map(k => `<label><input type="radio" name="to-len" value="${k}"${k === S.len ? ' checked' : ''}><span>${T[lang][k]}</span></label>`).join('')}</fieldset>
<div class="to-row">${btn('ba', t.ba)}${btn('edit', t.edit)}${btn('again', t.again)}</div>
<div class="to-row to-end">${btn('save', t.save)}${btn('book', t.book, 'to-main')}</div></div>
<div class="to-fix"><p>${t.tip}</p><p class="vh">${t.keys}</p><div class="to-row">${btn('next', t.next)}${btn('add', t.add)}${btn('del', t.del)}${btn('reset', t.reset)}</div>${btn('done', t.done, 'to-main')}</div></div></div>
<input type="file" accept="image/*" capture="environment" hidden class="to-cam"><input type="file" accept="image/*" hidden class="to-gal">`;
    document.body.append(dlg);
    $ = s => dlg.querySelector(s); cv = $('canvas'); cx = cv.getContext('2d');
    dlg.addEventListener('click', e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a) act(a); });
    const me = dlg; dlg.addEventListener('close', () => shut(me));
    dlg.addEventListener('cancel', e => { if (S.edit) { e.preventDefault(); act('done'); } });
    for (const c of ['.to-cam', '.to-gal']) $(c).addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) start(f); });
    dlg.addEventListener('change', e => {
      const r = e.target; if (r.name === 'to-shade') choose('shade', r.value); else if (r.name === 'to-form') choose('form', r.value); else if (r.name === 'to-len') { S.len = r.value; setLength(r.value); } else return;
      sync2(); if (img) render();
    });
    pointer(); new ResizeObserver(() => { if (dlg && dlg.dataset.step === 'app') fit(); }).observe($('.to-stage'));
  };
  // Выбор совпадает с выбором на странице, поэтому попадает и в форму записи.
  const choose = (n, v) => { const r = document.querySelector(`[name=${n}][value="${v}"]`); if (r && !r.checked) r.click(); else if (r) r.dispatchEvent(new Event('change', { bubbles: true })); };
  const sync2 = () => {
    const s = document.querySelector('[name=shade]:checked'), f = document.querySelector('[name=form]:checked'), name = r => r.closest('label').querySelector('span').textContent;
    S.color = s.dataset.c; S.form = f.value; dlg.style.setProperty('--shade', S.color);
    $('.to-colors b').textContent = name(s); $('.to-forms b').textContent = name(f);
    S.text = T[lang].hello + colorLine(s.value) + shapeLine(f.value) + lengthLine(S.len);
  };
  const step = s => { dlg.dataset.step = s; };
  const message = (text, alt) => { step('intro'); $('.to-msg').textContent = text; $('.to-alt').hidden = !alt; };
  let noteT; const note = text => { clearTimeout(noteT); $('.to-note').textContent = text; if (text) noteT = setTimeout(() => { if (dlg) $('.to-note').textContent = ''; }, 7000); };
  const busy = (text, v) => { step('work'); $('.to-work p').textContent = text; const p = $('progress'); if (v === undefined) p.removeAttribute('value'); else p.value = v; };

  const open = file => new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(file); i.onload = () => { const k = Math.min(1, 1600 / Math.max(i.naturalWidth, i.naturalHeight)); photo.width = out.width = Math.round(i.naturalWidth * k); photo.height = out.height = Math.round(i.naturalHeight * k); px.drawImage(i, 0, 0, photo.width, photo.height); URL.revokeObjectURL(u); ok(); }; i.onerror = () => { URL.revokeObjectURL(u); no(); }; i.src = u; });
  const start = async file => {
    abort?.abort(); const my = abort = new AbortController(); S.before = S.edit = false; let dark = false;
    busy(t.find);
    try { await open(file); if (!dlg || abort !== my) return; measure(); dark = expo < .5; } catch { if (dlg && abort === my) message(t.bad, false); return; }
    try {
      busy(t.load, 0); await loadModel(opts.mp, v => { if (dlg && abort === my) busy(t.load, Math.min(1, v)); }, my.signal);
      if (!dlg || abort !== my) return; busy(t.find); await new Promise(r => setTimeout(r, 60));
      const lm = await detect(my.signal); if (!dlg || abort !== my) return;
      S.nails = lm ? locate(lm) : []; S.lm = lm;
      if (!S.nails.length) return message(t.noHand + (dark ? ' ' + t.dark : ''), true);
    } catch (e) { if (!dlg || abort !== my || my.signal.aborted) return; console.warn('tryon', e); return message(t.noModel, true); }
    ready(dark ? t.dark : '');
  };
  const ready = text => { S.auto = S.nails.map(n => ({ ...n })); S.sel = -1; findSide(); step('app'); note(text); sync2(); fit(); render(); cv.focus({ preventScroll: true }); };
  const setEdit = on => { S.edit = on; S.before = false; dlg.classList.toggle('to-edit', on); if (!on) S.sel = -1; else if (S.sel < 0 && S.nails.length) S.sel = 0; $('[data-a=ba]').setAttribute('aria-pressed', false); fit(); render(); };
  const act = async a => {
    if (a === 'close') shut(dlg);
    else if (a === 'shoot') $('.to-cam').click();
    else if (a === 'pick') $('.to-gal').click();
    else if (a === 'cancel') { abort?.abort(); abort = null; message('', !!img); }
    else if (a === 'again') { setEdit(false); message('', false); }
    else if (a === 'manual') { S.nails = manual(); ready(''); setEdit(true); }
    else if (a === 'ba') { S.before = !S.before; $('[data-a=ba]').setAttribute('aria-pressed', S.before); render(); }
    else if (a === 'edit') setEdit(true);
    else if (a === 'done') { findSide(); setEdit(false); }
    else if (a === 'next') { if (S.nails.length) { S.sel = (S.sel + 1) % S.nails.length; fit(); } }
    else if (a === 'add') { const r = S.nails[S.sel] || S.nails[0] || manual()[1], W = cv.clientWidth, [x, y] = toPhoto(W / 2, cv.clientHeight / 2); S.nails.push({ x, y: y + r.l / 2, a: r.a, w: r.w, l: r.l }); S.sel = S.nails.length - 1; fit(); render(); }
    else if (a === 'del') { if (S.sel >= 0) { S.nails.splice(S.sel, 1); S.sel = S.nails.length ? Math.min(S.sel, S.nails.length - 1) : -1; fit(); render(); } }
    else if (a === 'reset') { S.nails = S.auto.map(n => ({ ...n })); S.sel = S.nails.length ? 0 : -1; fit(); render(); }
    else if (a === 'save') save();
    else if (a === 'book') send();
  };
  // Готовый снимок без режима «До / после».
  const shot = type => new Promise((ok, no) => { const was = S.before; S.before = false; render(); out.toBlob(b => { S.before = was; if (dlg) render(); b ? ok(b) : no(new Error('toBlob')); }, type, .92); });
  const download = b => { const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = 'alaskanails.jpg'; dlg.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); };
  const save = async () => {
    const b = await shot('image/jpeg'), f = new File([b], 'alaskanails.jpg', { type: 'image/jpeg' });
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); note(t.attach); return; } catch (e) { if (e.name === 'AbortError') return; } }
    download(b); note(t.attach);
  };
  // Фото загружается в хранилище (sendUrl в content.mjs), ссылка на него попадает в готовое сообщение Анастасии: Telegram сам покажет снимок.
  // Пока хранилища нет, телефон открывает меню «Поделиться» сразу с фото.
  const send = async () => {
    const me = dlg, b = $('[data-a=book]'), text = S.text; if (b.disabled) return;
    b.disabled = true; note(t.prep);
    try {
      const jpg = await shot('image/jpeg');
      if (opts.send) {
        const q = await fetch(opts.send, { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: jpg, signal: AbortSignal.timeout?.(40000) }); if (!q.ok) throw new Error(q.status);
        const { url } = await q.json(); if (!/^https:/.test(url)) throw new Error('url');
        if (dlg !== me) return;
        note(t.go); const to = tg(`${text}\n${t.photo}: ${url}`);
        if (matchMedia('(pointer:coarse)').matches || !window.open(to, '_blank')) location.href = to;
      } else {
        const f = new File([jpg], 'alaskanails.jpg', { type: 'image/jpeg' }), d = { files: [f], text };
        if (navigator.canShare?.(d)) { note(''); await navigator.share(d); }
        else { download(jpg); note(t.attach); if (!window.open(tg(text), '_blank')) location.href = tg(text); }
      }
    } catch (e) { if (dlg === me) note(e.name === 'AbortError' ? '' : t.sendFail); }
    finally { b.disabled = false; }
  };

  // ---------- Вид и правка пальцем ----------
  const toView = (x, y) => [(x - view.x) * view.s + cv.clientWidth / 2, (y - view.y) * view.s + cv.clientHeight / 2];
  const toPhoto = (x, y) => [(x - cv.clientWidth / 2) / view.s + view.x, (y - cv.clientHeight / 2) / view.s + view.y];
  const fit = () => {
    const W = cv.clientWidth, H = cv.clientHeight, r = devicePixelRatio || 1; if (!W || !H) return;
    cv.width = W * r; cv.height = H * r;
    const n = S.edit && S.nails[S.sel];
    if (n) { const [x, y] = world(n, 0, -n.l * .5); view = { x, y, s: Math.min(W / (n.w * 5), H / (n.l * 2.3)) }; }
    else view = { x: out.width / 2, y: out.height / 2, s: Math.min(W / out.width, H / out.height) };
    draw();
  };
  const handles = n => { const [tx2, ty2] = toView(...world(n, 0, -topOf() * n.l)), [sx, sy] = toView(...world(n, n.w / 2, -.4 * n.l)), o = 34; return { tip: [tx2 + Math.sin(n.a) * o, ty2 - Math.cos(n.a) * o], side: [sx + Math.cos(n.a) * o, sy + Math.sin(n.a) * o] }; };
  const draw = () => {
    if (!dlg || !img) return; const r = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
    cx.setTransform(r, 0, 0, r, 0, 0); cx.clearRect(0, 0, W, H); cx.imageSmoothingQuality = 'high';
    const [x, y] = toView(0, 0); cx.drawImage(out, x, y, out.width * view.s, out.height * view.s);
    if (!S.edit) return;
    S.nails.forEach((n, i) => { cx.save(); cx.translate(...toView(n.x, n.y)); cx.rotate(n.a); cx.scale(view.s, view.s); const p = outline(n); cx.lineWidth = 4 / view.s; cx.strokeStyle = '#0b1d38'; cx.stroke(p); cx.lineWidth = 2 / view.s; cx.strokeStyle = i === S.sel ? '#fff' : '#ffffff99'; cx.stroke(p); cx.restore(); });
    const n = S.nails[S.sel]; if (!n) return;
    for (const [k, [hx, hy]] of Object.entries(handles(n))) { cx.beginPath(); cx.arc(hx, hy, 17, 0, 7); cx.fillStyle = '#fff'; cx.shadowColor = '#0006'; cx.shadowBlur = 6; cx.fill(); cx.shadowBlur = 0; cx.fillStyle = '#0b1d38'; cx.font = '600 18px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(k === 'tip' ? '⟲' : '↔', hx, hy + 1); }
    if (drag) { // лупа в углу, дальнем от пальца
      const R = 56, lx = drag.vx > W / 2 ? R + 12 : W - R - 12, ly = R + 12, [fx, fy] = world(n, 0, drag.k === 'tip' ? -topOf() * n.l : drag.k === 'side' ? -.4 * n.l : 0), z = view.s * 1.6;
      cx.save(); cx.beginPath(); cx.arc(lx, ly, R, 0, 7); cx.fillStyle = '#fff'; cx.fill(); cx.clip(); cx.drawImage(out, lx - fx * z, ly - fy * z, out.width * z, out.height * z); cx.restore(); cx.lineWidth = 3; cx.strokeStyle = '#fff'; cx.beginPath(); cx.arc(lx, ly, R, 0, 7); cx.stroke();
    }
  };
  let raf = 0; const soon = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (img) render(); }); };
  const pointer = () => {
    const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.addEventListener('pointerdown', e => {
      if (!S.edit || !img) return; const [x, y] = pos(e), n = S.nails[S.sel];
      let k = null; if (n) for (const [q, h] of Object.entries(handles(n))) if (Math.hypot(h[0] - x, h[1] - y) < 26) k = q;
      if (!k) {
        const [X, Y] = toPhoto(x, y); let best = -1, bd = 1e9; S.nails.forEach((m, i) => { const [mx, my] = world(m, 0, -.45 * m.l), d = Math.hypot(mx - X, my - Y) / m.l; if (d < bd) { bd = d; best = i; } });
        if (bd > .85) return; if (best !== S.sel) { S.sel = best; fit(); return; } k = 'move';
      }
      const m = S.nails[S.sel], [X, Y] = toPhoto(x, y); drag = { k, vx: x, dx: m.x - X, dy: m.y - Y }; cv.setPointerCapture(e.pointerId); e.preventDefault(); draw();
    });
    cv.addEventListener('pointermove', e => {
      if (!drag) return; const n = S.nails[S.sel], [x, y] = pos(e), [X, Y] = toPhoto(x, y); drag.vx = x;
      if (drag.k === 'move') { n.x = clamp(X + drag.dx, 0, out.width); n.y = clamp(Y + drag.dy, 0, out.height); }
      else if (drag.k === 'tip') { n.a = Math.atan2(X - n.x, n.y - Y); n.l = clamp((Math.hypot(X - n.x, Y - n.y) - 34 / view.s) / topOf(), n.w * .9, n.w * 3.5); }
      else n.w = clamp(2 * ((X - n.x) * Math.cos(n.a) + (Y - n.y) * Math.sin(n.a) - 34 / view.s), n.l * .28, n.l * 1.1);
      soon();
    });
    for (const q of ['pointerup', 'pointercancel']) cv.addEventListener(q, () => { if (drag) { drag = null; draw(); } });
    cv.addEventListener('keydown', e => {
      const n = S.edit && S.nails[S.sel]; if (!n) return; const d = Math.max(1, n.w * .03), m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (m && e.shiftKey) { n.a += m[0] * .035; n.l = clamp(n.l * (1 - m[1] * .03), n.w * .9, n.w * 3.5); } else if (m) { n.x += m[0] * d; n.y += m[1] * d; } else if (e.key === '+' || e.key === '=') n.w = Math.min(n.w * 1.03, n.l * 1.1); else if (e.key === '-') n.w = Math.max(n.w * .97, n.l * .28); else if (e.key === 'Delete' || e.key === 'Backspace') act('del'); else return;
      e.preventDefault(); soon();
    });
  };

  window.openTryon = o => { if (dlg) return; opts = o; t = TX[lang] || TX.ru; lastFocus = document.activeElement; build(); step('intro'); setLength(S.len); sync2(); document.documentElement.classList.add('to-open'); dlg.showModal(); };
  window.openTryon.state = S;
})();

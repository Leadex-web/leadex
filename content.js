// Правки из админ-панели (leadex.uz/admin/). Этот файл пишет админка — руками его лучше не трогать.
// Подключается сразу после i18n.js и накладывает правки поверх него:
//   contacts — телефон и ссылки, prices — цены тарифов и интеграций, texts — изменённые тексты по языкам.
window.LX_EDITS = {
  "contacts": {},
  "prices": {},
  "texts": { "ru": {}, "uz": {}, "en": {} }
};

// ===== ниже — код, который накладывает правки; его админка не меняет =====
(function () {
  var W = window, E = W.LX_EDITS || {}, I = W.I18N;
  // Порядок строк в блоке «Интеграции и доп. услуги» (одинаковый на всех языках)
  var XIDS = W.LX_XIDS = [['pay1', 'payN', 'cart', 'crm', 'onec', 'cabinet', 'calc'], ['bot', 'ai', 'sms', 'maps', 'gmaps', 'insta']];
  var LANGS = ['ru', 'uz', 'en'];

  // texts: { ru: { 'ключ': 'текст', 'plans.0.items.1': 'текст' } }
  var setPath = function (obj, path, val) {
    var p = path.split('.'), o = obj;
    for (var i = 0; i < p.length - 1; i++) { if (o == null) return; o = o[p[i]]; }
    if (o != null && (typeof o[p[p.length - 1]] !== 'function')) o[p[p.length - 1]] = val;
  };
  LANGS.forEach(function (l) {
    var t = (E.texts || {})[l] || {};
    Object.keys(t).forEach(function (k) { if (I[l]) setPath(I[l], k, t[k]); });
  });

  // contacts: { phone, telegram, instagram, whatsapp }
  Object.keys(E.contacts || {}).forEach(function (k) { if (E.contacts[k] != null) W.LEADEX[k] = E.contacts[k]; });

  // prices: { plans: { Silver: { amount, old } }, x: { pay1: 79, … } }
  var P = E.prices || {};
  LANGS.forEach(function (l) {
    var d = I[l]; if (!d) return;
    (d.plans || []).forEach(function (p) {
      var e = (P.plans || {})[p.name]; if (!e) return;
      if (e.amount != null) p.amount = +e.amount;
      if (e.old != null) { if (+e.old > 0) p.old = +e.old; else delete p.old; }
    });
    (d.extras || []).forEach(function (g, gi) {
      (g.items || []).forEach(function (row, ri) {
        var id = (XIDS[gi] || [])[ri], v = (P.x || {})[id];
        if (id && v != null) row[1] = String(row[1]).replace(/\d+/, String(+v));
      });
    });
  });

  // Итоговые цены одним объектом — их берёт конструктор (builder.js)
  var R = W.LX_PRICE = { plan: {}, x: {} };
  (I.ru.plans || []).forEach(function (p) { R.plan[p.name] = p.amount; });
  (I.ru.extras || []).forEach(function (g, gi) {
    (g.items || []).forEach(function (row, ri) {
      var id = (XIDS[gi] || [])[ri], m = String(row[1]).match(/\d+/);
      if (id && m) R.x[id] = +m[0];
    });
  });
})();

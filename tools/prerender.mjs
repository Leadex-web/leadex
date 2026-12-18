// Собирает страницы главной на трёх языках и всё, что нужно поисковикам.
//   index.html     — русская главная (тексты вписываются прямо в файл);
//   uz/index.html  — узбекская, en/index.html — английская: создаются из index.html, руками их не правьте;
//   sitemap.xml    — карта сайта со связками языков (для Яндекс.Вебмастера и Google Search Console).
// В <head> каждой главной: заголовок и описание на своём языке, ссылки на другие языки (hreflang),
// превью для Telegram и соцсетей и микроразметка schema.org: студия, тарифы с ценами, частые вопросы.
// Запуск из папки сайта после правки текстов в i18n.js, works.js или index.html:  node tools/prerender.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://leadex.uz/'; // адрес сайта; если поменяется — поменяйте здесь и запустите снова
const LANGS = { ru: { dir: '', locale: 'ru_RU' }, uz: { dir: 'uz/', locale: 'uz_UZ' }, en: { dir: 'en/', locale: 'en_US' } };

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'i18n.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'content.js'), 'utf8'), ctx); // правки из админ-панели
const I18N = ctx.window.I18N, L = ctx.window.LEADEX;
const w = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'works.js'), 'utf8'), w);
const WORKS = w.window.WORKS;

const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => escText(s).replace(/"/g, '&quot;');
const pageUrl = (l) => SITE_URL + LANGS[l].dir;

// Тексты: <тег data-i18n="ключ">…</тег>, <тег data-i18n-html="ключ">…</тег> и подсказки в полях
function fill(html, d, miss) {
  let n = 0;
  html = html.replace(/(<([a-z0-9]+)\b[^>]*?\sdata-i18n(-html)?="([a-z_0-9]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (all, open, tag, isHtml, key, _old, close) => {
    const v = d[key];
    if (typeof v !== 'string') { miss.add(key); return all; }
    n++;
    return open + (isHtml ? v : escText(v)) + close;
  });
  html = html.replace(/(<input\b[^>]*?\sdata-i18n-ph="([a-z_0-9]+)")(?:\s+placeholder="[^"]*")?/g, (all, open, key) =>
    typeof d[key] === 'string' ? `${open} placeholder="${escAttr(d[key])}"` : all);
  return [html, n];
}

// Микроразметка schema.org: кто мы, что продаём и почём, ответы на частые вопросы
function jsonLd(l) {
  const d = I18N[l], url = pageUrl(l), prices = d.plans.map((p) => p.amount);
  const graph = [
    {
      '@type': 'ProfessionalService', '@id': SITE_URL + '#org', name: 'Leadex', url: SITE_URL,
      logo: SITE_URL + 'img/logo.png', image: SITE_URL + 'img/og.png', description: d.descr,
      telephone: L.phone.replace(/\s/g, ''), priceRange: `$${Math.min(...prices)}–$${Math.max(...prices)}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' },
      areaServed: { '@type': 'Country', name: 'Uzbekistan' }, knowsLanguage: ['ru', 'uz', 'en'],
      sameAs: [L.telegram, L.instagram, L.whatsapp].filter((u) => u && u !== '#'),
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: d.prices_title,
        itemListElement: d.plans.map((p) => ({ '@type': 'Offer', name: `${p.name} — ${p.type}`, description: p.term, price: p.amount, priceCurrency: 'USD' }))
      }
    },
    { '@type': 'WebSite', '@id': url + '#site', url, name: 'Leadex', inLanguage: l, publisher: { '@id': SITE_URL + '#org' } }
  ];
  if (Array.isArray(d.faq)) graph.push({
    '@type': 'FAQPage', '@id': url + '#faq', inLanguage: l,
    mainEntity: d.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function meta(l) {
  const d = I18N[l], url = pageUrl(l);
  const alt = Object.keys(LANGS).map((k) => `<link rel="alternate" hreflang="${k}" href="${pageUrl(k)}">`).join('\n');
  const altOg = Object.keys(LANGS).filter((k) => k !== l).map((k) => `<meta property="og:locale:alternate" content="${LANGS[k].locale}">`).join('\n');
  return `<!-- prerender:meta -->
<title>${escText(d.title)}</title>
<meta name="description" content="${escAttr(d.descr)}">
<link rel="canonical" href="${url}">
${alt}
<link rel="alternate" hreflang="x-default" href="${SITE_URL}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Leadex">
<meta property="og:locale" content="${LANGS[l].locale}">
${altOg}
<meta property="og:url" content="${url}">
<meta property="og:title" content="${escAttr(d.title)}">
<meta property="og:description" content="${escAttr(d.descr)}">
<meta property="og:image" content="${SITE_URL}img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${jsonLd(l)}</script>
<!-- /prerender:meta -->`;
}

const file = path.join(root, 'index.html');
const miss = new Set();
let [ru, n] = fill(fs.readFileSync(file, 'utf8'), I18N.ru, miss);
ru = ru.replace(/<!-- prerender:meta -->[\s\S]*?<!-- \/prerender:meta -->/, meta('ru'));
fs.writeFileSync(file, ru);

// Узбекская и английская главные: та же разметка, свои тексты.
// <base href="../"> — чтобы картинки, стили и скрипты брались из корня сайта.
for (const l of ['uz', 'en']) {
  let [html] = fill(ru, I18N[l], miss);
  html = html
    .replace(/<!-- prerender:meta -->[\s\S]*?<!-- \/prerender:meta -->/, meta(l))
    .replace('<html lang="ru" data-page-lang="ru">', `<html lang="${l}" data-page-lang="${l}">`)
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<!-- Файл собран автоматически из index.html и i18n.js (node tools/prerender.mjs). Руками не правьте. -->\n<base href="../">`)
    .replace(/href="#/g, `href="${l}/#`)
    .replace('.href="#page-end"', `.href="${l}/#page-end"`);
  fs.mkdirSync(path.join(root, l), { recursive: true });
  fs.writeFileSync(path.join(root, l, 'index.html'), html);
}

// Карта сайта: три главные со связками языков и страницы работ
const today = new Date().toISOString().slice(0, 10);
const alts = Object.keys(LANGS).map((k) => `    <xhtml:link rel="alternate" hreflang="${k}" href="${pageUrl(k)}"/>`).join('\n') +
  `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}"/>`;
const homes = Object.keys(LANGS).map((l) => `  <url>\n    <loc>${pageUrl(l)}</loc>\n    <lastmod>${today}</lastmod>\n${alts}\n  </url>`);
const extra = [`  <url>\n    <loc>${SITE_URL}builder.html</loc>\n    <lastmod>${today}</lastmod>\n  </url>`];
const cases = WORKS.map((x) => `  <url>\n    <loc>${SITE_URL}case.html?id=${encodeURIComponent(x.id)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`);
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...homes, ...extra, ...cases].join('\n')}
</urlset>
`);
console.log(`Готово: вписано текстов — ${n} (RU), собраны uz/ и en/, в карте сайта страниц — ${homes.length + extra.length + cases.length}.` + (miss.size ? ` Нет в i18n.js: ${[...miss].join(', ')}` : ''));

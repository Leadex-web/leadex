// Вписывает русские тексты из i18n.js прямо в index.html и обновляет превью ссылки (Яндекс, Google, Telegram).
// Зачем: поисковики и Telegram видят текст сразу, не дожидаясь скриптов. На сайте ничего не меняется —
// i18n.js по-прежнему переключает языки, как раньше.
// Запуск из папки сайта после правки текстов в i18n.js:  node tools/prerender.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://leadex-web.github.io/leadex/'; // адрес сайта; если появится свой домен — поменяйте здесь и запустите снова

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'i18n.js'), 'utf8'), ctx);
const d = ctx.window.I18N.ru;
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => escText(s).replace(/"/g, '&quot;');

const file = path.join(root, 'index.html');
let html = fs.readFileSync(file, 'utf8'), n = 0, miss = [];

// <тег data-i18n="ключ">…</тег> и <тег data-i18n-html="ключ">…</тег>
html = html.replace(/(<([a-z0-9]+)\b[^>]*?\sdata-i18n(-html)?="([a-z_0-9]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (all, open, tag, isHtml, key, _old, close) => {
  const v = d[key];
  if (typeof v !== 'string') { miss.push(key); return all; }
  n++;
  return open + (isHtml ? v : escText(v)) + close;
});
// подсказки в полях ввода
html = html.replace(/(<input\b[^>]*?\sdata-i18n-ph="([a-z_0-9]+)")(?:\s+placeholder="[^"]*")?/g, (all, open, key) =>
  typeof d[key] === 'string' ? `${open} placeholder="${escAttr(d[key])}"` : all);

// заголовок, описание и превью ссылки
const meta = `<!-- prerender:meta -->
<title>${escText(d.title)}</title>
<meta name="description" content="${escAttr(d.descr)}">
<link rel="canonical" href="${SITE_URL}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Leadex">
<meta property="og:locale" content="ru_RU">
<meta property="og:url" content="${SITE_URL}">
<meta property="og:title" content="${escAttr(d.title)}">
<meta property="og:description" content="${escAttr(d.descr)}">
<meta property="og:image" content="${SITE_URL}img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<!-- /prerender:meta -->`;
if (html.includes('<!-- prerender:meta -->')) html = html.replace(/<!-- prerender:meta -->[\s\S]*?<!-- \/prerender:meta -->/, meta);
else html = html.replace(/<title>[\s\S]*?<\/title>\s*(?:\n\s*)*<meta name="description"[^>]*>/, meta);

fs.writeFileSync(file, html);

// карта сайта для Яндекс.Вебмастера и Google Search Console: главная и страницы работ
const w = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'works.js'), 'utf8'), w);
const urls = [SITE_URL, ...w.window.WORKS.map((x) => `${SITE_URL}case.html?id=${encodeURIComponent(x.id)}`)];
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`Готово: вписано текстов — ${n}, в карте сайта страниц — ${urls.length}.` + (miss.length ? ` Нет в i18n.js: ${miss.join(', ')}` : ''));

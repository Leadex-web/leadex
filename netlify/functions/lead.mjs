// Принимает заявку из квиза и отправляет её в Telegram.
// Токен и чат берутся из настроек Netlify: TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID.
// Если заданы LEADS_GITHUB_TOKEN и LEADS_REPO (например leadex-web/leadex-leads — ПРИВАТНЫЙ репозиторий),
// заявка ещё и сохраняется файлом в этот репозиторий — её видно в админ-панели, раздел «Заявки».
const clean = (v, n = 100) => String(v ?? '').replace(/[<>]/g, '').trim().slice(0, n);
const lastByIp = new Map(); // защита от частых заявок (живёт, пока функция «тёплая»)

export function buildMessage(b) {
  return [
    'Новая заявка с сайта Leadex',
    '',
    `Имя: ${clean(b.name)}`,
    `Контакт: ${clean(b.contact)}`,
    `Бизнес: ${clean(b.business)}`,
    `Что нужно: ${clean(b.need)}`,
    `Когда: ${clean(b.when)}`,
    `Пакет: ${clean(b.pack, 20)}`,
    `Язык сайта: ${clean(b.lang, 5).toUpperCase()}`,
    `Страница: ${clean(b.page, 200)}`
  ].join('\n');
}

// Сохраняет заявку файлом leads/ГГГГ-ММ/….json в приватный репозиторий. Этот же код можно вставить
// в любой сервер на Node 18+, который принимает заявки: вызвать saveLeadToGitHub(тело заявки) после отправки в Telegram.
export async function saveLeadToGitHub(b, env = process.env) {
  const token = env.LEADS_GITHUB_TOKEN, repo = env.LEADS_REPO;
  if (!token || !repo) return false;
  const now = new Date(), iso = now.toISOString();
  const id = iso.replace(/[-:T]/g, '').slice(0, 14) + '-' + Math.random().toString(36).slice(2, 6);
  const lead = {
    id, at: iso, status: 'new', note: '',
    name: clean(b.name), contact: clean(b.contact), business: clean(b.business), need: clean(b.need),
    when: clean(b.when), pack: clean(b.pack, 20), lang: clean(b.lang, 5), page: clean(b.page, 200)
  };
  const r = await fetch(`https://api.github.com/repos/${repo}/contents/leads/${iso.slice(0, 7)}/${id}.json`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'leadex-site' },
    body: JSON.stringify({
      message: `Заявка: ${lead.name}`,
      content: Buffer.from(JSON.stringify(lead, null, 2)).toString('base64')
    })
  });
  return r.ok;
}

export async function sendLead(body, ip, env = process.env) {
  if (body.website) return { status: 200, body: { ok: true } }; // бот-ловушка
  if (!clean(body.name) || clean(body.contact).length < 4) return { status: 400, body: { ok: false, error: 'bad_input' } };
  const now = Date.now();
  if (ip && now - (lastByIp.get(ip) || 0) < 60000) return { status: 429, body: { ok: false, error: 'too_often' } };

  const token = env.TELEGRAM_BOT_TOKEN, chat = env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return { status: 500, body: { ok: false, error: 'not_configured' } };

  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text: buildMessage(body) })
  });
  if (!r.ok) return { status: 502, body: { ok: false, error: 'telegram' } };
  if (ip) lastByIp.set(ip, now);
  try { await saveLeadToGitHub(body, env); } catch (e) { /* заявка уже в Telegram — не страшно */ }
  return { status: 200, body: { ok: true } };
}

export default async (req, context) => {
  if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
  let body;
  try { body = await req.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }
  const res = await sendLead(body, context?.ip);
  return Response.json(res.body, { status: res.status });
};

export const config = { path: '/api/lead' };

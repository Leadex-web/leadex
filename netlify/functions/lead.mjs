// Принимает заявку из квиза и отправляет её в Telegram.
// Токен и чат берутся из настроек Netlify: TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID.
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

// Функция «admin» для админ-панели Leadex (leadex.uz/admin/). Запускается в Supabase Edge Functions.
//   login — присылает письмо со ссылкой для входа, если почта есть в таблице admins (иначе молча ничего не делает);
//   me    — кто вошёл;
//   gh    — чтение и запись файлов сайта в GitHub от имени студии (ключ GITHUB_TOKEN знает только эта функция).
// Секреты функции (Supabase → Edge Functions → Secrets):
//   GITHUB_TOKEN  — ключ GitHub с правом Contents: Read and write только на репозиторий сайта;
//   GITHUB_REPO   — необязательно, по умолчанию leadex-web/leadex;
//   GITHUB_BRANCH — необязательно, по умолчанию main.
// SUPABASE_URL, SUPABASE_ANON_KEY и SUPABASE_SERVICE_ROLE_KEY Supabase подставляет сам.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const URL = Deno.env.get('SUPABASE_URL')!;
const ANON = Deno.env.get('SUPABASE_ANON_KEY')!;
const SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const GH_TOKEN = Deno.env.get('GITHUB_TOKEN') || '';
const REPO = Deno.env.get('GITHUB_REPO') || 'leadex-web/leadex';
const BRANCH = Deno.env.get('GITHUB_BRANCH') || 'main';
const ADMIN_URL = Deno.env.get('ADMIN_URL') || 'https://leadex.uz/admin/'; // куда ведёт ссылка из письма (должен быть в Auth → URL Configuration)

const db = createClient(URL, SERVICE, { auth: { persistSession: false, autoRefreshToken: false } });
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

async function isAdmin(email: string) {
  const { data, error } = await db.from('admins').select('email').eq('email', email.toLowerCase()).maybeSingle();
  if (error) { console.error('admins', error); throw new Error('База админов недоступна: ' + error.message); }
  return !!data;
}

// Что админке можно делать в GitHub: читать файлы сайта и собирать коммит в ветку BRANCH. Больше ничего.
function allowed(method: string, path: string) {
  const base = `repos/${REPO}/`;
  if (!path.startsWith(base) || path.includes('..')) return false;
  const p = path.slice(base.length).split('?')[0];
  if (method === 'GET') return p.startsWith('contents/') || /^git\/(ref\/heads\/[\w.\/-]+|commits\/\w+|trees\/\w+)$/.test(p);
  if (method === 'POST') return /^git\/(blobs|trees|commits)$/.test(p);
  if (method === 'PATCH') return p === `git/refs/heads/${BRANCH}`;
  return false;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ message: 'Method not allowed' }, 405);
  const b = await req.json().catch(() => ({}));
  try {

  if (b.action === 'login') {
    const email = String(b.email || '').trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ message: 'Проверьте адрес почты' }, 400);
    if (await isAdmin(email)) {
      const cu = await db.auth.admin.createUser({ email, email_confirm: true });
      if (cu.error && !/already|exists|registered/i.test(cu.error.message)) {
        console.error('createUser', cu.error);
        return json({ message: 'Не удалось создать вход: ' + cu.error.message }, 502);
      }
      const r = await fetch(`${URL}/auth/v1/otp?redirect_to=${encodeURIComponent(ADMIN_URL)}`, {
        method: 'POST',
        headers: { apikey: ANON, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, create_user: false })
      });
      if (!r.ok) {
        const e = await r.json().catch(() => ({}));
        console.error('otp', r.status, e);
        return json({ message: r.status === 429 ? 'Слишком часто. Подождите минуту и попробуйте снова.' : (e.msg || e.error_description || 'Не удалось отправить письмо') }, r.status === 429 ? 429 : 502);
      }
    }
    return json({ ok: true }); // одинаковый ответ для всех адресов — посторонний не узнает, кто админ
  }

  const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  const { data } = await db.auth.getUser(jwt);
  const email = data?.user?.email || '';
  if (!email || !(await isAdmin(email))) return json({ message: 'Нужно войти заново' }, 401);

  if (b.action === 'me') return json({ email, repo: REPO, branch: BRANCH, github: !!GH_TOKEN });

  if (b.action === 'gh') {
    if (!GH_TOKEN) return json({ message: 'В Supabase не задан секрет GITHUB_TOKEN' }, 500);
    const method = String(b.method || 'GET').toUpperCase(), path = String(b.path || '');
    if (!allowed(method, path)) return json({ message: 'Это действие админке недоступно' }, 403);
    let body = b.body;
    if (method === 'PATCH' && body) body = { sha: body.sha }; // без force: перезаписать чужие правки нельзя
    if (method === 'POST' && path.endsWith('/git/commits') && body) body = { ...body, message: `${body.message || 'Админка'} — ${email}` };
    const r = await fetch('https://api.github.com/' + path, {
      method,
      headers: { Authorization: `Bearer ${GH_TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': 'leadex-admin', ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined
    });
    const text = await r.text();
    return new Response(text || '{}', { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
  }

  return json({ message: 'Неизвестное действие' }, 400);
  } catch (e) {
    return json({ message: (e as Error).message || 'Ошибка функции' }, 500);
  }
});

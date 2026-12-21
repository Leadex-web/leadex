-- База для админ-панели Leadex: список админов и заявки с сайта.
-- Запускается один раз (Supabase → SQL Editor, или supabase db push).

-- Кто может входить в админку. Добавить человека: Table Editor → admins → Insert row → email (маленькими буквами).
create table if not exists public.admins (
  email text primary key check (email = lower(email)),
  name text,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security; -- без правил: из браузера таблицу не прочитать, её видит только функция admin

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where email = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

-- Заявки с сайта (форма, квиз, конструктор). Сайт может только добавлять, админы — читать и менять статус и заметку.
create table if not exists public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'work', 'done', 'spam')),
  note text not null default '' check (length(note) <= 2000),
  name text check (length(name) <= 100),
  contact text check (length(contact) <= 100),
  business text check (length(business) <= 100),
  need text check (length(need) <= 100),
  "when" text check (length("when") <= 100),
  pack text check (length(pack) <= 20),
  lang text check (length(lang) <= 5),
  page text check (length(page) <= 300)
);
create index if not exists leads_created_at on public.leads (created_at desc);
alter table public.leads enable row level security;

revoke all on public.leads from anon, authenticated;
grant insert (name, contact, business, need, "when", pack, lang, page) on public.leads to anon, authenticated;
grant select on public.leads to authenticated;
grant update (status, note) on public.leads to authenticated;
-- функция admin (служебная роль) проверяет список админов; в новых проектах Supabase права на таблицы не выдаются сами
grant select, insert, update, delete on public.admins to service_role;
grant select, insert, update, delete on public.leads to service_role;

drop policy if exists "site adds leads" on public.leads;
create policy "site adds leads" on public.leads for insert to anon, authenticated
  with check (status = 'new' and note = '' and length(coalesce(contact, '')) >= 4);
drop policy if exists "admins read leads" on public.leads;
create policy "admins read leads" on public.leads for select to authenticated using (public.is_admin());
drop policy if exists "admins update leads" on public.leads;
create policy "admins update leads" on public.leads for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- Защита от спама: не больше 30 заявок за 10 минут на весь сайт
create or replace function public.leads_rate_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.leads where created_at > now() - interval '10 minutes') >= 30 then
    raise exception 'too many leads';
  end if;
  return new;
end $$;
drop trigger if exists leads_rate_limit on public.leads;
create trigger leads_rate_limit before insert on public.leads for each row execute function public.leads_rate_limit();

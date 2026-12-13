-- Mi Caddie · pegar una vez en Supabase → SQL Editor → Run
create table if not exists public.app_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.app_state enable row level security;
drop policy if exists "solo mi fila" on public.app_state;
create policy "solo mi fila" on public.app_state
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Chạy file này 1 lần trong Supabase: Dashboard > SQL Editor > New query > dán vào > Run.
-- Tạo 2 bảng: người nhận quà và lịch sử quà đã tặng. Mỗi dòng gắn với tài khoản của bạn,
-- và Row Level Security đảm bảo chỉ bạn (khi đăng nhập) mới đọc/ghi được.

create table if not exists public.recipients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  relationship text not null default 'friend',
  age int,
  gender text not null default 'other',
  interests text[] not null default '{}',
  notes text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.gifts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  recipient_id uuid references public.recipients(id) on delete set null,
  recipient_name text not null default '',
  occasion text not null default 'other',
  year int not null default extract(year from now())::int,
  gift_name text not null,
  price numeric,
  link text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists gifts_recipient_idx on public.gifts(recipient_id);

alter table public.recipients enable row level security;
alter table public.gifts enable row level security;

drop policy if exists "own recipients" on public.recipients;
create policy "own recipients" on public.recipients
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "own gifts" on public.gifts;
create policy "own gifts" on public.gifts
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

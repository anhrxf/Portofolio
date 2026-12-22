-- Jalankan SQL ini di Supabase SQL Editor untuk mengaktifkan Buku Tamu & Form Kontak live.

create table if not exists public.guestbook_entries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 40),
  message text not null check (char_length(message) between 1 and 240),
  color text not null default '#2563EB',
  created_at timestamptz not null default now()
);

alter table public.guestbook_entries enable row level security;

create policy "Allow public read guestbook"
  on public.guestbook_entries
  for select
  using (true);

create policy "Allow public insert guestbook"
  on public.guestbook_entries
  for insert
  with check (char_length(name) between 1 and 40 and char_length(message) between 1 and 240);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  email text not null check (char_length(email) between 3 and 160),
  message text not null check (char_length(message) between 1 and 2000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- Tabel leaderboard global untuk mini game Pixel Bug Runner (/arcade)
create table if not exists public.arcade_scores (
  id uuid primary key default gen_random_uuid(),
  player_name text not null check (char_length(player_name) between 1 and 20),
  score integer not null check (score >= 0 and score <= 99999),
  created_at timestamptz not null default now()
);

alter table public.arcade_scores enable row level security;

create policy "Allow public read arcade scores"
  on public.arcade_scores
  for select
  using (true);

create policy "Allow public insert arcade scores"
  on public.arcade_scores
  for insert
  with check (char_length(player_name) between 1 and 20 and score >= 0 and score <= 99999);

create index if not exists arcade_scores_score_idx
  on public.arcade_scores (score desc, created_at asc);


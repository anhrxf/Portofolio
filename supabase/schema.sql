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

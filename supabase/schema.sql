-- Run this once in Supabase: Dashboard > SQL Editor > New query > paste > Run.

-- 1. Products ---------------------------------------------------------------
create table if not exists public.products (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  category    text not null,
  price       integer not null check (price >= 0),   -- naira, whole numbers
  image_url   text,
  visible     boolean not null default true,         -- untick in admin to hide a product
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now()
);

-- 2. Who counts as an admin (Jenni's team) --------------------------------------
create table if not exists public.admin_emails (
  email text primary key
);

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admin_emails
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- 3. Row Level Security: the public can read visible products, only admins can change anything
alter table public.products enable row level security;
alter table public.admin_emails enable row level security;   -- no policies: not readable from the website

drop policy if exists "public read visible products" on public.products;
create policy "public read visible products" on public.products
  for select using (visible or public.is_admin());

drop policy if exists "admins insert products" on public.products;
create policy "admins insert products" on public.products
  for insert with check (public.is_admin());

drop policy if exists "admins update products" on public.products;
create policy "admins update products" on public.products
  for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins delete products" on public.products;
create policy "admins delete products" on public.products
  for delete using (public.is_admin());

-- 4. Photo storage ----------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "admins upload product images" on storage.objects;
create policy "admins upload product images" on storage.objects
  for insert with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "admins update product images" on storage.objects;
create policy "admins update product images" on storage.objects
  for update using (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "admins delete product images" on storage.objects;
create policy "admins delete product images" on storage.objects
  for delete using (bucket_id = 'product-images' and public.is_admin());

-- 5. Add the first admin (change the email to the one you will log in with) ----------
-- insert into public.admin_emails (email) values ('you@example.com');

-- PERMASPARK DATABASE
-- Run this complete file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  price numeric(10,2) not null check (price >= 0),
  image_url text not null,
  category text not null,
  stock integer not null default 0 check (stock >= 0),
  featured boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  customer_name text not null,
  email text not null,
  phone text not null,
  shipping_address text not null,
  city text not null,
  total numeric(10,2) not null check (total >= 0),
  status text not null default 'pending' check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  unit_price numeric(10,2) not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0)
);

-- Automatically create a customer profile on signup.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''))
  on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Read own profile" on public.profiles;
create policy "Read own profile" on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
-- Profile role changes are intentionally restricted to the project owner via SQL.

drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products" on public.products for select using (active = true or public.is_admin());
drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Customers create own orders" on public.orders;
create policy "Customers create own orders" on public.orders for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "Customers read own orders" on public.orders;
create policy "Customers read own orders" on public.orders for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "Admins update orders" on public.orders;
create policy "Admins update orders" on public.orders for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Customers create items for own orders" on public.order_items;
create policy "Customers create items for own orders" on public.order_items for insert to authenticated
with check (exists(select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
drop policy if exists "Customers read items for own orders" on public.order_items;
create policy "Customers read items for own orders" on public.order_items for select to authenticated
using (exists(select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin())));

-- Demo inventory. Replace images and prices with your own product catalogue.
insert into public.products(name,description,price,image_url,category,stock,featured)
values
('Golden Bloom Bracelet','A delicate everyday bracelet with a warm golden finish.',1800,'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900','Bracelets',12,true),
('Pearl Glow Necklace','A graceful pearl-inspired necklace for special moments.',2400,'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900','Necklaces',8,true),
('Everyday Spark Hoops','Minimal hoops designed to go with everything.',1350,'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900','Earrings',15,false),
('Dainty Charm Anklet','A sweet little detail for your everyday look.',1500,'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900','Anklets',10,false),
('Classic Layered Chain','A versatile layered chain for effortless styling.',2100,'https://images.unsplash.com/photo-1599459183200-59c7687a0279?w=900','Necklaces',6,false),
('Tiny Star Studs','A subtle sparkle for every day.',950,'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=900','Earrings',20,false)
on conflict do nothing;

-- After signing up with your own account, run this separately to grant admin access:
-- update public.profiles set role = 'admin' where id = 'YOUR_AUTH_USER_UUID';

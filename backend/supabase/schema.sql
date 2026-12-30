-- Run in Supabase: SQL Editor > New query. Logins use Supabase Auth.
create table profiles (id uuid primary key references auth.users on delete cascade, name text, role text not null default 'user' check (role in ('user','admin')));
create table products (id uuid primary key default gen_random_uuid(), name text not null unique, category text not null, description text default '', price numeric(10,2) not null check (price>=0), mrp numeric(10,2), image text, stock int not null default 0 check (stock>=0), featured boolean default false, created_at timestamptz default now());
create table orders (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users, status text not null default 'placed', total numeric(10,2) not null, address jsonb not null, payment_method text not null, created_at timestamptz default now());
create table order_items (id bigint generated always as identity primary key, order_id uuid not null references orders on delete cascade, product_id uuid references products, quantity int not null check (quantity>0), price numeric(10,2) not null);
create table reviews (id uuid primary key default gen_random_uuid(), product_id uuid not null references products on delete cascade, user_id uuid not null references auth.users, rating int not null check (rating between 1 and 5), comment text, unique(product_id,user_id));
create table coupons (code text primary key, discount_percent int not null, min_order numeric default 0, expires_at timestamptz, active boolean default true);

alter table profiles enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table reviews enable row level security;
alter table coupons enable row level security;

create policy "read products" on products for select using (true);
create policy "read reviews" on reviews for select using (true);
create policy "own profile" on profiles for select using (auth.uid()=id);
create policy "own orders" on orders for select using (auth.uid()=user_id);
create policy "own items" on order_items for select using (exists(select 1 from orders o where o.id=order_id and o.user_id=auth.uid()));
-- All writes go through your backend with the service role key.

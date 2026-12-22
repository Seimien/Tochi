-- TOCHI EXCLUSIVE: production menu, orders, staff and audit foundation.
create extension if not exists pgcrypto;

create type public.staff_role as enum ('owner', 'manager', 'staff');
create type public.order_status as enum ('pending_confirmation', 'awaiting_payment', 'preparing', 'ready', 'completed', 'cancelled');
create type public.payment_status as enum ('unpaid', 'pending_verification', 'paid', 'refunded');
create type public.order_source as enum ('website', 'telephone', 'in_person', 'other');

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  description text not null default '',
  position smallint not null unique check (position >= 0),
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.subcategories (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  position smallint not null check (position >= 0),
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (category_id, position)
);

create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  menu_code text not null unique check (menu_code ~ '^M[0-9]{3}$'),
  category_id uuid not null references public.categories(id) on delete restrict,
  subcategory_id uuid not null references public.subcategories(id) on delete restrict,
  name text not null check (char_length(name) between 1 and 140),
  description text not null default '',
  image_path text,
  base_price_rwf integer check (base_price_rwf is null or base_price_rwf >= 0),
  available boolean not null default true,
  published boolean not null default false,
  featured boolean not null default false,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (not published or (base_price_rwf is not null and archived_at is null))
);

create table public.menu_variants (
  id uuid primary key default gen_random_uuid(),
  menu_item_id uuid not null references public.menu_items(id) on delete restrict,
  name text not null check (char_length(name) between 1 and 60),
  price_rwf integer not null check (price_rwf >= 0),
  position smallint not null default 0 check (position >= 0),
  available boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (menu_item_id, name),
  unique (menu_item_id, position)
);

create table public.tags (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null unique,
  created_at timestamptz not null default now()
);

create table public.menu_item_tags (
  menu_item_id uuid not null references public.menu_items(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete restrict,
  primary key (menu_item_id, tag_id)
);

create table public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role public.staff_role not null default 'staff',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.restaurant_settings (
  id boolean primary key default true check (id),
  restaurant_name text not null default 'TOCHI EXCLUSIVE',
  public_phone text,
  mtn_momo_number text not null default '0793902069',
  address text,
  whatsapp_number text,
  opening_hours jsonb not null default '{}'::jsonb,
  estimated_preparation_minutes smallint not null default 30 check (estimated_preparation_minutes between 1 and 240),
  operating_status text not null default 'open' check (operating_status in ('open', 'busy', 'closed')),
  closure_message text,
  updated_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  idempotency_key uuid not null unique,
  customer_name text not null check (char_length(customer_name) between 2 and 100),
  customer_phone text not null check (customer_phone ~ '^((\\+250)|250|0)7[2389][0-9]{7}$'),
  customer_instructions text not null default '' check (char_length(customer_instructions) <= 500),
  source public.order_source not null default 'website',
  status public.order_status not null default 'pending_confirmation',
  payment_status public.payment_status not null default 'unpaid',
  subtotal_rwf integer not null check (subtotal_rwf >= 0),
  total_rwf integer not null check (total_rwf >= 0),
  estimated_preparation_minutes smallint check (estimated_preparation_minutes between 1 and 240),
  cancellation_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((status = 'cancelled') = (cancellation_reason is not null))
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  menu_item_id uuid references public.menu_items(id) on delete restrict,
  variant_id uuid references public.menu_variants(id) on delete restrict,
  item_name_snapshot text not null,
  variant_name_snapshot text,
  unit_price_rwf integer not null check (unit_price_rwf >= 0),
  quantity smallint not null check (quantity between 1 and 20),
  special_instructions text not null default '' check (char_length(special_instructions) <= 180),
  line_total_rwf integer generated always as (unit_price_rwf * quantity) stored
);

create table public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  from_status public.order_status,
  to_status public.order_status not null,
  changed_by uuid references public.admin_profiles(id) on delete set null,
  note text,
  created_at timestamptz not null default now()
);

create table public.payment_verifications (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders(id) on delete restrict,
  verified_by uuid not null references public.admin_profiles(id) on delete restrict,
  status public.payment_status not null check (status in ('paid', 'refunded')),
  reference text,
  note text,
  created_at timestamptz not null default now()
);

create table public.homepage_content (
  id uuid primary key default gen_random_uuid(),
  content_key text not null unique,
  content jsonb not null default '{}'::jsonb,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  alt_text text not null default '',
  content_type text not null check (content_type in ('image/jpeg', 'image/png', 'image/webp')),
  byte_size integer not null check (byte_size between 1 and 5242880),
  uploaded_by uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references public.admin_profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  changes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index menu_items_public_index on public.menu_items (category_id, subcategory_id, name) where published and available and archived_at is null;
create index order_created_index on public.orders (created_at desc);
create index order_status_index on public.orders (status, payment_status, created_at desc);
create index order_items_order_index on public.order_items (order_id);

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create or replace function public.is_staff(minimum_role public.staff_role default 'staff') returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.admin_profiles
    where id = auth.uid() and active and
      case minimum_role
        when 'staff' then role in ('staff', 'manager', 'owner')
        when 'manager' then role in ('manager', 'owner')
        when 'owner' then role = 'owner'
      end
  );
$$;

create or replace function public.make_order_reference() returns text language plpgsql volatile as $$
declare candidate text;
begin
  loop
    candidate := 'TOC-' || to_char(now() at time zone 'Africa/Kigali', 'YYMMDD') || '-' || upper(substr(encode(gen_random_bytes(4), 'hex'), 1, 6));
    exit when not exists (select 1 from public.orders where reference = candidate);
  end loop;
  return candidate;
end;
$$;

create or replace function public.create_customer_order(
  p_customer_name text, p_customer_phone text, p_customer_instructions text,
  p_lines jsonb, p_idempotency_key uuid
) returns table(order_id uuid, order_reference text, total_rwf integer)
language plpgsql security definer set search_path = public as $$
declare
  current_status text;
  created_order_id uuid;
  calculated_total integer := 0;
  entry jsonb;
  found_item public.menu_items%rowtype;
  found_variant public.menu_variants%rowtype;
  qty integer;
  unit_price integer;
begin
  if p_customer_name !~ '^.{2,100}$' or p_customer_phone !~ '^((\\+250)|250|0)7[2389][0-9]{7}$' then
    raise exception 'Invalid customer details' using errcode = '22023';
  end if;
  if jsonb_typeof(p_lines) <> 'array' or jsonb_array_length(p_lines) = 0 or jsonb_array_length(p_lines) > 30 then
    raise exception 'Order must contain between 1 and 30 lines' using errcode = '22023';
  end if;
  select id into created_order_id from public.orders where idempotency_key = p_idempotency_key;
  if found then
    return query select id, reference, total_rwf from public.orders where id = created_order_id;
    return;
  end if;
  select operating_status into current_status from public.restaurant_settings where id = true;
  if coalesce(current_status, 'closed') = 'closed' then raise exception 'Restaurant is currently closed' using errcode = 'P0001'; end if;
  for entry in select value from jsonb_array_elements(p_lines) loop
    qty := (entry->>'quantity')::integer;
    if qty not between 1 and 20 then raise exception 'Invalid quantity' using errcode = '22023'; end if;
    select * into found_item from public.menu_items where id = (entry->>'menu_item_id')::uuid and published and available and archived_at is null for share;
    if not found then raise exception 'Menu item is unavailable' using errcode = 'P0001'; end if;
    if entry ? 'variant_id' and nullif(entry->>'variant_id', '') is not null then
      select * into found_variant from public.menu_variants where id = (entry->>'variant_id')::uuid and menu_item_id = found_item.id and available for share;
      if not found then raise exception 'Invalid menu variant' using errcode = '22023'; end if;
      unit_price := found_variant.price_rwf;
    else
      if found_item.base_price_rwf is null then raise exception 'Menu price is unavailable' using errcode = 'P0001'; end if;
      unit_price := found_item.base_price_rwf;
    end if;
    calculated_total := calculated_total + unit_price * qty;
  end loop;
  insert into public.orders (reference, idempotency_key, customer_name, customer_phone, customer_instructions, subtotal_rwf, total_rwf)
  values (public.make_order_reference(), p_idempotency_key, trim(p_customer_name), p_customer_phone, coalesce(p_customer_instructions, ''), calculated_total, calculated_total)
  on conflict (idempotency_key) do nothing
  returning id into created_order_id;
  if created_order_id is null then
    return query select id, reference, total_rwf from public.orders where idempotency_key = p_idempotency_key;
    return;
  end if;
  for entry in select value from jsonb_array_elements(p_lines) loop
    qty := (entry->>'quantity')::integer;
    select * into found_item from public.menu_items where id = (entry->>'menu_item_id')::uuid;
    select * into found_variant from public.menu_variants where id = nullif(entry->>'variant_id', '')::uuid;
    unit_price := coalesce(found_variant.price_rwf, found_item.base_price_rwf);
    insert into public.order_items (order_id, menu_item_id, variant_id, item_name_snapshot, variant_name_snapshot, unit_price_rwf, quantity, special_instructions)
    values (created_order_id, found_item.id, found_variant.id, found_item.name, found_variant.name, unit_price, qty, coalesce(entry->>'special_instructions', ''));
  end loop;
  insert into public.order_status_history (order_id, to_status, note) values (created_order_id, 'pending_confirmation', 'Customer order created');
  return query select id, reference, total_rwf from public.orders where id = created_order_id;
end;
$$;

create trigger categories_updated before update on public.categories for each row execute function public.set_updated_at();
create trigger subcategories_updated before update on public.subcategories for each row execute function public.set_updated_at();
create trigger menu_items_updated before update on public.menu_items for each row execute function public.set_updated_at();
create trigger menu_variants_updated before update on public.menu_variants for each row execute function public.set_updated_at();
create trigger admin_profiles_updated before update on public.admin_profiles for each row execute function public.set_updated_at();
create trigger restaurant_settings_updated before update on public.restaurant_settings for each row execute function public.set_updated_at();
create trigger orders_updated before update on public.orders for each row execute function public.set_updated_at();

alter table public.categories enable row level security;
alter table public.subcategories enable row level security;
alter table public.menu_items enable row level security;
alter table public.menu_variants enable row level security;
alter table public.tags enable row level security;
alter table public.menu_item_tags enable row level security;
alter table public.admin_profiles enable row level security;
alter table public.restaurant_settings enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_status_history enable row level security;
alter table public.payment_verifications enable row level security;
alter table public.homepage_content enable row level security;
alter table public.media_assets enable row level security;
alter table public.audit_logs enable row level security;

create policy "published categories are public" on public.categories for select using (enabled);
create policy "published subcategories are public" on public.subcategories for select using (enabled);
create policy "published menu items are public" on public.menu_items for select using (published and archived_at is null);
create policy "published variants are public" on public.menu_variants for select using (available and exists (select 1 from public.menu_items i where i.id = menu_item_id and i.published and i.archived_at is null));
create policy "tags are public" on public.tags for select using (true);
create policy "menu tags are public" on public.menu_item_tags for select using (true);
create policy "public homepage content" on public.homepage_content for select using (published);
create policy "staff manages categories" on public.categories for all using (public.is_staff('manager')) with check (public.is_staff('manager'));
create policy "staff manages subcategories" on public.subcategories for all using (public.is_staff('manager')) with check (public.is_staff('manager'));
create policy "staff manages menu" on public.menu_items for all using (public.is_staff('manager')) with check (public.is_staff('manager'));
create policy "staff manages variants" on public.menu_variants for all using (public.is_staff('manager')) with check (public.is_staff('manager'));
create policy "staff manages tags" on public.tags for all using (public.is_staff('manager')) with check (public.is_staff('manager'));
create policy "staff manages menu tags" on public.menu_item_tags for all using (public.is_staff('manager')) with check (public.is_staff('manager'));
create policy "staff reads profiles" on public.admin_profiles for select using (public.is_staff());
create policy "owners manage profiles" on public.admin_profiles for all using (public.is_staff('owner')) with check (public.is_staff('owner'));
create policy "staff reads settings" on public.restaurant_settings for select using (public.is_staff());
create policy "owners manage settings" on public.restaurant_settings for all using (public.is_staff('owner')) with check (public.is_staff('owner'));
create policy "staff reads orders" on public.orders for select using (public.is_staff());
create policy "staff updates orders" on public.orders for update using (public.is_staff()) with check (public.is_staff());
create policy "staff reads order items" on public.order_items for select using (public.is_staff());
create policy "staff reads order history" on public.order_status_history for select using (public.is_staff());
create policy "staff writes order history" on public.order_status_history for insert with check (public.is_staff());
create policy "managers verify payments" on public.payment_verifications for all using (public.is_staff('manager')) with check (public.is_staff('manager'));
create policy "staff manages homepage content" on public.homepage_content for all using (public.is_staff('manager')) with check (public.is_staff('manager'));
create policy "staff manages media" on public.media_assets for all using (public.is_staff('manager')) with check (public.is_staff('manager'));
create policy "owners read audit logs" on public.audit_logs for select using (public.is_staff('owner'));

insert into public.restaurant_settings (id) values (true) on conflict (id) do nothing;
revoke all on function public.create_customer_order(text, text, text, jsonb, uuid) from public;
grant execute on function public.create_customer_order(text, text, text, jsonb, uuid) to anon, authenticated;

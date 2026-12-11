-- Category: fixed MVP catalog with editable monthly limits
create table public.categories (
  id      text primary key
          check (id in ('food','housing','utilities','transport','health','kids','fun')),
  name    text not null check (btrim(name) <> ''),
  icon    text not null
          check (icon in ('basket','home','bolt','bus','heart','school','music')),
  color   text not null check (color in ('blue','yellow')),
  "limit" integer not null check ("limit" > 0)
);

-- Transaction: manually entered income or expense
create table public.transactions (
  id       text primary key default gen_random_uuid()::text,
  title    text not null check (btrim(title) <> ''),
  category text not null references public.categories (id),
  amount   integer not null check (amount > 0),
  type     text not null check (type in ('expense','income')),
  date     date not null
);

create index transactions_category_idx on public.transactions (category);
create index transactions_date_idx     on public.transactions (date);

-- BudgetSettings: single global monthly limit (one row)
create table public.budget_settings (
  id            smallint primary key default 1 check (id = 1),
  monthly_limit integer not null check (monthly_limit > 0)
);

-- No auth / userId yet: lock tables until policies are added
alter table public.categories      enable row level security;
alter table public.transactions    enable row level security;
alter table public.budget_settings enable row level security;

-- Seed: MVP category catalog (from lib/budget.ts initialCategories)
insert into public.categories (id, name, icon, color, "limit") values
  ('food',      'Продукти',      'basket', 'blue',   15000),
  ('housing',   'Житло',         'home',   'yellow', 17000),
  ('utilities', 'Комунальні',    'bolt',   'blue',    6500),
  ('transport', 'Транспорт',     'bus',    'yellow',  4500),
  ('health',    'Здоров’я',      'heart',  'blue',    3000),
  ('kids',      'Діти й освіта', 'school', 'yellow',  7500),
  ('fun',       'Дозвілля',      'music',  'blue',    4000);
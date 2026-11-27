create type user_role as enum ('admin', 'hr', 'employee');
create type leave_type as enum ('casual', 'sick', 'earned', 'unpaid');
create type leave_status as enum ('pending', 'approved', 'rejected');
create type pay_status as enum ('pending', 'paid');

create table public.departments (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  role user_role not null default 'employee',
  department_id uuid references public.departments(id) on delete set null,
  position text,
  phone text,
  salary numeric(12,2) not null default 0,
  hire_date date default current_date,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.profiles(id) on delete cascade,
  date date not null default ((now() at time zone 'Asia/Kolkata')::date),
  check_in timestamptz not null default now(),
  check_out timestamptz,
  unique (employee_id, date)
);
create index on public.attendance (date);

create table public.leaves (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.profiles(id) on delete cascade,
  type leave_type not null default 'casual',
  start_date date not null,
  end_date date not null,
  reason text,
  status leave_status not null default 'pending',
  reviewed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  check (end_date >= start_date)
);
create index on public.leaves (employee_id);

create table public.payroll (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.profiles(id) on delete cascade,
  month date not null, -- always the 1st of the month
  base_salary numeric(12,2) not null,
  bonus numeric(12,2) not null default 0,
  deductions numeric(12,2) not null default 0,
  net_pay numeric(12,2) generated always as (base_salary + bonus - deductions) stored,
  status pay_status not null default 'pending',
  created_at timestamptz not null default now(),
  unique (employee_id, month)
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''));
  return new;
end $$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

insert into public.profiles (id, email, full_name)
select id, email, coalesce(raw_user_meta_data->>'full_name', '') from auth.users
on conflict (id) do nothing;

create or replace function public.current_user_role()
returns user_role language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;

alter table public.departments enable row level security;
alter table public.profiles    enable row level security;
alter table public.attendance  enable row level security;
alter table public.leaves      enable row level security;
alter table public.payroll     enable row level security;

create policy "read departments" on public.departments for select
  to authenticated using (true);

create policy "read own or staff" on public.profiles for select
  to authenticated using (id = auth.uid() or public.current_user_role() in ('admin','hr'));

create policy "read own or staff" on public.attendance for select
  to authenticated using (employee_id = auth.uid() or public.current_user_role() in ('admin','hr'));

create policy "read own or staff" on public.leaves for select
  to authenticated using (employee_id = auth.uid() or public.current_user_role() in ('admin','hr'));

create policy "read own or admin" on public.payroll for select
  to authenticated using (employee_id = auth.uid() or public.current_user_role() = 'admin');
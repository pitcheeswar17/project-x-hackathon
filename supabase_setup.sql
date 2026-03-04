-- ═══════════════════════════════════════════════════════
-- PROJECT X — SUPABASE DATABASE SETUP
-- Run this SQL in your Supabase SQL Editor
-- ═══════════════════════════════════════════════════════

-- 1. PROFILES TABLE
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  role text not null default 'student' check (role in ('admin','student')),
  college text,
  department text,
  year text,
  created_at timestamptz default now()
);

-- 2. TEAMS TABLE
create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  team_name text not null,
  leader_id uuid not null references public.profiles(id) on delete cascade,
  problem_statement text not null,
  track text not null,
  status text not null default 'pending' check (status in ('pending','approved','shortlisted','rejected')),
  created_at timestamptz default now()
);

-- 3. TEAM MEMBERS TABLE
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  member_name text not null,
  member_email text not null,
  created_at timestamptz default now()
);

-- 4. SETTINGS TABLE
create table if not exists public.settings (
  id integer primary key default 1,
  registration_open boolean not null default true
);

-- Insert default settings row
insert into public.settings (id, registration_open) values (1, true)
on conflict (id) do nothing;

-- ═══════════════════════════════════════════════════════
-- ROW LEVEL SECURITY
-- ═══════════════════════════════════════════════════════

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.teams enable row level security;
alter table public.team_members enable row level security;
alter table public.settings enable row level security;

-- PROFILES POLICIES
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Admins can read all profiles"
  on public.profiles for select
  using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- TEAMS POLICIES
create policy "Students see own team"
  on public.teams for select
  using (
    leader_id = auth.uid() or
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

create policy "Students create team if registration open"
  on public.teams for insert
  with check (
    leader_id = auth.uid() and
    (select registration_open from public.settings where id = 1)
  );

create policy "Admins update teams"
  on public.teams for update
  using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

create policy "Admins delete teams"
  on public.teams for delete
  using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- TEAM MEMBERS POLICIES
create policy "Students manage own team members"
  on public.team_members for all
  using (
    exists (select 1 from public.teams where id = team_id and leader_id = auth.uid()) or
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- SETTINGS POLICIES
create policy "Everyone can read settings"
  on public.settings for select
  using (true);

create policy "Admins update settings"
  on public.settings for update
  using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- ═══════════════════════════════════════════════════════
-- TRIGGER: Auto-create profile on signup (optional)
-- ═══════════════════════════════════════════════════════
-- NOTE: If using this trigger, remove the manual profile
-- insert from the frontend registration code.

-- create or replace function public.handle_new_user()
-- returns trigger as $$
-- begin
--   insert into public.profiles (id, name, role)
--   values (new.id, new.raw_user_meta_data->>'name', 'student');
--   return new;
-- end;
-- $$ language plpgsql security definer;

-- create trigger on_auth_user_created
--   after insert on auth.users
--   for each row execute procedure public.handle_new_user();

-- ═══════════════════════════════════════════════════════
-- MAKE AN ADMIN ACCOUNT:
-- 1. First register through the website
-- 2. Then run this query with your user's UUID:
--
--   update public.profiles set role = 'admin' where id = 'YOUR-USER-UUID-HERE';
--
-- ═══════════════════════════════════════════════════════

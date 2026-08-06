-- MindSpace — Supabase (Postgres) schema
-- Run this entire file in Supabase Dashboard → SQL Editor → New Query → Run.
--
-- Auth is handled by Supabase's built-in `auth.users` table (created
-- automatically). We extend it with a `profiles` table for app-specific
-- fields (streaks, points, badges, role, etc.), linked 1:1 by user id.

-- 1. Profiles (extends auth.users)
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  role text not null default 'user' check (role in ('user', 'admin', 'counsellor')),
  avatar text default '',
  favourite_songs text[] default '{}',
  favourite_books text[] default '{}',
  streak int default 0,
  longest_streak int default 0,
  last_journal_date date,
  badges text[] default '{}',
  points int default 0,
  notification_prefs jsonb default '{"journaling": true, "meditation": true, "hydration": true, "reading": false}',
  created_at timestamptz default now()
);

-- 2. Journals
create table if not exists journals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  title text default '',
  content text not null,
  detected_emotions text[] default '{}',
  risk_level text default 'none' check (risk_level in ('none', 'low', 'moderate', 'high')),
  ai_summary text default '',
  ai_suggestions text[] default '{}',
  tags text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. Moods
create table if not exists moods (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  mood text not null check (mood in ('happy','calm','sad','anxious','overthinking','angry','tired','lonely')),
  intensity int default 3 check (intensity between 1 and 5),
  note text default '',
  date timestamptz default now()
);

-- 4. Counsellors
create table if not exists counsellors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  specialisation text default '',
  bio text default '',
  photo text default '',
  years_experience int default 0,
  rating numeric default 4.5,
  availability jsonb default '[]', -- [{ "day": "Monday", "slots": ["10:00","14:00"] }]
  created_at timestamptz default now()
);

-- 5. Appointments
create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  counsellor_id uuid not null references counsellors(id) on delete cascade,
  date date not null,
  slot text not null,
  status text default 'pending' check (status in ('pending','confirmed','completed','cancelled')),
  notes text default '',
  created_at timestamptz default now()
);

-- 6. Notifications
create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  type text default 'system' check (type in ('journal','meditation','hydration','reading','appointment','system')),
  message text not null,
  read boolean default false,
  created_at timestamptz default now()
);

-- Indexes
create index if not exists idx_journals_user on journals(user_id);
create index if not exists idx_moods_user on moods(user_id);
create index if not exists idx_appointments_user on appointments(user_id);
create index if not exists idx_notifications_user on notifications(user_id);

-- Auto-create a profile row whenever a new auth user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)), new.email);
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Row Level Security: the backend uses the Supabase SERVICE ROLE key
-- (server-side only, never exposed to the browser), which bypasses RLS.
-- We still enable RLS + sane policies as defense-in-depth in case the
-- anon/public key is ever used directly from the frontend.
alter table profiles enable row level security;
alter table journals enable row level security;
alter table moods enable row level security;
alter table appointments enable row level security;
alter table notifications enable row level security;
alter table counsellors enable row level security;

create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

create policy "Users can manage own journals" on journals for all using (auth.uid() = user_id);
create policy "Users can manage own moods" on moods for all using (auth.uid() = user_id);
create policy "Users can manage own appointments" on appointments for all using (auth.uid() = user_id);
create policy "Users can manage own notifications" on notifications for all using (auth.uid() = user_id);

create policy "Anyone can view counsellors" on counsellors for select using (true);

-- Seed sample counsellors
insert into counsellors (name, specialisation, bio, years_experience, rating, availability)
values
  ('Dr. Ananya Sharma', 'Anxiety & Stress Management', 'Clinical psychologist with 10+ years of experience helping students manage academic stress and anxiety.', 10, 4.8,
   '[{"day":"Monday","slots":["10:00","14:00","16:00"]},{"day":"Wednesday","slots":["11:00","15:00"]}]'),
  ('Dr. Rohan Mehta', 'Burnout & Work-Life Balance', 'Specialises in helping working professionals navigate burnout, motivation loss, and career-related stress.', 8, 4.6,
   '[{"day":"Tuesday","slots":["09:00","13:00"]},{"day":"Thursday","slots":["10:00","17:00"]}]'),
  ('Dr. Kavya Reddy', 'Depression & Loneliness', 'Compassionate therapist focused on supporting clients through depression, isolation, and low motivation.', 12, 4.9,
   '[{"day":"Friday","slots":["10:00","12:00","15:00"]}]')
on conflict do nothing;

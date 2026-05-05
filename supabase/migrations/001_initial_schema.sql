-- ────────────────────────────────────────────────────────────────
-- MoodLog — Schéma initial v2.0
-- ────────────────────────────────────────────────────────────────

-- Enable required extensions
create extension if not exists "uuid-ossp";

-- ─── Profiles ────────────────────────────────────────────────────
-- Extends Supabase Auth users
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null unique,
  name        text not null,
  avatar_url  text,
  is_private  boolean not null default false,
  created_at  timestamptz not null default now()
);

-- Auto-create profile on signup (for OAuth flows)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ─── Plants ──────────────────────────────────────────────────────
create table public.plants (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid not null unique references public.profiles(id) on delete cascade,
  species       text not null check (species in ('monstera', 'cactus', 'lavande', 'pothos')),
  stage         smallint not null default 0 check (stage between 0 and 5),
  points        integer not null default 0 check (points >= 0),
  is_dormant    boolean not null default false,
  last_entry_at timestamptz,
  created_at    timestamptz not null default now()
);

-- ─── Entries ─────────────────────────────────────────────────────
create table public.entries (
  id           uuid primary key default uuid_generate_v4(),
  user_id      uuid not null references public.profiles(id) on delete cascade,
  text         text not null,
  mood         smallint not null check (mood between 1 and 5),
  word_effect  text check (word_effect in ('fatigue','joie','nature','tristesse','creativite','social')),
  shared_mood  boolean not null default false,
  mood_caption text check (char_length(mood_caption) <= 80),
  created_at   timestamptz not null default now()
);

-- Prevent more than one entry per user per day
create unique index entries_user_day_uniq
  on public.entries (user_id, date_trunc('day', created_at at time zone 'Europe/Paris'));

-- ─── Friendships ─────────────────────────────────────────────────
create table public.friendships (
  id           uuid primary key default uuid_generate_v4(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id  uuid not null references public.profiles(id) on delete cascade,
  status       text not null default 'pending' check (status in ('pending','accepted','blocked')),
  created_at   timestamptz not null default now(),
  unique (requester_id, receiver_id)
);

-- ─── Waterings ───────────────────────────────────────────────────
create table public.waterings (
  id             uuid primary key default uuid_generate_v4(),
  from_user_id   uuid not null references public.profiles(id) on delete cascade,
  to_user_id     uuid not null references public.profiles(id) on delete cascade,
  created_at     timestamptz not null default now()
);

-- One watering per pair per day
create unique index waterings_daily_uniq
  on public.waterings (from_user_id, to_user_id, date_trunc('day', created_at at time zone 'Europe/Paris'));

-- ─── Milestones ──────────────────────────────────────────────────
create table public.milestones (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  type        text not null check (type in ('day_7','day_15','day_30','entries_50','entries_100','year_1')),
  unlocked_at timestamptz not null default now(),
  exported    boolean not null default false,
  unique (user_id, type)
);

-- ────────────────────────────────────────────────────────────────
-- Row Level Security
-- ────────────────────────────────────────────────────────────────

alter table public.profiles    enable row level security;
alter table public.plants      enable row level security;
alter table public.entries     enable row level security;
alter table public.friendships enable row level security;
alter table public.waterings   enable row level security;
alter table public.milestones  enable row level security;

-- Profiles: own row + friends can read non-private data
create policy "profiles: own" on public.profiles
  for all using (auth.uid() = id);

create policy "profiles: friends can view" on public.profiles
  for select using (
    not is_private
    or auth.uid() = id
    or exists (
      select 1 from public.friendships f
      where f.status = 'accepted'
        and (
          (f.requester_id = auth.uid() and f.receiver_id = id)
          or (f.receiver_id = auth.uid() and f.requester_id = id)
        )
    )
  );

-- Plants: own + accepted friends can read (not text, just plant data)
create policy "plants: own" on public.plants
  for all using (auth.uid() = user_id);

create policy "plants: friends can view" on public.plants
  for select using (
    exists (
      select 1 from public.friendships f
      where f.status = 'accepted'
        and (
          (f.requester_id = auth.uid() and f.receiver_id = user_id)
          or (f.receiver_id = auth.uid() and f.requester_id = user_id)
        )
    )
  );

-- Entries: strictly private — only owner can access
create policy "entries: own only" on public.entries
  for all using (auth.uid() = user_id);

-- Friendships: both parties can see/manage
create policy "friendships: parties" on public.friendships
  for all using (auth.uid() = requester_id or auth.uid() = receiver_id);

-- Waterings: anyone in friendship can see, sender can insert
create policy "waterings: read own and friends" on public.waterings
  for select using (auth.uid() = from_user_id or auth.uid() = to_user_id);

create policy "waterings: insert own" on public.waterings
  for insert with check (auth.uid() = from_user_id);

-- Milestones: own only
create policy "milestones: own" on public.milestones
  for all using (auth.uid() = user_id);

-- ────────────────────────────────────────────────────────────────
-- Realtime
-- ────────────────────────────────────────────────────────────────
-- Enable realtime for garden live updates
alter publication supabase_realtime add table public.plants;
alter publication supabase_realtime add table public.waterings;
-- Note: entries are NOT added to realtime (privacy)

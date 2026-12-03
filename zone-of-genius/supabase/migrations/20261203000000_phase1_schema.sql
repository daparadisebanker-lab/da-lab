-- Zone of Genius, Phase 1 schema.
-- Six tables from the build spec: habits, slots, checkins, misses, plans, reviews.
-- Every row belongs to one user, and row level security keeps each user to their own rows.

-- ---------------------------------------------------------------------------
-- Types
-- ---------------------------------------------------------------------------

-- open: not checked in yet. done: proof accepted (only this counts for streaks).
-- partial: coach marked it partial (does NOT count, the coach is strict). missed: no check-in.
create type public.slot_status as enum ('open', 'done', 'partial', 'missed');

-- What the coach decided about a check-in (Phase 2 fills this in).
create type public.coach_verdict as enum ('accepted', 'follow_up', 'partial', 'rejected');

create type public.miss_category as enum ('sleep', 'work', 'family', 'drift');

-- ---------------------------------------------------------------------------
-- habits: each practice and its rules
-- ---------------------------------------------------------------------------
create table public.habits (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name              text not null,
  proof_type        text not null,           -- what to send, e.g. "Photo at the court"
  proof_check       text not null,           -- what the coach checks, e.g. "Taken in the slot"
  days              smallint[] not null,     -- 0 = Sunday ... 6 = Saturday
  slot_times        time[] not null default '{}', -- empty means "any time"
  duration_min      integer not null default 0,
  weekly_target_min integer not null default 0,
  sort_order        integer not null default 0,
  active            boolean not null default true,
  created_at        timestamptz not null default now(),
  unique (user_id, name)
);

-- ---------------------------------------------------------------------------
-- slots: each planned instance of a habit on a day (local time)
-- ---------------------------------------------------------------------------
create table public.slots (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  habit_id    uuid not null references public.habits (id) on delete cascade,
  date        date not null,
  start_time  time,                          -- null for "any time" habits
  end_time    time,
  status      public.slot_status not null default 'open',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique nulls not distinct (habit_id, date, start_time)
);
create index slots_user_date_idx on public.slots (user_id, date);

-- ---------------------------------------------------------------------------
-- checkins: what you sent as proof
-- ---------------------------------------------------------------------------
create table public.checkins (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null default auth.uid() references auth.users (id) on delete cascade,
  slot_id        uuid not null references public.slots (id) on delete cascade,
  proof_url      text,                       -- path in Supabase Storage (Phase 2)
  text           text,
  taken_at       timestamptz,                -- when the photo was taken, from the in-app camera
  coach_verdict  public.coach_verdict,
  coach_note     text,
  minutes        integer,
  created_at     timestamptz not null default now()
);
create index checkins_slot_idx on public.checkins (slot_id);

-- ---------------------------------------------------------------------------
-- misses: missed slots and why
-- ---------------------------------------------------------------------------
create table public.misses (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  slot_id     uuid not null unique references public.slots (id) on delete cascade,
  reason      text,
  category    public.miss_category,
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- plans: the nightly 9-to-3 tasks
-- ---------------------------------------------------------------------------
create table public.plans (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid not null default auth.uid() references auth.users (id) on delete cascade,
  date                date not null,
  tasks               jsonb not null default '[]'::jsonb,
  calendar_event_ids  text[] not null default '{}',
  created_at          timestamptz not null default now(),
  unique (user_id, date)
);

-- ---------------------------------------------------------------------------
-- reviews: Friday reviews and coach memory
-- ---------------------------------------------------------------------------
create table public.reviews (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  week             date not null,            -- the Monday the week starts on
  totals           jsonb not null default '{}'::jsonb,
  patterns         text,
  homework         text,
  notes_about_you  text,
  created_at       timestamptz not null default now(),
  unique (user_id, week)
);

-- ---------------------------------------------------------------------------
-- Row level security: you only ever see and change your own rows
-- ---------------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['habits','slots','checkins','misses','plans','reviews'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format(
      'create policy "own rows" on public.%I for all to authenticated
         using (user_id = (select auth.uid()))
         with check (user_id = (select auth.uid()))', t);
  end loop;
end $$;

-- Keep slots.updated_at current.
create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger slots_touch before update on public.slots
for each row execute function public.touch_updated_at();

-- Zone of Genius: High Performance Habits (Brendon Burchard) fields.
-- See coach/COACH.md, "Mindset", for how the coach uses each one.

-- Raise necessity: why each habit matters and who needs you at your best.
alter table public.habits add column why text;

-- Seek clarity: set in the 10 p.m. chat for the next day.
alter table public.plans
  add column intention_words text[] not null default '{}',  -- three words for who you want to be
  add column feeling text,                                  -- how you want to feel
  add column key_output text;                               -- the one output that matters most

-- Friday high performance check-in.
alter table public.reviews
  add column hp_scores jsonb not null default '{}'::jsonb,  -- {"clarity":7,"energy":5,...} each 1-10
  add column helped_grow text,                              -- develop influence
  add column courage_move text,                             -- demonstrate courage, this week
  add column next_courage_move text;                        -- and next week

-- Increase productivity: one row per business, with its goal and five major moves.
-- The nightly advisors check tomorrow's 9-to-3 tasks against these.
create table public.businesses (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name         text not null,
  description  text,
  goal         text,
  five_moves   text[] not null default '{}' check (cardinality(five_moves) <= 5),
  advisor_notes text,                                       -- how this business's advisor should think
  active       boolean not null default true,
  created_at   timestamptz not null default now(),
  unique (user_id, name)
);

alter table public.businesses enable row level security;
create policy "own rows" on public.businesses for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

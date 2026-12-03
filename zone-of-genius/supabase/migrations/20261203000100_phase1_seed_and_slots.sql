-- Zone of Genius, Phase 1: your weekly template and daily slots.
--
-- seed_my_habits()  puts the habits from the "Proof per habit" table into your account.
--                   It only adds habits you don't have yet, so it is safe to run again.
-- ensure_slots(d)   makes sure day d has one slot per habit time scheduled that weekday,
--                   seeding your habits first if you have none. The Today screen calls it.
--
-- Days: 0 = Sunday, 1 = Monday ... 6 = Saturday. Times are your local time.
-- Times the spec left loose ("Morning", "Breakfast", "Midday break") are set to a
-- concrete time below. Change them here or in the habits table.

create function public.seed_my_habits()
returns integer
language plpgsql
security invoker
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  added integer;
begin
  if uid is null then
    raise exception 'Not signed in';
  end if;

  insert into public.habits
    (user_id, name, proof_type, proof_check, days, slot_times, duration_min, weekly_target_min, sort_order)
  select uid, h.name, h.proof_type, h.proof_check, h.days, h.slot_times, h.duration_min,
         h.duration_min * cardinality(h.days) * greatest(cardinality(h.slot_times), 1),
         h.sort_order
  from (values
    ('Tennis',                'Photo at the court',                      'Taken in the slot',              '{1,3,5}'::smallint[],         '{06:00}'::time[],        60,  10),
    ('Workout',               'Photo or watch screenshot',               'Taken in the slot, 20+ min',     '{2,4}'::smallint[],           '{06:00}'::time[],        30,  20),
    ('Substack',              'Pasted draft text',                       'Words added since last time',    '{2,4}'::smallint[],           '{06:30}'::time[],        30,  30),
    ('Danish + Turkish',      'Duolingo screenshot',                     'Both lessons, streak count',     '{0,1,2,3,4,5,6}'::smallint[], '{07:15}'::time[],        20,  40),
    ('Probiotic oats',        'Photo',                                   'It''s the bowl',                 '{0,1,2,3,4,5,6}'::smallint[], '{07:45}'::time[],        15,  50),
    ('Startup building',      'Voice note or commit link',               'What moved forward',             '{1,2,3,4,5}'::smallint[],     '{08:00,16:00}'::time[],  30,  60),
    ('Meditation',            'Timer screenshot or one-line reflection', 'Minutes done',                   '{1,2,3,4,5}'::smallint[],     '{12:30}'::time[],        10,  70),
    ('Reading',               'Two-line takeaway',                       'Book and page reached',          '{1,2,3,4,5}'::smallint[],     '{12:45}'::time[],        20,  80),
    ('Book',                  'Pasted text',                             'Word count added',               '{1,2,3,4,5}'::smallint[],     '{16:30}'::time[],        60,  90),
    ('Saturday creative day', 'Sketch and sample photos',                'Pages and fashion steps done',   '{6}'::smallint[],             '{06:00}'::time[],       420, 100),
    ('French podcast',        'Episode name',                            'Logged, no check',               '{0,1,2,3,4,5,6}'::smallint[], '{}'::time[],              0, 110),
    ('Journal + planning',    'The chat itself',                         'Tomorrow''s tasks set',          '{0,1,2,3,4,5,6}'::smallint[], '{22:00}'::time[],        20, 120)
  ) as h(name, proof_type, proof_check, days, slot_times, duration_min, sort_order)
  on conflict (user_id, name) do nothing;

  get diagnostics added = row_count;
  return added;
end $$;

create function public.ensure_slots(p_date date)
returns setof public.slots
language plpgsql
security invoker
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Not signed in';
  end if;

  if not exists (select 1 from public.habits where user_id = uid) then
    perform public.seed_my_habits();
  end if;

  insert into public.slots (user_id, habit_id, date, start_time, end_time)
  select uid, h.id, p_date, t.start_time,
         case when t.start_time is null or h.duration_min = 0 then null
              else t.start_time + make_interval(mins => h.duration_min) end
  from public.habits h
  cross join lateral (
    select unnest(case when cardinality(h.slot_times) = 0
                       then array[null::time] else h.slot_times end) as start_time
  ) t
  where h.user_id = uid
    and h.active
    and extract(dow from p_date)::smallint = any (h.days)
  on conflict (habit_id, date, start_time) do nothing;

  return query
    select s.* from public.slots s
    where s.user_id = uid and s.date = p_date
    order by s.start_time nulls last;
end $$;

revoke execute on function public.seed_my_habits() from public, anon;
revoke execute on function public.ensure_slots(date) from public, anon;
grant execute on function public.seed_my_habits() to authenticated;
grant execute on function public.ensure_slots(date) to authenticated;

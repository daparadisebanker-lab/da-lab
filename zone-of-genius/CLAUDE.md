# Zone of Genius

Personal accountability app for iPhone. An AI coach asks for proof of each habit, judges it,
logs it, and learns patterns week by week. Owner: Muaaz. Brand: Da Tycoon.

Read `AGENTS.md` too: it holds the Expo rules (SDK 58, always `npx expo install`, never trust
remembered Expo APIs, check the versioned docs).

## Stack

- Expo SDK 58, React Native, TypeScript, expo-router. Screens live in `src/app/`; everything
  else in `src/components`, `src/lib`. Import with the `@/` alias (`@/lib/supabase`).
- Supabase: Postgres, Auth (email + password), Storage, Edge Functions, scheduled jobs.
- Claude API: called **only** from Supabase Edge Functions.

## Hard rules

- The Anthropic API key never goes in the app, in `.env`, or in git. It is a Supabase
  Edge Function secret (`supabase secrets set ANTHROPIC_API_KEY=...`).
- The app only holds `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`,
  in `.env` (git-ignored). Row level security protects the data.
- Every table has `user_id default auth.uid()` and an "own rows" RLS policy. Keep it that way
  for new tables.
- Schema changes go in a new file in `supabase/migrations/`, never by editing an applied one.
- The coach is strict: only `done` (accepted proof) counts toward a streak. `partial` does not.
- Explain each step to Muaaz in plain words.

## Data model

`habits` (weekly template) → `slots` (one per habit time per day, status open/done/partial/missed)
→ `checkins` (proof + coach verdict) / `misses` (reason + category). Plus `plans` (nightly 9-to-3
tasks) and `reviews` (Friday review + notes about you). `businesses` holds each business's goal
and five major moves for the nightly advisors.

## Coach

`coach/COACH.md` is the coach's rulebook and becomes its system prompt in Phase 2. The mindset is
Brendon Burchard's *High Performance Habits* (clarity, energy, necessity, productivity, influence,
courage); the extra fields for it are `habits.why`, `plans.intention_words/feeling/key_output`,
`reviews.hp_scores/helped_grow/courage_move`.

- `ensure_slots(p_date)` RPC creates a day's slots from the template, seeding habits on first run.
- `seed_my_habits()` adds the spec's default habits; edit the times in
  `supabase/migrations/20261203000100_phase1_seed_and_slots.sql` (or the `habits` table).
- Slot times are local times with no time zone.

## Build phases

1. **Skeleton** (done): Expo app, schema, sign-in, seeded habits, Today screen, manual ticks.
2. Proof and coach: in-app camera (keep photo timestamp) and paste box, Storage upload, Edge
   Function sends proof to Claude and returns a verdict. Push nudges + one follow-up.
3. Calendar and planning: Google sign-in, read today's events, 10 p.m. planning chat writes
   9-to-3 tasks to Calendar (with per-business advisors), ideas inbox.
4. Review and memory: scheduled Friday Edge Function writes the review and notes about you.

Stop after each phase for Muaaz to try it on the phone.

## Commands

```bash
npx expo start         # dev server; scan the QR with the iPhone camera to open in Expo Go
npx tsc --noEmit       # typecheck
npx expo-doctor        # dependency checks
```

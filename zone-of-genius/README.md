# Zone of Genius

Your accountability coach. Phase 1: sign in, see today's habit slots, tick them by hand.

## Run it on your iPhone (Expo Go)

You do this once, at your computer.

**1. Make the Supabase project**

1. Go to supabase.com, open your organization, and click **New project**. Name it
   `zone-of-genius` and pick the region closest to you (eu-central-1 for Europe).
2. When it's ready, open **SQL Editor**, paste in
   `supabase/migrations/20261203000000_phase1_schema.sql`, and click **Run**. Then do the same,
   in order, with `20261203000100_phase1_seed_and_slots.sql` and
   `20261203000200_high_performance.sql` from the same folder.
3. Optional but easier: **Authentication → Sign In / Providers → Email**, turn off
   **Confirm email**. It's just you, so you can skip the confirmation email.
4. Open **Project Settings → API** (or **API Keys**) and copy the **Project URL** and the
   **publishable** key.

**2. Set up the app**

```bash
git clone <this repo> && cd da-lab/zone-of-genius
npm install
cp .env.example .env      # then paste the URL and publishable key into .env
npx expo start
```

**3. Open it on your phone**

1. Install **Expo Go** from the App Store.
2. Put the phone on the same Wi-Fi as your computer.
3. Point the iPhone camera at the QR code in the terminal and tap the banner.
   (If your Wi-Fi blocks it, run `npx expo start --tunnel` instead.)
4. Tap **First time? Create account**, then sign in.

The first time the Today screen opens it loads your 12 habits from the weekly template and
builds today's slots. Tap a slot to mark it Done, Partial or Missed. Use ‹ › to look at other
days.

## Your weekly template

Times the spec left loose were set to:

| Habit | Days | Time |
| --- | --- | --- |
| Tennis | Mon, Wed, Fri | 6:00–7:00 |
| Workout | Tue, Thu | 6:00–6:30 |
| Substack | Tue, Thu | 6:30–7:00 |
| Danish + Turkish | Every day | 7:15–7:35 |
| Probiotic oats | Every day | 7:45–8:00 |
| Startup building | Weekdays | 8:00–8:30 and 16:00–16:30 |
| Meditation | Weekdays | 12:30–12:40 |
| Reading | Weekdays | 12:45–13:05 |
| Book | Weekdays | 16:30–17:30 |
| Saturday creative day | Saturday | 6:00–13:00 |
| French podcast | Every day | Any time |
| Journal + planning | Every day | 22:00–22:20 |

To change one, edit the `habits` row in Supabase (**Table Editor → habits**). New days pick up
the change; days already built keep their slots.

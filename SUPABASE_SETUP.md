# Connecting the waitlist to Supabase

The waitlist form saves real signups to Supabase and shows a live count
(`247 + number of real signups`). Follow these steps once.

## 1. Create a Supabase project
1. Go to https://supabase.com and sign in (free tier is fine).
2. Click **New project**. Give it a name (e.g. `learnforge`), set a database
   password, pick a region close to your users, and create it.
3. Wait ~1 minute for it to provision.

## 2. Create the `waitlist` table
In the dashboard, open **SQL Editor → New query**, paste this, and click **Run**:

```sql
create table public.waitlist (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text not null,
  email       text not null unique,
  company     text,
  role        text,
  usecase     text
);

-- Turn on Row Level Security (required — keeps your data safe).
alter table public.waitlist enable row level security;

-- Allow anonymous visitors to INSERT their own signup…
create policy "anyone can join the waitlist"
  on public.waitlist for insert
  to anon
  with check (true);

-- …and allow the page to COUNT rows (so the live counter works),
-- without exposing anyone's name/email to the public.
create policy "anyone can read the count"
  on public.waitlist for select
  to anon
  using (true);
```

> Note on privacy: the SELECT policy above lets the public read rows so the
> count works. Visitors can't see the table in the UI, but a determined person
> could query it. If you'd rather keep emails fully private, see
> "Hardened option" at the bottom.

## 3. Get your API keys
In the dashboard: **Project Settings → API**. Copy:
- **Project URL** (looks like `https://abcd1234.supabase.co`)
- **anon public** key (a long string; it's safe for the browser)

Do NOT use the `service_role` key in the website — that one is secret.

## 4. Add the keys to the project
1. In the project root, copy the example file:
   ```bash
   cp .env.local.example .env.local
   ```
2. Open `.env.local` and paste your values:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://abcd1234.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...your-anon-key...
   ```
3. Restart the dev server (`npm run dev`) so Next.js picks up the env vars.

## 5. Test it
- Open the site, click **Join the waitlist**, submit the form.
- Refresh — the counter should now read `248` (247 + your 1 real signup).
- In Supabase: **Table Editor → waitlist** — you'll see your row.

That's it. Every real signup now increments the public counter and is stored
for you to email when you open a slot.

## Where the code lives
- `src/lib/supabase.js` — creates the browser client from your env vars.
- `src/components/WaitlistModal.jsx` — `loadCount()` reads the count on open;
  `handleSubmit()` inserts the row and re-reads the total. If env vars are
  missing, it falls back to a local +1 so the site never breaks.

## Deploying (Vercel / Netlify)
Add the same two `NEXT_PUBLIC_...` variables in your host's
**Environment Variables** settings, then redeploy.

---

## Hardened option (keep emails private)
If you don't want the public to be able to read rows at all, remove the
"anyone can read the count" SELECT policy above and instead expose only a count
through a security-definer function:

```sql
create or replace function public.waitlist_count()
returns integer
language sql
security definer
set search_path = public
as $$ select count(*)::int from public.waitlist $$;

grant execute on function public.waitlist_count() to anon;
```

Then in `WaitlistModal.jsx`, replace the two `.select('*', { count: 'exact' })`
calls with:

```js
const { data } = await supabase.rpc('waitlist_count')
setCount(BASE_COUNT + (data || 0))
```

This exposes only the number, never the rows.

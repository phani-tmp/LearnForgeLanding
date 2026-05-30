# Deploy LearnForge — GitHub + Vercel + Supabase

Your project is already committed to a local git repo (branch `master`).
Follow these steps to push it live.

---

## Step 1 — Set up Supabase (the database) FIRST
Do this before deploying so you have the keys ready.

Follow `SUPABASE_SETUP.md` in this folder:
1. Create a free project at https://supabase.com
2. Run the SQL to create the `waitlist` table (with Row Level Security)
3. Copy your **Project URL** and **anon public** key from Project Settings → API

Keep those two values handy for Step 3.

---

## Step 2 — Push to GitHub

1. Create a new **empty** repo on GitHub (github.com → New repository).
   - Name it e.g. `learnforge`
   - Do NOT add a README/.gitignore/license (the project already has them)
   - Click Create.

2. In your terminal, from the project folder:
   ```bash
   cd ~/Desktop/LearnForge

   # rename branch to main (optional, modern default)
   git branch -M main

   # connect to your new GitHub repo (use the URL GitHub shows you)
   git remote add origin https://github.com/YOUR-USERNAME/learnforge.git

   # push
   git push -u origin main
   ```
   If git asks you to log in, use a GitHub Personal Access Token as the password
   (GitHub → Settings → Developer settings → Personal access tokens).

3. Refresh your GitHub repo page — you should see all the files.

> Note: if you ever re-commit from this machine and want a clean history, that's
> fine. The `.gitignore` already excludes `node_modules`, `.next`, and `.env.local`.

---

## Step 3 — Deploy on Vercel

1. Go to https://vercel.com and sign in with your GitHub account.
2. Click **Add New… → Project**.
3. **Import** your `learnforge` GitHub repo.
4. Vercel auto-detects **Next.js** — leave the build settings as default:
   - Framework Preset: Next.js
   - Build Command: `next build` (default)
   - Output: (default)
5. Before clicking Deploy, open **Environment Variables** and add the two
   Supabase values from Step 1:

   | Name | Value |
   |------|-------|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://YOUR-ref.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `your-anon-public-key` |

   (Both are public, browser-safe keys — that's why they start with `NEXT_PUBLIC_`.)
6. Click **Deploy**. Wait ~1–2 minutes.
7. You'll get a live URL like `learnforge.vercel.app`. Open it and test the
   waitlist form — a real signup should appear in your Supabase table and bump
   the counter.

---

## Step 4 — Custom domain (optional)
Once you've picked your name/domain:
1. In Vercel: Project → Settings → **Domains** → add your domain.
2. Vercel shows you DNS records to add at your domain registrar.
3. Also update `SITE_URL` in `app/layout.jsx` (currently `https://learnforge.com`)
   to your real domain so the SEO/OpenGraph tags are correct, then commit + push.

---

## Future updates
Any time you change the code:
```bash
git add -A
git commit -m "describe your change"
git push
```
Vercel automatically rebuilds and redeploys on every push to `main`. That's it.

---

## Quick checklist before you go live
- [ ] Supabase table created + RLS policies added (SUPABASE_SETUP.md)
- [ ] Both env vars added in Vercel
- [ ] Deleted the stale `app/icon.svg` (keep `app/icon.png` favicon)
- [ ] Real demo videos in `public/demos/` (sop-training.mp4 etc.)
- [ ] `SITE_URL` in `app/layout.jsx` updated to your real domain
- [ ] Tested the waitlist form on the live URL

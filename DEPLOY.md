# Putting the UTUX site live

The domain (utux.ca) stays at GoDaddy. The frontend goes on Vercel (free), the backend on
Render (free tier), and GoDaddy's DNS is pointed at them at the very end. Don't use GoDaddy's
website builder or "Coming Soon" page.

## Before you start

- Find out where the **current** backend runs. The old site reads its data from
  `https://utux.ca`, so whatever answers there now will go offline when the DNS changes in step 3.
- Make sure `backend/.env` is **not** in GitHub. `.gitignore` already excludes it. Run
  `git status` before committing: `.env` must not appear in the list.

## 1. Frontend on Vercel

1. Push the `revision` branch to GitHub.
2. Go to vercel.com, sign in with GitHub, choose **Add New → Project**, and import the repo.
3. Settings:
   - Root Directory: `frontend`
   - Framework Preset: Create React App
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Production branch (Settings → Git): `revision` until it's merged into `main`
4. Deploy. You get a test link like `utux-website.vercel.app`. Check every page, and refresh
   on `/about-us` to confirm it loads (that's what `frontend/vercel.json` is for).

## 2. Backend on Render

1. Go to render.com, sign in with GitHub, choose **New → Web Service**, and pick the repo.
2. Settings:
   - Root Directory: `backend`
   - Runtime: Python
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
3. Under **Environment**, add every variable listed in `backend/.env.example`, copying the
   values from your `backend/.env`.
4. Deploy, then open `https://<your-service>.onrender.com/docs` to check it's running.
5. In `backend/app/main.py`, add your Vercel test link and `https://utux.ca` to the allowed
   origins (CORS).
6. In `frontend/src/config.js`, set `API_URL` to the backend's address (later `https://api.utux.ca`),
   then push. Vercel redeploys by itself.

The free Render tier sleeps after 15 minutes without visits, so the first visit after a quiet
spell takes about 30 seconds to load the sponsors and LinkedIn posts. The site still shows its
fallbacks in the meantime.

## 3. Point utux.ca at the new site (GoDaddy)

1. In Vercel: Project → Settings → Domains → add `utux.ca` and `www.utux.ca`. Vercel shows
   the exact records to set (usually an **A** record for `@` and a **CNAME** for `www`).
2. In Render: Settings → Custom Domains → add `api.utux.ca`. Render shows a **CNAME** value.
3. In GoDaddy: **Domain → Manage DNS**:
   - Edit the `@` **A** record to the value Vercel gave. Delete any other `@` A records.
   - Edit or add the `www` **CNAME** to the value Vercel gave.
   - Add a **CNAME** named `api` with the value Render gave.
   - **Do not touch the MX or TXT records.** They control email.
4. Changes usually take effect within an hour (up to 48 hours). Vercel and Render add HTTPS
   automatically.

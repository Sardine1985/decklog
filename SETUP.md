# DeckLog – putting the December 2026 update live

This update does four things:

1. **Locks down the database.** New Firestore security rules mean nobody can read or change the log until the office lets them in, only the office can give out roles, and PIN codes can't be read by ordinary crew phones.
2. **Makes DeckLog a real installable app.** It can be added to the home screen with its own icon and opens with no signal.
3. **Makes "shared tablet" an office setting.** The office marks a tablet's account as shared. Only those tablets can switch between people's profiles with a PIN.
4. **Adds the AI "ask for help" backend.** The problem box on every tab needs this to work. Until it's set up, the box stays off as it is now.

Do the steps in order. Steps 1–3 take about 15 minutes.

## Step 1 – Save your current database rules (so you can undo)

1. Go to console.firebase.google.com → project **decklog-2149d** → **Firestore Database** → **Rules**.
2. Select all the text in the editor, copy it, and save it in a note called "DeckLog old rules".

## Step 2 – Upload the new files to GitHub

1. Go to github.com/sardine1985/decklog.
2. Click **Add file → Upload files**.
3. Drag in everything from this folder: `index.html`, `config.js`, `sw.js`, `manifest.webmanifest`, the four `icon-…png` files, `firestore.rules`, `SETUP.md`, `CHANGELOG.md`, `README.md` and the `ask-worker` folder.
4. Click **Commit changes**. The site updates in a minute or two.

## Step 3 – Publish the new rules

1. Back in Firebase → **Firestore Database → Rules**, delete the old text and paste in everything from `firestore.rules`.
2. Click **Publish**.
3. Check it on your phone:
   - Signed in as you, DeckLog should open as normal.
   - Sign in on another phone with a Google account that hasn't been let in. It should only show the "ask to join" screen and nothing from the log.
   - A crew member should be able to log a job, report a defect and add a photo.
4. **If anything that used to work now says "Not saved" or won't load**, paste your old rules back from Step 1, publish, and tell Claude exactly what failed.

## Step 4 – Shared tablets

On a tablet that several people use, sign in with the tablet's own account. Then, from the office account, go to **Office → Everyone with a role** and tap **Make shared tablet** next to that account. Reload DeckLog on the tablet. People can now pick their name and open their profile with their PIN.

## Step 5 – Install it on phones

- **iPhone:** open the site in Safari → Share button → **Add to Home Screen**.
- **Android:** open it in Chrome → ⋮ menu → **Install app** (or **Add to Home screen**).

## Step 6 – Lock the Firebase key to your site (5 minutes)

1. Go to console.cloud.google.com → project **decklog-2149d** → **APIs & Services → Credentials**.
2. Click the **Browser key**. Under **Application restrictions** choose **Websites**, then add `https://sardine1985.github.io/*`. Save.

## Step 7 – Turn on the AI "ask for help" box (about 20 minutes, paid)

You need an Anthropic API account (console.anthropic.com) with credit. **Set a monthly spend limit there first.**

1. **Make a free Cloudflare account** at dash.cloudflare.com.
2. **Create the worker:** **Workers & Pages → Create → Create Worker**. Name it `decklog-ask` and click **Deploy**.
3. **Add the code:** click **Edit code**. Delete what's there, paste in everything from `ask-worker/worker.js`, then click **Deploy**.
4. **Add the settings:** go to **Settings → Variables and Secrets** and add:
   - `ANTHROPIC_API_KEY`: your Anthropic API key, as a **Secret**
   - `FIREBASE_PROJECT_ID`: `decklog-2149d`
   - `OWNER_EMAIL`: `samuel.baird01@gmail.com`
   - `ALLOWED_ORIGINS`: `https://sardine1985.github.io`
   - `MODEL`: `claude-sonnet-5-5`
5. **Connect it to DeckLog:** copy the worker's address (`https://decklog-ask.<your-name>.workers.dev`). In GitHub, edit `config.js` and replace the commented-out last line with:
   `window.DECKLOG_ASK_URL = 'https://decklog-ask.<your-name>.workers.dev';`
   then commit.

The worker only answers people who are signed in **and** have been let into DeckLog. The API key is never in the app.

## What's next (needs your decision)

- **Make the GitHub repository private.** GitHub Pages doesn't host private repositories on a free plan, so the plan is to move hosting to Cloudflare Pages (free, works with a private repository), then make the repository private.
- After that, the new platform build starts (Phase 1 in the master specification).

# Changelog

## 2026-12-19
- QR stickers for PMS jobs: Office → "Print QR stickers for jobs" prints a sheet of stickers, one per job on the vessel. Stick each on or next to its equipment; crew scan it with the phone camera and DeckLog opens straight on that job.
- Links ending in ?job=<id> open that job after sign-in (the link is tidied from the address bar).
- qrcode.js (qrcode-generator 1.4.4, MIT) added and saved for offline use (service worker v5).

## 2026-12-17
- Activity log: every add, change and delete is recorded (who, whose profile, server time, what changed) in an append-only `audit` collection. Only the office can read it, and nobody can edit or delete it.
- Signed-off records are locked by the database rules:
  - approved jobs, fixed defects, received or cancelled parts, signed toolbox talks, and observations or extra work marked as seen can't be changed or deleted except by the office;
  - crew can only withdraw their own entries before sign-off;
  - new records can't be created already approved.
- Office: "Show the last 100 changes", "Download a full backup" (JSON) and "Print or save as PDF" audit report with a signature block.
- Privacy notice (privacy.html), linked from the sign-in screen.
- Content Security Policy and referrer policy.

## 2026-12-15
- Firestore rules (live, copied to `firestore.rules`): PINs readable only by their owner, the office and shared tablets; ended visits no longer count.
- PINs: crew phones no longer download everyone's PIN hashes. Only the office and accounts the office marks as shared tablets can read them; other accounts fall back to their own PIN only.
- Office: new "Make shared tablet" button in Everyone with a role.
- Installable app: web app manifest, icons and a service worker, so DeckLog installs to the home screen and opens with no signal.
- AI "ask for help": new Cloudflare Worker backend (`ask-worker/`) that checks the Firebase sign-in and admission before asking Claude. Turned on by setting `DECKLOG_ASK_URL` in `config.js`.

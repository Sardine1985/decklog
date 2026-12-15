# Changelog

## 2026-12-15
- Added Firestore security rules (`firestore.rules`): server-side checks for who is let in, who can change roles, and who can read PINs.
- PINs: crew phones no longer download everyone's PIN hashes. Only the office and accounts the office marks as shared tablets can read them; other accounts fall back to their own PIN only.
- Office: new "Make shared tablet" button in Everyone with a role.
- Installable app: web app manifest, icons and a service worker, so DeckLog installs to the home screen and opens with no signal.
- AI "ask for help": new Cloudflare Worker backend (`ask-worker/`) that checks the Firebase sign-in and admission before asking Claude. Turned on by setting `DECKLOG_ASK_URL` in `config.js`.

# Changelog

## 2026-12-15
- Firestore rules (live, copied to `firestore.rules`): PINs readable only by their owner, the office and shared tablets; ended visits no longer count.
- PINs: crew phones no longer download everyone's PIN hashes. Only the office and accounts the office marks as shared tablets can read them; other accounts fall back to their own PIN only.
- Office: new "Make shared tablet" button in Everyone with a role.
- Installable app: web app manifest, icons and a service worker, so DeckLog installs to the home screen and opens with no signal.
- AI "ask for help": new Cloudflare Worker backend (`ask-worker/`) that checks the Firebase sign-in and admission before asking Claude. Turned on by setting `DECKLOG_ASK_URL` in `config.js`.

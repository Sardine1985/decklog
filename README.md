# DeckLog

Crew planned-maintenance, defect and handover log.

- `index.html`: the app
- `config.js`: Firebase settings, plus the AI worker address
- `sw.js` and `manifest.webmanifest`: install and offline support
- `firestore.rules`: database security rules (paste into the Firebase console)
- `ask-worker/`: the AI "ask for help" backend (Cloudflare Worker)
- `SETUP.md`: how to put an update live

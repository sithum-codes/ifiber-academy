# iFiber Academy

A small installable learning app (PWA): daily visual lessons on fiberglass, costing and business skills, in Sinhala and English.

- Plain HTML, CSS and JavaScript. No build step.
- Lessons: `data/skills.json` lists skills and units; each ready unit is `data/units/<id>.json` (slides, practical, quiz, sources).
- Pictures: `art.js` (SVG strings, keyed by name, used by `"art"` in a slide).
- Sign-in: the iFiber login, the same accounts as iFiber Workspace (Firebase Auth, `cloud.js`). Each person has their own progress.
- Progress: saved per person in Firestore (`academy/<uid>` in the Workspace `attendance` database; rules live in the `ifiber.attendance` repo) and cached in the browser per account. Progress saved on a phone before sign-in existed moves to the first account that signs in there. Backup export/import in Settings.
- Owner (Workspace superuser): Team tab with everyone's progress, and a choice of skills hidden from others (`academyConfig/main`). Hiding is in the app only: lesson files in this public repo can still be opened by anyone.
- Hosting: GitHub Pages from `master`. Work goes to `dev` first; `master` is live.

This is an in-house learning app, not an accredited course. Keep business prices, supplier names and job figures out of this public repo.

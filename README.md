# iFiber Academy

A small installable learning app (PWA): daily visual lessons on fiberglass, costing and business skills, in Sinhala and English.

- Plain HTML, CSS and JavaScript. No build step, no database.
- Lessons: `data/skills.json` lists skills and units; each ready unit is `data/units/<id>.json` (slides, practical, quiz, sources).
- Pictures: `art.js` (SVG strings, keyed by name, used by `"art"` in a slide).
- Progress: saved in the browser (localStorage). Optional sync to a private GitHub gist with a token that only has Gists read/write; the token stays in the browser and is never stored in this repo. Backup export/import in Settings.
- Hosting: GitHub Pages from `master`. Work goes to `dev` first; `master` is live.

This is an in-house learning app, not an accredited course. Keep business prices, supplier names and job figures out of this public repo.

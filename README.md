# Hotel Premier PWA

Static guest website and device-local Staff Studio. Migration branch only; release gate CLOSED.

1. Install Node.js LTS, then run npm ci --ignore-scripts.
2. Run npm run build, npm run check and npm test.
3. Run npm run serve and open http://127.0.0.1:8791/.

Public content is in content/*.json. Staff edits and photos stay on that device until reviewed publishing. Guest/CRM backups are private and never belong in Git.

Read docs/HOW-TO-UPDATE.md for editing and backups, docs/CUTOVER.md for the owner-controlled release, and docs/DEVELOPER.md for development. No deployment is authorized by this branch.

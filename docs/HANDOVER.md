# Hotel Premier handover

## Current status — 3 December 2026

This section supersedes the dated historical status below.

- Repository owner is **hotelpremierbsl**; developer **avi22sh** retains write access.
- Approved PR #2 merged into the migration branch, then approved PR #1 merged into main. Main is `9c92e9e3dfa9fe33d14a2ea1c0ac08ab24806189`.
- Fresh [quality checks](https://github.com/hotelpremierbsl/Hotel-Premier/actions/runs/47087261435) passed: build, check, regression tests and Lighthouse.
- The [main release run](https://github.com/hotelpremierbsl/Hotel-Premier/actions/runs/47087502104) ran only its gate job. **Preflight and deploy were SKIPPED**. GO_LIVE remains absent/closed; no release was made.
- Netlify avinhdw/hotel-premier showed **Builds are stopped** before and after merging. Following explicit scope approval, the owner completed unlinking; Developer settings now shows **Current repository: Not linked**. Existing production remains published Nov 6 and returned HTTP 200. DNS is unchanged; manual deployment methods were not used.
- Working copy is F:/HOTEL PROJECTS/hotel-premier-work. Original C:/Projects/Hotel-Premier-PWA remains untouched.
- Old archives remain historical snapshots. The verified 3 December merged handover/checksum manifest represents checkpoint fcac0aa, before the later Netlify disconnection record; it was not overwritten. See the external NETLIFY-DISCONNECTED-2026-12-03.md for subsequent verification.
- Remaining hard stops: private owner account/2FA acceptance, production reviewer setup, compatible content publishing policy, previous-developer domain release, registrar/domain/DNS/HTTPS acceptance, target-device tests and explicit go-live approval. Do not change any confirmation flag merely because the repository transfer or merges succeeded.

## Historical record — retained for audit

Prepared 30 November 2026. Target: https://hotelpremier.in/. Release gate CLOSED.

The hotel owner must own the GitHub account/repository, domain and registrar account. The developer retains collaborator write access only by agreement; ownership is not shared with the developer. Final owner/repository identities remain to be supplied. The existing origin is a reference until ownership/transfer is confirmed.

Latest source, untouched: C:/Projects/Hotel-Premier-PWA. Working copy: F:/HOTEL PROJECTS/hotel-premier-work, branch chore/domain-migration. Backup: F:/HOTEL PROJECTS/hotel-premier-qr-menu-BACKUP-2026-11-30. Migration records: F:/HOTEL PROJECTS/hotel-premier-migration-records-2026-11-30.

Public content lives in content/*.json; code in assets/js and assets/css; photos in assets/img. Admin starts at admin.html, requires the owner’s own PIN on a fresh device, and stores edits locally. Public exports exclude guest/CRM and credentials. Private device exports are a separate responsibility. Place the latest private Admin export in the private-owner-backups folder beside the handover archive, never inside this project or GitHub. We did not read the private files supplied under the hotel-projects folder.

The handover archive contains a clean source project and the untouched old zip under private-rollback. That zip is an older different site: never deploy it or copy its code/PIN. Legacy data additions are hidden and need owner review and translations. Optimized-photo originals, historical reports and retired scripts remain in migration records.

If the site goes down: first close GO_LIVE; check Actions without sharing credentials, then follow ROLLBACK.md. Contact the agreed developer through the hotel’s private contact list. Do not reset routers or POS networking.

DNS required after release of the domain: apex A records 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; www CNAME to the confirmed owner’s GitHub Pages hostname. Keep email MX/TXT records. Detailed human-only order is in CUTOVER.md.

## Verified repository transfer — 1 December 2026

The owner accepted the transfer. GitHub API independently confirms public repository hotelpremierbsl/Hotel-Premier is owned by hotelpremierbsl. Developer avi22sh retains write access. Draft PR #1 moved to https://github.com/hotelpremierbsl/Hotel-Premier/pull/1 and remains open, draft and unmerged. Main remains c7d4dc66e0935f91cf1ce95b61fe4eb234282508; the prepared branch retains its history. The F: working-copy origin now uses https://github.com/hotelpremierbsl/Hotel-Premier.git . The original C: source was not changed.

The raw local public release descriptor now identifies the new owner/repository but still has goLive=false and preparedOnly=true. release.config.json retains every confirmation false: GitHub ownership has been observed, but the combined owner/2FA acceptance checklist and remaining domain/reviewer/publishing checks have not been completed. Do not infer that domain registration or current website hosting transferred with the Git repository. The previous developer has not confirmed domain handover.

No merge, deployment, DNS, production-reviewer or publishing-policy setting was changed. The narrow scope allowed repository ownership transfer only. Account security/registrar actions and final go-live remain owner-only hard stops. Future repository links use hotelpremierbsl/Hotel-Premier. Earlier archives and commit links remain historical snapshots; use any later post-transfer archive/checksum record for the current connection details.

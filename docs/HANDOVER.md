# Hotel Premier handover

Prepared 30 November 2026. Target: https://hotelpremier.in/. Release gate CLOSED.

The hotel owner must own the GitHub account/repository, domain and registrar account. The developer retains collaborator write access only by agreement; ownership is not shared with the developer. Final owner/repository identities remain to be supplied. The existing origin is a reference until ownership/transfer is confirmed.

Latest source, untouched: C:/Projects/Hotel-Premier-PWA. Working copy: F:/HOTEL PROJECTS/hotel-premier-work, branch chore/domain-migration. Backup: F:/HOTEL PROJECTS/hotel-premier-qr-menu-BACKUP-2026-11-30. Migration records: F:/HOTEL PROJECTS/hotel-premier-migration-records-2026-11-30.

Public content lives in content/*.json; code in assets/js and assets/css; photos in assets/img. Admin starts at admin.html, requires the owner’s own PIN on a fresh device, and stores edits locally. Public exports exclude guest/CRM and credentials. Private device exports are a separate responsibility. Place the latest private Admin export in the private-owner-backups folder beside the handover archive, never inside this project or GitHub. We did not read the private files supplied under the hotel-projects folder.

The handover archive contains a clean source project and the untouched old zip under private-rollback. That zip is an older different site: never deploy it or copy its code/PIN. Legacy data additions are hidden and need owner review and translations. Optimized-photo originals, historical reports and retired scripts remain in migration records.

If the site goes down: first close GO_LIVE; check Actions without sharing credentials, then follow ROLLBACK.md. Contact the agreed developer through the hotel’s private contact list. Do not reset routers or POS networking.

DNS required after release of the domain: apex A records 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; www CNAME to the confirmed owner’s GitHub Pages hostname. Keep email MX/TXT records. Detailed human-only order is in CUTOVER.md.

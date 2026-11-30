# Progress — 30 November 2026

Release gate CLOSED. Current local work is complete; final remote sync is blocked by an existing Netlify integration. Main is unchanged at c7d4dc6.

| Phase | Status | Evidence / next action |
| --- | --- | --- |
| 0 Safety / latest-source parity | DONE | Original C: source untouched; older F: backup verified; branch chore/domain-migration |
| 1 Audit | DONE | AUDIT.md, inventory, occurrence/storage/image reports, baseline |
| 1B Legacy comparison | DONE | Read-only extraction outside Git, hidden legacy-only data, PWA values retained |
| 2 Cleanup | DONE | Organized assets/content/scripts, ignored private/generated files, Netlify files removed |
| 3 Domain-ready PWA | DONE locally | Root paths, metadata, manifest/SW/404, validated fallback; no domain cutover |
| 3B Editing / publishing | DONE locally | CRUD/variants/servings/photos/history/backups; current SHA and complete-batch marker; gate refusal |
| 4 / 4B / 4C Workflows / gate | DONE preparation; setup BLOCKED | Closed Pages workflow, PR checks, preflight, media component and guides; owner settings pending |
| 5 Local testing | DONE; device acceptance MANUAL | 91 current suites; build/check pass; browser mobile/languages/themes; TEST_REPORT.md |
| 6 Handover | DONE local pack preparation | Project + private handover archives outside Git; checksum/entry verification recorded externally |
| 7 Cutover guide | DONE instructions only | CUTOVER.md and GO-LIVE-CHECKLIST.md; all owner actions unperformed |
| 8 Branch / PR | BLOCKED final sync | Draft PR #1 opened at cf84c0f; later safety fixes committed locally, not pushed while Netlify preview controls are active |

## Checkpoints and interruption repair
45b3445 saved the resumed cleanup/content checkpoint; cf84c0f completed the main editor/workflow integration. Final local checkpoint adds review fixes, external-host guards and final records. The interrupted room-gallery save tests pass; publisher resumes a saved partial batch and refuses a different unfinished batch. Publishing refuses a closed gate before any API call. Build and production preflight reject publishing=true.

## Important review discovery
The PR triggered the repository’s existing Netlify GitHub App. It reported 252 new files uploaded, 4 generated pages and 248 changed assets. No manual deployment or Pages workflow was run, but a preview may exist. Further pushes stopped. Owner must stop Netlify builds and remove the unintended preview while preserving current production. Original private files were never imported into Git.

Initial remote CI passed build/check and failed only the preservation test because checkout lacked historical commits. fetch-depth: 0 is fixed locally; remote rerun waits for the hosting stop. Latest C: source remains c7d4dc6. No merge, DNS, registrar, account permission, Pages enablement, router/POS change or release tag was performed.

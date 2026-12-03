# Open issues — release remains closed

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

1. Confirm final hotel-owner GitHub account/repository and owner/developer reviewer usernames. release.config.json deliberately has empty identities and false confirmations. Do not guess from an open browser session.
2. Previous developer must release hotelpremier.in in writing before supervised cutover. Owner performs registrar, DNS, domain verification, Pages settings and HTTPS setup.
3. Recommended simple approval: one production environment, owner and developer listed, prevent self-review, main-only deployment. GitHub requires ONE listed reviewer, not both. Agree a separate sign-off process if two approvals are mandatory. https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments
4. Strict PR-only main protection conflicts with direct Contents API publishing. Keep the selected device-local editing and reviewed public-export PR policy. One-click live publishing remains disabled pending explicit compatible policy and release approval. No bypass was configured.
5. Every production deployment requires approval. Partial batches retain publishing=true; build/preflight refuse them. Resume the same saved batch or recover by reviewed revert. Closed GO_LIVE is not permission to merge or launch.
6. Physical-phone installation, actual owner PIN, target-device upload/reopen, real owner-token publishing and final-domain acceptance remain manual. Simulated storage/API tests do not prove those external steps.
7. Performance remains modest (latest local Lighthouse performance 36); accessibility 94, best practices 96, SEO 100. One original 512px PNG exceeds 300KB (warning only).
8. Static Pages has no secure shared CRM, live availability or server login. Local PIN is a device convenience. Never publish router admin credentials, private exports or guest records.

Resolved on 1 December: Netlify automatic builds are Stopped; owner removed unintended PR preview; both preview URLs return HTTP 404. Draft PR #1 is synchronized and remote quality run 46617958759 passed at cadfa35. No production content, DNS, GO_LIVE, main, account-security settings or router/POS configuration changed. No release tag or deployment was made.

## Owner confirmation — 1 December 2026

The user confirmed hotelpremierbsl/Hotel-Premier as the intended destination. The hotel Chrome dashboard was signed in as hotelpremierbsl; the developer Chrome dashboard was independently observed signed in as avi22sh. Planned owner/developer reviewer identities are now recorded in release.config.json. All actual ownership, domain, production-reviewer and publishing-policy confirmations remain false, and goLive remains false. Identity fields describe the plan; they do not assert that transfer/settings are complete.

The user confirmed that the previous website developer has NOT yet released the domain and supplied remix-hotel-premier.zip. This is the legacy archive already compared read-only; receiving source files does not establish control of the registrar, DNS or current hosting. No legacy code, PIN or private backup is to be imported. Ask the previous developer to identify the current hosting/domain binding, registrar/DNS ownership and required handover, and preserve existing website/email service until a supervised cutover.

Next owner-only step: transfer existing avi22sh/Hotel-Premier to hotelpremierbsl, rather than creating an unrelated empty repository. Before submitting, record current Pages/hosting settings and keep deployment gates closed; GitHub repository redirects do not redirect the old GitHub Pages site. Review continuity of the existing guest URL before transfer. Follow https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository . No transfer or GitHub/account/DNS settings action was performed by the agent.

The verified 1 December handover archives remain snapshots of 56fe7d8; this subsequent owner-plan update is a separate reviewed-branch change. Do not describe those archives as containing this update.

## Verified repository transfer — 1 December 2026

The owner accepted the transfer. GitHub API independently confirms public repository hotelpremierbsl/Hotel-Premier is owned by hotelpremierbsl. Developer avi22sh retains write access. Draft PR #1 moved to https://github.com/hotelpremierbsl/Hotel-Premier/pull/1 and remains open, draft and unmerged. Main remains c7d4dc66e0935f91cf1ce95b61fe4eb234282508; the prepared branch retains its history. The F: working-copy origin now uses https://github.com/hotelpremierbsl/Hotel-Premier.git . The original C: source was not changed.

The raw local public release descriptor now identifies the new owner/repository but still has goLive=false and preparedOnly=true. release.config.json retains every confirmation false: GitHub ownership has been observed, but the combined owner/2FA acceptance checklist and remaining domain/reviewer/publishing checks have not been completed. Do not infer that domain registration or current website hosting transferred with the Git repository. The previous developer has not confirmed domain handover.

No merge, deployment, DNS, production-reviewer or publishing-policy setting was changed. The narrow scope allowed repository ownership transfer only. Account security/registrar actions and final go-live remain owner-only hard stops. Future repository links use hotelpremierbsl/Hotel-Premier. Earlier archives and commit links remain historical snapshots; use any later post-transfer archive/checksum record for the current connection details.

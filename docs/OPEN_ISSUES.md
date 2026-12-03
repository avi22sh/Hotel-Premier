# Open issues — release remains closed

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

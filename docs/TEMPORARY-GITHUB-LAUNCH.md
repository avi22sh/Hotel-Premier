# Temporary GitHub Pages launch — 3 December 2026

The owner explicitly authorized: “CHANGE SCOPE: Launch the PWA at hotelpremierbsl.github.io/Hotel-Premier/ without waiting for the custom domain. Keep hotelpremier.in and DNS unchanged.” This supersedes the custom-domain prerequisite only for this exact temporary destination. It does not waive production approval, public-content safety, complete-batch validation or final device acceptance.

## Prepared target

- Destination: https://hotelpremierbsl.github.io/Hotel-Premier/
- `hostingTarget: github-pages`, `temporaryLaunchApproved: true` and reviewed-public-export content policy are recorded in release.config.json. Domain confirmation flags remain false; they were not falsely marked complete.
- The temporary artifact omits CNAME. Canonical/share/QR metadata use the temporary URL. Manifest identity/start/scope and 404 recovery use /Hotel-Premier/. Service worker registration resolves relative to the app directory.
- Source CNAME and custom-domain setup are preserved for a later separately authorized cutover. DNS and the existing hotelpremier.in website must not change.
- Admin edits remain local with public export/import and reviewed GitHub updates. The temporary launch does not silently enable token-based direct writes to main.
- Deployment still requires GO_LIVE=true, a successful preflight, main-only deployment and approval through the production environment. Preflight checks the actual GitHub environment, not an unchecked confirmation flag.

## Remaining owner setup before activation

At verification time GitHub had only the historical github-pages environment, no production environment, and no GO_LIVE variable. Developer avi22sh has write access, not owner/admin access. Do not allow a workflow to create an unprotected production environment automatically.

1. Sign in as hotelpremierbsl and open https://github.com/hotelpremierbsl/Hotel-Premier/settings/environments . Create an environment named **production**.
2. Enable **Required reviewers** and add **hotelpremierbsl** and **avi22sh**. Enable **Prevent self-review** and save protection rules. One of the listed reviewers can approve; this is not a two-approval rule. Prefer disabling administrator bypass.
3. Under deployment branches/tags choose **Selected branches and tags** and add only **Branch: main**. No wildcard or tag rule. Save.
4. Confirm privately that owner 2FA, the current device backup and target-device acceptance are complete. Do not send credentials or private exports in chat. The agent must not fabricate those confirmations.
5. After the release candidate's checks pass, merge the reviewed temporary-launch PR while GO_LIVE is still absent/false. The user has authorized the temporary launch; no custom-domain binding is to be added.
6. Only when preflight can verify the required environment and the reviewed release is on main, set repository Actions variable **GO_LIVE=true**, run **Gated production release** from main and approve the production deployment as a reviewer other than the run initiator. No custom-domain DNS step is needed for this temporary launch.
7. Verify HTTPS, home/menu/stay, images, enquiry interactions, share URL, manifest and offline behavior at the exact temporary URL. Record the deployment and any real-device limits. Do not claim the site is live before verification.

GitHub setup reference: https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments . Repository owner access is required to configure environments in a personal-account repository.

## Return to the custom domain later

Switch hostingTarget back to custom-domain only in a reviewed change after the previous developer releases the domain, ownership/TXT/DNS/custom-domain/HTTPS requirements pass and the owner separately approves cutover. The original custom-domain checks remain enforced. Rebuild before deployment; do not reuse the temporary artifact.

## Validation

Local build/check passed with zero errors and the existing 512px icon size warning. All 92 regression suites passed, including tests for project-path manifest/404/service worker registration, no CNAME artifact, exact authorized owner/repository, incomplete-batch refusal, custom-domain checks retained, reviewed-only publication, and production reviewer/main-only validation. Local browser checks at /Hotel-Premier/ passed at 375px and 1280px: home/menu/stay, dish details, no visible broken images or horizontal overflow, and no captured console warnings/errors. These are local checks, not a live deployment or physical-iPhone acceptance claim.

# Open issues — release blocked

1. Owner account, final repository and two reviewer usernames are unconfirmed. release.config.json deliberately has empty identities and false confirmations. No settings changed.
2. Previous developer must disconnect the domain before cutover. DNS, domain verification, Pages settings and HTTPS are human-only steps.
3. Recommended simple approval: one production environment, owner and developer listed as reviewers, prevent self-review, main-only deployments. Either listed person can approve; this does NOT require both. If both must approve, keep the gate closed until a separate sign-off process is agreed. See GitHub’s [environment documentation](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments).
4. Strict pull-request-only main protection conflicts with the requested direct Contents API writes. Recommended default: keep protection and reviewed public-export PRs. Direct one-click publishing stays disabled until the owner explicitly approves a compatible content-publishing policy. No branch bypass was configured.
5. Every production deployment still requires approval. A staff save is not an instant public release. Partial batches retain content/publish-state.json publishing=true; build/preflight refuse them. Resume the same saved batch or recover via reviewed revert.
6. Physical-phone installation, actual owner PIN creation, real owner-token publishing, DNS, production reviewer settings and live-domain cutover remain manual acceptance checks. Local isolated tests do not prove those external steps.
7. Performance is still modest; see measured Lighthouse results. One original 512px PNG icon exceeds 300 KB (warning only); correct dimensions retained.
8. Public static Pages has no secure shared CRM, live room availability or server login. The local PIN is a device convenience, not server authentication. Never publish Wi-Fi administrator credentials, private exports or guest records.

Nothing was merged, deployed or enabled.

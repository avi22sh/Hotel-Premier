# Stop or roll back safely

1. Owner sets repository variable GO_LIVE=false immediately. Reject/cancel any waiting production approval. Closing the gate does not remove an already live site.
2. If urgent, owner Settings → Pages → Unpublish site. Never delete the repository. Confirm the public site is unavailable. No such action was taken in this run.
3. Export device edits privately. Developer creates a recovery branch and uses git revert <bad-commit> (or a reviewed range), then runs build/check/test and opens a PR. Do not reset or force-push main.
4. If a publishing batch failed, restore a complete prior content state including correct images and marker. Do not set publishing=false while partial content remains. Use the saved batch to resume when possible.
5. Owner reviews the recovery, merges, re-runs preflight and approves a release only after the complete checklist is satisfied again.
6. To restore the previous developer’s domain site, agree privately with that developer, remove the custom domain from this repository in Pages settings, and restore the documented previous DNS only with owner approval. Preserve email records. DNS/HTTPS can take hours. Keep the domain verified to the owner; do not leave dangling records.
7. Original photos, source backup and retired tools are in the external migration records. The old legacy zip is private rollback reference, not the current application. Never deploy it as a replacement by mistake.

Contact the hotel’s agreed developer through private records. No passwords, PINs or tokens belong in an issue or public Git commit.

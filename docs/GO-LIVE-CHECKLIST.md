# Release checklist — all unchecked

- [ ] Current private Admin backup exported and safely stored outside Git
- [ ] Hotel owner account/repository confirmed and 2FA enabled
- [ ] Approved PR reviewed and merged with GO_LIVE closed
- [ ] Previous developer released the domain and confirmed
- [ ] Owner verified domain with GitHub’s exact TXT
- [ ] Approved DNS matches four A records and www owner CNAME; email untouched
- [ ] Verified custom domain bound in Pages and DNS check passes
- [ ] HTTPS certificate ready; otherwise stop for explicit exception approval
- [ ] production reviewers configured; either-one limitation understood
- [ ] Owner has chosen branch/content-publishing policy
- [ ] release.config.json identities and confirmations reviewed
- [ ] Local checks/tests pass; no unfinished publishing marker
- [ ] Production preflight passes manually
- [ ] Physical-phone, owner PIN and backup acceptance checks complete
- [ ] User explicitly approves final go-live

Only after all above: owner changes GO_LIVE=true, runs workflow and gives production approval. Nothing here authorizes or performs that action.

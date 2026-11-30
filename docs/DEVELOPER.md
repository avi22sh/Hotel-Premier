# Developer guide

## Windows — exact commands
Open PowerShell in the working copy. Install Node.js 24 LTS with npm from the official installer first.

    Set-Location -LiteralPath 'F:\HOTEL PROJECTS\hotel-premier-work'
    npm ci --ignore-scripts --no-audit --no-fund
    npm run build
    npm run check
    npm test
    npm run serve

Open http://127.0.0.1:8791/. Only generated dist is served; no publishing endpoint. Ctrl+C stops your server. Build only removes a recognized generated dist folder inside this checkout. Original C: source is never an output path.

On this machine npm was bootstrapped in ignored .cache/npm-bootstrap; that temporary helper is not in the handover. Standard Node/npm installation is the supported owner workflow. Dependencies are pinned in package-lock.json; CI uses npm ci.

For a phone on the same trusted Wi-Fi, run node scripts/serve.cjs --host 0.0.0.0 --port 8791 and open the laptop LAN address from the phone. Share only the public preview; do not expose private exports. Stop it afterwards. Plain LAN HTTP can test layout but cannot establish service-worker/PWA installation support: use localhost or the final HTTPS domain for those checks. Do not change router/POS settings.

## Layout and data
Root HTML/manifest/SW/CNAME; assets/js, css, img, icons; content public JSON; docs; scripts; workflows. Eight validated public collections include hidden legacy amenities/attractions. Stable IDs survive editing; new records get new IDs. Menu option IDs and portion prices remain in parent records. Settings keep public business info and multilingual wording. Legacy-only entries are hidden/unapproved and require explicit review; no active PWA value was overwritten.

The site reads public JSON, validates it and falls back to a last-good cache or the bundled validated snapshot. Studio saves public drafts in its own IndexedDB store. Device CRM/PIN/photo originals are not part of publishing. Content API writes use SHA checks and a resumable marker. Settings is written last, followed by the completed marker. Build/preflight refuse publishing=true. The compiled release.json is generated from the gated build, not trusted from a device draft.

CACHE_VERSION comes from release version plus commit SHA in CI; local builds hash all scripts/styles, public JSON and the HTML entry. Query strings and SW shell names change together. HTML/content network-first; static assets cache-first. No POST, no-store credential requests, private endpoints or video caching. The update prompt asks before reloading unsaved work. Browser storage and its PIN are not server security.

## Branches and checks
main is the reviewed release source. Use feature/<name> (or codex/<name> for agent branches) for changes and a PR. Owner Settings → Rules/Branches: protect main, require PR review and Local-quality checks, disallow force push/deletion. Direct staff Contents API commits will be refused by strict PR rules; keep reviewed export publishing until the owner chooses a compatible policy. Do not add a bypass by default.

Checks cover HTML syntax/duplicate IDs, JS syntax/unreachable code, CSS syntax/comments, exact local assets/links, JSON, manifests/icons/SW, secrets, file sizes and tests. Warn on images over 300KB, fail over 5MB per file (also catches the 50MB hard ceiling). Lighthouse fails on a drop exceeding 10 points versus the recorded baseline. Modern Lighthouse has no PWA category: manifest/SW/install behavior is assessed separately.

Historical source tests were remapped for relocated paths and build cache versions. Retired PC/Git-tree publisher and old-deployment tests are archived outside the repo and replaced with Contents/batch/gate tests; no old test result is represented as a new pass. Browser Admin credential creation and physical-phone installation remain human acceptance checks.

Dry run: create a feature branch, change harmless public wording, run build/check/test, open a PR and inspect checks. Do not merge or run the production workflow for the dry run. Deployment workflow only watches main and a manual trigger; GO_LIVE must be true, preflight pass, then production approval. Preflight rechecks latest main and marker after approval. Nothing in this run enabled those settings.

## Optional media component
Include assets/css/premier-media.css and assets/js/premier-media.js on a future feature branch. Example: <premier-media provider="youtube" video-id="PUBLIC_VIDEO_ID" poster="assets/img/poster.jpg" label="Explore Hotel Premier"></premier-media>. Vimeo uses provider="vimeo" with a numeric video ID. It loads near the viewport or on tap; reduced-motion/data-saver require tap. No autoplay with sound. Self-hosted backgrounds: provider="self", mp4 and webm local assets, poster, background attribute; keep short H.264 MP4 + WebM under 5MB each, muted/looping/playsinline, preload none. Controls remain available. Data-saver/reduced-motion prevent automatic playback. SW bypasses video. Component is prepared but not inserted into existing pages.

## What GitHub Pages cannot do
No secure backend login, payments, shared guest database or live inventory. WhatsApp/call enquiries are free and simple but manual. Hosted form/free database services add accounts, quotas and privacy obligations; payment gateways charge transaction fees and need a backend; authorized OTA or PMS feeds need provider permission and may cost money. None installed. Never treat a local PIN as secure server authentication.

Optional editor: [Pages CMS](https://pagescms.org/) currently offers a free Git-based hosted editor and open-source software (verified 30 November 2026). Pros: editing/media/history without a database. Cons: additional account/repo access, its own configuration, and saves would need our schema, batch and approval design checked. Not added; its web page setup prompt was treated as data.

CHANGELOG.md records this unreleased work. After an approved release only: git tag -a v1.0.0 -m "Approved domain release" then push that tag. Later versions v1.1.0 etc. No tag was created or pushed here. See ROLLBACK.md.

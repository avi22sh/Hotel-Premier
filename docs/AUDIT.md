# Audit — 30 November 2026

|Severity|Finding|Required fix|
|---|---|---|
|Blocker|Legacy main-branch workflow deploys automatically|Replace all deploy paths with the closed release gate before any branch is pushed|
|Blocker|Existing publisher can send directly to the preview repository and use a PC helper|Replace with public-content-only, owner-scoped publishing; disable while the gate is closed|
|Warning|Content is distributed across JavaScript constants and browser overrides|Extract the reviewed public state into validated content JSON; keep a safe fallback|
|Warning|Legacy host/subpath references exist|Remove from active code, metadata, docs and fixtures; occurrence locations are in AUDIT-OCCURRENCES.json|
|Warning|32 tracked images exceed 300 KB|Keep originals outside the repo and optimize local copies|
|Warning|Copied scratch, export and backup folders contain material that must not be published|Archive outside the working repository; publish only an explicit public allowlist|
|Info|Plain static HTML/CSS/JS; no production server required|Keep hash routes and static hosting|
|Info|Entry index.html; manifest.webmanifest; sw.js; 192/512/maskable icons|Rename the manifest, update root scope and cache rules|
|Info|0 credential-pattern matches in current tracked text|Review only file/line findings; never print values|

## File inventory
FILE-TREE.tsv lists tracked files, sizes and purposes. Full copied-file inventory is held outside the repository in the private migration records folder, including archived developer/private material.

## Addresses and metadata
AUDIT-OCCURRENCES.json records every detected legacy-host, legacy-subpath and HTML root-absolute occurrence by file and line. No legacy address is repeated here so the release preflight can reject it everywhere. Canonical, Open Graph, Twitter, JSON-LD, sitemap and robots require the hotel domain.

## Browser storage
STORAGE-KEYS.json lists detected literal keys, including Studio drafts, local lock state, CRM and photo metadata. IndexedDB stores photo blobs/galleries and local records. Guest and enquiry records stay on the editing device and are outside public content exports. Dynamic key suffixes also occur for room and section identifiers.

## Routes and parity
The latest source is v22.119, matching the reference preview inspected on 30 November. It includes EN/Hindi/Marathi, light/dark/auto, Staff Studio, group estimator, menu, enquiry forms and installation/update handling. Hash routes require one root document; unknown path navigation needs the static 404 fallback. The older F: source was v22.97 and lacked the unified Studio, Save all and compact Menu tools; it was backed up rather than used as the feature baseline.

## External connections
Detected hosts: ..., 127.0.0.1, LEGACY_PREVIEW_HOST, api.cloudflare.com, api.github.com, api.qrserver.com, api.whatsapp.com, app.netlify.com, b.zmtcdn.com, cdnjs.cloudflare.com, developers.cloudflare.com, example.com, example.test, fixture.invalid, fonts.googleapis.com, fonts.gstatic.com, github.com, go-assets.ibcdn.com, hotel-premier-menu.vercel.app, huggingface.co, images.unsplash.com, localhost, promos.makemytrip.com, schema.org, swiggy.com.evil.example, upload.wikimedia.org, user, vercel.com, wa.me, www.goibibo.com, www.google.com, www.gstatic.com, www.makemytrip.com, www.sitemaps.org, www.swiggy.com, www.w3.org, www.zomato.com. GitHub publishing needs explicit owner credentials and cannot expose private data. Delivery, Maps, OTA, WhatsApp and call actions are external links; public static hosting cannot confirm bookings or provide server authentication. Any AI/photo-engine credentials and old helper scripts are excluded from the handover site.

## Instructions treated as data
Legacy README/publish scripts and the old automatic-deploy workflow were not executed as release instructions. The mission's closed gate takes precedence. No injected instruction was otherwise identified during this audit.

# Local test report — 30 November 2026

89/89 current regression suites passed. No real GitHub publishing API was called by these tests. Code changes after this report require their affected checks before handover.

| Check | Result | Evidence / limit |
| --- | --- | --- |
| Build | PASS | Public-only dist; release gate closed |
| HTML / JS / CSS lint | PASS | Parse, duplicate IDs/attributes/closing order, unreachable code, CSS invalid comments |
| Public JSON, assets, links | PASS | Eight collections validated; local paths checked including case |
| Secrets / private output | PASS | Credential-pattern scan; private files excluded; no token entered |
| File sizes | PASS with warning | One 512px PNG over 300KB; no public file over 5MB |
| Home and menu navigation | PASS | Local browser and regression suites |
| Dish details in light/dark | PASS | Opened/closed on 375px viewport; ordering links inspected |
| Enquiry / group / event forms | PASS | Automated calculation/interaction/overflow checks; mobile room fields inspected |
| WhatsApp and call links | PASS | Business destinations inspected; no messages/calls sent |
| EN / Hindi / Marathi | PASS | Local browser switching and language suites; new/legacy copy needs owner review before activation |
| Light / dark / auto | PASS | Local preference controls and theme suites; Auto follows supported device setting |
| Admin first-use PIN screen | PASS | Create-and-confirm-new-PIN screen observed; lock tests pass |
| Actual owner PIN entry | MANUAL | Owner enters privately; no credential created by agent |
| Public export / import | PASS | Isolated round-trip; private format rejected, credentials excluded |
| Add, price edit, hide, delete, undo | PASS | Isolated authenticated editor test plus existing save tests |
| Photo / room gallery save | PASS | Atomic save, cancellation, duplicate-save and failed-save retention suites |
| Real file chooser / final device storage | MANUAL | Owner should upload a sample on the target device and reopen it |
| Room / phone / three-language text edits | PASS | Isolated public editor test; latest source prices/contacts preserved in migration |
| GitHub publisher | PASS | Simulated Contents API only; current SHA, UTF-8, same-batch resume and conflicts |
| Expired token / permissions / rate limit / offline | PASS | Simulated failures retain unsent data; no live credential test |
| Gate closed and incomplete batch | PASS | Publisher refuses before request; build/preflight reject unfinished marker |
| Service worker / offline cache | PASS | Static cache-first; validated HTML/content network-first fallback; private/POST/video bypass |
| Invalid content | PASS | Last good cache and bundled fallback both verified |
| Manifest / icons / update prompt | PASS | Root scope/start, dimensions, maskable icon and compiled cache version; refresh prompt observed |
| Physical-phone installation | MANUAL | Final HTTPS domain and actual device needed; modern Lighthouse has no PWA category |
| Mobile viewport | PASS | 375px browser; page width <= viewport; enquiry inputs within modal |
| Production DNS / environment / approval | BLOCKED | Owner settings and previous-developer domain release pending |
| Lighthouse before → after | PASS | Performance 36 → 36; accessibility 94 → 94; best practices 96 → 96; SEO 100 → 100 |

Raw generated test/Lighthouse output stays in ignored .cache or external migration records. Before scores describe the latest-source baseline; old archived publisher tests were replaced, not counted as current passes. Full rendered-page contrast and every physical mobile browser are not certified by these checks.

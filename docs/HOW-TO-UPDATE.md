# Update the website

## Save on this device
1. Open admin.html on your trusted device. On first use, create and confirm your own PIN; never send it in chat. This local PIN does not encrypt CRM records.
2. Open Website content. Choose Hotel details, Rooms, Menu sections, Menu items, Offers, Gallery, Public reviews, Amenities or Local attractions. Search and select a record.
3. Edit the name and description in English, Hindi and Marathi. Edit price, room rates, visibility and display order in the same form. Blank prices mean Price on request. Use a lower display-order number to move a record earlier.
4. Options and serving sizes are inside the item form. Replace/add/remove room photos there too. Photos are fitted within 1600px width and compressed near 250 KB; oversized results are refused. No AI engine changes your dish.
5. Press Save this record. The local preview updates. Save all also preserves pending editor fields. Wait for the success message; if storage fails, keep the draft open and export a backup.
6. Add creates a fresh record; Duplicate creates a new ID; hide switches off Show on website. Delete asks for confirmation; History can restore the previous saved record. A section containing dishes cannot be deleted until those dishes are moved/removed.
7. Page Content remains available for existing page/banner wording. Update translated wording before showing any legacy-only record. Review legacy prices and details explicitly.

## Back up and move devices
Open Backup & Publish → Export public-content backup. This includes public JSON and newly uploaded images; published asset references remain in the project. Import this explicit public export on another trusted editor device. It does not contain the PIN, token or guest/CRM records. Use the separate local/private Admin backup for CRM; keep that private outside Git. Device storage can be cleared by the browser or operating system.

## Publish, only after owner release
The button stays disabled while the release gate is closed. After cutover and confirmation of a compatible branch policy, the owner creates a fine-grained token: GitHub Settings → Developer settings → Personal access tokens → Fine-grained → Generate new token. Select the hotel resource owner, ONLY this repository, Contents Read and write, and an expiry. No account-wide classic token, Actions or administration permission. Paste it personally into Owner publishing connection; it stays only in that device’s browser storage. Remove token from this device deletes that saved connection. If a phone is lost, revoke the token in GitHub immediately, then create a replacement. Never include tokens in exports, screenshots or messages.

Before Publish, read What changed and download the offered public backup. Publishing uses current file fingerprints to prevent silent overwrites. A batch marker blocks incomplete batches. After GitHub accepts all files, release checks and production approval still run; expect about 1–10 minutes after approval, not instant publication. Verify from a fresh guest browser, compare names/prices/photos and check the last published date. Do not confuse Saved on this device with a public release.

## If Publish fails
Offline: keep edits and retry when connected. Expired connection: owner replaces token. Permission denied: check the repository scope, expiry and branch rules; do not weaken protection automatically. Conflict: export your draft, reload current public content and merge the intended fields. Partial batch: retry from the same device so the same batch resumes. If that device is lost, the developer reviews all batch commits and restores a complete version before clearing the marker. Never simply clear the marker on a partial update. File too large: use a smaller photo. No data is discarded on failure.

## Reviewed publishing without the button — recommended for now
1. Export public content and give only that public export to the developer. Keep private Admin backups separate.
2. In a feature branch, run node scripts/import-public-content.cjs "C:/path/to/Hotel-Premier-Public-Content.json". It accepts only the public format, validates records and photo fingerprints, and writes public content/photos.
3. Review git diff; run build, check and test; commit and open a PR. On the GitHub website you can instead upload the validated content JSON files and new assets/img/uploads images to a review branch. Uploading the export JSON alone does not update the site.
4. Review/merge only when approved. With GO_LIVE closed, merging this migration publishes nothing; later releases still need production approval.

History / Undo can restore a saved local record. View published history can restore a validated complete commit snapshot on this device for review; it does not publish a rollback automatically. Export first.

Theme colours are optional: enable Use custom palette colours only when you intend to change the existing design. Configure light and dark separately; turn it off to restore the original palette.

Serving sizes are editable inside each grouped option as well as the main item. Set one default serving; its price becomes that option’s displayed starting price. Add/remove servings and enter all three language labels in the same form.

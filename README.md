# Spendlight

Amazon Ads Audit by AsteroidX. Upload a seller's Search Term Report (Sponsored Products, Brands, Display) and get a wasted-spend analysis, ACOS vs healthy range, a before/after view, a live demo for Zoom, a step-by-step fix guide, and a branded report to send to the seller.

## Workspace (personal SaaS layer)

Open the tool inside Claude, switch to the Private view and use the Workspace button.

- **Saved audits and clients.** Save any audit to a client. Reopen the report, download it, or delete it later.
- **Progress over time.** A second audit for the same client adds a "Progress since the last audit" section to the report, and the client page shows wasted share, ACOS and health score from the first audit to the latest.
- **Seller report link.** Publish a copy of a saved report as a link (`#report-<token>`) and unpublish it any time. Viewers must be able to open the artifact and be signed in to Claude.
- **Pipeline.** Clients move through Audited, Call booked, Proposal sent, Won and Lost, with open and won fee value and win rate.

Data lives in the artifact database under `data/users/<id>/ws/` (clients, audits, reports), private to the signed-in user. Shared report copies live under `published/<token>`. The data model is plain documents so it can move to a standalone app later.

## Files

- `index.html` is the whole tool (single file).
- `Spendlight.html` is an identical copy.

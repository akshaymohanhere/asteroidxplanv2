# SellerLens

Private tool. Open https://akshaymohanhere.github.io/asteroidxplanv2/ and enter the password.

SellerLens checks an Amazon seller from two sides, from one simple Home page:

- **Listing:** paste an Amazon link or ASIN (US, UK, Canada) to see the health score, what's missing and how to fix it.
- **Ads (STR):** upload a seller's Search Term Report to see wasted ad spend, the live audit to screen-share, and the private sales view.
- **Seller report:** the listing report (1 product), the full audit (up to 3 products with ranks, fixes and sales upside, plus the ads audit, total sales and TACoS, and your booking link) and the Ads (STR) report, ready to send as PDF.
- **Business Report:** upload it in Ads (STR) to see total sales, TACoS, the share of sales from ads, conversion and Buy Box.
- **Growth report:** organic growth from the listing and ads growth from the STR, in one plan.

Extra tools (keywords from Amazon's search suggestions, competitor comparison by link, listing blueprint and rank tracker) are under **More tools** in the menu.

The page is encrypted (AES-256-GCM, key derived from the password with PBKDF2-SHA256) and opens in your browser. Your products, drafts, settings and the last Search Term Report you uploaded stay in your own browser.

- `index.html` is the whole locked tool.

## Change the password

In the tool, open **Settings → Change your password**. It downloads a new locked `index.html`. Upload it to this repository (**Add file → Upload files**) and commit. Every browser then asks for the new password.

The old ListGlow link, akshaymohanhere.github.io/listglow/, forwards here, so saved Clipper bookmarks keep working.

Not affiliated with or endorsed by Amazon.

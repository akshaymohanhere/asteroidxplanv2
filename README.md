# SellerLens

Private tool. Open https://akshaymohanhere.github.io/asteroidxplanv2/ and enter the password.

SellerLens checks an Amazon seller from two sides, from one simple Home page:

- **Listing:** paste an Amazon link or ASIN (US, UK, Canada) to see the health score, what's missing, how to fix it, and the seller report.
- **Ads (STR):** upload a seller's Search Term Report to see wasted ad spend, the live audit to screen-share, the AsteroidX audit report to send, and the private sales view.

Extra tools (keywords, competitors, reviews, images, A+, rank tracker and more) are under **More tools** in the menu.

The page is encrypted (AES-256-GCM, key derived from the password with PBKDF2-SHA256) and opens in your browser. Nothing is sent anywhere. Your products, drafts and settings stay in your own browser.

- `index.html` is the whole locked tool.
- `SETUP.md` explains the free SellerLens Clipper and the optional paid data setup.
- `worker/worker.js` is the optional Cloudflare Worker for paid data.

## Change the password

In the tool, open **Settings → Change your password**. It downloads a new locked `index.html`. Upload it to this repository (**Add file → Upload files**) and commit. Every browser then asks for the new password.

The old ListGlow link, akshaymohanhere.github.io/listglow/, forwards here, so saved Clipper bookmarks keep working.

Not affiliated with or endorsed by Amazon.

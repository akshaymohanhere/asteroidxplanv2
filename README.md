# SellerLens

Private tool. Open https://akshaymohanhere.github.io/asteroidxplanv2/ and enter the password.

SellerLens checks an Amazon seller from two sides, from one simple Home page:

- **Listing:** paste an Amazon link or ASIN (US, UK, Canada) to see the health score, what's missing and how to fix it.
- **Ads (STR):** upload a seller's Search Term Report to see wasted ad spend, the live audit to screen-share, and the private sales view.
- **Seller report:** the listing report (1 product), the full audit (up to 3 products with ranks, fixes and sales upside, plus the ads audit, total sales and TACoS, and your booking link) and the Ads (STR) report, ready to send as PDF.
- **Business Reports:** upload them in Ads (STR). *Detail Page Sales and Traffic by Child Item* gives total sales, TACoS, the share of sales from ads, conversion and Buy Box per product. *Sales and Traffic by Date* (last 12 months) gives sales month by month, with the trend, and TACoS per month when the STR has dates.
- **Growth report:** organic growth from the listing and ads growth from the STR, in one plan.

Extra tools (keywords from Amazon's search suggestions, competitor comparison by link, listing blueprint and rank tracker) are under **More tools** in the menu.

The page is encrypted (AES-256-GCM, key derived from the password with PBKDF2-SHA256) and opens in your browser. Your products, drafts, settings and the last Search Term Report you uploaded stay in your own browser.

- `index.html` is the whole locked tool. The Ads (STR) report and the Full audit open with a "Search Term Report analysis": total sales, total spend, wasted ad spend (red), ACOS, what was really spent to get the sales, and a numbered list of findings with the critical ones in red.
- `calls/` is the [Discovery call planner](https://akshaymohanhere.github.io/asteroidxplanv2/calls/): upload a call recording to get the key points, pain points and a discovery call plan. It is not behind the password and holds no call data.

## Change the password

In the tool, open **Settings → Change your password**. It downloads a new locked `index.html`. Upload it to this repository (**Add file → Upload files**) and commit. Every browser then asks for the new password.

The old ListGlow link, akshaymohanhere.github.io/listglow/, forwards here, so saved Clipper bookmarks keep working.

Not affiliated with or endorsed by Amazon.

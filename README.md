# SellerLens

Private tool. Open https://akshaymohanhere.github.io/asteroidxplanv2/ and enter the password.

SellerLens is a Search Term Report (STR) audit tool. The menu has three pages:

- **Ads (STR):** upload a seller's Search Term Report to see wasted ad spend, what to fix first, and the live audit to screen-share. You can also upload Business Reports here for total sales, TACoS and sales month by month.
- **STR report:** the AsteroidX advertising audit to send to the seller (download or save as PDF). It opens with the "Search Term Report analysis": total sales, total spend, wasted ad spend and its % (red), ACOS, what was really spent to get the sales, and a numbered list of findings with the critical ones in red. The Wasted ad spend section shows the share of spend wasted, the worst search terms and a step-by-step "How to fix it" table. The report has no "expected results after the fixes" section.
- **Settings:** lock the tool, delete saved data, change the password.

The listing audit, full audit, growth report and the extra tools (keywords, competitors, listing blueprint, rank tracker) were removed in December 2026. Old links to those pages open Ads (STR).

The page is encrypted (AES-256-GCM, key derived from the password with PBKDF2-SHA256) and opens in your browser. Your settings and the last Search Term Report you uploaded stay in your own browser.

- `index.html` is the whole locked tool.
- `calls/` is the [Discovery call planner](https://akshaymohanhere.github.io/asteroidxplanv2/calls/): upload a call recording to get the key points, pain points and a discovery call plan. It is not behind the password and holds no call data.

## Change the password

In the tool, open **Settings → Change your password**. It downloads a new locked `index.html`. Upload it to this repository (**Add file → Upload files**) and commit. Every browser then asks for the new password.

The old ListGlow link, akshaymohanhere.github.io/listglow/, forwards here and opens Ads (STR).

Not affiliated with or endorsed by Amazon.

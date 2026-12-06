# Preferred Customs: site guide

## What's in this folder
| File | What it does |
|---|---|
| `index.html` | The page content (text, sections) |
| `css/styles.css` | Look and layout |
| `js/config.js` | **Links and settings** (eBay, Etsy, PayPal, form service). Edit this most often |
| `js/main.js` | Gallery carousel, menu, request form behavior |
| `data/vehicles.json` | **The gallery.** One entry per vehicle, with any number of photos |
| `CNAME` | Tells GitHub Pages the custom domain. Do not delete |
| `robots.txt`, `sitemap.xml` | Search engine files |

## Common updates
**Change a link (eBay, Etsy, PayPal, email):** edit `js/config.js`. Leave `etsyUrl` empty (`""`) and every Etsy link stays hidden.

**Turn on the request form:** create a free form at formspree.io, set it to deliver to support@preferredcustomsohio.com, copy its URL (looks like `https://formspree.io/f/xxxxxxxx`) into `formEndpoint` in `js/config.js`. Until then the form opens the visitor's email app with their request filled in. In Formspree, also switch on its spam filtering/reCAPTCHA. The form already includes a hidden honeypot field. Note: Formspree's free plan does not take file uploads, so customers email reference photos.

**Add a vehicle to the gallery:**
1. Put the photos in a new folder under `vehicles/`, e.g. `vehicles/columbus-fire-medic-12/` (the existing 43 vehicles already live there as web-sized copies, with small copies in each `thumbs/` folder). Use lowercase names without spaces (`front.jpg`, `rear.jpg`, `driver.jpg`, `passenger.jpg`, `front-34.jpg`, `rear-34.jpg`, `roof.jpg`, `detail-1.jpg`). Resize to about 1600 px wide first, since camera originals are slow to load.
2. Copy a block in `data/vehicles.json` and edit it:
```json
{
  "id": "columbus-fire-medic-12",
  "title": "Columbus Fire: Medic 12",
  "agency": "Columbus, OH Regular Patrol",
  "category": "law",
  "photos": [
    { "src": "vehicles/columbus-fire-medic-12/front.jpg",     "label": "Front" },
    { "src": "vehicles/columbus-fire-medic-12/driver.jpg",    "label": "Driver side" },
    { "src": "vehicles/columbus-fire-medic-12/passenger.jpg", "label": "Passenger side" },
    { "src": "vehicles/columbus-fire-medic-12/rear.jpg",      "label": "Rear" }
  ],
  "description": "Optional one-line description.",
  "ebay": ""
}
```
Photo order is carousel order; the first photo is the card cover. A vehicle with one photo automatically hides the arrows and thumbnails. Add `"thumb": "path/small.jpg"` to any photo to use a small image for the thumbnail strip. Put an eBay listing URL in `"ebay"` to show a "View on eBay" button. `agency` is the line shown under the vehicle's name (leave it `""` to hide it). `category` is one of `law`, `fire`, `ems` or `special` (Special / Limited Editions). Empty categories show a friendly "photos are being added" message. Watch the commas, because one missing comma breaks the whole gallery (jsonlint.com can check it).

**Original photos:** the full-size camera originals in the repo root, `Miami_Dade_Pics/` and `Diamond_Series/` are no longer used by the site. Keep them as backups elsewhere and delete them from the repo when convenient to make it lighter.

## Publishing (GitHub Pages) and the domain
Verified against GitHub's current docs (docs.github.com, "Managing a custom domain for your GitHub Pages site").

1. **Repo → Settings → Pages**: Source = *Deploy from a branch*, branch `main`, folder `/ (root)`. Save.
2. **Add the custom domain first**: in the same Pages screen type `preferredcustomsohio.com` and Save (GitHub recommends doing this before DNS to prevent takeover). Consider also verifying the domain (Settings → Pages → Add a domain under your account) for extra protection.
3. **DNS** (where you edit it is explained below). Remove any default/placeholder records for `@` and `www` first.

| Type | Host / Name | Value |
|---|---|---|
| A | `@` | 185.199.108.153 |
| A | `@` | 185.199.109.153 |
| A | `@` | 185.199.110.153 |
| A | `@` | 185.199.111.153 |
| AAAA (optional) | `@` | 2606:50c0:8000::153 |
| AAAA (optional) | `@` | 2606:50c0:8001::153 |
| AAAA (optional) | `@` | 2606:50c0:8002::153 |
| AAAA (optional) | `@` | 2606:50c0:8003::153 |
| CNAME | `www` | `<your-github-username-or-org>.github.io` (no repo name) |

The `<github-username>` is the account that owns the repo (the repo URL you gave me points to `chamomilexstudio`, so the value would be `chamomilexstudio.github.io`. Confirm that's the owner account). Don't use wildcard (`*`) records.

4. **HTTPS**: after DNS propagates (up to 24 hours), tick **Enforce HTTPS** in Settings → Pages. It can take a while to appear.
5. **Email safety**: do not touch existing `MX`, `TXT` (SPF, DKIM `google._domainkey`, verification), or `CNAME` records used by Google Workspace. You are only adding the `@` A/AAAA records and the `www` CNAME. If an old `A`/`CNAME` for `@` or `www` points to a Google Domains/Squarespace parking site, replace just those.

### Where is the domain managed?
Google Domains was shut down and its registrations were moved to **Squarespace Domains**. Squarespace states you can keep a domain there without using their website builder, and that it supports all DNS record types. So most likely you log in at domains.squarespace.com with the Google account that owned the domain, and edit DNS there (Domains → your domain → DNS Settings). You do **not** need to buy the domain again. You can confirm the registrar and current nameservers by looking up the domain at lookup.icann.org. Google Workspace email keeps working as long as the MX records stay.

## Payments (PayPal)
- The site never handles card data or PayPal secrets. The PayPal.Me link only appears in the "approved quotes" box.
- A PayPal.Me link lets the payer type any amount, so for custom orders it's safer to email a **PayPal invoice** (PayPal → Invoicing) or a payment request for the exact quote amount, and quote the invoice number back to the customer. PayPal.Me works as a fallback.
- Custom orders are paid in full, after the customer approves the written quote. The PayPal.Me link sits in the "Quotes & payment" card.
- PayPal checkout buttons (client-side "Smart Buttons") are only needed if you later sell fixed-price items directly on the site. That needs a PayPal Business account and a client ID (public) from developer.paypal.com. Never put a *secret* key in the site files.

## eBay
Every model is made to order, so the site no longer promotes ready-to-ship items. eBay appears only as a quiet "Also find us on eBay" link (announcement bar, hero note, order section, contact and footer). Change or remove it in `js/config.js` and `index.html`.

## Still needed from the owner
- Etsy shop URL (or leave blank to hide it)
- Formspree URL for the request form
- Final wording for: Special/Limited Edition, Payment/Insurance, Shipping, cancellation/refund policy (search `CONFIRM WITH OWNER` in `index.html`)
- Which photos are the same vehicle (to merge into multi-angle carousels), and new multi-angle photos

## Updated 12/1 (owner's change list)
- Gallery is split into Law Enforcement, Fire, EMS and Special / Limited Editions. Fire, EMS and Special are empty until photos are added.
- Ordering flow: request, photos, quote (cost and delivery time from pending builds), approve and pay in full, build, UPS shipping. Deposit and ready-to-ship wording was removed.
- New sections: Photo Guide, Agencies (group orders), Payment, Shipping & Policies (cancellations 24 h, UPS shipping, damaged orders 24 h).
- Request form: scale field removed (1/24 only for now); phone and "ordering as" (individual or agency group order) added.
- Search `index.html` for `TBD` (damaged-order email, currently support@) and `HIDDEN` (the availability table, hidden until the new vehicle and color list is ready).

## Updated 12/2 (refinement pass)
- Payment is invoice-first. To show the PayPal.Me button, set `showPayPalMe: true` in js/config.js (needs Eugene's OK).
- Agency names: fill `agency` in data/vehicles.json only after Eugene verifies them.
- privacy.html holds the data-handling notice; Eugene should approve its wording.
- Full requirements/pending list: docs/REQUIREMENTS-CHECKLIST.md

## Agency group requests and availability

The separate agency form uses the existing request endpoint. One coordinator can enter up to 100 distinct vehicle configurations, with a quantity for identical replicas. Reference photos are emailed separately, labeled by line or unit ID. No payment is collected. Staff-only requests are subject to a separate agreement and quoted fee.

For a new agency gallery entry, set `publicAvailableAfter` to the ISO date (YYYY-MM-DD) on which its public availability begins, calculated as 30 days after completion and delivery. For staff-only exclusivity, set `staffOnly: true`. The gallery remains visible but suppresses its public request and eBay buttons during the restriction. These controls are presentation only: the owner must also withhold external marketplace listings and reject public orders until the courtesy period ends or exclusivity is lifted in writing. Do not add restricted listings to eBay in advance.

# Preferred Customs Ohio: requirements checklist

Last updated: 2026-12-02. Source of truth: Eugene Grant's original outline and his 12/1/2026 revision list.
Section A-B are things Claude/tech can do. Section C items need **Eugene's approval or information** before they change.

## A. Implemented (from Eugene's outline and 12/1 list)
- [x] Slogan "Built to serve those who serve", emblem, palette, scrolling marquee (static + hidden duplicate when reduced-motion is on)
- [x] 1/24 scale only; scale option removed from the request form
- [x] Six-step production/QC process; collector-model note highlighted in red
- [x] Gallery split into Law Enforcement / Fire / EMS / Special-Limited Editions; empty categories kept with a "being added" message
- [x] Multi-angle viewer (arrows, thumbnails, swipe, keyboard, Photo N of M)
- [x] Gallery note: models are examples of craftsmanship, not necessarily available inventory
- [x] "Ready to ship" wording removed; eBay link kept as a plain link
- [x] Quote comes after photos/info; full payment before production; cancellation within 24 hours; UPS-only shipping rules; damaged-order report within 24 hours with photos
- [x] Individual and agency/department ordering paths
- [x] Reference photo guide (Eugene-sourced tips only)
- [x] Payment section is invoice-first (itemized PayPal invoice for approved quotes); PayPal.Me button built but hidden (`showPayPalMe:false` in js/config.js)
- [x] Request form wired to Formspree; honeypot; no-JS and mailto fallbacks
- [x] Privacy page (privacy.html) and a note by the form

## B. Technical status (verified 2026-12-02, local headless Chromium)
49 automated checks passed: no horizontal scroll at 320/390/768/1280/1920 px; no JS errors; one h1, no skipped heading levels, alt text, labelled form fields, landmarks, skip link; keyboard viewer open/arrow/Escape; reduced-motion marquee; form success, server-error, honeypot and mailto-fallback paths (Formspree mocked); privacy page loads. Initial load about 0.9 MB mobile / 1.1 MB desktop; gallery images lazy-loaded with thumbnails. Text contrast 5.8:1 or better (body 8.4:1+); white on red buttons 5.1:1.
Fixed in this pass: 320 px overflow caused by grid minimums.

**Not verified:**
- Live site and domain (sandbox cannot reach it); HTTPS/DNS status
- Email delivery to eugene@ (needs authorized real test, see C)
- Screen-reader testing, real-device testing, Lighthouse
- Social preview rendering

**Open technical issues:**
- CNAME file was deleted from the repo; re-add apex `preferredcustomsohio.com` in Settings > Pages
- Old Squarespace Defaults DNS records must be deleted
- Original full-size photos in the repo root are public but unused (large; consider removing from the repo)
- Formspree free-tier limits and spam settings need checking in the dashboard
- Email signature logo only loads once the domain is live

## C. Needs Eugene (do not change without approval)
Business policy / content:
- [ ] Updated vehicle and color availability list (table is built, hidden)
- [ ] Photos for Fire, EMS, Special/Limited categories; which models count as Special/Limited
- [ ] Verified agency names for gallery captions (all blank now; fill `agency` in data/vehicles.json)
- [ ] Approved photo-instruction wording and example image
- [ ] Damaged-order email address and photo destination (currently support@, marked TBD)
- [ ] Refund/return policy, production lead times, response time, deposit policy (none stated; none invented)
- [ ] Meaning of the shipping-fee wording for non-UPS carriers
- [ ] Whether to show the PayPal.Me button, or invoices only
- [ ] Role of eBay on the site; optional Etsy URL
- [ ] "Independent builder, not affiliated with agencies" disclaimer
- [ ] Privacy page wording and data-retention practice
- [ ] Phone numbers and Ilya's title for signatures
- [ ] Authorization for one real test submission (emails Eugene; Formspree needs first-submission confirmation)

## D. Hosting
- GitHub Pages terms say it is not intended as free hosting for an online business; an inquiry site with off-site payments is a gray area.
- Cloudflare Pages free plan: 500 builds/month, 20,000 files, 25 MiB per file; its limits page does not address commercial use, so confirm the terms before relying on it.
- The site is static, so moving later is easy. Decision belongs to Eugene/Roman.

## E. Future opportunities (optional, not started)
Per-model pages for SEO; availability table once data exists; customer-photo upload via a form service; agency testimonials with permission; Etsy listing link; trimming repo images.

## Owner's December 5 follow-up
- [x] Special / Limited Edition display case included; styles vary.
- [x] 30-day courtesy period after completion and delivery; public gallery display remains permitted.
- [x] Staff-only exclusivity option, separate agreement and fee quoted during ordering.
- [x] Written authorization from Chief or Assistant Chief before alteration or reuse of agency graphics on other projects.
- [x] Dedicated agency request form with shared contact and multiple vehicle configurations.
- [x] Original centered emblem and scrolling marquee restored; reduced-motion behavior preserved.
- [x] Group quantity, multiple configurations, removal, and mocked success/error paths tested; no real customer request sent.
- [ ] Verify updated public domain, responsive browser behavior, and authorized real submission receipt before release.

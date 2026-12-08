# Broker Website PRO (Rs 15-20k tier)

Premium real-estate broker website. Plain HTML, CSS and JavaScript. No build step, no installs, no libraries. The demo brand is the fictional "Marwar Estates" (Jodhpur). `SPEC.md` explains why each section sits where it does.

## 1. New client in 30 minutes

1. Copy this whole folder and rename it (for example `sharma-properties`). Never edit the demo folder itself.
2. Open `config.js`. Every field has a plain-English comment. Edit:
   - Brand: `brandName`, `logoInitials`, `tagline`, `city`, `state`
   - Contact: `phone`, `whatsapp` (country code + number, digits only, like `919876543210`), `email`, `address`, `mapsQuery`, `reraNumber` (`""` hides it)
   - `colors.primary` and `colors.accent` (no CSS editing)
   - `hero` (headline, eyebrow, photo). The "Homes from Rs X*" price is worked out from the cheapest buy listing.
   - `stats`, `rating`, `banks`, `buyBudgets` / `rentBudgets`, `localities`
   - `properties` (or use a Google Sheet, section 3), `location.points` (real drive times), `faqs`, `testimonials`
   - `urgency`: leave `""` unless it is true (for example "Only 4 units left at this price"). It only shows when filled.
   - `brochureUrl` (PDF), `videoId` (YouTube id, `""` hides the video), `demo: false`
   - Text that shows on the page can be `"plain text"` (used for English and Hindi) or `{ en: "...", hi: "..." }`.
3. Photos: put the client's photos in `assets/img/` (about 900px wide JPEG, under 200 KB; hero about 1600px) and floor plans in `assets/plans/` (SVG, PNG or JPG). Point the `gallery` and `plan` fields to them. Replace the demo `assets/brochure-demo.pdf` with the client's price list.
4. Open `index.html` and edit `<title>`, `meta name="description"` and the `og:` tags at the top (the `theme-color` follows your primary colour). Change "28 Lakh" in the description to the real starting price.
5. Replace the demo testimonials, distances and bank list with real ones. Do not publish demo content on a live site.
6. Open `index.html` by double-click and check it at phone width too.

## 2. Google Sheet + Apps Script (leads, visits, score, emails)

1. Create a Google Sheet (for example "Website Leads").
2. **Extensions > Apps Script**. Delete the sample code, paste `apps-script/Code.gs`, save.
3. Optional settings at the top: `NOTIFY_EMAIL` (instant email), `DIGEST_EMAIL` (daily summary), `OWNER_EMAIL` (blank = the account that owns the script).
4. **Deploy > New deployment > Web app**. Execute as **Me**, access **Anyone**. Deploy, approve the permissions (Google shows an "unverified app" warning for your own script: Advanced > continue), copy the **Web app URL**.
5. Paste it into `leadEndpoint` in `config.js`.
6. In the Apps Script editor choose the function `setupTriggers` and press **Run** once. This installs the daily 9am summary. Running it again never creates duplicates.
7. Test: submit a form on the site. A `Leads` tab appears (visit bookings go to a `Visits` tab) with a header row, and an email arrives with a `wa.me` link to the lead.

What you get in the sheet: Timestamp, Form, Name, Phone, Interest, BHK, Budget, Locality, Property, Message, Visit date, Slot, Pickup, UTM source/medium/campaign, Referrer, Language, Page, **Score**, **Status** (starts as "New"; the broker changes it).

**Lead score rule** (the function `leadScore_` in `Code.gs`, same rule in `js/util.js`):
- **Hot**: a booked visit, an unlocked floor plan, or a buy budget of Rs 75 Lakh or more
- **Warm**: quiz, price list (hero button or exit popup) or loan check
- **Cold**: anything else

If you change `Code.gs` later: **Deploy > Manage deployments > Edit > New version** keeps the same URL.
If `leadEndpoint` is empty nothing is saved, but visitors still get the success screen and the WhatsApp button.

Ad tracking: send traffic to `yoursite.com/?utm_source=google&utm_medium=cpc&utm_campaign=diwali`. The source is saved with every lead.

## 3. Listings from a Google Sheet (the big selling point)

The broker updates prices in a Sheet. The site reads it, so nobody touches code.

1. Create a Sheet with this header row (row 1, exact names, any order):

| Column | Meaning |
|---|---|
| `title` | e.g. `3 BHK Modern Villa` (`title_hi` optional Hindi title) |
| `type` | `buy` or `rent` |
| `price` | rupees as a plain number. Rent = per month. `4500000` for 45 Lakh |
| `bhk` | 1, 2, 3, 4 (0 = studio) |
| `area` | square feet |
| `baths` | number of bathrooms (optional) |
| `facing` | East, West, North, South (optional) |
| `status` | e.g. `Ready to move` (`status_hi` optional) |
| `locality` | e.g. `Ratanada` |
| `gallery` | image paths or full image URLs separated by `\|`, first one is the card photo |
| `amenities` | separated by `\|`, e.g. `Lift\|Parking\|Gym` |
| `plan` | floor plan image path or URL (optional) |
| `description` | one or two lines (`description_hi` optional) |
| `id` | unique short id (optional) |
| `active` | write `no` to hide a row without deleting it |

2. **File > Share > Publish to web**. Choose the sheet tab, format **Comma-separated values (.csv)**, click **Publish**, copy the link.
3. Paste it into `listingsCsvUrl` in `config.js`.
4. Edit the Sheet. The site picks up changes on the next page load (Google may take a few minutes to refresh the published file).

If the Sheet cannot be reached, the site quietly shows the `properties` list in `config.js`. Keep a few good ones there as a backup.

## 4. Put it online free on Netlify

1. Go to <https://app.netlify.com/drop> and sign in (free).
2. Drag the whole site folder onto the page. A live link appears in seconds.
3. Rename under **Site settings > Change site name**. Add the client's own domain later.

Cloudflare Pages and GitHub Pages work the same way. No settings needed.

## 5. What to tell the client (sales pitch)

- **Bilingual**: one tap switches the whole site between English and Hindi. It remembers the choice.
- **Update prices yourself**: listings come from a Google Sheet. No developer needed.
- **Turns visitors into site visits**, not just calls: visitors pick a day, a time and free pickup and drop.
- **"Find my home" quiz** catches people who are not ready to call.
- **Floor plan unlock**: visitors leave their number to see the plan. You get the lead and know what they looked at.
- **EMI calculator** shows the monthly number in Indian format and leads to a loan enquiry.
- **Every lead lands in 3 places instantly**: Google Sheet, your email (Hot leads marked) and a WhatsApp reply link.
- **Lead score**: Hot, Warm or Cold, so you call the best leads first. Plus a 9am daily summary email.
- **Ad tracking**: you see which campaign each lead came from.
- **Spam protection** built in.
- **Looks expensive on phones**: sticky Call / WhatsApp / Book bar, fast loading, premium fonts and gentle animations.
- **Google-friendly**: structured data for the agency and each listing, share previews for WhatsApp and Facebook.
- **Honest**: urgency messages like "only 4 units left" are off unless the broker confirms they are true.

## Folder map

| File | What it is |
|---|---|
| `config.js` | All client details. The only file you normally edit. |
| `index.html` | Page structure, title and meta tags. |
| `style.css` | Design. Colours come from `config.js`. |
| `app.js` | Starts the page, language toggle, search-engine data. |
| `js/util.js` | Price format, phone check, CSV reader, EMI, lead score (tested). |
| `js/i18n.js` | Every English and Hindi interface string. |
| `js/forms.js` | Lead forms, visit booking, unlock and price-list popups. |
| `js/listings.js` | Filters, property cards, detail popup with gallery. |
| `js/widgets.js` | Popup system, animations, EMI, quiz, exit popup. |
| `apps-script/Code.gs` | Google Apps Script: sheets, email, score, daily summary. |
| `assets/img`, `assets/plans`, `assets/brochure-demo.pdf` | Photos, floor plans, demo price list. |
| `tests/logic.test.js` | Run with `node tests/logic.test.js`. |

## Image credits

All photos are from Unsplash (free licence, <https://unsplash.com/license>). Replace them with the client's own photos for a real site. The first seven were reused from the basic template; the rest were added for this version. Photo ids (`https://unsplash.com/photos/<id>` style, as used in `images.unsplash.com/photo-<id>`):

| File | Unsplash photo id |
|---|---|
| `city-aerial.jpg` | 1477959858617-67f85cf4f1df |
| `tower-glass.jpg` | 1486406146926-c627a92ad1ab |
| `living-plants.jpg` | 1502672260266-1c1ef2d93688 |
| `kitchen-island.jpg` | 1507089947368-19c1da9775ae |
| `apartment-dining.jpg` | 1522708323590-d24dbb6b0267 |
| `loft-living.jpg` | 1536376072261-38c75010e6c9 |
| `bedroom-orange.jpg` | 1540518614846-7eded433c457 |
| `dining-bay.jpg` | 1560185007-cde436f6a4d0 |
| `villa-pool-palms.jpg` | 1564013799919-ab600027ffc6 |
| `house-lawn.jpg` | 1583608205776-bfd35f0d9f83 |
| `house-timber.jpg` | 1600566753190-17f0baa2a6c3 |
| `living-wood-wall.jpg` | 1600607687939-ce8a6c25118c |
| `bedroom-grey.jpg` | 1616594039964-ae9021a400a0 |

The seven original images (`hero-villa-exterior`, `villa-modern-dusk`, `house-with-pool`, `apartment-tower`, `apartment-living-room`, `modern-interior-open-plan`, `studio-flat-rent`) are Unsplash photos copied from the basic template (ids not recorded there). The aerial city photo is a real skyline that is not Jodhpur; it is demo only. The demo video tour is a public YouTube video of a New York apartment, used only as a placeholder id. Floor plans are generated demo drawings.

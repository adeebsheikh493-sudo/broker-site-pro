# Broker Site PRO: spec and conversion psychology

The ₹15–20k tier. The basic `broker-site` stays as the ₹5k tier, which gives you an upsell ladder.

## 1. What the research says (and what it means for the page)

| Finding | Source | What we do |
|---|---|---|
| Real estate landing pages convert at a 2.2% median; the top 25% convert at 20%+. The gap is the page, not the traffic. | [Unbounce, real estate](https://unbounce.com/landing-pages/high-converting-real-estate-landing-page-design) | Every section exists to push one action. |
| Shorter copy and easier reading level convert better in real estate; long pages showed 33% lower conversion. | Unbounce (same) | Short sentences, numbers over adjectives, no paragraphs over 2 lines. |
| Many competing CTAs dilute the goal. | [Landingi](https://landingi.com/landing-page/real-estate-best-practices/) | One primary action site-wide: **Book a free site visit**. Everything else is a lighter step toward it. |
| Plain "contact us" forms are a weak conversion type in real estate. | Unbounce | Replace with offers that give something: price sheet, brochure, floor plan, EMI, free visit with pickup. |
| Indian developers measure cost per **site visit**, not cost per lead; speed of reply decides deals. | [exchange4media](https://www.exchange4media.com/marketing-news/the-click-that-goes-nowhere-realtys-growing-lead-to-sale-gap-158636.html), [sell.do](https://www.sell.do/blog/whatsapp-first-real-estate-2026-playbook) | Visit booking with date + slot on the site; every lead lands instantly on WhatsApp + Sheet + email. |
| Top Indian portals (Magicbricks, 99acres, Housing) and developer microsites (Godrej, Lodha, Prestige) share one pattern: price "starting from", RERA, location distances, gated brochure, sticky mobile enquire bar. | [comScore via Magicbricks](https://businessnewsthisweek.com/business/magicbricks-strengthens-its-market-leadership-with-8-million-plus-monthly-unique-visitors-delivering-unmatched-visibility-and-high-intent-leads/), observed pattern | Copy the pattern, not the design. |

Treat vendor numbers as directional, not audited.

## 2. The psychology behind section order

A visitor decides in about 3 seconds whether to stay. The first screen must answer four questions: **What is it? Where? How much? Can I trust them?** Then the page climbs a commitment ladder: small yes, bigger yes, phone number, site visit.

| # | Section | Psychology | Why here |
|---|---|---|---|
| 1 | Hero: headline, "Homes from ₹28 Lakh*", locality, RERA badge, primary CTA "Book free site visit", secondary "Get price list" | **Anchoring** (the first number seen sets the frame), **authority** (RERA) | Answers the 4 questions above the fold. |
| 2 | Trust bar: years, families, rating ★4.8, bank loan partners | **Social proof** before the ask | People trust before they type a phone number. |
| 3 | "Find my home" 4-step quiz (Buy/Rent → BHK → budget → locality → phone) | **Foot-in-the-door / commitment**: 3 easy taps make the 4th (phone) feel natural; multi-step forms beat one long form | Captures the visitors who are not ready to call. |
| 4 | Listings with filters + detail modal (gallery, specs, "Unlock price & floor plan") | **Curiosity gap** (blurred floor plan), **reciprocity** (we give the plan, they give the number) | Browsers become leads at the moment of interest. |
| 5 | Location advantages: "AIIMS 5 min, Airport 12 min…" | **Concrete over abstract**; buyers buy a life, not square feet | Removes the "is it far?" objection. |
| 6 | EMI calculator | **Self-persuasion**: "₹24,000/month, I can do that" | Turns a scary price into a monthly number, then CTA "Check loan eligibility". |
| 7 | Free site visit block with pickup & drop, date + time slot | **Risk reversal**: no cost, no effort to come | The main conversion; placed after objections are handled. |
| 8 | Testimonials with name, locality, ★ | **Similarity**: "people like me in Sardarpura bought here" | Reassurance just before the final ask. |
| 9 | FAQ (loan, RERA, brokerage, documents) | **Objection handling** | Answers what stops the call. |
| 10 | Final CTA + contact + map | **Recency**: last thing seen is the action | |
| Always | Sticky mobile bar (Call · WhatsApp · Book visit) in the thumb zone; floating WhatsApp on desktop | **Friction removal** | 80%+ of Indian visitors are on phones. |
| Once | Exit/timed popup: "Get today's price list on WhatsApp" | **Loss aversion**: last chance before leaving | Max once per session, never in the first 15 s. |

**Scarcity/urgency** ("Only 4 units left at this price") is used only if the broker confirms it is true. It's a config field, empty by default. Fake urgency gets the broker into trouble.

## 3. Feature list (what makes it feel like ₹20k)

1. **Bilingual EN / हिंदी toggle** for all UI text and key copy, remembered in localStorage.
2. **Listings from a Google Sheet** (published CSV URL in config, falling back to the config array). The broker updates prices without touching code. This is the biggest selling point.
3. Listing filters (Buy/Rent, BHK, budget, locality) + property **detail modal**: photo gallery (swipe on mobile), specs, amenities, blurred floor plan unlocked by a lead form, "Book visit for this property".
4. **"Find my home" multi-step quiz** with a progress bar.
5. **Site visit booking**: date picker (next 14 days), time slots, pickup yes/no.
6. **Gated price list / brochure** download (PDF link in config) shown after a lead form.
7. **EMI calculator** (loan amount, rate, tenure sliders), with Indian number formatting.
8. **Location advantages** with distance chips + a map.
9. **Sticky mobile action bar** + floating WhatsApp + one-time exit-intent popup (mouseleave on desktop, 35 s timer or 60% scroll on mobile).
10. **Lead source tracking**: UTM params + referrer saved with every lead (sells to brokers running ads).
11. **Apps Script automation**: Sheet row, instant email, **lead score** column (Hot / Warm / Cold from timeline + budget + form type), visit bookings on their own sheet, daily 9 am summary email (installable trigger with a setup function), and a honeypot anti-spam field.
12. Premium design: serif display font, scroll-reveal animations, animated counters, Ken Burns hero, all respecting `prefers-reduced-motion`.
13. SEO: JSON-LD `RealEstateAgent` + `Offer`s, OG tags, sitemap-ready, fast (lazy images, no libraries).
14. FAQ accordion, testimonials slider, video tour (YouTube facade: thumbnail first, iframe only on click).

## 4. Tech rules
Same as basic: plain HTML/CSS/JS, no build step, no libraries, everything client-specific in `config.js`, mobile-first, WCAG AA, fictional demo brand with a demo badge.

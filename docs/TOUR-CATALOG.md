# Tour catalog and rate review — December 11, 2026

The user requested TicoWild-branded descriptions and use of the intended partner’s tour imagery. Photographs are optimized local WebP assets; no watermarks were removed. Original descriptions were written from relevant tour facts, excluding unrelated demo copy on the source pages. This review is not evidence of operator onboarding, availability, insurance, or a completed agreement. Inquiry and confirmation gates remain unchanged.

| Record | Source | Published base rate | Notes |
|---|---|---|---|
| a3 ATV | https://majetski.com/tours/atv-tour/ | $110 single, $140 double, $250 side-by-side | Plus IVA; private departure +$150. Source duration differs (3 hours header / 3.5–4 body); display 3–4 with confirmation. |
| a4 Catamaran | https://majetski.com/tours/catamaran-tour/ | $80/person | Plus IVA. Four hours; morning/afternoon. Replaced unsupported open-bar claim. |
| a5 Shared snorkeling | https://majetski.com/tours/a-week-in-venice/ | $65/person | Two hours, Manuel Antonio. Ignore unrelated Venice text. Tax not specified. |
| a11 Nauyaca | https://majetski.com/tours/nauyaca/ | $130 adult / $100 ages 2–6 | Minimum four per detailed table. 11+ group $120/$90. Tax, itinerary and inclusions require confirmation. Ignore Berlin copy. |
| a17 Jet ski | https://majetski.com/tours/jetski-90minutes/ | $130 single / $160 double | 90 minutes. Tax not specified. Base planning model assumes individual rides; shared variants require quote. |
| a18 Mangrove boat | https://majetski.com/tours/mangrove-tour/ | $70/person | Plus IVA. Two hours. Ignore Mauritius demo copy. |
| a19 Mangrove kayak | https://majetski.com/tours/mangrove-kayak-tour/ | $70/person | 90 minutes. Tax and equipment/transfer specifics require confirmation. |
| a20 Parasailing | https://majetski.com/tours/parasailing-tour/ | $100 single / $155 double / $210 triple | Plus IVA; regular flight 12–15 minutes. Deluxe variants appear in rate disclosure. |

## Not published as verified rates
- https://majetski.com/tours/parasailing-boat-tour/: header $105 but table single $100; deluxe double also conflicts with the separate parasailing page. Do not invent a reconciliation.
- https://majetski.com/tours/jurassic-boat/ and https://majetski.com/tours/manuel-antonios-premier-jet-ski-tour/: $500/$600 headers say per person while private-tour text mentions extra-person charges and no base occupancy. Obtain written group/boat pricing before adding.
- Existing unrelated experiences remain explicitly labeled planning estimates. No new unsupported prices were assigned to fishing, surfing, rafting or other legacy offerings.

## Maintenance
`src/tour-rates.js` owns reviewed tour facts and variants. `src/data.js` merges those into published planning records; `src/places.js` derives the pricing collection from the same records. Updating a rate propagates to cards, detail pages, and the pricing guide. Stored prices are USD base rates; not a live availability feed. All final totals including tax need confirmation. Re-review rates before the next pricing refresh. Tour IDs and existing route titles are retained to preserve links and saved itineraries.

Source image filenames are mapped to matching local assets in public/images/tours. Shared snorkeling uses the actual coastal-boat photo from that page’s gallery instead of its low-resolution metadata image.

## Validation
Production build and tour-rate, public-site, mobile, and planner-feasibility checks passed. Browser review covered desktop pricing/details and mobile activities, pricing and insider guide, including expanded rate details and activity navigation. The broader regression run initially passed 49/65 checks; its planner-category failure was corrected and rerun successfully. The remaining 15 database checks could not run because the local @electric-sql/pglite dependency is absent. No CRM or database implementation was changed.


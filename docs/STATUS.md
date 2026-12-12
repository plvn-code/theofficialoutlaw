# OUTLAW — status

## Done (2026-12-12)
- Home: word-wall hero + big blackletter logo → Varsity Collection rows → "Against all odds" editorial → Just dropped →
  Beanie SZN (+ Lil Yachty photo) → Headwear & shades → Seen on (Lil Yachty / NYFW / Purple Brand / Made in Bodega) →
  Hoodie SZN → story teaser → Sold out fast → Club Outlaw → drop alerts sign-up.
- /shop (chips: All · New · Tees · Hoodies · Sets · Headwear · Archive), 34 product pages, /lookbook (32 photos),
  /story (timeline from captions, DJ bookings, stockists), /how-to-order, /checkout (request → text / email / DM).

## Questions for the client
1. **Price list** — every item except the Cheerleader Varsity Set ($85) shows "DM TO ORDER".
2. What is in stock now (sizes / colours)? Which 2025 drops are sold out?
3. Shipping: is free shipping still on (captions 2024–2025 say "free shipping / delivery")? Cost / regions?
4. Orders: where should they land — Telegram bot, email, SMS? (Today: customer sends the request by text / email / DM.)
   Online card payment (Shopify / Stripe) wanted?
5. Drop alerts: which email/SMS service (Klaviyo, Mailchimp…)? Now sign-ups only go to Telegram.
6. Domain (theofficialoutlaw.com? amiraoutlaw.com was hers in 2024), logo file (vector) and better product photos.
7. Stockists besides The Lux Loft (Blackwood, NJ)? Is AYO Boutique (Hagerstown) still carrying OUTLAW?

## Live (2026-12-12)
- GitHub: https://github.com/plvn-code/theofficialoutlaw (public)
- Vercel (user's own team plvn): https://theofficialoutlaw.vercel.app — CLI deploy, no git auto-deploy.
  Redeploy: `vercel deploy --prod --yes --scope plvn1`. Project framework had to be set to nextjs via API (CLI `project add` leaves it empty → all routes 404).

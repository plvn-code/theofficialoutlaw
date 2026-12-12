# OUTLAW Apparel 1988 — official store (IG @theofficialoutlaw, Amira Outlaw, Jersey City NJ)

**Talk to the user in Russian. Site copy is English (US client).** Port **3100**, Chrome. Read `docs/STATUS.md` first.

- Client: Amira Outlaw — DJ (@outlaw_thedj), educator, designer; brand OUTLAW / OUTLAW Apparel 1988, first drop March 2019.
  Sells by DM / text, pop-ups and boutique racks (The Lux Loft, 100 Premium Outlet Dr, Blackwood NJ). Payments: Cash App,
  Venmo, Zelle (dot.cards/amiraoutlaw). Both Shopify stores in her links are closed (402) — no price list exists online.
- Brief 2026-12-12: «классный качественный крутой сайт в американском реперском стиле», like youngstonerlife.com
  (Young Thug merch store) but **white**. → big centred blackletter logo, OUTLAW jacquard word wall, centred product rows
  (3 / 2 / 3 / 1 / 4), wide-caps Archivo (font-stretch 125%) + UnifrakturMaguntia, red only for SOLD OUT.
- Fresh Next.js 15 app (NOT the _shoptpl template, do not run `_ig/sync.sh`). Cart store + Telegram order hook adapted from tilky.

## Data
- `scripts/catalog.py` — all products (facts from captions only) + photo pipeline → `src/data/catalog.json`,
  `public/p/<slug>-<n>.webp` (4:5; `fit` = flat on white, `crop` = photo with focus) and lookbook `public/lb/<key>.webp`.
  Needs raw photos in `~/Desktop/_raw_outlaw/<code>_<i>.jpg` (deleted after build — re-download from the post URLs in
  `research/outlaw-posts.json`; IG CDN links expire → re-scrape the profile via Playwright graphql interception).
  Run: `~/Desktop/nudes/research/.venv/bin/python -I scripts/catalog.py`
- `price: None` → "DM TO ORDER" (only the Cheerleader Varsity Set $85 and the 2022 TrapSuit $85 are published).
- status: new | limited | low | oneofone | soldout | archive (archive = 2020–2024 drops, not orderable).

## Orders
Bag → `/checkout` → `api/orders`: Telegram if `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`, else `direct: true` and the
customer sends the text by SMS (`sms:` +1 201 673 1344), email (outlawapparel.1988@gmail.com) or IG DM. Drop-alert
sign-ups → `api/subscribe` → same Telegram chat (only logged without it!).

## Commands
```bash
./scripts/restart.sh                    # build + restart on :3100
npx tsc --noEmit && npm run lint        # must stay clean
node ~/Desktop/_ig/cdpshot.mjs http://localhost:3100/ /tmp/x.png 390 1   # mobile screenshot (0 = desktop)
```
Live: https://theofficialoutlaw.vercel.app (user's own Vercel, team plvn) · GitHub plvn-code/theofficialoutlaw.
Redeploy: `git push` + `vercel deploy --prod --yes --scope plvn1`.

`node_modules` → symlink to `~/Desktop/nudes/node_modules`.

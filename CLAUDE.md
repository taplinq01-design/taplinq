# Taplinq: instructions for Claude Code

Taplinq sells NFC + QR "tap cards" to cafes and restaurants. Every printed card points to a
**permanent** URL on this site (`/r1`, `/r2`, …). Assigning a card means changing where that URL
redirects. The physical card never changes. **Printed cards depend on these URLs forever.**

## The one file that matters: `cards.json`

```json
"r3": { "destination": "https://g.page/r/XXXX/review", "business": "Cafe Name, Bandra", "assignedOn": "2026-12-05" }
```

- `destination`: full `https://` link (normally the Google review link). `null` = not sold, so it goes to `/coming-soon`.
- `business`: human label (name + area). `null` when unassigned.
- `assignedOn`: `YYYY-MM-DD` date it was assigned (use today's date). `null` when unassigned.
- Keep one card per line, keep keys as `r` + number with no leading zeros (`r3`, not `r03`).

The redirect logic lives in `proxy.ts` + `lib/cards.ts`. You should never need to touch them for card changes.

## Task: assign a card

Request looks like: *"Point r3 to <Google review link> for <business name>"*

1. Edit **only** the `r3` line in `cards.json`:
   - `destination` = the link exactly as given (must start with `https://`; if the user gives a
     link without a scheme or something that isn't a URL, ask before saving)
   - `business` = the business name as given (add the area if the user gave one)
   - `assignedOn` = today's date, `YYYY-MM-DD`
2. If `r3` already has a different destination, tell the user what it currently points to and
   confirm they want to overwrite it before continuing.
3. Run the tests: `npm run test:redirects` (builds the site, then checks every card). All checks must pass.
4. Commit: `git add cards.json && git commit -m "Assign r3 to <Business Name>"`
5. Push: `git push`. Vercel redeploys automatically in about a minute.
6. Optionally verify live: `npm run test:live -- https://<production-domain>`

## Task: unassign a card (back to coming-soon)

1. Set that card's line to `{ "destination": null, "business": null, "assignedOn": null }`.
2. `npm run test:redirects`
3. `git commit -am "Unassign r3"` then `git push`.

## Task: add new cards (r11, r12, …)

1. Add new lines to `cards.json`, continuing the numbering with no gaps:
   `"r11": { "destination": null, "business": null, "assignedOn": null },`
2. Nothing else needs changing: routes are not hard-coded, `/r11` works as soon as it is deployed
   (in fact any `/rN` already works and shows coming-soon).
3. `npm run test:redirects`, then `git commit -am "Add cards r11-r20"` and `git push`.
4. Give the user the new card URLs: `https://<production-domain>/r11`, etc.

## Hosting (two hosts, one repo)

- **Vercel** serves `taplinq-nu.vercel.app` (printed on cards r1-r10). Never remove it.
  On that host `proxy.ts` serves only r1-r10, `/coming-soon` and static files; every other path
  (pages, r11+) gets a 302 to the same path on `https://taplinq.in`. To undo, delete the
  `legacy` lines in `proxy.ts`. Never make that forward a 301/308.
- **Cloudflare Workers** (project `taplinq`, built with OpenNext from this same repo on every push to `main`)
  serves `taplinq.in`. Print all new cards with `https://taplinq.in/rN`.
- Config: `wrangler.jsonc`, `open-next.config.ts`. Local Cloudflare check: `npm run cf:preview`, then
  `npm run test:live -- http://localhost:8787`.
- After pushing a card change, verify both: `npm run test:live -- https://taplinq-nu.vercel.app` and
  `npm run test:live -- https://taplinq.in`.

## Other config

- WhatsApp number / message / city: `site.config.json` (`whatsappNumber` is digits with country code, e.g. `919876543210`).
- Logo assets are generated from `scripts/generate-brand.mjs` (`npm run brand`). Don't hand-edit `components/logo-data.json`.

## Rules (never break these)

- **Never rename, remove or renumber card routes.** `/rN` is printed on physical cards.
- **Never change the URL pattern `/rN`** (no `/card/3`, no `/c/r3`, no base path).
- **Never switch card redirects to permanent (301/308)** and never remove the no-cache headers in `proxy.ts`. Browsers cache permanent redirects, and reassigning a card would silently break.
- **Never rename the Vercel project or remove its production domain.** The printed URLs include that domain.
- Never delete a card entry from `cards.json`; unassign it instead.
- Don't add tracking scripts, databases, logins or paid services unless the user explicitly asks.
- Don't commit if `npm run test:redirects` fails. Fix the problem or report it.

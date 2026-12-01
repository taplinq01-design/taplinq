# Taplinq

Website and card redirects for **Taplinq**: NFC + QR tap cards that send restaurant and cafe
customers straight to a Google review page.

- `/`: landing page
- `/r1`, `/r2`, … : **card links**, printed on QR codes and written to NFC chips
- `/coming-soon`: shown for cards that aren't sold/assigned yet. It shows the card's number
  (e.g. **R7**) on the card picture, so tapping an unassigned NFC card tells you which one it is
- Any other unknown page shows a branded 404

## How the card links work

Cards are printed **before** we know which business will buy them, so every card points to a
permanent URL like `https://taplinq.vercel.app/r3`. When a business buys card r3, we change where
`/r3` redirects by editing one line in **`cards.json`**:

```json
"r3": { "destination": "https://g.page/r/XXXX/review", "business": "Cafe Name, Bandra", "assignedOn": "2026-12-05" }
```

- `destination: null` means the card goes to `/coming-soon`.
- Unknown cards (e.g. `/r99`) also go to `/coming-soon`.
- Links are forgiving: `/R3`, `/r3/`, `/r03` all behave like `/r3`.
- Redirects are always **302 (temporary)** with `Cache-Control: no-store`, so a change takes effect
  as soon as the new deploy is live. Nothing is cached by browsers or Vercel's CDN.
- To add cards, add `r11`, `r12`, … lines to `cards.json`. Nothing else is hard-coded.

### Why this approach

The site is a small **Next.js** app on Vercel. Card redirects are handled in **`proxy.ts`**
(Next.js 16's name for middleware), which runs before any page and reads `cards.json` (bundled at
build time). This was chosen because:

- **One file to edit, no database.** `cards.json` is versioned in git, so every change has history and can be undone.
- **Logic we control.** Next's built-in `redirects()` config can't do case-insensitive matching,
  leading zeros, or "unknown card → coming-soon" cleanly, and its `permanent: false` uses 307.
  The proxy gives an exact `302`, explicit no-cache headers, and safe URL validation in ~30 lines.
- **Fast.** The redirect is answered before rendering anything, so the review page opens in a blink.
- Editing `cards.json` and pushing triggers a Vercel redeploy (~1 minute), after which the new destination is live.

## Update a card by hand

1. Open `cards.json` (on GitHub you can click the pencil icon to edit in the browser).
2. Change the card's line: paste the Google review link into `destination`, fill in `business` and `assignedOn` (`YYYY-MM-DD`).
3. Commit (and push, if editing locally).
4. Vercel redeploys automatically in about a minute. Tap the card to check.

To unassign, set all three values back to `null`.

**Getting a business's Google review link:** in Google Business Profile → "Ask for reviews" /
"Get more reviews" → copy the link (looks like `https://g.page/r/.../review`).

## Change the WhatsApp number

Edit `site.config.json`:

```json
{ "whatsappNumber": "919876543210", "whatsappMessage": "Hi Taplinq! ...", "city": "Mumbai" }
```

Use digits only, with the country code (91 for India), no `+` or spaces.

## Develop & test

Requires Node.js 20.9+.

```bash
npm install
npm run dev               # http://localhost:3000
npm run test:redirects    # builds, starts a local server, tests every card in cards.json
npm run test:live -- https://taplinq.vercel.app   # test the live site after deploying
```

The test checks every card: assigned cards return **302** to the exact destination, unassigned cards
go to `/coming-soon`, `/R1`, `/r1/`, `/r01` variants behave the same, no-cache headers are present,
unknown cards go to `/coming-soon`, and the main pages load.

## Deploy

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo. Framework is
   detected as Next.js; keep the defaults and click **Deploy**.
3. Your production URL is `https://<project-name>.vercel.app` (Project → Settings → Domains).
   Use **that** domain for printed cards, never a deployment URL with a random hash.

⚠️ **Never rename the Vercel project, remove its domain, or change the `/rN` URL pattern.** Printed cards depend on them forever.

## Project layout

```
cards.json            card → destination mapping (the file you edit)
site.config.json      WhatsApp number, message, city
proxy.ts              /rN redirect handling (302 + no-cache)
lib/cards.ts          card path matching & validation
app/                  pages: landing, coming-soon, 404, icons, OG image
app/fonts/            Coolvetica (headlines) + Griffiths (accent words); body text is Plus Jakarta Sans
components/           UI pieces (logo, nav, animated background, how-it-works, FAQ…)
scripts/              test-redirects.mjs, generate-brand.mjs (logo/favicon/OG generator)
public/logo.svg       wordmark for light backgrounds (logo-on-dark.svg for dark)
CLAUDE.md             instructions for future Claude Code sessions
```

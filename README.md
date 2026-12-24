# K.E.T.: TV for the Diaspora

The coming-soon site for Kerseta Entertainment Television. One data file (`data.mjs`), shared templates (`src/`), one build script. No framework, trackers, cookies, forms or outside requests.

## Look at it on this Mac

```
node build.mjs && wrangler dev --port 8788
```

Then open http://127.0.0.1:8788/

## Check it

```
node build.mjs                                   # stops if a guard finds anything
~/bin/heavy ~/bin/test-quiet node --test test.mjs
CHROME=<chrome binary> ~/bin/heavy node browser-check.mjs [screenshot folder]
wrangler deploy --dry-run
```

`browser-check.mjs` opens every page at 320, 390 and 1280, with and without JavaScript, and reports sideways scroll, cut-off text, text under a button or link, a page at 200% text, small ending prices, the promo pages' first screen, keyboard focus, the pause button and every internal link. The 200% run leaves the big wordmark and the drawn show titles at their normal size.

## Before it goes public (`site.config.mjs`)

1. `COMPANY_NAME` and `CONTACT_EMAIL`: not decided. A public build refuses to run while either is empty.
2. `SITE_URL`: the real address. A public build refuses the example address.
3. `PUBLIC: true`: removes noindex and announces the sitemap.
4. `REDIRECT_TO`: once a domain exists, set it to the same value as `SITE_URL`; the workers.dev address then sends every path there with a 301.
5. Rival prices: each carries the day it was read. The build stops 60 days after that day. Re-read the store page before changing a date.

## Not built

- The optional guide "Black love and Black romance movies": the films and their official watch places were not confirmed on each service's own page today, so no page was made.

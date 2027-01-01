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
~/bin/heavy ~/bin/test-quiet node --test test.mjs   # or: node test.mjs
CHROME=<chrome binary> ~/bin/heavy node browser-check.mjs [screenshot folder]
wrangler deploy --dry-run
```

`browser-check.mjs` opens every page at 320, 390 and 1280, with and without JavaScript, and reports sideways scroll, cut-off text, text or a side bar within 16px of a phone's edge, text under a button or link, text that leaves the screen or gets cut at 200% text, small ending prices, the promo pages' first screen, keyboard focus, the pause button and every internal link. The 200% run leaves the big wordmark and the drawn show titles at their normal size.

## Before it goes public (`site.config.mjs`)

1. `COMPANY_NAME` and `CONTACT_EMAIL`: set (1 Jan 2027). A public build refuses to run while either is empty.
2. `SITE_URL`: the real address. A public build refuses the example address.
3. `PUBLIC: true`: removes noindex and announces the sitemap.
4. `REDIRECT_TO`: once a domain exists, set it to the same value as `SITE_URL`; the workers.dev address then sends every path there with a 301.
5. Rival prices: each carries the day it was read. The build stops 60 days after that day. Re-read the store page before changing a date.

## Pages

40 pages. Every one is noindex until `PUBLIC: true`.

| Path | Title | Description |
| --- | --- | --- |
| `/404.html` | Page not found \| K.E.T. Kerseta Entertainment Television | That page is not on the K.E.T. Kerseta Entertainment Television website. |
| `/about/` | About Kerseta Entertainment Television: TV for the Diaspora | K.E.T. Kerseta Entertainment Television is planning vertical dramas with African and African American leads, made with AI, for iPhone and Android. Coming soon. |
| `/compare/afroshorts-alternatives/` | AfroShorts alternatives: more African short dramas \| K.E.T. Kerseta Entertainment Television | AfroShorts and K.E.T. share a price. See how coins, plans and endings differ, and where else Black and African short dramas are. |
| `/compare/afroshorts-promo-code/` | AfroShorts promo code: what is listed, and our price \| K.E.T. Kerseta Entertainment Television | No AfroShorts code here. Its listed Pro price matches our planned one, so see what differs: coins, ads and choosing the ending. |
| `/compare/cancel-afroshorts/` | How to cancel AfroShorts Pro \| K.E.T. Kerseta Entertainment Television | Stop AfroShorts Pro Monthly or Yearly renewing. Its listing says subscriptions go through Apple in-app purchase; Android steps too. |
| `/compare/cancel-dramabox/` | How to cancel DramaBox before it renews \| K.E.T. Kerseta Entertainment Television | Steps to cancel a DramaBox membership on iPhone, Android or the web, plus the one-day notice DramaBox’s terms ask for. |
| `/compare/cancel-dramawave/` | How to cancel DramaWave VIP \| K.E.T. Kerseta Entertainment Television | Stop DramaWave VIP renewing, weekly or monthly, on iPhone, Android or the web, before the next charge arrives. |
| `/compare/cancel-goodshort/` | How to cancel GoodShort, step by step \| K.E.T. Kerseta Entertainment Television | Cancel GoodShort through Google Play, iPhone Settings or Apple on the web. What GoodShort says about notice and part-used weeks. |
| `/compare/cancel-mansa/` | How to cancel Mansa Premium \| K.E.T. Kerseta Entertainment Television | Stop Mansa Premium renewing on iPhone or Android, and what Mansa’s own terms and payments page say about cancelling and coins. |
| `/compare/cancel-netshort/` | How to cancel NetShort VIP \| K.E.T. Kerseta Entertainment Television | Cancel NetShort VIP on iPhone, Android or the web. NetShort’s listing asks for 24 hours’ notice before the next weekly charge. |
| `/compare/cancel-reelshort/` | How to cancel ReelShort: iPhone, Android and web \| K.E.T. Kerseta Entertainment Television | Cancel a ReelShort subscription on iPhone, Android or the web, step by step, with what ReelShort’s own listing and terms add about timing. |
| `/compare/cancel-shortmax/` | How to cancel ShortMax and the Weekly Pass \| K.E.T. Kerseta Entertainment Television | Stop a ShortMax Weekly Pass Pro renewing: iPhone, Android and web steps, and the Manage Membership screen ShortMax mentions. |
| `/compare/dramabox-alternatives/` | DramaBox alternatives with Black actors and African stories \| K.E.T. Kerseta Entertainment Television | Looking for a DramaBox alternative with Black leads? Where AfroShorts, Mansa and our planned service stand, with listed prices. |
| `/compare/dramabox-promo-code/` | DramaBox promo code: read this before you search \| K.E.T. Kerseta Entertainment Television | What DramaBox listed on 23 Dec 2026, what its terms say about coins and promotions, and a planned series app with no coins to count. |
| `/compare/dramawave-alternatives/` | DramaWave alternatives with a smaller monthly bill \| K.E.T. Kerseta Entertainment Television | DramaWave listed $36.99 a month for Monthly VIP. See other apps that list a monthly plan, and one planned at $4.99. |
| `/compare/dramawave-promo-code/` | DramaWave promo code: prices listed today \| K.E.T. Kerseta Entertainment Television | DramaWave listed weekly plans and a $36.99 a month VIP on 23 Dec 2026. No code stated. Our planned price is $4.99 a month. |
| `/compare/goodshort-alternatives/` | GoodShort alternatives without a weekly bill \| K.E.T. Kerseta Entertainment Television | Tired of GoodShort’s weekly plans? Which apps list a monthly price, and what our planned service offers instead. |
| `/compare/goodshort-promo-code/` | GoodShort promo code and check-in rewards \| K.E.T. Kerseta Entertainment Television | GoodShort listed weekly plans and coin packs on 23 Dec 2026. What its check-ins do, and a planned $4.99 monthly alternative. |
| `/compare/` | Compare short drama apps: prices, codes, cancelling \| K.E.T. Kerseta Entertainment Television | Listed prices, promo code facts, cancel steps and alternatives for ReelShort, DramaBox, Mansa, GoodShort, ShortMax, NetShort and DramaWave. |
| `/compare/mansa-alternatives/` | Mansa alternatives: compare the yearly price \| K.E.T. Kerseta Entertainment Television | Mansa listed $59.99 a year; AfroShorts $39.99 a year; our plan is $39.99. What each offers for Black stories. |
| `/compare/mansa-promo-code/` | Mansa promo code and free coins: what Mansa says \| K.E.T. Kerseta Entertainment Television | Mansa listed $6.99 a month or $59.99 a year on 23 Dec 2026. How Mansa says its free coins work, and our planned $39.99 a year. |
| `/compare/netshort-alternatives/` | NetShort alternatives: what you can watch before paying \| K.E.T. Kerseta Entertainment Television | Apps like NetShort, and what each says you can watch without paying. Prices as listed on 23 Dec 2026, with one planned service. |
| `/compare/netshort-promo-code/` | NetShort promo code and free episodes \| K.E.T. Kerseta Entertainment Television | NetShort says early episodes are often free and later ones may need coins, a plan, ads or VIP. Its listed prices on 23 Dec 2026, and ours. |
| `/compare/reelshort-alternatives/` | ReelShort alternatives and apps like ReelShort \| K.E.T. Kerseta Entertainment Television | Apps like ReelShort with their listed prices on 23 Dec 2026, and a planned one with no weekly plan and no coins. |
| `/compare/reelshort-promo-code/` | ReelShort promo code and free coins: what is listed \| K.E.T. Kerseta Entertainment Television | No ReelShort code to hand out here. See what ReelShort listed on 23 Dec 2026, and a planned $4.99 a month app for African and African American leads. |
| `/compare/short-drama-app-prices/` | What short drama apps cost: listed prices side by side \| K.E.T. Kerseta Entertainment Television | ReelShort, DramaBox, Mansa, GoodShort, ShortMax, NetShort, DramaWave and AfroShorts: what each listed on 23 Dec 2026, next to our planned price. |
| `/compare/shortmax-alternatives/` | ShortMax alternatives: apps like ShortMax by story \| K.E.T. Kerseta Entertainment Television | Apps like ShortMax by the stories each says it carries, with listed prices on 23 Dec 2026, and a planned one with Black and African leads. |
| `/compare/shortmax-promo-code/` | ShortMax promo code: what the listing shows \| K.E.T. Kerseta Entertainment Television | ShortMax states no code on the listing we read. Its Weekly Pass Pro prices on 23 Dec 2026, and our planned monthly price. |
| `/contact/` | Contact and corrections \| K.E.T. Kerseta Entertainment Television | How to reach K.E.T. Kerseta Entertainment Television, including to correct a price or fact on our compare pages. |
| `/how-it-works/` | Price and how it works: $4.99 a month, planned \| K.E.T. Kerseta Entertainment Television | K.E.T. Kerseta Entertainment Television is planned at $4.99 a month or $39.99 a year, with no coins and no weekly plan. Three endings are planned, $0.99 each, or included in a plan. |
| `/` | K.E.T.: TV for the Diaspora \| Kerseta Entertainment Television | K.E.T. Kerseta Entertainment Television: vertical dramas with African and African American leads, in planning and made with AI. Coming soon to the App Store and Google Play. Planned $4.99 a month or $39.99 a year. |
| `/privacy/` | Privacy: no cookies, no trackers, no forms \| K.E.T. Kerseta Entertainment Television | What this website collects: no cookies, no analytics, no forms. Cloudflare hosts it and sees your IP address to send you the pages. K.E.T. Kerseta Entertainment Television. |
| `/questions/` | Questions and answers about price, coins, endings and AI \| K.E.T. Kerseta Entertainment Television | Plain answers about K.E.T. Kerseta Entertainment Television: not out yet, planned $4.99 a month or $39.99 a year, no coins, made with AI. Three endings are planned, $0.99 each, or included in a plan. |
| `/series/crown-and-coil/` | Crown & Coil: a family drama, coming soon \| K.E.T. Kerseta Entertainment Television | She built the empire. Three children each think her vote is theirs. Crown & Coil is a planned vertical series from Kerseta Entertainment Television. |
| `/series/lagos-to-houston/` | Lagos to Houston: a romance drama, coming soon \| K.E.T. Kerseta Entertainment Television | She flew in for her wedding. His family had already picked another bride. Lagos to Houston is a planned vertical series from Kerseta Entertainment Television. |
| `/series/no-forwarding-address/` | No Forwarding Address: a mystery drama, coming soon \| K.E.T. Kerseta Entertainment Television | Mississippi to Detroit. Her brother’s letters stopped. She didn’t. No Forwarding Address is a planned vertical series from Kerseta Entertainment Television. |
| `/series/seed-faith/` | Seed Faith: a faith drama, coming soon \| K.E.T. Kerseta Entertainment Television | She only answers the phones. Tonight she has the keys. Seed Faith is a planned vertical series from Kerseta Entertainment Television. |
| `/series/the-heir-from-accra/` | The Heir from Accra: an inheritance drama, coming soon \| K.E.T. Kerseta Entertainment Television | She’s Ghanaian-British. The will gives her a seat in an old English family. The Heir from Accra is a planned vertical series from Kerseta Entertainment Television. |
| `/series/unicorn/` | Unicorn: a money drama, coming soon \| K.E.T. Kerseta Entertainment Television | He made the magazine cover. She found the second set of books. Unicorn is a planned vertical series from Kerseta Entertainment Television. |
| `/terms/` | Terms for this website \| K.E.T. Kerseta Entertainment Television | Terms for the coming-soon website of K.E.T. Kerseta Entertainment Television: nothing is sold here, prices are planned, and names on compare pages belong to their owners. |

## Mutation proof

Each guard or check was broken in a copy of the repo, one at a time, and the named test or report line went red.

| Broken on purpose (42 source guards) | Test that went red |
| --- | --- |
| rival check older than 60 days | a rival price needs a source link and a check date, and goes stale after 60 days |
| check date in the future | a rival price needs a source link and a check date, and goes stale after 60 days |
| source link on a rival figure | a rival price needs a source link and a check date, and goes stale after 60 days |
| check date present | a rival price needs a source link and a check date, and goes stale after 60 days |
| source link shown on the rival page | a rival page shows its source link and the date |
| check date shown on the rival page | a rival page shows its source link and the date |
| banned words and the undotted name | banned wording fails in a page, in alt text and in llms files |
| invented code | an invented code fails; the words "promo code" alone do not |
| price not in the data file | a price that is not in the data file fails |
| paid endings beside "20 episodes" in llms files | "20 episodes" needs the paid endings in the same section, description and llms block |
| paid endings in the same page section | "20 episodes" needs the paid endings in the same section, description and llms block |
| paid endings in the description | "20 episodes" needs the paid endings in the same section, description and llms block |
| full name in the title | the full name is in every title and on every page |
| full name on the page | the full name is in every title and on every page |
| description present | titles and descriptions are unique and present, and nothing broken is showing |
| unique titles | titles and descriptions are unique and present, and nothing broken is showing |
| unique descriptions | titles and descriptions are unique and present, and nothing broken is showing |
| no broken value showing | titles and descriptions are unique and present, and nothing broken is showing |
| noindex switch | private means noindex everywhere; public means only the 404 has it |
| 40 to 60 word answer | search pages open with a 40 to 60 word answer |
| links that go nowhere | a link to nowhere fails, and so does a page more than two clicks from home |
| promo headline on first screen | a promo page carries headline, "Coming soon" and the no-codes line on its first screen |
| promo "Coming soon" on first screen | a promo page carries headline, "Coming soon" and the no-codes line on its first screen |
| promo no-codes, not-affiliated line | a promo page carries headline, "Coming soon" and the no-codes line on its first screen |
| "when we are not the right choice" | each rival page has its own table and says when we are not the right choice |
| rival page has a table | each rival page has its own table and says when we are not the right choice |
| rival pages not mostly the same text | two rival pages that are mostly the same text fail |
| two clicks from home | a link to nowhere fails, and so does a page more than two clicks from home |
| sitemap announced only when public | robots.txt and sitemap.xml match the switch |
| robots.txt never blocks crawling | robots.txt and sitemap.xml match the switch |
| sitemap lists every page | robots.txt and sitemap.xml match the switch |
| PUBLIC refused without company name | a PUBLIC build is refused while the company, email or address is not real |
| PUBLIC refused without email | a PUBLIC build is refused while the company, email or address is not real |
| PUBLIC refused on the example address | a PUBLIC build is refused while the company, email or address is not real |
| redirect never to workers.dev | a PUBLIC build is refused while the company, email or address is not real |
| promo asks "discount code" and "free trial" | every promo page asks about a "discount code" and a "free trial" in a heading or question |
| every rival has its cancel page | every rival has a promo page, a cancel page and an alternatives page |
| plan row in every us-vs-them table | what a plan gets you is said wherever a reader decides |
| plan facts on the questions page | what a plan gets you is said wherever a reader decides |
| plan facts in the plan wording | what a plan gets you is said wherever a reader decides |
| guards stop the build | the default settings are private, and a refused build writes nothing |
| workers.dev 301 to the domain | once a domain is set, the workers.dev address sends every path to it |

| Defect put into the built site (14) | What `browser-check.mjs` reported |
| --- | --- |
| sideways scroll | /about/ @320: scrolls sideways (918 > 320) |
| text cut off | /about/ @320: text cut off: "TV for the Diaspora" |
| words under a control | /about/ @320: "K.E.T." overlaps the control "Series" |
| promo lines on the first screen | /compare/reelshort-promo-code/ @390: headline is not on the first screen (ends at 1266) |
| paid endings at 16px or more | / @320: ending price set below 16px (12px) |
| moving things with no pause without JavaScript | /about/ @320 no-js: 1 animations run with no way to pause them |
| alt on every picture | / @320: picture without alt: http://127.0.0.1:51369/art/lagos.webp |
| dead button without JavaScript | / @320 no-js: buttons that do nothing without JavaScript: Nothing |
| link that answers 404 | /nope/: linked but answers 404 |
| pause stops the first screen | /: pause does not stop the first screen |
| words 16px inside the screen | /compare/reelshort-promo-code/ @320: text within 16px of the screen edge: "Coming soon · planned $4.99 a " (left 0, righ |
| doubled text stays on the screen | /about/ @320 200% text: scrolls sideways (522 > 320) |
| keyboard reaches the watch link | /: keyboard never reaches watch (reached: Show Lagos to Houston | Show Seed Faith | Show Crown & Coil | /compare/short-d |
| keyboard focus visible | /: keyboard focus is invisible on Show Lagos to Houston |

## Not built

- The optional guide "Black love and Black romance movies": the films and their official watch places were not confirmed on each service's own page today, so no page was made.

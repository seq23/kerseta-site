// The compare index and the seventeen search pages. Each page has its own words; prices come from data.mjs.
import { OURS, RIVALS, STORE_HELP } from '../data.mjs';
import { esc, FULL, SOON, PLANNED, ENDINGS, WITHOUT_PLAN, WITH_PLAN, PLAN_GETS, art, table, faqBlock, day } from './templates.mjs';

const LISTED = `listed in the US App Store on ${day('2026-12-23')}`;
const M = OURS.monthly, Y = OURS.yearly;
const p = (...t) => t.map((x) => `<p>${x}</p>`).join('\n');
const sec = (h, ...body) => `<section><h2>${h}</h2>${body.join('\n')}</section>`;
const price = (id, i) => { const [, amount, per] = RIVALS[id].plans[i]; return `${amount}${per ? ' ' + per : ''}`; };
const vs = (id, rows, note) => table(note ?? `Theirs as ${LISTED}. Ours planned.`, ['', RIVALS[id].name, 'K.E.T. (planned)'],
  [...rows, ['What a plan gets you', RIVALS[id].gets, PLAN_GETS]]);

function listing(id) {
  const r = RIVALS[id];
  const rows = [...r.plans, ...r.packs].map(([name, amount, per], i) => [name, amount, per || (i < r.plans.length ? 'not stated' : 'one time')]);
  return table(`Everything priced on the ${r.name} listing, as ${LISTED}.`, ['As named', 'Price', 'How often'], rows);
}

// ---- promo and code pages ---------------------------------------------------
const PROMO = [
  { id: 'reelshort', art: 'seed', label: 'ReelShort promo code',
    title: 'ReelShort promo code and free coins: what is listed',
    desc: `No ReelShort code to hand out here. See what ReelShort listed on 23 Dec 2026, and a planned ${M} a month app for African and African American leads.`,
    h1: `ReelShort lists ${price('reelshort', 0)}. We plan ${M} a month.`,
    answer: `We found no ReelShort promo code or free trial stated on its App Store listing on 23 Dec 2026, though that does not prove none exists. A weekly subscription was listed at ${price('reelshort', 0)}. ${OURS.name} plans ${M} a month, with no coins and no weekly plan.`,
    body: () => [
      sec('What ReelShort puts a price on', listing('reelshort'), p('The listing text says billing is weekly. Two other plans are named only “subscription”, with no period shown, so we do not guess what they cover. The contents of the one-time purchases are not stated either.')),
      sec('Looking for a ReelShort discount code or free coins?', p('ReelShort’s listing says a plan opens all of its series while it is active. Its web terms say coins and virtual goods are non-refundable, so think twice before buying a pile of coins to chase one story.', 'We could not confirm from their own pages what daily check-ins or ad unlocks give, so we make no claim about them. The safe places to look for an offer are the app itself and ReelShort’s own messages to you. A page that promises coins if you hand over your ReelShort login is not ReelShort, and doing so puts your account at risk.')),
      sec('Side by side', vs('reelshort', [
        ['Lowest period stated', price('reelshort', 0), `${M} a month`],
        ['Weekly billing', 'Yes, per the listing', 'No weekly plan'],
        ['Coins', 'Sold; terms call them non-refundable', 'No coins'],
      ])),
    ],
    notRight: ['You want to watch something tonight. ReelShort is open and adds new series daily by its own account; we are not open yet.', 'You follow a ReelShort story that is only there. Our six series are different stories.', 'You only want a month of one show and already have coins sitting in your ReelShort account. Spend those first.'],
    faq: [['Is there a ReelShort discount code or a free trial?', 'We read ReelShort’s App Store listing on 23 Dec 2026 and it states neither. That does not prove there is none. What it does say is that a plan opens all of its series while it is active, so read the offer on your own screen. We sell no ReelShort codes.'], ['Are ReelShort coins refundable?', 'ReelShort’s web terms say coins and virtual goods are non-refundable. Check the current terms, and your app store’s own refund rules, before buying.']],
  },
  { id: 'dramabox', art: 'crown', label: 'DramaBox promo code',
    title: 'DramaBox promo code: read this before you search',
    desc: `What DramaBox listed on 23 Dec 2026, what its terms say about coins and promotions, and a planned series app with no coins to count.`,
    h1: 'Before you hunt a DramaBox code: we plan zero coins.',
    answer: `DramaBox’s listings we read state no promo code or free trial, which is not the same as none existing. Its memberships are listed from ${RIVALS.dramabox.plans[0][1]} to ${RIVALS.dramabox.plans[2][1]} with no period shown. ${FULL} is planned with zero coins, at ${M} a month or ${Y} a year.`,
    body: () => [
      sec('The three memberships and the special offers', listing('dramabox'), p('Because the listing does not say how long each membership lasts, we will not put it next to our monthly price. DramaBox’s terms say billing is weekly or yearly, so open the plan screen and read the period before you agree to anything.')),
      sec('What DramaBox says about coins and promotions', p('DramaBox is free to use with an optional subscription, according to its Google Play listing. Its terms say coins have no cash value and are generally non-refundable, and that a promotion may carry rules of its own.', 'That last line matters if you do find a discount offer: the offer’s own rules can set an end date or limit what it covers. Read them where the offer is made. We could not confirm what daily check-ins give, so we say nothing about them.')),
      sec('Where we differ', vs('dramabox', [
        ['Coins', 'Its terms describe coins', 'No coins'],
        ['Billing periods', 'Weekly or yearly, per its terms', 'Monthly or yearly, never weekly'],
      ], 'DramaBox from its terms and listing, read 23 Dec 2026. Ours planned.')),
    ],
    notRight: ['You want ad-free viewing today. DramaBox’s listing describes it now; our plan with no ads is not open yet.', 'You want a large library today. Six series in planning is a small shelf.'],
    faq: [['Is there a DramaBox discount code or a free trial?', 'Neither is stated on the DramaBox listings we read on 23 Dec 2026, and that cannot rule one out. DramaBox’s terms say a promotion may carry rules of its own, so read them where the offer is made. We sell no DramaBox codes.'], ['How long does a DramaBox membership last?', 'The US App Store listing we read shows three membership prices without a period. Check the period on the payment screen before you confirm.']],
  },
  { id: 'mansa', art: 'heir', label: 'Mansa promo code',
    title: 'Mansa promo code and free coins: what Mansa says',
    desc: `Mansa listed ${price('mansa', 0)} or ${price('mansa', 1)} on 23 Dec 2026. How Mansa says its free coins work, and our planned ${Y} a year.`,
    h1: `Mansa lists ${price('mansa', 1)}. We plan ${Y}.`,
    answer: `We saw no Mansa promo code stated in its App Store listing or terms on 23 Dec 2026, but cannot say none exists. Mansa does describe free coins from check-ins. Its listed yearly premium was ${RIVALS.mansa.plans[1][1]}. ${OURS.name} plans ${Y} a year or ${M} a month.`,
    body: () => [
      sec('How Mansa says you earn coins', p('Mansa’s listing says every series starts free. Coins come from daily check-ins, comments and streaks, or you buy them. So the honest answer to “free coins” on Mansa is to use what Mansa already offers inside its app, not a code from a stranger.', 'Its terms say coins are not refundable unless the law requires it, and that a subscription renews until you cancel. Payments made on its website run through Stripe, according to its payments page.')),
      sec('Premium and coin packs', listing('mansa')),
      sec('A year side by side', vs('mansa', [
        ['A year', RIVALS.mansa.plans[1][1], Y],
        ['A month', RIVALS.mansa.plans[0][1], M],
        ['Coins to buy', `Packs from ${RIVALS.mansa.packs[0][1]}`, 'No coins'],
      ])),
    ],
    notRight: ['You want Black stories on your screen this week. Mansa is open, creator-led, and says it has live TV and films free to watch. We have nothing to watch yet.', 'You are happy earning coins with daily check-ins and never pay. Then price makes little difference to you.'],
    faq: [['Is there a Mansa discount code or a free trial?', 'We saw neither in Mansa’s App Store listing or terms on 23 Dec 2026, though Mansa may still run one. What its listing does offer is a free start to every series and coins for daily check-ins. We sell nothing from Mansa.'], ['Is Mansa’s yearly plan more than yours?', `On 23 Dec 2026 Mansa listed ${RIVALS.mansa.plans[1][1]} a year in the US App Store. We plan ${Y} a year. Their listed price can change, and ours is a plan.`]],
  },
  { id: 'goodshort', art: 'unicorn', label: 'GoodShort promo code',
    title: 'GoodShort promo code and check-in rewards',
    desc: `GoodShort listed weekly plans and coin packs on 23 Dec 2026. What its check-ins do, and a planned ${M} monthly alternative.`,
    h1: `GoodShort lists weekly plans from ${RIVALS.goodshort.plans[0][1]}. We plan ${M} a month.`,
    answer: `No GoodShort discount code was stated on the listings we read on 23 Dec 2026, and that is not proof there is none. GoodShort says daily check-ins earn points that extend VIP benefits. Its weekly plans start at ${RIVALS.goodshort.plans[0][1]}. We plan ${M} a month, not a week.`,
    body: () => [
      sec('Check-ins first, codes second', p('According to GoodShort’s Google Play listing, checking in each day earns points that stretch VIP benefits. That is the one reward route we could confirm in its own words.', 'Its terms of use also mention promotions that come with their own rules. If an offer turns up inside the app, read those rules before you count on it, especially the end date.')),
      sec('Weekly plans and coin packs', listing('goodshort'), p('Several names on the listing look alike, so the price on your own payment screen is the one that counts.')),
      sec('Month against week', vs('goodshort', [
        ['Shortest plan', price('goodshort', 0), `No weekly plan; ${M} a month`],
        ['Coin packs', `${RIVALS.goodshort.packs[0][1]} to ${RIVALS.goodshort.packs[4][1]}`, 'No coins'],
      ])),
    ],
    notRight: ['You check in every day and your points already keep VIP open.', 'You want an ad-free premium drama tonight, which GoodShort says it offers.', 'You prefer to pay for one week and stop. We plan no weekly plan.'],
    faq: [['Is there a GoodShort discount code or a free trial?', 'Neither was stated on the GoodShort listings we read on 23 Dec 2026, which is not proof of none. Its Google Play listing says daily check-ins earn points that extend VIP. We have no GoodShort codes to give.'], ['Do GoodShort check-ins give free coins?', 'Its listing describes points that extend VIP benefits. We did not confirm that check-ins give coins.']],
  },
  { id: 'shortmax', art: 'lagos', label: 'ShortMax promo code',
    title: 'ShortMax promo code: what the listing shows',
    desc: `ShortMax states no code on the listing we read. Its Weekly Pass Pro prices on 23 Dec 2026, and our planned monthly price.`,
    h1: `ShortMax lists a weekly pass from ${RIVALS.shortmax.plans[0][1]}. We plan ${M} a month.`,
    answer: `On 23 Dec 2026 the ShortMax listing stated nothing about promo codes or trials, so we cannot tell you whether any exist. It listed a Weekly Pass Pro at ${RIVALS.shortmax.plans[0][1]} and ${RIVALS.shortmax.plans[1][1]}, plus one-time buys. Ours is planned at ${M} a month.`,
    body: () => [
      sec('What we can and cannot tell you', p('ShortMax describes itself as quick episodes to watch anywhere. On codes and rewards, its pages that we read say nothing, and we will not fill that gap with rumour.', 'If you want a discount, look inside the app and in your app store’s own offers. Be wary of pages that ask you to finish a survey or install something to “unlock” a code.')),
      sec('Passes and one-time buys', listing('shortmax'), p('Two different prices share the name Weekly Pass Pro. Check which one your screen shows.')),
      sec('The planned difference', vs('shortmax', [
        ['Shortest plan', price('shortmax', 0), `No weekly plan; ${M} a month`],
        ['Upper weekly price', price('shortmax', 1), `${Y} for a whole year`],
      ])),
    ],
    notRight: ['You want one week of a ShortMax title and nothing after.', 'Its shows are what you are after. Ours are new series with African and African American leads, and none is out yet.'],
    faq: [['Is there a ShortMax discount code or a free trial?', 'ShortMax’s App Store listing said nothing about either on 23 Dec 2026, so we cannot say whether one exists. Check the payment screen and your app store’s own offers. We do not sell ShortMax codes.'], ['What did ShortMax’s weekly pass cost?', `The US App Store listed Weekly Pass Pro at ${RIVALS.shortmax.plans[0][1]} and ${RIVALS.shortmax.plans[1][1]} on 23 Dec 2026.`]],
  },
  { id: 'netshort', art: 'address', label: 'NetShort promo code',
    title: 'NetShort promo code and free episodes',
    desc: `NetShort says early episodes are often free and later ones may need coins, a plan, ads or VIP. Its listed prices on 23 Dec 2026, and ours.`,
    h1: `NetShort lists weekly VIP from ${RIVALS.netshort.plans[0][1]}. We plan ${M} a month.`,
    answer: `NetShort’s own questions page says many early episodes are free and later ones may need coins, a plan, ads or VIP. We saw no promo code stated on 23 Dec 2026, which does not rule one out. Weekly VIP was listed from ${RIVALS.netshort.plans[0][1]} to ${RIVALS.netshort.plans[3][1]}.`,
    body: () => [
      sec('Where NetShort starts charging', p('The part that sends people searching for a code is the middle of a story. NetShort’s answer page describes a mix: some episodes open, later ones gated by coins, a plan, watching ads, or VIP.', 'Before buying, look at how many episodes remain and which of those four the next one asks for. That tells you more than any coupon page will.')),
      sec('Four weekly VIP prices', listing('netshort')),
      sec('A plain comparison', vs('netshort', [
        ['Shortest plan', price('netshort', 0), `No weekly plan; ${M} a month`],
        ['Later episodes', 'May need coins, a plan, ads or VIP', `No coins. Without a plan, one ad before each from episode ${OURS.adFromEpisode}`],
      ], 'NetShort from its questions page and US App Store listing, read 23 Dec 2026. Ours planned.')),
    ],
    notRight: ['You like NetShort’s mix of original and licensed shows in HD and it has what you want today.', 'Watching ads already unlocks your episodes there and you are content with that.'],
    faq: [['Is there a NetShort discount code or a free trial?', 'NetShort’s listing and questions page stated neither on 23 Dec 2026, though one may exist. Its questions page does say many early episodes are free, which lets you try a story before you pay. We sell no NetShort codes.'], ['Why does NetShort ask me to pay partway through?', 'Its questions page says many early episodes are free and later ones may need coins, a plan, ads or VIP.']],
  },
  { id: 'dramawave', art: 'seed', label: 'DramaWave promo code',
    title: 'DramaWave promo code: prices listed today',
    desc: `DramaWave listed weekly plans and a ${price('dramawave', 2)} VIP on 23 Dec 2026. No code stated. Our planned price is ${M} a month.`,
    h1: `DramaWave lists ${price('dramawave', 2)}. We plan ${M}.`,
    answer: `DramaWave’s Monthly VIP was listed at ${RIVALS.dramawave.plans[2][1]} in the US App Store on 23 Dec 2026, with weekly plans from ${RIVALS.dramawave.plans[0][1]}. We found no code stated, and cannot say there is none. ${FULL} plans ${M} a month or ${Y} a year.`,
    body: () => [
      sec('The monthly price is the one to notice', p(`A month of DramaWave VIP was listed at ${RIVALS.dramawave.plans[2][1]}. Our planned year is ${Y}, which is close to that single month.`, 'DramaWave says it brings fresh originals every week. Its listing and site told us nothing about codes, rewards or trials, so anything you read elsewhere about them did not come from what we checked.')),
      sec('Plans and purchase offers', listing('dramawave'), p('The listing names its one-time items only “Purchase offer”.')),
      sec('Month for month', vs('dramawave', [
        ['A month', RIVALS.dramawave.plans[2][1], M],
        ['A week', `From ${RIVALS.dramawave.plans[0][1]}`, 'No weekly plan'],
      ])),
    ],
    notRight: ['New originals every week is what keeps you watching. We are starting with six series in planning and have not promised a weekly drop.', 'You want something this month.'],
    faq: [['Is there a DramaWave discount code or a free trial?', 'We found neither stated for DramaWave on 23 Dec 2026, and cannot say there is none. Its listing says a subscription renews and can be cancelled in your account settings, so check the date before you start. We issue no DramaWave codes.'], ['How much is DramaWave VIP a month?', `Monthly VIP was listed at ${RIVALS.dramawave.plans[2][1]} in the US App Store on 23 Dec 2026. Your screen may show a different offer.`]],
  },
  { id: 'afroshorts', art: 'unicorn', label: 'AfroShorts promo code',
    title: 'AfroShorts promo code: what is listed, and our price',
    desc: 'No AfroShorts code here. Its listed Pro price matches our planned one, so see what differs: coins, ads and choosing the ending.',
    h1: `AfroShorts lists ${price('afroshorts', 0)}. Ours costs the same, without coins.`,
    answer: `We saw no AfroShorts promo code or free trial on its App Store or Google Play listings on 23 Dec 2026, which does not prove none exists. Pro was listed at ${price('afroshorts', 0)} or ${price('afroshorts', 1)}, the same as our planned price. Its listings say free content needs no account.`,
    body: () => [
      sec('Free first, before any code', p('The listings say free content is always available without an account. If you want to try AfroShorts without paying, that is the route it describes itself. We found no coupon, so we will not send you to a code site.')),
      sec('Pro plans and coin packs', listing('afroshorts'), p('Coins and Pro are separate purchases. Read which one a screen is asking for before you tap.')),
      sec('The same money, asked for differently', vs('afroshorts', [
        ['Monthly price', RIVALS.afroshorts.plans[0][1], M],
        ['Coins', 'Sold in packs', 'No coins'],
        ['Choosing the ending', 'Not mentioned on what we read', 'You pick it'],
      ]), p('Price is not a reason to choose either of us.')),
    ],
    notRight: ['You want a code for tonight. We have none, and K.E.T. is not open yet.', 'You mostly watch the free content. Keep doing that.', 'You want short work from many African creators, which AfroShorts gathers and we do not.'],
    faq: [['Is there an AfroShorts discount code or a free trial?', 'Neither is stated on the App Store or Google Play listings we read on 23 Dec 2026, though one may exist. Free content is there without an account. We sell no AfroShorts codes.'], ['Do you have anything to do with AfroShorts?', 'No. We are not affiliated with AfroShorts and sell nothing of theirs.']],
  },
];

// ---- cancel pages -----------------------------------------------------------
const CANCEL = [
  { id: 'reelshort', after: `ReelShort bills by the week. If that is the reason you are leaving, ${FULL} plans a monthly and a yearly choice only, ${M} or ${Y}, and no weekly one.`, note: 'Check which of these matches the charge on your statement before you cancel.', notRight: ['You are half-way through a ReelShort story and want the ending more than you want to save. Finish it first, then cancel.', 'You want new titles tonight. Our app is still being built.'],
    title: 'How to cancel ReelShort: iPhone, Android and web',
    desc: 'Cancel a ReelShort subscription on iPhone, Android or the web, step by step, with what ReelShort’s own listing and terms add about timing.',
    answer: 'To cancel ReelShort, end the subscription where you pay for it: Apple, Google or your ReelShort account. ReelShort’s listing asks iPhone users to cancel at least 24 hours before renewal, and its terms say by the day before billing. Deleting the app does not stop the charge.',
    own: ['ReelShort’s listing text says billing is weekly, so the next charge can be only days away. Do this as soon as you decide, not at the end of the week.', 'Its web terms add a second route for people who signed up through a ReelShort account: in the app, open the VIP page and follow Subscription Management. We could not confirm a separate website cancel page.', 'After cancelling, look at any coin balance. The terms say coins and virtual goods are non-refundable, so spend what you have if you still want the story.'],
    faq: [['How late can I cancel ReelShort?', 'Its listing says at least 24 hours before renewal on iPhone. Its terms say the day before billing.'], ['Does deleting ReelShort cancel my plan?', 'No. Cancel the subscription with Apple, Google or in your ReelShort account.']] },
  { id: 'dramabox', after: `DramaBox does not say on its listing how long each membership lasts. Ours is stated up front: ${FULL} is coming soon at a planned ${M} for a month or ${Y} for a year.`, note: 'The listing gives three membership prices and no length for any of them, so read your own receipt for the period.', notRight: ['Your DramaBox membership still has paid days left and you enjoy it. Set the cancel now and keep watching until it lapses.', 'You want a large catalogue in many genres. Six series in planning is a small shelf.'],
    title: 'How to cancel DramaBox before it renews',
    desc: 'Steps to cancel a DramaBox membership on iPhone, Android or the web, plus the one-day notice DramaBox’s terms ask for.',
    answer: 'Cancel DramaBox with whoever takes the money: Apple, Google, or the route shown under Membership Management in the app. DramaBox’s terms ask you to cancel at least one day before renewal. They say your access then runs to the end of the period already paid for.',
    own: ['DramaBox’s terms send you to Membership Management inside the app, which then points you to the steps for the place you bought from. If you are unsure whether Apple, Google or DramaBox bills you, that screen is the quickest way to find out.', 'Because the listing shows membership prices without a period, check your receipt email for the renewal date. It tells you how long you have.', 'Coins are separate from a membership. Cancelling stops the renewal; the terms say coins have no cash value.'],
    faq: [['Where is Membership Management?', 'DramaBox’s terms say it is in the app. It leads you to the steps for where you bought the membership.'], ['Do I lose access when I cancel?', 'Its terms say access runs to the end of the period you paid for.']] },
  { id: 'goodshort', after: `Some people keep a weekly pass running out of habit. ${FULL}, coming soon, has no weekly plan to forget: it is planned at ${M} monthly or ${Y} yearly.`, note: 'Three weekly prices appear on the listing. Your receipt shows which one you agreed to.', notRight: ['GoodShort’s daily check-ins keep you in coins and you like collecting them. We plan no coins at all, so there is nothing to collect here.', 'You want something on your screen this week. We have no release date to give.'],
    title: 'How to cancel GoodShort, step by step',
    desc: 'Cancel GoodShort through Google Play, iPhone Settings or Apple on the web. What GoodShort says about notice and part-used weeks.',
    answer: 'GoodShort’s Google Play listing gives the path: Play Store, your profile picture, Payments and subscriptions, Subscriptions, GoodShort, cancel. On iPhone it is Settings, your name, Subscriptions. The listing asks for 24 hours’ notice and says you cannot cancel part of a period.',
    own: ['GoodShort says there is no mid-period cancellation. In plain words: what you already paid for stays paid, and cancelling stops the next charge.', 'Its plans are weekly, so set the reminder today. If your VIP is being stretched by check-in points, those are a separate thing from the paid renewal, and turning off renewal is what ends the billing.', 'On Android, the fastest way is the Play Store app itself: tap the round profile picture at the top right and follow the path above.'],
    faq: [['Can I get the rest of my GoodShort week back?', 'GoodShort says there is no cancellation partway through a period. We cannot promise a refund; ask the store that billed you.'], ['How much notice does GoodShort ask for?', 'Its listing says to cancel 24 hours before the period ends.']] },
  { id: 'shortmax', after: `Would one bill a month suit you better than a pass every seven days? That is how ${FULL} is planned, ${M} monthly or ${Y} yearly, coming soon.`, note: 'The pass renews; the one-time amounts below do not.', notRight: ['You only bought one-time packs on ShortMax. There is no renewal to stop, so there is nothing to switch from.', 'You need shows that exist today. Ours are still being planned.'],
    title: 'How to cancel ShortMax and the Weekly Pass',
    desc: 'Stop a ShortMax Weekly Pass Pro renewing: iPhone, Android and web steps, and the Manage Membership screen ShortMax mentions.',
    answer: 'Stop ShortMax renewing from your store account: on iPhone, open Settings, your Apple ID, then Subscriptions. ShortMax asks for 24 hours’ notice before the renewal. Its listing also points to Manage Membership inside the app. Removing the app from your phone leaves the pass running.',
    own: ['The plan sold on the listing is the Weekly Pass Pro. A week goes quickly, so cancel right after you subscribe if you only want one; a cancelled plan normally runs to the end of what you paid.', 'If you cannot find ShortMax in your store’s subscription list, open Manage Membership in the app. It may be billed somewhere other than the store account you are looking at, or under a second Apple ID or Google account.', 'One-time buys on ShortMax are not subscriptions. They do not renew and there is nothing to cancel for them.'],
    faq: [['Why is ShortMax not in my subscriptions list?', 'You may be signed in to a different Apple or Google account from the one that bought the pass. Check the receipt email for the address.'], ['Does ShortMax need notice?', 'Its listing says 24 hours before renewal.']] },
  { id: 'netshort', after: `Stories with African and African American leads are what ${FULL} is being built around, coming soon, at a planned ${M} a month or ${Y} a year.`, note: 'Match the amount on your last receipt to one of these rows.', notRight: ['You mostly watch NetShort’s open early episodes and pay nothing. Keep doing that; it costs less than any plan.', 'You want to try before you pay us. There is nothing to try here yet.'],
    title: 'How to cancel NetShort VIP',
    desc: 'Cancel NetShort VIP on iPhone, Android or the web. NetShort’s listing asks for 24 hours’ notice before the next weekly charge.',
    answer: 'NetShort VIP is cancelled in your phone’s store account. On iPhone go to Settings, your name, Subscriptions, NetShort, then cancel; its listing asks you to do that 24 hours before renewal. On Android use Google Play’s subscriptions page. Check the confirmation shows an end date.',
    own: ['Four weekly VIP prices are listed for NetShort, so before you cancel, note which one you are on. That helps if a later charge looks wrong and you need to ask the store about it.', 'NetShort’s agreement pages were closed to our automated reader, so we rely only on its App Store listing and questions page here. If you bought outside a store, check your NetShort account and receipt.', 'After cancelling, early episodes that are open to everyone should not depend on VIP. Later ones may ask for coins, ads or a plan again.'],
    faq: [['When should I cancel NetShort?', 'At least 24 hours before the renewal date, according to its listing.'], ['How do I know it worked?', 'The subscription shows an expiry date and no cancel button, or your store emails a confirmation.']] },
  { id: 'mansa', after: `If the bill is why you are leaving, compare first: ${FULL} is coming soon at a planned ${Y} a year, with no coins.`, note: 'Premium renews; coin packs are bought once.', notRight: ['You use Mansa for its films and live TV. We plan neither.', 'You only ever bought coins. There is no subscription to cancel.', 'You need shows today. Ours are still being planned.'],
    title: 'How to cancel Mansa Premium',
    desc: 'Stop Mansa Premium renewing on iPhone or Android, and what Mansa’s own terms and payments page say about cancelling and coins.',
    answer: 'Cancel Mansa Premium where you pay for it. Mansa’s terms say subscriptions renew unless cancelled and are managed through your platform provider, so use your iPhone’s Subscriptions list or Google Play. We found no cancel steps of Mansa’s own on its terms or payments page on 23 Dec 2026.',
    own: ['Mansa’s payments page names three payment routes: Apple, Google Play, and Stripe on the web. Your receipt shows which one took your money. If it was the website, we could not confirm a cancel step there, so write to Mansa and keep a copy of what you send.', 'Cancelling Premium is separate from coins. Mansa’s terms say coin purchases are final and non-refundable unless the law requires otherwise.'],
    faq: [['Where do I cancel if I paid on Mansa’s website?', 'Neither page we read gives the step. Check your Mansa account and your receipt, and contact Mansa if you cannot find it.'], ['Are coins refunded when I cancel Mansa?', 'Mansa’s terms say coin purchases are non-refundable except where the law requires.']] },
  { id: 'dramawave', after: `One listed month of DramaWave VIP and one planned year of K.E.T. are close in price. ${FULL} is coming soon at ${M} a month or ${Y} a year.`, note: 'Two weekly prices and one monthly price are listed.', notRight: ['You only took a one-time purchase offer. Nothing is renewing.', 'You want a large library in many languages. DramaWave has that and we will not.', 'You want something to watch this week.'],
    title: 'How to cancel DramaWave VIP',
    desc: 'Stop DramaWave VIP renewing, weekly or monthly, on iPhone, Android or the web, before the next charge arrives.',
    answer: 'DramaWave says its subscriptions renew automatically and can be managed or cancelled at any time in your account settings. On iPhone that is Settings, your name, then Subscriptions; on Android, Google Play’s subscriptions page. Cancel before the renewal date and look for an end date.',
    own: [`Check first whether you are on a weekly plan or Monthly VIP. At ${RIVALS.dramawave.plans[2][1]}, a forgotten month is the costly one.`, 'The listing names no notice period. Do not cut it fine: cancel a day or more early and keep the store’s confirmation email.', 'DramaWave lists offline downloads. Do not assume saved episodes still play once the plan ends.'],
    faq: [['Does deleting DramaWave cancel VIP?', 'No. Removing an app does not stop a subscription billed by your app store. Cancel it in the subscriptions list.'], ['How much notice does DramaWave need?', 'The listing we read on 23 Dec 2026 states none. Cancel before the renewal date your store shows.']] },
  { id: 'afroshorts', after: `If you want to choose how a story ends, that is part of what ${FULL} is planned around. It is coming soon, at the same monthly price as Pro.`, note: 'Pro renews; coin packs are bought once.', notRight: ['You back African creators through AfroShorts and want to keep doing so.', 'You watch only the free content. There is nothing to cancel.', 'You are looking for a lower price. Ours is not lower.'],
    title: 'How to cancel AfroShorts Pro',
    desc: 'Stop AfroShorts Pro Monthly or Yearly renewing. Its listing says subscriptions go through Apple in-app purchase; Android steps too.',
    answer: 'AfroShorts’ App Store listing says its subscription is bought through Apple in-app purchase, so on iPhone cancel it under Settings, your name, then Subscriptions. If Google takes your payment, use Google Play’s subscriptions page. The listing says free content needs no account, so cancelling need not end your watching.',
    own: ['There are two plans to look for, Pro Monthly and Pro Yearly. A yearly one renews rarely and is easy to forget, so note the date your store shows.', 'The App Store listing links Apple’s standard licence agreement as its terms of use. We found no refund or cancel rules of AfroShorts’ own there.'],
    faq: [['Will I lose my AfroShorts watchlist if I cancel?', 'Its listing says signing in saves your watchlist. It does not say what happens after a plan ends.'], ['Can I still watch AfroShorts after cancelling?', 'Its listing says free content is always available without an account.']] },
];

const steps = (name) => `<div class="howto">
<h2>On iPhone</h2><ol class="steps"><li>Open <strong>Settings</strong>.</li><li>Tap your name, then <strong>Subscriptions</strong>.</li><li>Pick ${name}.</li><li>Tap <strong>Cancel Subscription</strong>. No button, or a red expiry line, means it is already cancelled.</li></ol>
<h2>On Android</h2><ol class="steps"><li>Go to <a href="https://play.google.com/store/account/subscriptions" rel="noopener">play.google.com/store/account/subscriptions</a> on the right Google account.</li><li>Pick ${name}.</li><li>Cancel and follow the prompts.</li></ol>
<h2>On the web, if Apple bills you</h2><ol class="steps"><li>Sign in at <a href="https://account.apple.com" rel="noopener">account.apple.com</a>.</li><li>Open <strong>Subscriptions</strong> and follow the prompts for ${name}.</li></ol>
<p>These work only when Apple or Google takes the payment. We cannot promise a refund.</p></div>`;

// ---- alternatives -----------------------------------------------------------
const ALTS = [
  { id: 'reelshort', art: 'crown', label: 'ReelShort alternatives',
    title: 'ReelShort alternatives and apps like ReelShort',
    desc: `Apps like ReelShort with their listed prices on 23 Dec 2026, and a planned one with no weekly plan and no coins.`,
    h1: `A ReelShort alternative with no weekly plan: ${M} a month, planned.`,
    answer: `Apps like ReelShort include DramaBox, GoodShort, ShortMax, NetShort and DramaWave, plus Mansa and AfroShorts for Black and African stories. All are open today. ${FULL} is coming soon, planned at ${M} a month with no coins, for people tired of weekly charges.`,
    body: () => [
      sec('Apps like ReelShort, with what each listed', table(`Lowest subscription price as ${LISTED}.`, ['App', 'Lowest listed plan', 'Worth knowing'], [
        ['GoodShort', price('goodshort', 0), 'Check-in points extend VIP, by its own account'],
        ['NetShort', price('netshort', 0), 'Says early episodes are often free'],
        ['DramaWave', price('dramawave', 0), 'Says it adds originals weekly'],
        ['ShortMax', price('shortmax', 0), 'Weekly Pass Pro'],
        ['DramaBox', `${RIVALS.dramabox.plans[0][1]}, period not stated`, 'Says subscribers watch without ads'],
        ['Mansa', price('mansa', 0), 'Black stories, creator-led'],
        ['AfroShorts', price('afroshorts', 0), 'African stories, same price as ours'],
      ])),
      sec('Us against ReelShort', vs('reelshort', [
        ['Billing', 'Weekly, per its listing', 'Monthly or yearly only'],
        ['Stated weekly price', RIVALS.reelshort.plans[0][1], 'None'],
        ['Coins', 'Yes', 'No coins'],
        ['Who leads the story', 'Not stated on what we read', 'African and African American leads'],
      ]), p('The six series we have in planning cover a family business, a megachurch phone line, a wedding in Houston, a start-up’s second books, a 1956 search and a will from an English family.')),
    ],
    notRight: ['You want hundreds of titles. ReelShort is large and open, and we are neither yet.', 'You like the exact kind of story ReelShort makes. Stay; nothing here replaces those shows.'],
    faq: [['What is the closest app to ReelShort?', 'DramaBox, GoodShort, ShortMax, NetShort and DramaWave all sell short upright dramas. Which fits best depends on the stories you like.'], ['Is K.E.T. available like ReelShort is?', 'Not yet. It is coming soon to the App Store and Google Play.']],
  },
  { id: 'dramabox', art: 'lagos', label: 'DramaBox alternatives',
    title: 'DramaBox alternatives with Black actors and African stories',
    desc: `Looking for a DramaBox alternative with Black leads? Where AfroShorts, Mansa and our planned service stand, with listed prices.`,
    h1: 'Looking past DramaBox for Black leads? Six series planned, no coins.',
    answer: `If you want short dramas with Black actors, look at Mansa, which carries Black stories, and AfroShorts, which carries African ones; both are open now. ${FULL} is coming soon with African and African American leads in all six planned series, without coins.`,
    body: () => [
      sec('Three places to look', table(`Prices as ${LISTED}.`, ['Service', 'What it says it is', 'Price'], [
        ['Mansa', 'Black stories from creators; series start free', `${price('mansa', 0)} or ${price('mansa', 1)}`],
        ['AfroShorts', 'Home of African short drama', `${price('afroshorts', 0)} or ${price('afroshorts', 1)}`],
        ['K.E.T.', 'African and African American leads; coming soon', `${PLANNED}`],
      ]), p('We name the other two because they exist today and serve the same wish. AfroShorts lists the same monthly and yearly price as our plan, so price is no reason to pick one over the other.')),
      sec('Against DramaBox itself', vs('dramabox', [
        ['Coins', 'Its terms describe coins', 'No coins'],
        ['Weekly billing', 'Possible, per its terms', 'Never'],
        ['Promise about who leads', 'None found on what we read', 'Every planned series'],
      ], 'DramaBox from its terms and listing, read 23 Dec 2026. Ours planned.'), p('We make no claim about who appears in DramaBox’s shows. It has far more than we could check.')),
    ],
    notRight: ['You want to watch today: choose Mansa or AfroShorts.', 'You want real actors on screen. Our series will be made with AI and the people are not real.'],
    faq: [['Which short drama apps have Black actors?', 'Mansa presents itself around Black stories and AfroShorts around African ones. K.E.T. plans African and African American leads in all six of its series.'], ['Are K.E.T.’s actors real people?', 'No. The series will be made with AI, and the people you see are not real.']],
  },
  { id: 'mansa', art: 'unicorn', label: 'Mansa alternatives',
    title: 'Mansa alternatives: compare the yearly price',
    desc: `Mansa listed ${price('mansa', 1)}; AfroShorts ${price('afroshorts', 1)}; our plan is ${Y}. What each offers for Black stories.`,
    h1: `A Mansa alternative: ${Y} a year planned, against ${RIVALS.mansa.plans[1][1]} listed.`,
    answer: `Two Mansa alternatives for Black and African stories are AfroShorts, open today at ${price('afroshorts', 1)}, and ${OURS.name}, coming soon at a planned ${Y} a year with no coins. Mansa listed ${price('mansa', 1)} on 23 Dec 2026.`,
    body: () => [
      sec('The yearly maths', vs('mansa', [
        ['A year, up front', RIVALS.mansa.plans[1][1], Y],
        ['Month by month', RIVALS.mansa.plans[0][1], M],
        ['Coins', 'Earned or bought', 'None'],
      ])),
      sec('If you want it today', p(`AfroShorts is the other choice to know. It lists ${price('afroshorts', 0)} or ${price('afroshorts', 1)}, has coin packs from ${RIVALS.afroshorts.packs[0][1]}, and says some content is open without an account.`, 'Mansa itself has things we do not plan: live TV and films it says are free, and rewards for comments and streaks. If those are what you enjoy, an alternative may not suit you.')),
      sec('What we are planning instead', p(`Serial stories built to be followed to an ending you choose. ${ENDINGS} Each series is planned at ${OURS.episodes} episodes. Without a plan, one ad plays before each from episode ${OURS.adFromEpisode}; with a plan there are none.`)),
    ],
    notRight: ['You watch Mansa for creators you already follow.', 'You want free films and live TV, which Mansa says it has.', 'You would rather not watch anything made with AI.'],
    faq: [['Is there something like Mansa that costs less a year?', `AfroShorts listed ${price('afroshorts', 1)} and K.E.T. is planned at ${Y}. Only AfroShorts is open today.`], ['Does Mansa have a monthly plan?', `Yes, listed at ${price('mansa', 0)} on 23 Dec 2026.`]],
  },
  { id: 'goodshort', art: 'heir', label: 'GoodShort alternatives',
    title: 'GoodShort alternatives without a weekly bill',
    desc: 'Tired of GoodShort’s weekly plans? Which apps list a monthly price, and what our planned service offers instead.',
    h1: `GoodShort lists weekly plans. Ours are monthly or yearly, planned.`,
    answer: `For a GoodShort alternative that bills by the month, Mansa lists ${price('mansa', 0)}, AfroShorts ${price('afroshorts', 0)} and DramaWave ${price('dramawave', 2)}. ${FULL} plans ${M} a month or ${Y} a year and no weekly plan at all, but it is not out yet.`,
    body: () => [
      sec('Who lists a monthly price', table(`Monthly plans as ${LISTED}. An app missing here listed none that we could read.`, ['App', 'Monthly', 'Open today'], [
        ['Mansa', RIVALS.mansa.plans[0][1], 'Yes'],
        ['AfroShorts', RIVALS.afroshorts.plans[0][1], 'Yes'],
        ['DramaWave', RIVALS.dramawave.plans[2][1], 'Yes'],
        ['K.E.T.', `${M} planned`, 'Not yet'],
      ])),
      sec('What changes if you leave GoodShort', p('You give up its check-in points and whatever you are part way through. You may gain a bill that arrives once a month instead of every seven days, which is easier to notice and to stop.', 'Before moving, cancel the GoodShort renewal; our page on that has the steps. Then pick by the stories, not only the price.'), p('<a href="/compare/cancel-goodshort/">How to cancel GoodShort</a>')),
      sec('Against GoodShort', vs('goodshort', [
        ['Weekly price', `From ${RIVALS.goodshort.plans[0][1]}`, 'No weekly plan'],
        ['Coins', `Packs up to ${RIVALS.goodshort.packs[4][1]}`, 'No coins'],
      ])),
    ],
    notRight: ['A week at a time suits your budget better than a month.', 'You already pay GoodShort nothing because check-ins cover you.'],
    faq: [['Is there a GoodShort alternative billed monthly?', 'Mansa, AfroShorts and DramaWave listed monthly plans on 23 Dec 2026. K.E.T. plans one.'], ['Should I cancel GoodShort first?', 'Yes, if you are moving, so the weekly renewal does not keep charging.']],
  },
  { id: 'shortmax', art: 'unicorn', label: 'ShortMax alternatives',
    title: 'ShortMax alternatives: apps like ShortMax by story',
    desc: 'Apps like ShortMax by the stories each says it carries, with listed prices on 23 Dec 2026, and a planned one with Black and African leads.',
    h1: 'A ShortMax alternative with African and African American leads, planned.',
    answer: `Apps like ShortMax include DramaBox, ReelShort, NetShort and DramaWave. For Black and African stories, look at Mansa and AfroShorts, open today. ${FULL} is coming soon with African and African American leads, planned at ${M} a month rather than by the week.`,
    body: () => [
      sec('Start with the stories you want', table(`Lowest listed plan as ${LISTED}.`, ['App', 'What its listing says about stories', 'Lowest plan'], [
        ['ShortMax', 'American, Korean, Chinese and Japanese series; says 50,000+ titles', price('shortmax', 0)],
        ['DramaWave', 'Says 30,000+ dramas in 18 languages', price('dramawave', 0)],
        ['NetShort', 'Romance, revenge, werewolf, fantasy and mystery', price('netshort', 0)],
        ['Mansa', 'Black stories, creator-led', price('mansa', 0)],
        ['AfroShorts', 'African short dramas and series', price('afroshorts', 0)],
      ])),
      sec('Where we differ from ShortMax', vs('shortmax', [
        ['Billing', 'Weekly Pass Pro', 'Monthly or yearly'],
        ['Size', 'A very large library, by its count', 'Six series in planning'],
        ['Offline and Picture-in-Picture', 'Listed', 'Not announced'],
      ]), p('The middle row is the honest one. ShortMax is huge and open. We are small and not open yet, and what we are building around is who leads the story.')),
    ],
    notRight: ['You want an endless library tonight.', 'You watch offline or in a floating window, which ShortMax lists and we have not announced.', 'Korean, Chinese or Japanese series are what you come for.'],
    faq: [['What apps are similar to ShortMax?', 'DramaBox, ReelShort, NetShort and DramaWave also sell short upright dramas. Mansa and AfroShorts focus on Black and African stories.'], ['Is there a ShortMax alternative with no weekly pass?', 'Mansa, AfroShorts and DramaWave listed monthly plans on 23 Dec 2026. K.E.T. plans monthly and yearly only, and is not open yet.']],
  },
  { id: 'netshort', art: 'lagos', label: 'NetShort alternatives',
    title: 'NetShort alternatives: what you can watch before paying',
    desc: 'Apps like NetShort, and what each says you can watch without paying. Prices as listed on 23 Dec 2026, with one planned service.',
    h1: 'A NetShort alternative: know what is free before you start.',
    answer: `If NetShort’s paywall mid-story is the problem, compare what each app says is free. NetShort says many early episodes are, Mansa says every series starts free, and AfroShorts offers free content without an account. ${FULL}, coming soon, plans six free episodes per series.`,
    body: () => [
      sec('What each says you get without paying', table('From listings and questions pages read on 23 Dec 2026.', ['App', 'Without paying', 'Lowest plan'], [
        ['NetShort', 'Many early episodes; later ones may need coins, a plan, ads or VIP', price('netshort', 0)],
        ['Mansa', 'Every series starts free', price('mansa', 0)],
        ['AfroShorts', 'Free content without an account', price('afroshorts', 0)],
        ['GoodShort', 'Check-in points that extend VIP', price('goodshort', 0)],
        [`${OURS.name}, planned`, `Episodes 1 to ${OURS.adFromEpisode - 1} with no ads, then one ad before each`, `${M} a month`],
      ])),
      sec('Us against NetShort', vs('netshort', [
        ['Later episodes without a plan', 'Coins, ads or VIP, its page says', 'Free with one ad before each'],
        ['Billing', 'Weekly VIP', 'Monthly or yearly'],
        ['Coins', 'Named on its questions page', 'No coins'],
      ]), p(ENDINGS)),
      sec('If you stop where the free episodes stop', p('Nothing says you have to pay anyone. Watching only what is open on several apps costs your time and nothing else.')),
    ],
    notRight: ['You love NetShort’s werewolf and fantasy stories. Ours are family, faith, romance, money, mystery and inheritance dramas.', 'You want offline downloads, which NetShort lists for supported content.', 'You need something open today.'],
    faq: [['Which short drama apps let you watch free?', 'On 23 Dec 2026, NetShort described free early episodes, Mansa a free start to every series and AfroShorts free content without an account. Each sets its own limits.'], ['Will K.E.T. be free to watch?', 'Partly, as planned: the first six episodes of every series with no ads. Without a plan, one ad plays before each episode after that, and an ending is $0.99, up to three across all series.']],
  },
  { id: 'dramawave', art: 'heir', label: 'DramaWave alternatives',
    title: 'DramaWave alternatives with a smaller monthly bill',
    desc: `DramaWave listed ${price('dramawave', 2)} for Monthly VIP. See other apps that list a monthly plan, and one planned at ${M}.`,
    h1: `A DramaWave alternative: ${M} a month planned, against ${RIVALS.dramawave.plans[2][1]} listed.`,
    answer: `Among the apps we read, Mansa and AfroShorts also list monthly plans, at ${price('mansa', 0)} and ${price('afroshorts', 0)}. DramaWave listed ${price('dramawave', 2)} on 23 Dec 2026. ${FULL} is coming soon, planned at ${M} a month or ${Y} a year, with no coins.`,
    body: () => [
      sec('Apps that list a price for a month', table(`Figures as ${LISTED}.`, ['App', 'A month', 'A year'], [
        ['DramaWave', RIVALS.dramawave.plans[2][1], 'None listed'],
        ['Mansa', RIVALS.mansa.plans[0][1], RIVALS.mansa.plans[1][1]],
        ['AfroShorts', RIVALS.afroshorts.plans[0][1], RIVALS.afroshorts.plans[1][1]],
        [`${OURS.name}, planned`, M, Y],
      ]), p('ReelShort, DramaBox, GoodShort, ShortMax and NetShort listed weekly plans or showed no period, so they are not in this table.')),
      sec('One month against one year', p(`${RIVALS.dramawave.plans[2][1]} is the listed price of a DramaWave month. Our planned year is ${Y}. That compares two price tags, not two libraries: DramaWave says it has more than 30,000 dramas, and we have six series in planning.`)),
      sec('Us against DramaWave', vs('dramawave', [
        ['A month', RIVALS.dramawave.plans[2][1], M],
        ['Weekly billing', 'Yes, listed', 'No weekly plan'],
        ['Offline viewing', 'Yes, per its listing', 'Not announced'],
      ])),
    ],
    notRight: ['You download episodes to watch offline.', 'You want subtitles in Spanish, French, German, Japanese or Korean, which DramaWave lists.', 'You like comments on screen while you watch.'],
    faq: [['Which short drama apps bill monthly?', 'On 23 Dec 2026 we saw monthly plans listed by DramaWave, Mansa and AfroShorts. K.E.T. plans one too.'], ['Can I use a DramaWave alternative from K.E.T. today?', 'No. K.E.T. is coming soon to the App Store and Google Play. DramaWave is open now.']],
  },
  { id: 'afroshorts', art: 'seed', label: 'AfroShorts alternatives',
    title: 'AfroShorts alternatives: more African short dramas',
    desc: 'AfroShorts and K.E.T. share a price. See how coins, plans and endings differ, and where else Black and African short dramas are.',
    h1: 'An AfroShorts alternative without coins, where you pick the ending.',
    answer: `For African and Black short dramas besides AfroShorts, look at Mansa, open now, and ${FULL}, coming soon. K.E.T. plans the same monthly price as AfroShorts, so price is no reason to switch. What differs is no coins, a plan with no ads, and choosing the ending.`,
    body: () => [
      sec('Besides AfroShorts', table('As read on 23 Dec 2026.', ['Service', 'What it centers', 'A month', 'Open now'], [
        ['AfroShorts', 'African originals and licensed titles, plus links elsewhere', RIVALS.afroshorts.plans[0][1], 'Yes'],
        ['Mansa', 'Black stories, creator-led, with films and live TV', RIVALS.mansa.plans[0][1], 'Yes'],
        [OURS.name, 'Serial dramas with African and African American leads', `${M} planned`, 'Coming soon'],
      ])),
      sec('Same price, different deal', vs('afroshorts', [
        ['A year', RIVALS.afroshorts.plans[1][1], Y],
        ['Coins', 'Sold in packs', 'No coins'],
        ['Choosing how it ends', 'Not mentioned on what we read', 'You pick the ending'],
      ]), p(ENDINGS)),
      sec('What AfroShorts does that we do not plan', p('AfroShorts also gathers African short work from around the web and links you to the source, and lets you follow creators. If finding new African voices is the point for you, stay with it, or use both.')),
    ],
    notRight: ['You want work from many independent African creators. Ours is a small set of series made with AI.', 'You want something to watch today.', 'You would rather not watch anything made with AI.'],
    faq: [['Is there an app like AfroShorts?', 'Mansa carries Black stories and is open now. K.E.T. is planned around African and African American leads and is coming soon.'], ['Is K.E.T. cheaper than AfroShorts?', `No. AfroShorts listed, and K.E.T. plans, ${M} a month and ${Y} a year.`]],
  },
];

// ---- page assembly ----------------------------------------------------------
function sources(id, cancel) {
  const r = RIVALS[id];
  const list = [{ label: `${r.name} on the US App Store`, ...r.price }, r.terms, r.payments, r.play, ...(cancel ? Object.values(STORE_HELP) : [])].filter(Boolean);
  return `<section class="sources"><h2>Where this comes from</h2><ul>${list.map((s) => `<li><a href="${esc(s.url)}" rel="noopener">${esc(s.label)}</a>, checked ${day(s.checked)}</li>`).join('')}</ul>
<p>Listings and offers change and can differ by person. The price on your own screen is the one you pay. Names belong to their owners. ${OURS.name} has no link with them.</p></section>`;
}

const notRightBlock = (items) => sec('When we are not the right choice', `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`);
const soonLine = `<p class="soonline">Coming soon · ${PLANNED}</p>`;

export function rivalPages() {
  const all = [];
  const add = (slug, group, o) => all.push({ path: `/compare/${slug}/`, group, ...o });

  add('short-drama-app-prices', 'Prices', {
    label: 'What short drama apps cost',
    title: 'What short drama apps cost: listed prices side by side',
    desc: 'ReelShort, DramaBox, Mansa, GoodShort, ShortMax, NetShort, DramaWave and AfroShorts: what each listed on 23 Dec 2026, next to our planned price.',
    h1: 'What short drama apps list, side by side.',
    body: () => {
      const ids = Object.keys(RIVALS);
      const faq = [['Which short drama apps charge by the week?', 'On 23 Dec 2026, ReelShort, GoodShort, ShortMax, NetShort and DramaWave listed weekly prices, and DramaBox’s terms mention weekly billing.'], ['What does it cost to finish one series?', 'None of the listings or terms we read says. We could not confirm it for any of the eight.'], ['Is any app the same price as K.E.T.?', `Yes. AfroShorts listed ${price('afroshorts', 0)} and ${price('afroshorts', 1)}, the same as our plan.`]];
      return { faq, html: `<p class="answer">Short drama apps listed plans from ${price('afroshorts', 0)} to ${price('dramawave', 2)} on 23 Dec 2026, and several bill by the week, up to ${price('netshort', 3)}. Most also sell coins or one-time packs. ${FULL} is coming soon, planned at ${M} a month with no coins.</p>
${sec('Subscriptions and packs', table(`As ${LISTED}. “Not stated” means the listing gives no period.`, ['App', 'Subscriptions', 'Coins or one-time buys'], [
        ...ids.map((id) => [RIVALS[id].name, RIVALS[id].plans.map(([, a, per]) => `${a}${per ? ' ' + per : ' (period not stated)'}`).join(', '), RIVALS[id].packs.map(([, a]) => a).join(', ')]),
        ['K.E.T. (planned)', `${M} a month, ${Y} a year`, `No coins. ${ENDINGS}`],
      ]))}
${sec('How to read the table', p('A weekly price looks small and adds up four or five times a month. A “membership” with no period could be any length, so check before you pay. Coin totals are the hardest to judge, because no listing we read says what finishing a story takes.', 'So we do not say which app costs least to finish a series. Nobody we checked publishes enough to know.'))}
${sec('Our side of it', p(`${OURS.name} plans ${OURS.episodes} episodes a series without coins, a plan that gets every episode and every ending with no ads, one ad before each from episode ${OURS.adFromEpisode} for people without a plan, and no weekly plan. ${ENDINGS}`, 'The other eight are open today. We are not.'))}
${notRightBlock(['You want something to play this evening: the other apps in this table are already open.', 'You want the lowest monthly figure and nothing else: AfroShorts already matches ours.'])}
${faqBlock(faq)}
<section class="sources"><h2>Where this comes from</h2><ul>${ids.map((id) => `<li><a href="${RIVALS[id].price.url}" rel="noopener">${RIVALS[id].name} on the US App Store</a>, checked ${day(RIVALS[id].price.checked)}</li>`).join('')}</ul>
<p>Names belong to their owners. ${OURS.name} has no link with them.</p></section>` };
    },
    art: 'crown',
    disclaimer: `${OURS.name} is not affiliated with any app named here.`,
  });

  for (const x of PROMO) {
    const n = RIVALS[x.id].name;
    add(`${x.id}-promo-code`, 'Promo codes and free coins', {
      label: x.label, rival: x.id, promo: true, title: x.title, desc: x.desc, h1: x.h1, art: x.art,
      disclaimer: `We don't sell ${n} codes. ${OURS.name} is not affiliated with ${n}.`,
      body: () => ({ faq: x.faq, html: `<p class="answer">${x.answer}</p>\n${x.body().join('\n')}\n${notRightBlock(x.notRight)}\n${faqBlock(x.faq)}\n${sources(x.id)}` }),
    });
  }
  for (const x of CANCEL) {
    const n = RIVALS[x.id].name;
    add(`cancel-${x.id}`, 'How to cancel', {
      label: `Cancel ${n}`, rival: x.id, title: x.title, desc: x.desc, h1: `How to cancel ${n} on iPhone, Android and web`,
      disclaimer: `${OURS.name} is not affiliated with ${n}. We cannot cancel it for you.`,
      first: steps(n),
      body: () => ({ faq: x.faq, html: `<p class="answer">${x.answer}</p>\n${sec(`What ${n} adds`, p(...x.own))}\n${faqBlock(x.faq)}
${sec(`What ${n} listed`, table(x.note, [`${n} item`, 'Price', 'Period'], [...RIVALS[x.id].plans.map(([name, amount, per]) => [name, amount, per || 'not stated']), ...RIVALS[x.id].packs.map(([name, amount]) => [name, amount, 'none listed'])]), p(`Prices as ${LISTED}.`))}
${sec('After you cancel', p(x.after))}
${notRightBlock(x.notRight)}
${sources(x.id, true)}` }),
    });
  }
  for (const x of ALTS) {
    const n = RIVALS[x.id].name;
    add(`${x.id}-alternatives`, 'Alternatives', {
      label: x.label, rival: x.id, title: x.title, desc: x.desc, h1: x.h1, art: x.art,
      disclaimer: `${OURS.name} is not affiliated with ${n}.`,
      body: () => ({ faq: x.faq, html: `<p class="answer">${x.answer}</p>\n${x.body().join('\n')}\n${notRightBlock(x.notRight)}\n${faqBlock(x.faq)}\n${sources(x.id)}` }),
    });
  }

  const related = (me) => {
    const same = all.filter((o) => o !== me && o.rival && o.rival === me.rival);
    const group = all.filter((o) => o !== me && o.group === me.group && !same.includes(o));
    return `<section class="related"><h2>Read next</h2><ul>${[...same, ...group].slice(0, 6).map((o) => `<li><a href="${o.path}">${o.label}</a></li>`).join('')}<li><a href="/compare/">All compare pages</a></li></ul></section>`;
  };

  const pages = all.map((o) => {
    const { faq, html } = o.body();
    const picture = o.art ? `<div class="band">${art(o.art, '', 'loading="lazy"')}<p>A planned series. Made with AI.</p></div>` : '';
    return {
      path: o.path, kind: o.promo ? 'rival promo' : 'rival', title: o.title, desc: o.desc, faq,
      crumbs: [['Compare', '/compare/'], [o.label, o.path]],
      main: `<article>
<section class="first">${soonLine}
<h1>${o.h1}</h1>
<p class="disclaim">${o.disclaimer}</p>
${o.first ?? ''}</section>
${picture}
${html}
${related(o)}
</article>`,
    };
  });

  const groups = [...new Set(all.map((o) => o.group))];
  pages.unshift({
    path: '/compare/', kind: 'info index',
    title: 'Compare short drama apps: prices, codes, cancelling',
    desc: 'Listed prices, promo code facts, cancel steps and alternatives for ReelShort, DramaBox, Mansa, GoodShort, ShortMax, NetShort and DramaWave.',
    crumbs: [['Compare', '/compare/']],
    main: `<section class="lead"><p class="soonline">${SOON}</p>
<h1>Compare short drama apps</h1>
<p class="answer">These pages set out what other short drama apps listed for prices, what they say about codes and free coins, and how to cancel them, each with a link and date. ${FULL} is not out yet; it is planned at ${M} a month with no coins.</p></section>
${groups.map((g) => sec(g, `<ul class="plain">${all.filter((o) => o.group === g).map((o) => `<li><a href="${o.path}">${o.label}</a></li>`).join('')}</ul>`)).join('\n')}`,
  });
  return pages;
}

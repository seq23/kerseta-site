// The one data file: rivals and their listed prices (with link and date), our planned terms, and the series.
// Every dollar amount that appears on the site has to be in this file, or the build stops.
// Rival facts come only from ~/Work/spry/ket-rivals-2026-12-23.md. Re-read a store page before changing its date.

export const OURS = {
  name: 'Kerseta Entertainment Television',
  short: 'K.E.T.',
  tagline: 'TV for the Diaspora',
  monthly: '$4.99',
  yearly: '$39.99',
  episodes: 20,
  adFromEpisode: 7,
  endings: 3,
  ending: '$0.99',
};

export const STORE_HELP = {
  apple: { label: 'Apple: cancel a subscription', url: 'https://support.apple.com/en-us/118428', checked: '2026-12-23' },
  google: { label: 'Google Play: cancel a subscription', url: 'https://support.google.com/googleplay/answer/7018481', checked: '2026-12-23' },
};

const listing = (id) => ({ url: `https://apps.apple.com/us/app/id${id}`, checked: '2026-12-23' });

// plans and packs are [name as listed, price, period]. period '' means the listing does not say.
export const RIVALS = {
  reelshort: {
    name: 'ReelShort',
    gets: 'All of its mini series while you subscribe, its listing says',
    price: listing('1636235979'),
    plans: [['Weekly Subscription', '$22.99', 'a week'], ['“Subscription”', '$19.99', ''], ['“Subscription”', '$24.99', '']],
    packs: [['One-time purchases (contents not stated)', '$4.99, $6.99, $9.99, $19.99', '']],
    terms: { label: 'ReelShort terms', url: 'https://www.reelshort.com/web-terms.html', checked: '2026-12-23' },
  },
  dramabox: {
    name: 'DramaBox',
    gets: 'Ad-free viewing, its listing says',
    price: listing('6445905219'),
    plans: [['“Membership”', '$5.99', ''], ['“Membership”', '$17.99', ''], ['“Membership”', '$19.99', '']],
    packs: [['“Special offer”', '$4.99, $9.99, $19.99', '']],
    terms: { label: 'DramaBox terms', url: 'https://support.dramaboxdb.com/terms.html?language=en', checked: '2026-12-23' },
  },
  mansa: {
    name: 'Mansa',
    gets: 'Not spelled out on what we read',
    price: listing('1628630083'),
    plans: [['Mansa Premium (Monthly)', '$6.99', 'a month'], ['Mansa Premium (Yearly)', '$59.99', 'a year']],
    packs: [['200 coins', '$1.99', ''], ['420 coins', '$3.99', ''], ['660 coins', '$5.99', ''], ['920 coins', '$7.99', '']],
    terms: { label: 'Mansa terms of use', url: 'https://www.mansa.com/terms_of_use', checked: '2026-12-23' },
    payments: { label: 'Mansa payments questions', url: 'https://mansa.com/payments_faq', checked: '2026-12-23' },
  },
  goodshort: {
    name: 'GoodShort',
    gets: 'VIP; the perks are not spelled out on what we read',
    price: listing('6448176203'),
    plans: [['Weekly', '$5.99', 'a week'], ['Weekly', '$9.99', 'a week'], ['Weekly', '$19.99', 'a week']],
    packs: [['500 coins', '$4.99', ''], ['1000 coins', '$9.99', ''], ['1500 coins', '$14.99', ''], ['2000 coins', '$19.99', ''], ['2500 coins', '$24.99', '']],
    terms: { label: 'GoodShort terms of use', url: 'https://www.goodshort.com/term-of-use', checked: '2026-12-23' },
    play: { label: 'GoodShort on Google Play', url: 'https://play.google.com/store/apps/details?id=com.newreading.goodreels', checked: '2026-12-23' },
  },
  shortmax: {
    name: 'ShortMax',
    gets: 'Not spelled out on what we read',
    price: listing('6464002625'),
    plans: [['Weekly Pass Pro', '$9.99', 'a week'], ['Weekly Pass Pro', '$19.99', 'a week']],
    packs: [['One-time buys', '$3.49, $4.99, $9.99, $14.99, $19.99, $24.99', '']],
  },
  netshort: {
    name: 'NetShort',
    gets: 'No ads where available, HD and more episodes in selected series, its listing says',
    price: listing('6504849169'),
    plans: [['Weekly VIP', '$5.99', 'a week'], ['Weekly VIP', '$19.99', 'a week'], ['Weekly VIP', '$24.99', 'a week'], ['Weekly VIP', '$29.99', 'a week']],
    packs: [['One-time purchases', '$6.99, $9.99, $14.99', '']],
    terms: { label: 'NetShort questions page', url: 'https://netshort.com/faq', checked: '2026-12-23' },
  },
  dramawave: {
    name: 'DramaWave',
    gets: '“Exclusive content”, in its listing’s words',
    price: listing('6670430706'),
    plans: [['Weekly', '$7.99', 'a week'], ['Weekly', '$19.99', 'a week'], ['Monthly VIP', '$36.99', 'a month']],
    packs: [['“Purchase offer”', '$6.99, $9.99, $19.99', '']],
  },
  afroshorts: {
    name: 'AfroShorts',
    gets: '“Premium content”, in its listing’s words',
    price: listing('6749025435'),
    plans: [['Pro Monthly', '$4.99', 'a month'], ['Pro Yearly', '$39.99', 'a year']],
    packs: [['100 coins', '$0.99', ''], ['500 coins', '$3.99', ''], ['1500 coins', '$9.99', '']],
    play: { label: 'AfroShorts on Google Play', url: 'https://play.google.com/store/apps/details?id=com.iamwille.afroshorts', checked: '2026-12-23' },
  },
};

// Titles, moods, hooks, cliffs and picture descriptions are the approved home page copy. No new plot facts.
export const SHOWS = [
  { id: 'crown', slug: 'crown-and-coil', mood: 'Family / Power', title: 'Crown & Coil', mark: '<b>Crown</b><em>&amp;</em><b>Coil</b>',
    hook: 'She built the empire. Three children each think her vote is theirs.',
    cliff: 'Then the stepson nobody invited pulls out a chair.',
    alt: 'A silver-haired woman in an emerald gown sits in a velvet chair. Three grown children stand behind her, none of them smiling.' },
  { id: 'seed', slug: 'seed-faith', mood: 'Faith / Thriller', title: 'Seed Faith', mark: '<b>Seed</b><b>Faith</b>',
    hook: 'She only answers the phones. Tonight she has the keys.',
    cliff: 'The office is empty. The phone inside is ringing. It’s her own number.',
    alt: 'A woman in a white suit and white glove holds a ring of old keys in a dark corridor. Far behind her a preacher raises his arms to a crowd.' },
  { id: 'lagos', slug: 'lagos-to-houston', mood: 'Romance / Betrayal', title: 'Lagos to Houston', mark: '<b>Lagos</b><i>to Houston</i>',
    hook: 'She flew in for her wedding. His family had already picked another bride.',
    cliff: 'At the rehearsal, his aunt raises a glass to the fiancée. It isn’t her.',
    alt: 'A bride in ivory lace and a tall headwrap, a tear on her cheek. Behind her, the groom stands with a woman in a red dress on his shoulder.' },
  { id: 'unicorn', slug: 'unicorn', mood: 'Money / Betrayal', title: 'Unicorn', mark: '<b>unicorn</b>',
    hook: 'He made the magazine cover. She found the second set of books.',
    cliff: 'Page one is signed. The signature is hers.',
    alt: 'A woman in gold-rimmed glasses grips a black ledger while a smiling man leans in to her ear. Broken glass hangs in the air.' },
  { id: 'address', slug: 'no-forwarding-address', mood: 'Mystery / 1956', title: 'No Forwarding Address', mark: '<b>No<br>Forwarding<br>Address</b>',
    hook: 'Mississippi to Detroit. Her brother’s letters stopped. She didn’t.',
    cliff: 'A stranger opens the door. He’s wearing the coat she sewed.',
    alt: 'A young woman in a mustard headscarf holds an old card in the snow at night. A man in a long coat stands in the lit doorway behind her.' },
  { id: 'heir', slug: 'the-heir-from-accra', mood: 'Inheritance / Power', title: 'The Heir from Accra', mark: '<b><small>The</small>Heir</b><i>from Accra</i>',
    hook: 'She’s Ghanaian-British. The will gives her a seat in an old English family.',
    cliff: 'Then the family produces a second will.',
    alt: 'A woman in a blue satin gown and a kente sash laughs at the head of a candlelit table, a gold ring on her raised hand. An older woman and two men in evening dress stare from behind her.' },
];

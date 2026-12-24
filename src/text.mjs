// HTML to plain words, for llms.txt and the guards. Our own markup only.
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', uarr: '↑', darr: '↓', times: '×' };
export const unescape = (s) => s.replace(/&(amp|lt|gt|quot|uarr|darr|times);/g, (_, e) => ENT[e]);

export const toText = (html) => unescape(
  html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/?(p|h[1-6]|li|tr|caption|div|section|article|header|footer|nav|ul|ol|table|figure|figcaption|thead|tbody|dialog|main)\b[^>]*>/gi, '\n')
    .replace(/<\/(th|td|a|span|button|small|strong)>/gi, '$& ')
    .replace(/<[^>]+>/g, ''),
).replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{2,}/g, '\n').trim();

// Words a reader or a search engine sees: page text, alt and label text, meta values and structured data.
export const allWords = (html) => {
  const attrs = [...html.matchAll(/\s(?:alt|content|aria-label|data-th)="([^"]*)"/g)].map((m) => unescape(m[1]));
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const title = /<title>([\s\S]*?)<\/title>/.exec(html)?.[1] ?? '';
  return [unescape(title), toText(html.replace(/<title>[\s\S]*?<\/title>/, '')), ...attrs, ...ld].join('\n');
};

export const mainOf = (html) => /<main\b[^>]*>([\s\S]*)<\/main>/.exec(html)?.[1] ?? '';

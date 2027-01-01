// The settings that change between "being built" and "public". One place each.
export default {
  // Where the site will live. No trailing slash. A PUBLIC build refuses the example address.
  SITE_URL: 'https://kerseta-tv.seq-taylor.workers.dev',
  // false: every page says noindex and the sitemap is not announced. Crawling is never blocked.
  PUBLIC: false,
  // Set once a domain exists (same value as SITE_URL). The workers.dev address then 301s every path to it.
  REDIRECT_TO: '',
  // Sequoia's answer, 1 Jan 2027. A PUBLIC build refuses to run while either is empty.
  COMPANY_NAME: 'Redwood Reserve Holdings LLC',
  CONTACT_EMAIL: 'legal@redwoodreserveholdings.com',
};

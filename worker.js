// Used only when REDIRECT_TO is set (see build.mjs): the workers.dev address sends every path to the real domain.
import { headers } from './src/headers.mjs';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname.endsWith('.workers.dev')) {
      return Response.redirect(new URL(url.pathname + url.search, env.REDIRECT_TO).href, 301);
    }
    const found = await env.ASSETS.fetch(request);
    const res = new Response(found.body, found);
    for (const [k, v] of Object.entries(headers(env.PUBLIC === 'true'))) res.headers.set(k, v);
    return res;
  },
};

// Cloudflare Worker entry. Static files are served by the assets binding;
// only /api/* runs this code (see run_worker_first in wrangler.toml).
import * as enquiries from './functions/api/enquiries.js';
import * as instagram from './functions/api/instagram.js';

const routes = { '/api/enquiries': enquiries, '/api/instagram': instagram };
const handlerFor = { GET: 'onRequestGet', HEAD: 'onRequestGet', POST: 'onRequestPost', OPTIONS: 'onRequestOptions' };

export default {
  async fetch(request, env, ctx) {
    const path = new URL(request.url).pathname.replace(/\/+$/, '');
    const route = routes[path];
    if (!route) return env.ASSETS.fetch(request);
    const handler = route[handlerFor[request.method]];
    if (!handler) {
      const allow = Object.entries(handlerFor).filter(([, name]) => route[name]).map(([method]) => method).join(', ');
      return new Response('Method not allowed', { status: 405, headers: { Allow: allow } });
    }
    return handler({ request, env, waitUntil: ctx.waitUntil.bind(ctx) });
  }
};

import { existsSync } from 'node:fs';
import { onRequestGet } from './functions/api/instagram.js';

const vars = new URL('./.dev.vars', import.meta.url);
if (existsSync(vars)) process.loadEnvFile(vars);

// Serve the Pages handler inside ng serve. Instagram credentials stay in Node.
export default {
  '^/api/instagram(?:\\?|$)': {
    async bypass(req, res) {
      if (req.method !== 'GET') {
        res.writeHead(405, {Allow: 'GET'}).end();
        return req.url;
      }
      const request = new Request(new URL(req.url, 'http://localhost'));
      const response = await onRequestGet({request, env: process.env});
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(await response.text());
      return req.url;
    }
  }
};

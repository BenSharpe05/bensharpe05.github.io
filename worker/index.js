// The site's only server code. It sends visitors on the old free address
// (bensharpe.ben-sharpe.workers.dev) to the same page on bensharpe.dev,
// and serves every other request (bensharpe.dev and PR preview links) from the built files.
const OLD_HOST = 'bensharpe.ben-sharpe.workers.dev';
const SITE = 'https://bensharpe.dev';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === OLD_HOST) {
      return Response.redirect(SITE + url.pathname + url.search, 301);
    }
    return env.ASSETS.fetch(request);
  },
};

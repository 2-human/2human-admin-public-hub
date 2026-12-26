/* The company hub, Miloš Milosavljević PR 2human (admin.2-human.com): the thin config (hub-chassis 1.2.0). Identity, tokens, labels, file lists, storage
 * prefix. Menu, old addresses and words: data/company.js and data/core.js. Figures: data/fleet.js and data/accounts.js, built by tools/hub/build-data.mjs
 * from fleet/snapshot.json and the registry. Layout: views.js. Accent: the 2human teal from the 2h-stack brand tokens. */
window.HUB_CONFIG = {
  id: '2human-admin',
  title: 'Miloš Milosavljević PR 2human',
  lang: 'en',
  locale: 'en-GB',
  currency: 'EUR',
  home: '/home',
  theme: 'auto',
  brand: { name: '2human', sub: 'Miloš Milosavljević PR' },
  tokens: { accent: '#197a69', accentSoft: '#e3f1ee' },
  tokensDark: { accent: '#34b29a', accentSoft: '#173a33' },
  storage: { prefix: '2human-admin-hub' },
  modules: ['tables', 'evidence', 'page-frame', 'charts'],   // page-frame: the brands' websites; charts: Finance
  /* the one ordered file list: locally these load as files; on the mirror gate.js runs them from data/bundle.enc */
  data: ['data/core.js?v=ff95cedd90', 'data/fleet.js?v=7b5860047f', 'data/consultants.js?v=7128f783da', 'data/topics.js?v=089e5ea863', 'data/answers.js?v=8efd5732ed', 'data/library-map.js?v=1c84078306', 'data/ops.js?v=0aaedb2c5b', 'data/website.js?v=da3214cc7a', 'data/website-words.js?v=e4c2551cd7', 'data/brands.js?v=0f659d7199', 'data/company.js?v=028d4b6d93'],   // website.js: tools/website/build-hub-data.mjs
  dataOptional: ['data/accounts.js?v=8502ded125'],
  views: ['views.js?v=ea131682a9', 'actions.js?v=c2dee3ec7f', 'map-views.js?v=e3f098b11e', 'invoice-doc.js?v=ae81e4326c', 'ops.js?v=75791fa4de', 'website.js?v=1772555d7b', 'brand-switch.js?v=7e535ce1b6', 'client.js?v=baf58ab7a4', 'company.js?v=a07a4948f5', 'brands.js?v=50b83664ea', 'home.js?v=10440604ca'],
  labels: {
    /* the sign-in gate (gate.js): the only words a signed-out visitor sees, so they live here, not in the bundle */
    gateTitle: '2human admin',
    gatePrompt: 'Sign in with your 2human email. We send you a one-time link; open it in this browser and the hub opens.',
    gateEmail: 'Your work email', gateSend: 'Email me a sign-in link', gateSending: 'Sending…',
    gateSent: 'Check your inbox for a sign-in link (from Firebase; look in spam if it does not arrive) and open it in this browser.',
    gateNotListed: 'That address is not on the account list.', gateSendFailed: 'The link could not be sent. Try again.',
    gateLinkFailed: 'That sign-in link did not work. It may have expired or been used already. Ask for a new one below.',
    gateNoAccess: 'Signed in as {email}, but this account has no access to the admin hub. Sign out and use your 2human account.',
    gateOpenFailed: 'The hub could not be opened. Reload the page to try again.', gateUnavailable: 'The hub is not available right now.',
    gateSignOut: 'Sign out', signInConfirmEmail: 'Confirm your email address to finish signing in',
    filter: 'Filter the menu'
  }
};

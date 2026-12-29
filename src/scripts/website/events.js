/* Aero website: which button was pressed, and where. Runs on every page.
   1. Links into the app (sign up, log in, new test, sites) get ?from=<page>, so the app can record which page a
      sign-up came from. An existing ?from= (the home page demo links set one) is kept. They also get how this
      person first arrived: fp = the first page they opened here, fs = the site that sent them (google.com,
      chatgpt.com, direct). Page names and a site name only, kept in this browser, and not recorded when the
      browser asks not to be tracked.
   2. One Plausible event, "CTA click", with props page and target, for the main buttons. Add "CTA click" as a goal
      in Plausible (aeroapp.ai) once, then filter it by the page and target props. Never throws; does nothing when
      Plausible is blocked. */
(function () {
  'use strict';
  var D = document, W = window, L = W.location;

  function pageName() {
    var p = (L.pathname || '/').replace(/^\/+|\/+$/g, '');
    return p ? p.replace(/\//g, '-') : 'home';
  }

  /* What a link is, from where it points. Anything else gets no event. */
  function kindOf(u) {
    var host = u.hostname.replace(/^www\./, ''), path = u.pathname.replace(/\/+$/, '');
    if (host === 'aeroapp.ai') {
      if (path === '/signup') return 'sign up';
      if (path === '/login') return 'log in';
      if (path === '/pricing') return 'pricing';
      if (path === '/new' || path === '/sites' || path.indexOf('/user-testing') === 0) return 'open app';
    }
    if (host === 'app.aeroapp.ai') return 'open app';
    if (host === 'figma.com' && path.indexOf('/community/plugin') === 0) return 'plugin install';
    return '';
  }

  function toUrl(a) {
    try { return new URL(a.getAttribute('href'), L.href); } catch (e) { return null; }
  }

  var from = pageName();

  /* The first visit to this website, kept so a later sign-up can say how the person found Aero. */
  function firstVisit() {
    try {
      if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return null;
      var KEY = 'aero_site_first', kept = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (kept && kept.p && kept.s) return kept;
      var host = '';
      try { host = D.referrer ? new URL(D.referrer).hostname.replace(/^www\./, '') : ''; } catch (e) { /* none */ }
      if (/(^|\.)aeroapp\.ai$/.test(host)) host = '';
      kept = { p: from.slice(0, 60), s: (new URLSearchParams(L.search).get('utm_source') || host || 'direct').slice(0, 60) };
      localStorage.setItem(KEY, JSON.stringify(kept));
      return kept;
    } catch (e) { return null; }
  }
  var first = firstVisit();
  var APP_PATHS = { '/signup': 1, '/login': 1, '/new': 1, '/sites': 1 };
  D.querySelectorAll('a[href]').forEach(function (a) {
    var u = toUrl(a);
    if (!u) return;
    var host = u.hostname.replace(/^www\./, ''), path = u.pathname.replace(/\/+$/, '');
    if ((host === 'aeroapp.ai' && APP_PATHS[path]) || host === 'app.aeroapp.ai') {
      if (!u.searchParams.has('from')) u.searchParams.set('from', from);
      if (first) {
        u.searchParams.set('fp', first.p);
        u.searchParams.set('fs', first.s);
      }
      a.setAttribute('href', u.href);
    }
  });

  D.addEventListener('click', function (e) {
    try {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var u = toUrl(a);
      if (!u) return;
      var kind = kindOf(u);
      if (!kind || typeof W.plausible !== 'function') return;
      W.plausible('CTA click', { props: { page: from, target: kind } });
    } catch (err) { /* tracking is best effort */ }
  }, true);
})();

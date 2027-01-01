/* Games that only open for players who are signed in on wesscoastt.win. The games load this first. */
(function () {
  var at = location.pathname.toLowerCase(), G = { '/kynds-medieval/': 'kynds', '/kynds-stanrigg-play/': 'stanrigg', '/kynds-seaside-play/': 'seaside', '/kynds-frontier-play/': 'frontier', '/mars/': 'mars' }, id = '', s = null;
  Object.keys(G).forEach(function (p) { if (at.indexOf(p) === 0) id = G[p]; });
  function out() { try { window.stop(); } catch (e) { /* it leaves anyway */ } (window.top || window).location.replace(location.origin + '/#' + id); }
  try { s = JSON.parse(localStorage.getItem('wc.session')); } catch (e) { /* storage is off */ }
  if (!s || !s.token) return out();
  // A sign-in the account server has ended does not count. If the server can't be reached, the game still opens.
  if (/wesscoastt/.test(location.hostname)) fetch('https://everrealm-realm.onrender.com/api/hub', { headers: { Authorization: 'Bearer ' + s.token }, cache: 'no-store' }).then(function (r) { if (r.status === 401) { localStorage.removeItem('wc.session'); out(); } }, function () {});
})();

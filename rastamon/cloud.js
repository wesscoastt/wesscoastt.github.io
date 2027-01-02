/* Keeps a RASTAMON save in the player's Wesscoastt account, then starts the game.
   Opened from the dashboard, the dashboard does the saving and this only guards against two copies of the game at once. Opened any other way (a bookmark, a friend's link), this does it, with the site's own hub.js. */
(function () {
  'use strict';
  var ID = 'rastamon', SAVE = 'rastamon.solo', TAB = 'rastamon.tab', frozen = false, choosing = false, live = false, started = false, box = function () { return document.querySelector('#title .box'); };
  var user = function () { try { var s = JSON.parse(localStorage.getItem('wc.session')); return s && s.token ? String(s.user || '') : ''; } catch (e) { return ''; } };
  var inside = false; try { inside = parent !== window && !!parent.WC; } catch (e) { /* some other site's frame */ }
  /** Said in the menus, so it has to be true: only once the account has answered. */
  window.savedIn = function () { return live || inside && user() && parent.WC.meta(ID).who === parent.WC.session().user ? 'Saved here and in your Wesscoastt account.' : 'Saved in this browser.'; };
  function start() { if (started) return; started = true; var s = document.createElement('script'); s.type = 'module'; s.src = window.RASTAMAIN || 'main.js?v=1798881158732'; document.body.append(s); }

  /* The same save open twice would have the older copy writing over the newer one. The newest one to open carries on; the other stops writing and says so. */
  var put = Storage.prototype.setItem, drop = Storage.prototype.removeItem, held = function (o, k) { return frozen && o === localStorage && String(k).indexOf(SAVE) === 0; };
  Storage.prototype.setItem = function (k, v) { if (!held(this, k)) put.call(this, k, v); }; Storage.prototype.removeItem = function (k) { if (!held(this, k)) drop.call(this, k); };
  addEventListener('storage', function (e) { if (e.key !== TAB && e.key !== SAVE || frozen || !started || !e.newValue || e.newValue === e.oldValue) return; frozen = true; if (window.WC) { WC.keep(null); } ask('This game is open somewhere else', 'It is running in another tab, or a newer save just came down from your account.', [['Carry on here', 1]], true).then(function () { location.reload(); }); });

  try { localStorage.setItem(TAB, Date.now() + '.' + Math.random()); } catch (e) { /* storage is off */ }

  function ask(title, text, opts, over) { return new Promise(function (done) { var c = document.createElement('div'), h = document.createElement('h2'), p = document.createElement('p'), r = document.createElement('div'); c.className = 'cut pad'; h.style.cssText = 'font-size:1.6em;margin-bottom:.3em'; h.textContent = title; p.textContent = text; r.className = 'row2'; c.append(h, p, r);
    opts.forEach(function (o, i) { var b = document.createElement('button'); b.className = 'cut btn' + (i ? '' : ' go'); b.textContent = o[0]; b.onclick = function () { done(o[1]); }; r.append(b); });
    if (over || !box()) { var d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:999;display:grid;place-items:center;padding:1em;background:rgba(18,12,30,.82)'; c.style.maxWidth = '32em'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.append(c); document.body.append(d); } else box().replaceChildren(c); r.firstChild.focus(); }); }
  function about(json) { try { var s = JSON.parse(json), n = s.mons.length, t = new Date(s.at); return s.name + ', ' + n + (n === 1 ? ' creature' : ' creatures') + ', $' + s.coins + ', last played ' + t.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) + ' at ' + t.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }); } catch (e) { return 'a save'; } }
  function pick() { return WC.peek(ID).then(function (c) { if (started) return; choosing = true; return ask('You have two saves', 'This device has ' + about(localStorage.getItem(SAVE)) + '. Your account has ' + about(c.data[SAVE]) + '. Which one do you want to play? The other is replaced.', [['The one on this device', 'up'], ['The one in my account', 'down']]).then(function (k) { box().replaceChildren(); wait('Fetching your save'); return (k === 'up' ? WC.up(ID, c.ver) : WC.down(ID)).then(function () { WC.setMeta(ID, { clash: 0 }); }); }); }); }

  function wait(t) { var c = document.createElement('div'), p = document.createElement('p'); c.className = 'cut pad'; p.style.fontWeight = 700; p.textContent = t; c.append(p); box().replaceChildren(c); }
  function match() { return WC.api('GET', '/api/hub/save/' + ID).then(function (r) { return r; }, function (e) { if (e.status === 404) return null; throw e; }).then(function (c) { if (started) return; var w = WC.compare(ID, c); if (w === 'down') return WC.down(ID); if (w === 'up') return WC.up(ID, c ? c.ver : 0); if (w === 'clash') return WC.same(ID).then(function (y) { return y || started || pick(); }); }).then(function () { live = true; }); }
  if (inside || !user()) return start();
  var s = document.createElement('script'); s.src = '../hub.js?v=' + (1798881158732); s.onerror = start;
  s.onload = function () { WC.on('down', function (id) { if (id === ID && started) throw new Error('The game is already running.'); }); wait('Checking your account for a newer save'); var late = setTimeout(function () { if (!choosing) go(); }, 6000), go = function () { clearTimeout(late); WC.playing(ID); WC.keep(ID); WC.on('saved', function (id) { if (id === ID) live = true; }); WC.on('out', function () { live = false; }); WC.on('clash', function () { live = false; }); start(); }; match().then(go, go); };
  document.head.append(s);
})();

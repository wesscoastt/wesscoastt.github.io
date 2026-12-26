/* One Everrealm account for every game on wesscoastt.win: sign-in, friends, what you are playing, cloud saves.
   The dashboard loads this. A game on another address can load it too:
     <script src="https://wesscoastt.win/hub.js" data-game="blade" defer></script>
   and call  WC.room('CODE')  when it opens a co-op room,  WC.room('')  when it closes. */
(function () {
  'use strict';
  var me = document.currentScript, own = me && me.dataset.game, store = function (k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
  var API = 'https://everrealm-realm.onrender.com'; if (/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) API = new URLSearchParams(location.search).get('api') || sessionStorage.getItem('api') || API;

  /* Which saved things belong to which game. Picture and control settings stay on each device. */
  var GAMES = {
    'gulf-heat': { keys: ['gulfheat.player', 'gulfheat.story'] }, 'salt-velvet': { keys: ['sv_', 'saltvelvet_'], not: ['sv_settings', 'sv_binds', 'sv_touch_hints'] },
    'lud': { keys: ['lud.save.'], room: /^lud-in-the-mist-([a-z0-9]{6})$/i, join: '?join=' }, 'agent-zero': { keys: ['az_', 'agzero_'], not: ['az_perf2', 'az_cammode'] },
    'cypress-falls': { keys: ['cfp_'], not: ['cfp_settings'] }, 'drum-race': { keys: ['dnr2_', 'dar5_'], not: ['dnr2_settings'] },
    'forgeworld': { keys: ['fw_', 'forgecraft_', 'forgeworld_'], not: ['fw_gfx', 'fw_gfxauto', 'fw_pad', 'fw_live', 'fw_ui', 'fw_seenVer', 'fw_autojump'], join: '?join=' },
<<<<<<< HEAD
    'soundcloud': { keys: ['soundcloudHustle'] }, 'high-water': { keys: ['smhw_save'], room: /^highwater-([a-z0-9]{6})$/i, join: '#join=' },
    'bean-ball': { keys: ['bba_profile'], join: '?room=' }, 'blade': { keys: ['blade_daywalker'], join: '#join=' }, 'sugarbrook': { keys: ['sugarbrook_'], join: '?visit=' }, 'free-realms': { keys: ['fr-'], not: ['fr-settings', 'fr-hud', 'fr-keys', 'fr-atlas', 'fr-inv-view'] }
=======
    'soundcloud': { keys: ['soundcloudHustle'] },
    'kynds': { keys: ['kynds-medieval:save'] }, 'frontier': { keys: ['kynds-frontier:save'] }, 'high-water': { keys: ['smhw_save'], room: /^highwater-([a-z0-9]{6})$/i, join: '#join=' },
    'bean-ball': { keys: ['bba_profile'], join: '?room=' }, 'blade': { keys: ['blade_daywalker'], join: '#join=' }, 'sugarbrook': { keys: ['sugarbrook_'] }, 'free-realms': { keys: ['fr-'], not: ['fr-settings', 'fr-hud', 'fr-keys', 'fr-atlas', 'fr-inv-view'] }
>>>>>>> efc302f (Members' games: Kynds Medieval in full, and three Kynds early builds, for signed-in players)
  };

  /* ---- talking to the account server ---- */
  var session = function () { return store('wc.session'); }, waking = 0;
  function api(method, path, body, opt) {
    var s = session(), h = {}; if (body) h['Content-Type'] = 'application/json'; if (s && s.token) h.Authorization = 'Bearer ' + s.token;
    return fetch(API + path, Object.assign({ method: method, headers: h, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' }, opt || {})).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { waking = 0; if (r.status === 401 && s && !/login|register|redeem/.test(path) && /sign in again/i.test(j.error || '')) { store('wc.session', null); fire('out'); } if (!r.ok) { var e = new Error(j.error || 'The server had a problem. Try again.'); e.status = r.status; e.body = j; throw e; } return j; }); }, function () { var e = new Error('No answer from the account server. It may be waking up, which takes about a minute.'); e.offline = true; throw e; });
  }
  var ears = {}; function on(k, f) { (ears[k] = ears[k] || []).push(f); } function fire(k, v) { (ears[k] || []).forEach(function (f) { f(v); }); }

  /* ---- saves on this device ---- */
  function keysOf(id) { var g = GAMES[id], out = []; if (!g) return out; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (g.keys.some(function (p) { return k.indexOf(p) === 0; }) && (g.not || []).indexOf(k) < 0) out.push(k); } } catch (e) { /* storage is off */ } return out.sort(); }
  function pack(id) { var o = {}, ks = keysOf(id); if (!ks.length) return ''; ks.forEach(function (k) { o[k] = localStorage.getItem(k); }); return JSON.stringify(o); }
  function unpack(id, text) { var o = JSON.parse(text), g = GAMES[id], ok = Object.keys(o).filter(function (k) { return typeof o[k] === 'string' && g.keys.some(function (p) { return k.indexOf(p) === 0; }); }); if (!ok.length) throw new Error('That file is not a save for this game.'); keysOf(id).forEach(function (k) { if (!(k in o)) localStorage.removeItem(k); }); ok.forEach(function (k) { localStorage.setItem(k, o[k]); }); mark(id, text); }
  function hash(s) { var h = 5381, g = 52711; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); h = (h * 33) ^ c; g = (g * 31) ^ c; } return (h >>> 0).toString(36) + (g >>> 0).toString(36) + s.length.toString(36); }
  var meta = function (id) { return (store('wc.meta') || {})[id] || {}; }; function setMeta(id, m) { var a = store('wc.meta') || {}; a[id] = Object.assign(a[id] || {}, m); store('wc.meta', a); }
  /** Notes when this device's copy last changed. */
  function mark(id, text) { var h = text ? hash(text) : '', m = meta(id); if (m.seen !== h) setMeta(id, { seen: h, at: Date.now() }); return h; }
  function b64(buf) { var u = new Uint8Array(buf), s = ''; for (var i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); } function unb64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function squash(t) { if (!window.CompressionStream) return Promise.resolve('t:' + t); return new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer().then(function (b) { return 'z:' + b64(b); }); }
  function swell(d) { if (d.slice(0, 2) === 't:') return Promise.resolve(d.slice(2)); if (!window.DecompressionStream) return Promise.reject(new Error('This browser is too old to open the cloud save.')); return new Response(new Blob([unb64(d.slice(2))]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); }
  function device() { var u = navigator.userAgent; return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) ? 'iPad' : /Android/.test(u) ? (/Mobile/.test(u) ? 'Android phone' : 'Android tablet') : /Windows/.test(u) ? 'Windows PC' : /Mac/.test(u) ? 'Mac' : /CrOS/.test(u) ? 'Chromebook' : 'computer'; }

  /** What to do with one game's save: '' same, 'up' this device is newer, 'down' the cloud is newer, 'clash' both moved. `cloud` is {ver} or nothing. */
  function compare(id, cloud) { var t = pack(id), h = mark(id, t), m = meta(id), cv = cloud ? cloud.ver : 0, mv = m.ver || 0, mine = session() && m.who === session().user; if (!mine) return !t ? (cv ? 'down' : '') : cv ? 'clash' : 'up'; var changed = h !== (m.synced || ''), moved = cv !== mv; if (!t) return cv ? 'down' : ''; return moved ? (changed ? 'clash' : cv ? 'down' : 'up') : changed ? 'up' : ''; }
  function up(id, ver, opt) { var t = pack(id); if (!t) return Promise.resolve(false); var h = mark(id, t); return squash(t).then(function (d) { if (opt && opt.keepalive && d.length > 60000) return false; return api('PUT', '/api/hub/save/' + id, { data: d, ver: ver == null ? meta(id).ver || 0 : ver, from: device() }, opt).then(function (r) { setMeta(id, { ver: r.ver, synced: h, who: (session() || {}).user, up: r.at }); fire('saved', id); return true; }); }); }
  /** Swap a game's cloud save for the one kept before it. */
  function previous(id, ver) { return api('GET', '/api/hub/save/' + id + '/previous').then(function (r) { return api('PUT', '/api/hub/save/' + id, { data: r.data, ver: ver, from: r.from || device() }).then(function () { return down(id); }); }); }
  /** Both sides changed, or this device is new: if the two copies are really the same, just note it. */
  function same(id) { return api('GET', '/api/hub/save/' + id).then(function (r) { return swell(r.data).then(function (t) { var mine = pack(id); if (t !== mine) return false; setMeta(id, { ver: r.ver, synced: hash(mine), who: (session() || {}).user, up: r.at }); return true; }); }); }
  function down(id) { return api('GET', '/api/hub/save/' + id).then(function (r) { return swell(r.data).then(function (t) { fire('down', id); unpack(id, t); setMeta(id, { ver: r.ver, synced: hash(pack(id)), who: (session() || {}).user, up: r.at, at: r.at }); fire('saved', id); return true; }); }); }

  /** Look at the account's copy without using it. */
  function peek(id) { return api('GET', '/api/hub/save/' + id).then(function (r) { return swell(r.data).then(function (t) { return { ver: r.ver, at: r.at, from: r.from, data: JSON.parse(t) }; }); }); }

  /* ---- what you are playing ---- */
  var play = null; function beat() { if (play && session()) api('POST', '/api/hub/play', { game: play.game, join: play.room || '' }).catch(function () {}); }
  function playing(game, room) { if (play) clearInterval(play.t); play = null; if (!game) { if (session()) api('POST', '/api/hub/play', { game: '' }, { keepalive: true }).catch(function () {}); return; } play = { game: game, room: room || '' }; play.t = setInterval(function () { if (!document.hidden) beat(); }, 45000); beat(); }
  function room(code) { if (!play || play.room === (code || '')) return; play.room = code || ''; beat(); }

  /* ---- keeping one game's save in step while it runs ---- */
  var sync = null; function keep(id) { clearInterval(sync); sync = null; if (!id) return; sync = setInterval(function () { push(id); }, 120000); }
  function push(id, opt) { if (!session()) { mark(id, pack(id)); return Promise.resolve(false); } var t = pack(id), h = mark(id, t), m = meta(id); if (!t || h === m.synced || (m.who && m.who !== session().user) || m.clash) return Promise.resolve(false); return up(id, null, opt).catch(function (e) { if (e.status === 409) { setMeta(id, { clash: 1 }); fire('clash', id); } return false; }); }
  addEventListener('visibilitychange', function () { if (document.hidden && play) push(play.game, { keepalive: true }); else if (play) beat(); });

  window.WC = { API: API, GAMES: GAMES, api: api, session: session, setSession: function (s) { store('wc.session', s); }, on: on, pack: pack, unpack: unpack, meta: meta, setMeta: setMeta, compare: compare, up: up, down: down, same: same, peek: peek, previous: previous, push: push, keep: keep, playing: playing, room: room, store: store, device: device };

  /* ---- inside a game on another address ---- */
  if (own) {
    var m = /[#&]wc=([a-f0-9]{20,})/.exec(location.hash), done, start = function () { if (!session()) return done(); playing(own); keep(own); if (m) api('GET', '/api/hub/save/' + own).then(function (r) { var c = compare(own, r); if (c === 'down') return down(own).then(function () { location.reload(); return 'reload'; }); if (c === 'clash') setMeta(own, { clash: 1 }); else if (c === 'up') return push(own); }, function () { setMeta(own, { ver: 0, who: session().user }); return push(own); }).then(function (r) { if (r !== 'reload') done(); }, done); else done(); };
    window.WC.ready = new Promise(function (r) { done = r; });   // settled once the account's copy has been compared with this device's
    if (m) { try { history.replaceState(null, '', location.pathname + location.search + location.hash.replace(/[#&]wc=[a-f0-9]+/, '')); } catch (e) { /* leave it */ } api('POST', '/api/hub/redeem', { ticket: m[1] }).then(function (r) { store('wc.session', { token: r.token, user: r.tag || 'player', tag: r.tag }); start(); }).catch(function () { start(); }); } else start();
  }
})();

/* Achievements for the games on wesscoastt.win. Each one is read from the game's own save, so progress made before
   this existed counts, and the games themselves need nothing. A game's points come to 1,000 between them.
   Everrealm keeps its own (awards-everrealm.json has their names); the account server says which are done. */
(function () {
  'use strict';
  var J = function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, len = function (x) { return x ? Array.isArray(x) ? x.length : Object.keys(x).length : 0; }, keys = function (p) { var o = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf(p) === 0) o.push(k); } return o; };
  // [id, name, what it takes, weight, test(save), 1 if its name and text stay hidden until it is done]
  var G = {
    'soundcloud': { read: function () { var s = J('soundcloudHustleV5'); return s && Array.isArray(s.songs) ? Object.assign({ venues: {}, beaten: {}, flags: {}, tapes: [], gear: {}, tour: {}, award: {}, legacy: {} }, s) : null; }, list: [
      ['first', 'Track one', 'Release your first song.', 10, function (s) { return s.songs.length > 0; }],
      ['voice', 'That is really you', 'Record a song in your own voice.', 30, function (s) { return s.songs.some(function (t) { return t.voice; }); }],
      ['ten', 'Catalogue', 'Release ten songs.', 30, function (s) { return s.songs.length >= 10; }],
      ['s80', 'No skips', 'Make a song that scores 80.', 30, function (s) { return s.songs.some(function (t) { return t.score >= 80; }); }],
      ['s92', 'Classic', 'Make a song that scores 92.', 70, function (s) { return s.songs.some(function (t) { return t.score >= 92; }); }],
      ['viral', 'Everybody has it stuck', 'Have a song go viral.', 40, function (s) { return s.songs.some(function (t) { return t.viral > 0; }); }],
      ['basement', 'Sticky floor', 'Play The Basement.', 15, function (s) { return !!s.venues.basement; }],
      ['static', 'Static cleared', 'Beat Lil Static on the corner.', 20, function (s) { return !!s.beaten.static; }],
      ['radio', 'On the radio', 'Get a song played on Slab FM.', 35, function (s) { return !!s.flags.radio; }],
      ['deuce', 'Trunk rattle', 'Beat Deuce Cassette.', 35, function (s) { return !!s.beaten.deuce; }],
      ['ware', 'One night only', 'Play Warehouse 9.', 40, function (s) { return !!s.venues.warehouse; }],
      ['deal', 'Read the paper', 'Give Marcus Vale an answer.', 25, function (s) { return !!s.deal; }],
      ['tape', 'Five that belong together', 'Drop a tape.', 50, function (s) { return s.tapes.length > 0; }],
      ['tapes', 'Discography', 'Drop three tapes.', 70, function (s) { return s.tapes.length >= 3; }],
      ['perla', 'She flew in for this', 'Beat Perla Reign.', 50, function (s) { return !!s.beaten.perla; }],
      ['majestic', 'Red seats', 'Play The Majestic.', 60, function (s) { return !!s.venues.theatre; }],
      ['loft', 'Moved out', 'Get your own place.', 30, function (s) { return s.home > 0; }],
      ['f1k', 'Local name', 'Reach 1,000 fans.', 20, function (s) { return s.fans >= 1000; }],
      ['f20k', 'Regional star', 'Reach 20,000 fans.', 50, function (s) { return s.fans >= 20000; }],
      ['nova', 'The one to beat', 'Beat Nova.', 80, function (s) { return !!s.beaten.nova; }],
      ['arena', 'Row twelve', 'Headline Gulf Arena.', 110, function (s) { return !!s.venues.arena; }],
      ['icon', 'Icon', 'Reach 200,000 fans.', 80, function (s) { return s.fans >= 200000; }],
      ['road1', 'Engine running', 'Win over a city on the road.', 40, function (s) { return Object.keys(s.tour).some(function (c) { return s.tour[c].won; }); }],
      ['road5', 'Key that opens nothing', 'Win over all five cities.', 90, function (s) { return Object.keys(s.tour).filter(function (c) { return s.tour[c].won; }).length >= 5; }],
      ['gold', 'Golden Cassette', 'Win the awards with one of your tapes.', 90, function (s) { return s.award.wins > 0; }],
      ['end', 'One more open mic', 'Finish the story.', 150, function (s) { return !!s.finished; }],
      ['punch', 'Regular', 'Fill the punch card with eight weekly open mics.', 50, function (s) { return s.legacy.stamps >= 8; }],
      ['again', 'Again, on purpose', 'Finish New Game+.', 80, function (s) { return !!(s.finished && s.finished.plus > 0); }],
      ['all', 'Nobody left to beat', 'Reach every legacy goal.', 110, function (s) { return Object.keys(s.legacy.done || {}).length >= 10; }] ] },
    'gulf-heat': { read: function () { var s = J('gulfheat.story.v1'); return s && Array.isArray(s.done) ? Object.assign({ unlocks: [] }, s) : null; }, list: [
      ['kwik', 'Welcome to San Reyes', 'Win Friday at the KWIK-REY.', 50, function (s) { return s.done.indexOf('kwik-rey-friday') >= 0; }],
      ['iron', 'The old way', 'Win against the Iron Horses.', 70, function (s) { return s.done.indexOf('iron-horses') >= 0; }],
      ['glass', 'Between the towers', 'Win Glass and Steel.', 80, function (s) { return s.done.indexOf('glass-and-steel') >= 0; }],
      ['switch', 'Switch', 'Beat Southline downtown and finish the second chapter.', 90, function (s) { return s.done.indexOf('switch') >= 0; }],
      ['candy', 'Candy and chrome', 'Win Candy Paint.', 100, function (s) { return s.done.indexOf('candy-paint') >= 0; }],
      ['lowkey', 'Lowkey', 'Win on the Seawall.', 110, function (s) { return s.done.indexOf('lowkey') >= 0; }],
      ['heat', 'Heat check', 'Win Heat Check.', 130, function (s) { return s.done.indexOf('heat-check') >= 0; }],
      ['redline', 'Nobody owns the street', 'Beat Vale and finish the story.', 200, function (s) { return s.done.indexOf('redline') >= 0; }],
      ['slab', 'Eighty-fours', 'Unlock a set of swangas.', 50, function (s) { return s.unlocks.indexOf('wheels:swangas') >= 0; }],
      ['cars', 'Full garage', 'Unlock the Royale, the Monarch, the Imperio and the Magnate.', 120, function (s) { return ['royale', 'monarch', 'imperio', 'magnate'].every(function (c) { return s.unlocks.indexOf('car:' + c) >= 0; }); }] ] },
    'salt-velvet': { read: function () { var s = J('saltvelvet_save'), m = s && s.modules; if (!m) return null; var d = [].concat((m.missions || {}).completed || [], (m.story || {}).completed || []); return { n: function (k) { return d.some(function (i) { return i.indexOf(k) === 0; }); }, odd: d.filter(function (i, k) { return i.indexOf('x_') === 0 && d.indexOf(i) === k; }).length, money: (m.missions || {}).money || 0, owned: ((m.properties || {}).owned || []).length }; }, list: [
      ['m01', 'A small favour', 'Finish the first job.', 20, function (s) { return s.n('m01'); }],
      ['c1', 'Not errands', 'Finish chapter one.', 40, function (s) { return s.n('m04'); }],
      ['c2', 'Honest work', 'Finish chapter two.', 45, function (s) { return s.n('m08'); }],
      ['c3', 'The Strand', 'Finish chapter three.', 50, function (s) { return s.n('m12'); }],
      ['c4', 'Salt', 'Finish chapter four.', 55, function (s) { return s.n('m16'); }],
      ['c5', 'Family', 'Finish chapter five.', 60, function (s) { return s.n('m20'); }],
      ['c6', 'The ratline', 'Finish chapter six.', 65, function (s) { return s.n('m24'); }, 1],
      ['c7', 'Fire', 'Finish chapter seven.', 70, function (s) { return s.n('m28'); }, 1],
      ['c8', 'Heir', 'Finish chapter eight.', 75, function (s) { return s.n('m32'); }, 1],
      ['c9', '1943', 'Finish chapter nine.', 80, function (s) { return s.n('m36'); }, 1],
      ['c10', 'What it costs', 'Finish chapter ten.', 85, function (s) { return s.n('m40'); }, 1],
      ['c11', 'The long night', 'Finish chapter eleven.', 90, function (s) { return s.n('m44'); }, 1],
      ['c12', 'Every street has a story', 'Finish the story.', 130, function (s) { return s.n('m46'); }, 1],
      ['odd1', 'Odd job man', 'Help a stranger with an odd job.', 15, function (s) { return s.odd > 0; }],
      ['odd10', 'Known around town', 'Finish ten odd jobs.', 50, function (s) { return s.odd >= 10; }],
      ['house', 'A door of your own', 'Buy a place on the island.', 35, function (s) { return s.owned > 0; }],
      ['money', 'A thousand in the coat', 'Hold $1,000 in 1959 money.', 35, function (s) { return s.money >= 1000; }] ] },
    'high-water': { read: function () { var L = keys('smhw_save_v1_').map(J).filter(function (s) { return s && s.data && s.data.flags; }); return L.length ? { f: function (k) { return L.some(function (s) { return !!s.data.flags[k]; }); }, tapes: Math.max.apply(null, L.map(function (s) { return len((s.data.collectibles || {}).slo_tapes); })) } : null; }, list: [
      ['porch', 'Welcome to Houston', 'Meet Dez on the porch.', 10, function (s) { return s.f('DEZ_PORCH_DONE'); }],
      ['patrol', 'First patrol', 'Swing out over Sugarhill for the first time.', 25, function (s) { return s.f('SCENE5_DONE'); }],
      ['ep1', 'The lab, 3AM', 'Finish the first episode.', 80, function (s) { return s.f('SCENE8_DONE'); }],
      ['ep2', 'Screwed', 'Finish the second episode.', 100, function (s) { return s.f('EPISODE2_DONE'); }, 1],
      ['web2', 'Holds in the heat', 'Mix web fluid that stands up to a Houston summer.', 40, function (s) { return s.f('WEB_V2'); }],
      ['ep3', 'Three hundred metres', 'Finish the third episode.', 110, function (s) { return s.f('EPISODE3_DONE'); }, 1],
      ['land', 'Landfall', 'Be there when the storm arrives.', 40, function (s) { return s.f('E4_LANDFALL'); }],
      ['ep4', 'The offer', 'Finish the fourth episode.', 120, function (s) { return s.f('EPISODE4_DONE'); }, 1],
      ['proof', 'Number four hundred and twelve', 'Send the proof.', 40, function (s) { return s.f('PROOF_SENT'); }, 1],
      ['ep5', 'Wednesday', 'Finish the fifth episode.', 130, function (s) { return s.f('EPISODE5_DONE'); }, 1],
      ['ep6', 'Home', 'Finish the story.', 180, function (s) { return s.f('EPISODE6_DONE'); }, 1],
      ['secrets', 'Nosy neighbour', 'Find every secret in Sugarhill.', 50, function (s) { return s.f('SUGARHILL_ALL_SECRETS'); }],
      ['tape', 'Slowed down', 'Find a tape.', 15, function (s) { return s.tapes > 0; }],
      ['tapes', 'The whole crate', 'Find all eighteen tapes.', 60, function (s) { return s.tapes >= 18; }] ] },
    'lud': { read: function () { var L = keys('lud.save.v3.').map(J).filter(function (s) { return s && s.v === 3; }); if (!L.length) return null; var most = function (f) { return Math.max.apply(null, L.map(f)); }; return { act: most(function (s) { var m = /^([a-z])(\d?)/.exec(s.stage || ''); return !m ? 0 : m[1] === 'a' ? +m[2] : m[1] === 'e' ? 7 : 0; }), free: L.some(function (s) { return s.stage === 'e_free'; }), clues: most(function (s) { return len(s.clues); }), side: most(function (s) { return Object.keys(s.side || {}).filter(function (k) { return s.side[k] === 'done'; }).length; }), docs: most(function (s) { return len(s.docs); }) }; }, list: [
      ['a1', 'The Moongrass cheese', 'Grow up, more or less, and begin act one.', 30, function (s) { return s.act >= 1; }],
      ['a2', 'Crabapple blossoms', 'Reach act two.', 90, function (s) { return s.act >= 2; }],
      ['a3', 'The world-in-law', 'Reach act three.', 110, function (s) { return s.act >= 3; }],
      ['a4', 'The road west', 'Reach act four.', 120, function (s) { return s.act >= 4; }],
      ['a5', 'The Elfin Marches', 'Reach act five.', 130, function (s) { return s.act >= 5; }],
      ['a6', 'The Dapple flows into the Dawl', 'Reach act six.', 130, function (s) { return s.act >= 6; }, 1],
      ['a7', 'The Initiate', 'Finish the story.', 180, function (s) { return s.act >= 7; }, 1],
      ['free', 'At liberty', 'Walk out into the spring.', 40, function (s) { return s.free; }, 1],
      ['clue', 'Something is not right', 'Find ten clues.', 40, function (s) { return s.clues >= 10; }],
      ['clues', 'The case for the prosecution', 'Find thirty clues.', 70, function (s) { return s.clues >= 30; }],
      ['side', 'Neighbourly', 'Settle one of the town\u2019s own small matters.', 30, function (s) { return s.side > 0; }],
      ['docs', 'Read the small print', 'Read eight documents.', 30, function (s) { return s.docs >= 8; }] ] },
    'agent-zero': { read: function () { var L = [1, 2, 3].map(function (i) { return J('agzero_v3_slot' + i); }).filter(Boolean), q = J('az_quests') || {}, t = J('az_tycoon') || {}, h = +localStorage.getItem('az_horde_best') || 0, d = len(J('az_daily')); if (!L.length && !h && !d) return null; var most = function (f) { return Math.max.apply(null, [0].concat(L.map(function (s) { return +s[f] || 0; }))); }; return { level: most('level'), zone: most('zone'), kills: most('kills'), q: q.completed || [], horde: h, land: !!t.landBought, built: Object.keys(t.upgrades || {}).filter(function (k) { return t.upgrades[k]; }).length, daily: d }; }, list: [
      ['q1', 'Sweep the sector', 'Finish the first contract.', 20, function (s) { return s.q.indexOf('q1') >= 0; }],
      ['q3', 'Hunt the elite', 'Bring down the elite in zone 5.', 50, function (s) { return s.q.indexOf('q3') >= 0; }],
      ['q5', 'The Nexus breach', 'Break into zone 10 and end it.', 120, function (s) { return s.q.indexOf('q5') >= 0; }],
      ['l5', 'Field agent', 'Reach level 5.', 25, function (s) { return s.level >= 5; }],
      ['l15', 'Senior agent', 'Reach level 15.', 60, function (s) { return s.level >= 15; }],
      ['l30', 'Zero', 'Reach level 30.', 110, function (s) { return s.level >= 30; }],
      ['z5', 'Deep cover', 'Reach zone 5.', 40, function (s) { return s.zone >= 5; }],
      ['z15', 'Off the map', 'Reach zone 15.', 110, function (s) { return s.zone >= 15; }],
      ['k100', 'Body count', 'Take down 100 hostiles.', 30, function (s) { return s.kills >= 100; }],
      ['k1000', 'One-man army', 'Take down 1,000 hostiles.', 90, function (s) { return s.kills >= 1000; }],
      ['h5', 'Hold the line', 'Clear 5 waves of the horde.', 40, function (s) { return s.horde >= 5; }],
      ['h15', 'Last one standing', 'Clear 15 waves of the horde.', 110, function (s) { return s.horde >= 15; }],
      ['land', 'Safehouse', 'Buy the land in Shadow City.', 30, function (s) { return s.land; }],
      ['base', 'Fortress', 'Build fifteen upgrades on your plot.', 90, function (s) { return s.built >= 15; }],
      ['d1', 'Daily orders', 'Finish a daily run.', 25, function (s) { return s.daily >= 1; }],
      ['d7', 'Never off duty', 'Finish daily runs on seven different days.', 50, function (s) { return s.daily >= 7; }] ] },
    'cypress-falls': { read: function () { var L = ['cfp_save_v1', 'cfp_save_slot0', 'cfp_save_slot1', 'cfp_save_slot2'].map(J).filter(Boolean); if (!L.length) return null; var most = function (f) { return Math.max.apply(null, L.map(function (s) { return +f(s) || 0; })); }, st = function (k) { return most(function (s) { return (s.stats || {})[k]; }); }; return { rank: most(function (s) { return s.rankIdx; }), day: most(function (s) { return s.day; }), arrests: st('arrests'), stops: st('stops'), cites: st('cites'), miles: st('miles'), calls: st('calls'), chase: st('pursuits'), k9: L.some(function (s) { return s.k9Unlocked; }), home: L.some(function (s) { return s.homeId; }), cars: most(function (s) { return len(s.garage); }) }; }, list: [
      ['stop1', 'License and registration', 'Make a traffic stop.', 10, function (s) { return s.stops >= 1; }],
      ['cuffs', 'You have the right', 'Make an arrest.', 15, function (s) { return s.arrests >= 1; }],
      ['chase', 'Lights and sirens', 'Get into a pursuit.', 20, function (s) { return s.chase >= 1; }],
      ['r1', 'Off the desk', 'Make Probationary Officer.', 20, function (s) { return s.rank >= 1; }],
      ['r3', 'Senior officer', 'Make Senior Officer.', 60, function (s) { return s.rank >= 3; }],
      ['r5', 'Three stripes', 'Make Sergeant.', 100, function (s) { return s.rank >= 5; }],
      ['r8', 'Captain', 'Make Captain.', 140, function (s) { return s.rank >= 8; }],
      ['r11', 'Chief of police', 'Run the department.', 220, function (s) { return s.rank >= 11; }],
      ['a50', 'Clear streets', 'Make fifty arrests.', 80, function (s) { return s.arrests >= 50; }],
      ['c25', 'Quota? What quota', 'Write twenty-five citations.', 40, function (s) { return s.cites >= 25; }],
      ['calls', 'Show me en route', 'Answer fifty calls.', 70, function (s) { return s.calls >= 50; }],
      ['ch10', 'Ten in the mirror', 'Get into ten pursuits.', 50, function (s) { return s.chase >= 10; }],
      ['m100', 'Beat cop', 'Drive 100 miles.', 50, function (s) { return s.miles >= 100; }],
      ['k9', 'Good dog', 'Join the K9 unit.', 45, function (s) { return s.k9; }],
      ['home', 'Off duty', 'Buy a home.', 40, function (s) { return s.home; }],
      ['cars', 'Motor pool', 'Have four vehicles in the garage.', 40, function (s) { return s.cars >= 4; }] ] },
    'drum-race': { read: function () { var p = J('dnr2_profile'); return p && Array.isArray(p.owned) && (p.runs || p.best || p.miles) ? { runs: p.runs || 0, miles: p.miles || 0, goals: p.goalsDone || 0, cars: p.owned.filter(Boolean).length, all: p.owned.length > 1 && p.owned.every(Boolean), tracks: len(p.bestByTrack), max: Object.keys(p.upg || {}).some(function (k) { return p.upg[k].length && p.upg[k].every(function (v) { return v >= 3; }); }), tier: Math.max.apply(null, [0].concat(Object.keys(p.goalTier || {}).map(function (k) { return +p.goalTier[k] || 0; }))) } : null; }, list: [
      ['run', 'Key in the ignition', 'Finish a run.', 10, function (s) { return s.runs >= 1; }],
      ['r25', 'Regular', 'Finish 25 runs.', 50, function (s) { return s.runs >= 25; }],
      ['r100', 'Can\u2019t put it down', 'Finish 100 runs.', 110, function (s) { return s.runs >= 100; }],
      ['m25', 'Sunday drive', 'Drive 25 miles.', 30, function (s) { return s.miles >= 25; }],
      ['m250', 'Cross-country', 'Drive 250 miles.', 130, function (s) { return s.miles >= 250; }],
      ['car2', 'New keys', 'Buy a second car.', 40, function (s) { return s.cars >= 2; }],
      ['cars', 'Every spot taken', 'Own every car.', 180, function (s) { return s.all; }],
      ['max', 'Nothing left to tune', 'Take every upgrade on one car to the top.', 90, function (s) { return s.max; }],
      ['t5', 'Change of scenery', 'Set a score on five tracks.', 50, function (s) { return s.tracks >= 5; }],
      ['t10', 'Ten tracks, ten songs', 'Set a score on all ten tracks.', 110, function (s) { return s.tracks >= 10; }],
      ['g5', 'Goal getter', 'Finish five goals.', 40, function (s) { return s.goals >= 5; }],
      ['g25', 'List maker', 'Finish 25 goals.', 100, function (s) { return s.goals >= 25; }],
      ['top', 'Top of the ladder', 'Take one kind of goal all the way up.', 60, function (s) { return s.tier >= 5; }] ] }
  };
  // Forgeworld keeps its own list in each world; these are its names, with what earns them
  var FW = 'getting_wood|Getting Wood|Chop down a tree.|3;stone_age|Stone Age|Mine some stone.|3;lighting_up|Lighting the Way|Place a torch.|3;hot_topic|Hot Topic|Place a furnace.|4;time_to_mine|Time to Mine!|Get a pickaxe.|4;first_kill|Monster Hunter|Win your first fight.|5;fisherman|Fisherman|Catch a fish.|4;rancher|Rancher|Get something from an animal without hurting it.|4;marksman|Bone Collector|Defeat a skeleton.|5;diamonds|DIAMONDS!|Mine a diamond.|12;survivor|Survived the Night|See the sun come up.|10;iron_age|Iron Age|Smelt an iron ingot.|6;cutting_edge|Cutting Edge|Make a diamond pickaxe or sword.|12;cindersteel|Forged in Fire|Make a cindersteel tool.|16;voidforged|Voidforged|Make a voidforged tool.|26;dwarven_drill|Dwarven Engineering|Get a dwarven drill.|20;harpooner|Harpooner|Get a harpoon.|10;deep_diver|Deep Diver|Get a diving helmet.|12;into_the_sky|Into the Sky|Travel to the sky realm.|20;the_underforge|The UnderForge|Travel to the UnderForge.|20;one_small_step|One Small Step|Stand on the moon.|30;worlds_apart|Worlds Apart|Visit four different worlds.|45;rift_walker|Rift Walker|Step through to another world.|14;wanderer|Wanderer|See eight kinds of land.|14;far_traveller|Far Traveller|See fourteen kinds of land.|22;painted_desert|Painted Desert|Find the painted desert.|8;coral_gardens|Coral Gardens|Find the coral gardens.|8;rock_bottom|Rock Bottom|Dig down almost as far as it goes.|10;sky_high|Sky High|Climb above height 120.|10;warden_slain|The Warden Falls|Defeat the Warden.|30;sun_spirit|Spirit of the Sun|Defeat the Sun Spirit.|32;valkyrie|Valkyrie\u2019s Match|Defeat a valkyrie.|28;slider|Stone Slider|Defeat the Slider.|22;forge_tyrant|Tyrant of the Foundry|Defeat the Forge Tyrant.|35;void_unmade|The Void Unmade|Defeat the Void Warden.|40;broke_bandits|Broke the Bandits|Defeat the bandit chief.|24;abyssal|Abyssal Hunter|Take a prismarine shard from the deep.|16;shark_slayer|Jaws of the Deep|Defeat a shark.|14;villager_found|Welcome to the Village|Find a village.|8;dungeon_delver|Dungeon Delver|Find a dungeon key.|16;monument_diver|Monument Diver|Find a sunken monument.|22;neighbourly|Neighbourly|Talk to a villager.|5;gift_giver|Gift Giver|Give a villager something.|8;boon_companion|Boon Companion|Get to six hearts with someone.|18;two_hearts|Two Hearts|Get married.|40;odd_jobs|Odd Jobs|Finish a task from the board.|10;hero_of_people|Hero of the People|Finish ten tasks.|35;green_thumb|Green Thumb|Bring in some wheat.|6;home_cooking|Home Cooking|Cook a proper meal.|8;master_angler|Master Angler|Catch fifteen kinds of fish.|30;best_friend|Best Friend|Tame a companion.|10;skyrider|Skyrider|Ride a skycarver.|26;aeronaut|Aeronaut|Fly an airship.|18;beekeeper|Beekeeper|Collect honey.|8;moo_ascended|The Herd Remembers|?|120;moon_signal|Something Answered|?|200;hive_queen_slain|Regicide|Defeat the hive queen.|90;moon_base|The Lost Expedition|Find what is left on the moon.|35;nuclear|Going Nuclear|Get a reactor.|40;teleporter|Bend Space|Get a teleporter.|30;jetpack_flight|Rocket Man|Get a jetpack.|25';
  G.forgeworld = { read: function () { var o = {}, n = 0; keys('forgecraft_w_').forEach(function (k) { n++; var t = localStorage.getItem(k) || '', i = t.lastIndexOf('"ach":{'); if (i < 0) return; try { Object.assign(o, JSON.parse(t.slice(i + 6, t.indexOf('}', i) + 1))); } catch (e) { /* an odd world */ } }); return n ? o : null; }, list: FW.split(';').map(function (r) { var p = r.split('|'), h = p[2] === '?'; return [p[0], p[1], h ? 'You know what you did.' : p[2], Math.sqrt(+p[3]) * 10, function (s) { return !!s[p[0]]; }, h ? 1 : 0]; }) };

  /* ---- the Kynds games ---- their saves are packed: LZW, written 15 bits to a character (the Kynds Engine's pack.ts) */
  function unlz(p) { var at = 0, val = p.charCodeAt(at++) - 32, pos = 16384, D = ['', '', ''], left = 4, n = 4, bits = 3; function rd(k) { var b = 0; for (var i = 0, w = 1; i < k; i++, w <<= 1) { var x = val & pos; pos >>= 1; if (!pos) { pos = 16384; val = p.charCodeAt(at++) - 32; } if (x) b |= w; } return b; }
    var f = rd(2); if (f > 1) return ''; var w = String.fromCharCode(rd(f ? 16 : 8)), out = [w]; D[3] = w;
    for (;;) { if (at > p.length + 1) return ''; var c = rd(bits); if (c === 2) return out.join(''); if (c < 2) { D[n++] = String.fromCharCode(rd(c ? 16 : 8)); c = n - 1; left--; } if (!left) { left = Math.pow(2, bits); bits++; } var e = D[c] !== undefined ? D[c] : c === n ? w + w.charAt(0) : null; if (e === null) return ''; out.push(e); D[n++] = w + e.charAt(0); left--; w = e; if (!left) { left = Math.pow(2, bits); bits++; } } }
  var opened = {}; /** Every save slot under a prefix. A slot is only unpacked again when it has changed. */
  function slots(prefix) { return keys(prefix).map(function (k) { var raw = localStorage.getItem(k) || '', o = opened[k]; if (!o || o.raw !== raw) { var v = null; try { v = JSON.parse(raw.slice(0, 4) === '\u00a7LZ1' ? unlz(raw.slice(4)) : raw); } catch (e) { /* not a save */ } o = opened[k] = { raw: raw, v: v }; } return o.v; }).filter(Boolean); }

  var LVL = [0, 30, 80, 150, 250, 380, 540, 740, 980, 1260, 1600];
  function medieval(s) { var ids = s.householdIds || [], H = (s.kynds || []).filter(function (k) { return ids.indexOf(k.id) >= 0; }), M = [], T = {}, best = {}, P = {}, st = s.stories || {}, k = s.kingdom || {};
    H.forEach(function (x) { (x.memories || []).forEach(function (m) { M.push(m.id); }); Object.keys(x.tallies || {}).forEach(function (t) { T[t] = (T[t] || 0) + x.tallies[t]; }); Object.keys(x.skills || {}).forEach(function (t) { best[t] = Math.max(best[t] || 0, x.skills[t]); }); });
    (((s.family || {}).tree || {}).people || []).forEach(function (p) { P[p.id] = p; });
    var gen = function (id, d) { var p = P[id]; return !p || !(p.bornAt > 0) || d > 9 ? 0 : 1 + Math.max.apply(null, [0].concat((p.parents || []).map(function (q) { return gen(q, d + 1); }))); };
    return { mem: function (a) { return M.some(function (m) { return m.indexOf(a) === 0; }); }, t: T, gen: Math.max.apply(null, [0].concat(H.map(function (x) { return gen(x.id, 0); }))), at: function (l) { return Object.keys(best).filter(function (q) { return best[q] >= LVL[l]; }).length; }, day: (s.clockMinutes || 0) / 1440, funds: s.funds || 0, rep: k.reputation || 0, cls: ['poor', 'labourer', 'commoner', 'artisan', 'merchant', 'wealthy', 'minor_noble', 'noble', 'royal'].indexOf(k.classId), biz: s.business || {}, inn: s.inn || {}, ship: !!(s.householdShip && s.householdShip.ship), props: len(s.properties), fish: len(s.anglersLog), metal: (st.metal || {}).stage || 0, ruins: !!(st.ruins && st.ruins.solved), barrow: !!(st.barrow && st.barrow.king), rested: len((st.ghosts || {}).rested) }; }
  var any = function (f) { return function (L) { return L.some(f); }; };
  G.kynds = { read: function () { var L = slots('kynds-medieval:save:'); return L.length ? L.map(medieval) : null; }, list: [
    ['week', 'Settled in', 'See out your first week.', 10, function (s) { return s.day >= 7; }],
    ['meals', 'Something on the hearth', 'Cook five meals for the household.', 12, function (s) { return s.t.meals >= 5; }],
    ['tasty', 'Seconds, please', 'Cook three delicious meals.', 20, function (s) { return s.t.delicious >= 3; }],
    ['harvest', 'First basket in', 'Bring in a harvest.', 12, function (s) { return s.t.harvests >= 1; }],
    ['barn', 'The barn is full', 'Bring in thirty baskets.', 35, function (s) { return s.t.harvests >= 30; }],
    ['craft', 'Made by hand', 'Make something to sell.', 15, function (s) { return s.t.crafts >= 1; }],
    ['knack', 'Getting the knack', 'Reach level 5 in a skill.', 20, function (s) { return s.at(5) >= 1; }],
    ['master', 'Nothing left to teach', 'Reach level 10 in a skill.', 60, function (s) { return s.at(10) >= 1; }],
    ['masters', 'A house of masters', 'Master three different skills in one household.', 100, function (s) { return s.at(10) >= 3; }],
    ['job', 'Off to work', 'Take up a trade.', 12, function (s) { return s.mem('job_'); }],
    ['guild', 'Let in by the guild', 'Have your masterwork accepted and become a journeyman.', 40, function (s) { return s.mem('journeyman_'); }],
    ['stall', 'Open for trade', 'Open a stall or a shop counter.', 20, function (s) { return !!(s.biz.stall || s.biz.counter); }],
    ['famous', 'Worth the walk', 'Take 1,500 coin in your business.', 60, function (s) { return s.biz.takings >= 1500; }],
    ['inn', 'Room for one more', 'Put up ten travellers at your inn.', 40, function (s) { return s.inn.stays >= 10; }],
    ['purse', 'A heavy purse', 'Have 2,000 coin.', 25, function (s) { return s.funds >= 2000; }],
    ['rich', 'Two men to lift it', 'Have 10,000 coin.', 70, function (s) { return s.funds >= 10000; }],
    ['props', 'A second set of keys', 'Own a property besides your home.', 40, function (s) { return s.props >= 1; }],
    ['merchant', 'Moving up', 'Reach the merchant class.', 30, function (s) { return s.cls >= 4; }],
    ['noble', 'New blood', 'Become a noble household.', 80, function (s) { return s.cls >= 6; }],
    ['knight', 'Kneel, then rise', 'Be knighted by the Crown.', 60, function (s) { return s.mem('knighted'); }],
    ['name', 'A good name', 'Raise your reputation to 60.', 45, function (s) { return s.rep >= 60; }],
    ['church', 'Before the whole parish', 'Marry at St Wenna\u2019s.', 25, function (s) { return s.mem('church_wedding_'); }],
    ['baby', 'One more at the table', 'Have a child.', 20, function (s) { return s.gen >= 1; }],
    ['school', 'Slate and chalk', 'Finish lessons at the parish school.', 20, function (s) { return s.mem('finished_school'); }],
    ['degree', 'Capped and gowned', 'Take a degree at Wyndmere.', 50, function (s) { return s.mem('degree'); }],
    ['grand', 'Her grandmother\u2019s chin', 'Have a grandchild in the household.', 60, function (s) { return s.gen >= 2; }],
    ['line', 'The name carries on', 'Reach the third generation born to your household.', 110, function (s) { return s.gen >= 3; }],
    ['dream', 'All they hoped for', 'Fulfil a lifelong dream.', 80, function (s) { return s.mem('aspiration_'); }],
    ['feast', 'Everyone sit down', 'Host a supper or a feast.', 20, function (s) { return s.mem('feast_'); }],
    ['sail', 'Off the edge of the map', 'Go out to sea in a boat.', 20, function (s) { return s.mem('first_sail') || s.mem('romantic_sail_') || s.ship; }],
    ['ship', 'She is ours', 'Own a boat.', 45, function (s) { return s.ship; }],
    ['fish3', 'Something on the line', 'Land three kinds of fish.', 15, function (s) { return s.fish >= 3; }],
    ['fishall', 'The one that did not get away', 'Land every fish in the pond, or in the sea.', 50, function (s) { return s.mem('log_complete_'); }],
    ['horse', 'He knows your step', 'Win a horse\u2019s trust.', 20, function (s) { return s.mem('horse_trust_'); }],
    ['race', 'By a nose', 'Win the festival horse race.', 40, function (s) { return s.mem('race_win_'); }],
    ['invent', 'It was supposed to do that', 'Invent something at the workbench.', 35, function (s) { return s.mem('invented_'); }],
    ['paint', 'Leave it wet', 'Paint a masterpiece.', 45, function (s) { return s.mem('masterpiece_'); }],
    ['star', 'Low over the eastern hills', 'Find a star nobody has named.', 55, function (s) { return s.mem('named_star'); }],
    ['map', 'Every road and river', 'Draw the great Map of Verandah.', 60, function (s) { return s.mem('great_map'); }],
    ['tale', 'Tylard was right', 'Go looking for one of Tylard\u2019s tales and find it.', 35, function (s) { return s.mem('tale_found_'); }],
    ['ghost', 'Rest now', 'Help a spirit find peace.', 45, function (s) { return s.rested > 0; }, 1],
    ['iron', 'Twenty years at that bench', 'Settle the matter of the missing iron.', 35, function (s) { return s.mem('iron_done'); }, 1],
    ['metal', 'Cold as winter', 'See the strange metal through to the end.', 70, function (s) { return s.metal >= 6; }, 1],
    ['ruins', 'Nine steps up the stair', 'Solve the riddle of Ravenrock.', 65, function (s) { return s.ruins; }, 1],
    ['barrow', 'He had been waiting', 'Open the king\u2019s grave in the barrow.', 65, function (s) { return s.barrow; }, 1] ].map(function (a) { a[4] = any(a[4]); return a; }) };

  G.frontier = { read: function () { var L = slots('kynds-frontier:save:'); return L.length ? L.map(function (s) { var hh = (s.households || []).filter(function (h) { return h.id === s.playerHouseholdId; })[0], ids = hh ? hh.members || [] : [], o = {}; (s.kynds || []).forEach(function (k) { if (ids.indexOf(k.id) >= 0) (k.memories || []).forEach(function (m) { o[m.kind] = 1; }); }); return o; }) : null; },
    list: ('first-night|A long way from anywhere|Spend your first night on the claim.|10;first-furrow|Hard ground|Turn the first furrow.|15;house-raised|Four walls|Raise a house of your own.|30;first-harvest|It came up|Bring in the first harvest.|35;proved-up|Ours on paper|Prove up the claim.|110;mortgage-burned|Watch it burn|Pay off the mortgage and burn it.|80;hard-winter|Still here in March|Come through the hard winter.|60;broke-horse|Eight seconds, give or take|Break a horse to the saddle.|40;rodeo-won|Hat in the air|Win the rodeo.|60;blue-ribbon|Best in county|Win a blue ribbon at the fair.|45;amateur-night|A voice like that|Win Amateur Night.|45;roundup|Dust for miles|Ride in the round-up.|30;struck-silver|There it is|Strike silver.|90;horse-back|Followed the tracks|Bring a stolen horse home.|50;abs-ledge|Old Ab was telling the truth|Find the lost ledge.|80|1;held-up|Bad company|Stop the pay wagon.|40|1;pardoned|With a seal on it|Get a pardon.|60|1').split(';').map(function (r) { var p = r.split('|'); return [p[0], p[1], p[2], +p[3], any(function (s) { return !!s[p[0]]; }), p[4] ? 1 : 0]; }) };

  Object.keys(G).forEach(function (id) { var L = G[id].list, sum = L.reduce(function (n, a) { return n + a[3]; }, 0), left = 1000, top = L[0]; L.forEach(function (a) { a[3] = Math.max(5, Math.round(a[3] / sum * 200) * 5); left -= a[3]; if (a[3] > top[3]) top = a; }); top[3] += left; });
  var out = {}; Object.keys(G).forEach(function (id) { out[id] = G[id].list.map(function (a) { return { id: a[0], name: a[1], text: a[2], pts: a[3], secret: !!a[5] }; }); });
  window.Awards = { lists: out,
    /** Which of a game's achievements its save on this device shows as done. */
    check: function (id) { var g = G[id], s; if (!g) return []; try { s = g.read(); } catch (e) { return []; } if (!s) return []; return g.list.filter(function (a) { try { return a[4](s); } catch (e) { return false; } }).map(function (a) { return a[0]; }); },
    realm: function (rows) { out.everrealm = rows.map(function (r) { return { id: r[0], name: r[1], text: r[2], pts: r[3], secret: !!r[4] }; }); } };
})();

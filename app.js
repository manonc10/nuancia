(function () {
  'use strict';

  var VERSION = '1.2.0';
  var KEY = 'nuancia_v1';
  var EXTRA = {
    fr: {
      ask: 'Que ressens-tu ?', tabInsights: 'Tendances', comesFrom: 'Elle vient', statWords: 'Mots différents',
      importData: 'Importer une sauvegarde', importSub: 'Remplace les données de cet appareil.',
      importTitle: 'Remplacer les données ?', importMsg: 'Les données de cet appareil seront remplacées par celles du fichier.',
      importBad: 'Fichier non reconnu.', replace: 'Remplacer', imported: 'Sauvegarde importée',
      exportSub: 'Un fichier à garder en lieu sûr.', privacySub: "Nuancia n'est pas un dispositif médical. Tes notes restent sur cet appareil.",
      reached: 'Atteint', inARow: 'de suite', yesterday: 'Hier', back: 'Retour', deleteEntry: 'Supprimer cette note ?',
      deleteGoal: 'Supprimer cet objectif ?', breatheTitle: 'Respiration', bIn: 'Inspire', bHold: 'Retiens', bOut: 'Expire', bDone: 'Terminé',
      groundTitle: 'Me recentrer', next: 'Suivant', finish: 'Terminer', close: 'Fermer', previous: 'Mois précédent', following: 'Mois suivant',
      g5: 'choses que tu peux voir', g4: 'choses que tu peux toucher', g3: 'choses que tu peux entendre', g2: 'choses que tu peux sentir', g1: 'chose que tu peux goûter',
      goalLinkA: 'Les jours où', goalLinkB: 'est validé,', represents: 'représente', ofEmotions: 'des émotions, contre', otherDays: 'les autres jours',
      storageFail: "Enregistrement impossible sur cet appareil.",
      journal: 'Journal', search: 'Rechercher', noResult: 'Aucune note.',
      addAnother: 'Ajouter une autre émotion', update: 'Mettre à jour', mood: 'Humeur', moodAria: 'Humeur moyenne par jour', positive: 'Agréable', negative: 'Désagréable',
      cycle: 'Cycle', cycleDay: 'Jour', cycleStart: 'Début du cycle', outOf: 'sur', cyclePre: 'Les 5 jours avant le début du cycle', cycleFirst: 'Les 5 premiers jours du cycle',
      lastBackup: 'Dernière sauvegarde', never: 'jamais', daysAgo: 'il y a {n} jours', dayAgo: 'hier', todayLower: "aujourd'hui", exportShort: 'Exporter',
      report: 'Bilan du mois', print: 'Imprimer ou PDF', share: 'Partager', copied: 'Copié', reportWords: 'Mots les plus notés', reportTrackers: 'Suivis', avgIntensity: 'intensité moyenne', startOn: 'début le',
      calAdd: 'Ajouter au calendrier', pin: "Code à l'ouverture", pinSub: "Un simple verrou d'écran.", pinSet: 'Choisir un code à 4 chiffres', pinRepeat: 'Répéter le code', pinMismatch: 'Les deux codes diffèrent.',
      pinOn: 'Code activé', pinOff: 'Code retiré', pinRemove: 'Retirer le code ?', pinEnter: 'Code', pinWrong: 'Code incorrect', pinForgot: 'Code oublié',
      pinForgotMsg: "Sans le code, la seule issue est d'effacer les données de cet appareil.", remove: 'Retirer', version: 'Nuancia ' + VERSION, less: 'Retirer 1', trackerSettings: 'Réglages du suivi'
    },
    en: {
      ask: 'How do you feel?', tabInsights: 'Trends', comesFrom: 'It comes', statWords: 'Different words',
      importData: 'Import a backup', importSub: 'Replaces the data on this device.',
      importTitle: 'Replace the data?', importMsg: 'The data on this device will be replaced by the file.',
      importBad: 'File not recognised.', replace: 'Replace', imported: 'Backup imported',
      exportSub: 'A file to keep somewhere safe.', privacySub: 'Nuancia is not a medical device. Your notes stay on this device.',
      reached: 'Reached', inARow: 'in a row', yesterday: 'Yesterday', back: 'Back', deleteEntry: 'Delete this entry?',
      deleteGoal: 'Delete this goal?', breatheTitle: 'Breathing', bIn: 'Breathe in', bHold: 'Hold', bOut: 'Breathe out', bDone: 'Done',
      groundTitle: 'Grounding', next: 'Next', finish: 'Finish', close: 'Close', previous: 'Previous month', following: 'Next month',
      g5: 'things you can see', g4: 'things you can touch', g3: 'things you can hear', g2: 'things you can smell', g1: 'thing you can taste',
      goalLinkA: 'On days when', goalLinkB: 'is checked,', represents: 'makes up', ofEmotions: 'of emotions, versus', otherDays: 'on other days',
      storageFail: 'Could not save on this device.',
      journal: 'Journal', search: 'Search', noResult: 'No entry.',
      addAnother: 'Add another emotion', update: 'Update', mood: 'Mood', moodAria: 'Average mood per day', positive: 'Pleasant', negative: 'Unpleasant',
      cycle: 'Cycle', cycleDay: 'Day', cycleStart: 'Cycle start', outOf: 'of', cyclePre: 'In the 5 days before the cycle starts', cycleFirst: 'In the first 5 days of the cycle',
      lastBackup: 'Last backup', never: 'never', daysAgo: '{n} days ago', dayAgo: 'yesterday', todayLower: 'today', exportShort: 'Export',
      report: 'Monthly summary', print: 'Print or PDF', share: 'Share', copied: 'Copied', reportWords: 'Most logged words', reportTrackers: 'Trackers', avgIntensity: 'average intensity', startOn: 'started on',
      calAdd: 'Add to calendar', pin: 'Passcode on opening', pinSub: 'A simple screen lock.', pinSet: 'Choose a 4-digit code', pinRepeat: 'Repeat the code', pinMismatch: 'The two codes differ.',
      pinOn: 'Passcode on', pinOff: 'Passcode removed', pinRemove: 'Remove the passcode?', pinEnter: 'Code', pinWrong: 'Wrong code', pinForgot: 'Forgot code',
      pinForgotMsg: 'Without the code, the only way out is to erase the data on this device.', remove: 'Remove', version: 'Nuancia ' + VERSION, less: 'Remove 1', trackerSettings: 'Tracker settings'
    }
  };
  var ICONS = {
    settings: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>',
    leaf: '<path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14ZM5 19l7-7"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2Z"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    star: '<path d="M12 4l2.4 5 5.6.8-4 3.900.9 5.500L12 16.600 7.100 19.200l.9-5.500-4-3.900 5.600-.8L12 4Z"/>',
    down: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', up: '<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.500v7l6-3.500-6-3.500Z"/>',
    emotion: '<circle cx="12" cy="12" r="9"/><path d="M8.500 14.500c1 1.300 2.200 2 3.500 2s2.500-.7 3.500-2M9 9.500v.5M15 9.500v.5"/>',
    body: '<path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10Z"/>',
    goals: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r="1"/>',
    insights: '<path d="M5 20v-6M12 20V5M19 20v-10"/>'
  };
  var LOGO = '<svg class="logo" viewBox="-16 -27 34 34" aria-hidden="true"><g opacity=".85">' +
    [['#8B5CF6', -18], ['#3B82F6', 8], ['#5EDFB0', 34], ['#10B981', 60], ['#EC4899', 86]].map(function (p) {
      return '<path d="M0 0C-6-8-6-18 0-25C6-18 6-8 0 0Z" fill="' + p[0] + '" transform="rotate(' + p[1] + ')"/>';
    }).join('') + '</g></svg>';
  var BADGES = [
    ['first', function (x) { return x.maxStreak >= 3; }], ['regular', function (x) { return x.maxStreak >= 7; }],
    ['tenacious', function (x) { return x.maxStreak >= 30; }], ['centenary', function (x) { return x.maxStreak >= 100; }],
    ['nuanced', function (x) { return x.words >= 10; }], ['observer', function (x) { return x.words >= 25; }],
    ['wordmaster', function (x) { return x.words >= 50; }], ['present', function (x) { return x.activeDays >= 10; }],
    ['faithful', function (x) { return x.activeDays >= 50; }], ['explorer', function (x) { return x.three; }],
    ['lucid', function (x) { return x.both; }], ['allfronts', function (x) { return x.threeGoals; }]
  ];

  function blank() {
    return { v: 1, lang: null, theme: 'lavande', name: '', onb: false, badgesSeen: null, lastExport: null, backupSnooze: null, pin: null, remindAt: '20:00', emotions: [], body: [], trackers: [], tlogs: [], habits: [], checks: [] };
  }
  function normalize(d) {
    var b = blank();
    if (!d || typeof d !== 'object') return b;
    Object.keys(b).forEach(function (k) {
      if (Array.isArray(b[k])) b[k] = Array.isArray(d[k]) ? d[k] : [];
      else if (d[k] != null) b[k] = d[k];
    });
    if (!THEMES[b.theme]) b.theme = 'lavande';
    return b;
  }
  function load() {
    try { return normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return blank(); }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast(t('storageFail')); }
  }

  var S = load();
  var ui = {
    tab: 'emotion', prev: 'emotion', layer: null,
    emo: newEmo(), body: newBody(),
    addTracker: false, trName: '', trCycle: false, moodDay: null, pin: { a: '', b: '' }, openLog: null, openCfg: null, log: newLog(),
    addGoal: false, goal: newGoal(), seg: 'week', calOff: 0, calDay: null, goalDay: '', openGoal: null, journalQ: ''
  };
  function newEmo() { return { core: null, branch: null, leaf: null, whose: 'self', intensity: 3, context: '', date: '', picks: [], editId: null }; }
  function newBody() { return { state: null, intensity: 3, context: '', date: '', editId: null }; }
  function newLog() { return { intensity: 3, duration: '', triggers: '', note: '', date: '', editId: null }; }
  function newGoal() { return { name: '', type: 'daily', period: 'week', target: 3 }; }

  function lang() { return S.lang || ((navigator.language || 'en').slice(0, 2) === 'fr' ? 'fr' : 'en'); }
  function locale() { return lang() === 'fr' ? 'fr-FR' : 'en-GB'; }
  function t(k) {
    var l = lang();
    if (EXTRA[l][k] != null) return EXTRA[l][k];
    var s = STRINGS[l] || STRINGS.fr;
    return s[k] != null ? s[k] : k;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function dayKey(d) { d = new Date(d); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { return dayKey(new Date()); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function lastDays(n) { var out = []; for (var i = n - 1; i >= 0; i--) out.push(dayKey(addDays(new Date(), -i))); return out; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function longDate(d) { return cap(new Date(d).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' })); }
  function time(iso) { return new Date(iso).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' }); }
  function relDay(iso) {
    var k = dayKey(iso);
    if (k === today()) return t('today');
    if (k === dayKey(addDays(new Date(), -1))) return t('yesterday');
    return new Date(iso).toLocaleDateString(locale(), { day: 'numeric', month: 'short' });
  }
  function stamp(date) {
    if (!date || date >= today()) return new Date().toISOString();
    var p = date.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2], 12, 0, 0).toISOString();
  }
  function ic(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>'; }
  function core(id) { return CORES.filter(function (c) { return c.id === id; })[0]; }
  function tx(o) { return o ? (o[lang()] || o.fr) : ''; }
  function live(list) { return list.filter(function (x) { return !x.archived; }); }
  function byNewest(a, b) { return a.at < b.at ? 1 : -1; }

  function dnum(k) { var p = k.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5; }
  function keyAdd(k, n) { var p = k.split('-'); return dayKey(new Date(+p[0], +p[1] - 1, +p[2] + n, 12)); }
  function ago(iso) {
    if (!iso) return t('never');
    var n = dnum(today()) - dnum(dayKey(iso));
    return n < 1 ? t('todayLower') : n === 1 ? t('dayAgo') : t('daysAgo').replace('{n}', n);
  }
  function num(v) { return v.toLocaleString(locale(), { maximumFractionDigits: 1 }); }
  function pickOf(e) {
    var c = core(e.core); if (!c) return null;
    var br = e.branch != null ? c.branches[e.branch] : null;
    return { core: c.id, branch: br ? br.fr : null, word: e.leaf || (br ? tx(br) : t('emo_' + c.id)).toLowerCase() };
  }
  function hasCycle() { return live(S.trackers).some(function (x) { return x.kind === 'cycle'; }); }
  function cycleInfo(tr) {
    var set = {}; S.tlogs.forEach(function (l) { if (l.tid === tr.id) set[dayKey(l.at)] = 1; });
    var starts = Object.keys(set).sort(), past = starts.filter(function (k) { return k <= today(); }), sum = 0;
    for (var i = 1; i < starts.length; i++) sum += dnum(starts[i]) - dnum(starts[i - 1]);
    return { starts: starts, day: past.length ? dnum(today()) - dnum(past[past.length - 1]) + 1 : 0, avg: starts.length > 1 ? Math.round(sum / (starts.length - 1)) : 0 };
  }
  function shareOrDownload(name, text, mime) {
    try {
      var file = new File([text], name, { type: mime });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).catch(function () {}); return; }
    } catch (e) {}
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: mime })); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }
  function sha(text) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return pad(b.toString(16)); }).join('');
    });
  }
  function backupNudge() {
    var all = S.emotions.concat(S.body, S.tlogs); if (!all.length) return '';
    var ref = S.lastExport || all.reduce(function (m, x) { return x.at < m ? x.at : m; }, all[0].at), now = Date.now();
    if (now - new Date(ref) < 14 * 864e5 || (S.backupSnooze && now - new Date(S.backupSnooze) < 7 * 864e5)) return '';
    return '<div class="card row"><span class="grow" style="font-size:14px">' + t('lastBackup') + ' : ' + ago(S.lastExport) + '</span><button class="btn soft" data-a="export">' + t('exportShort') +
      '</button><button class="iconbtn" data-a="snooze" aria-label="' + t('later') + '">' + ic('x') + '</button></div>';
  }

  /* ---------- pieces ---------- */
  function header(title, opts) {
    opts = opts || {};
    var small = opts.small != null ? opts.small : longDate(new Date());
    return '<div class="row between"><div class="row grow">' + (opts.back ? '<button class="iconbtn boxed" data-a="back" aria-label="' + t('back') + '">' + ic('left') + '</button>' : LOGO) +
      '<div class="grow">' + (small ? '<div class="date">' + esc(small) + '</div>' : '') + '<h1 class="h1">' + esc(title) + '</h1></div></div>' +
      (opts.right || (opts.back ? '' : '<button class="iconbtn boxed" data-a="settings" aria-label="' + t('settings') + '">' + ic('settings') + '</button>')) + '</div>';
  }
  function dots(model, value) {
    var h = '<div class="dots" role="group" aria-label="' + t('intensity') + '">';
    for (var i = 1; i <= 5; i++) h += '<button class="' + (i <= value ? 'on' : '') + '" data-a="set" data-m="' + model + '" data-v="' + i + '" data-n="1" aria-label="' + t('intensity') + ' ' + i + '" aria-pressed="' + (i === value) + '"><span></span></button>';
    return h + '</div>';
  }
  function chip(label, on, attrs, cls) {
    return '<button class="chip ' + (cls || '') + '" aria-pressed="' + !!on + '" ' + attrs + '>' + esc(label) + '</button>';
  }
  function dateRow(model, value) {
    return '<label class="daterow"><span>' + t('whenDate') + '</span><input type="date" data-m="' + model + '" value="' + (value || today()) + '" max="' + today() + '"></label>';
  }
  function trashBtn(attrs) { return '<button class="iconbtn" ' + attrs + ' aria-label="' + t('delete') + '">' + ic('trash') + '</button>'; }

  /* ---------- emotion ---------- */
  function viewEmotion() {
    var e = ui.emo, c = core(e.core), br = c && e.branch != null ? c.branches[e.branch] : null;
    var h = header(t('ask'), { small: S.name ? t('hello') + ', ' + S.name : null });
    h += backupNudge();
    if (e.picks.length) h += '<div class="wrap">' + e.picks.map(function (p, i) { return '<button class="chip" aria-pressed="true" data-a="unpick" data-v="' + i + '" aria-label="' + t('remove') + ' ' + esc(p.word) + '">' + esc(p.word) + ic('x') + '</button>'; }).join('') + '</div>';
    h += '<div class="cores">' + CORES.map(function (x) {
      return '<button class="core" aria-pressed="' + (x.id === e.core) + '" data-a="core" data-v="' + x.id + '"><span class="dot" style="background:' + x.color + '"></span>' + t('emo_' + x.id) + '</button>';
    }).join('') + '</div>';
    if (c) {
      h += '<div class="stack" style="gap:8px"><div class="label">' + t('refine') + '</div><div class="wrap">' + c.branches.map(function (b, i) {
        return chip(tx(b), i === e.branch, 'data-a="branch" data-v="' + i + '"');
      }).join('') + '</div></div>';
      if (br) {
        h += '<div class="stack" style="gap:8px"><div class="label">' + t('precise') + '</div><div class="wrap">' + br.leaves.map(function (l) {
          return chip(tx(l), tx(l) === e.leaf, 'data-a="leaf" data-v="' + esc(tx(l)) + '"');
        }).join('') + '</div></div>';
      }
      if (!e.editId) h += '<button class="btn line" data-a="addPick">' + ic('plus') + t('addAnother') + '</button>';
    }
    if (c || e.picks.length) {
      h += '<div class="card rows"><div><span>' + t('intensity') + '</span>' + dots('emo.intensity', e.intensity) + '</div>' +
        '<div><span>' + t('comesFrom') + '</span><span class="row" style="gap:6px">' +
        chip(t('fromMe'), e.whose === 'self', 'data-a="set" data-m="emo.whose" data-v="self"', 'sq') +
        chip(t('fromOthers'), e.whose === 'other', 'data-a="set" data-m="emo.whose" data-v="other"', 'sq') + '</span></div>' +
        '<div><input class="plain" type="text" data-m="emo.context" value="' + esc(e.context) + '" placeholder="' + t('contextPlaceholder') + '" aria-label="' + t('context') + '"></div>' +
        dateRow('emo.date', e.date) + '</div>' +
        '<button class="btn primary big" data-a="saveEmo">' + t(e.editId ? 'update' : 'save') + '</button>' + (e.editId ? '<button class="btn line" data-a="cancelEdit">' + t('cancel') + '</button>' : '');
    }
    h += '<div class="row"><button class="btn line grow" data-a="breathe">' + ic('leaf') + t('breathe1min') + '</button><button class="btn line grow" data-a="ground">' + ic('compass') + t('recenter') + '</button></div>';
    var list = S.emotions.filter(function (x) { return dayKey(x.at) === today(); }).sort(byNewest);
    h += '<div class="label">' + t('today') + '</div>';
    h += list.length ? '<div class="card rows">' + list.map(function (x) {
      var cc = core(x.core) || {};
      return '<div class="item"><span class="dot" style="background:' + (cc.color || '#888') + '"></span><button class="grow itemtap" data-a="editEmo" data-id="' + x.id + '"><span class="word">' + esc(x.word) + '</span><br><span class="sub">' +
        esc(t('emo_' + x.core) + (x.context ? ' · ' + x.context : '')) + '</span></button><span class="sub">' + time(x.at) + '</span>' + trashBtn('data-a="del" data-k="emotions" data-id="' + x.id + '"') + '</div>';
    }).join('') + '</div>' : '<p class="empty">' + t('nothingYet') + '</p>';
    return h;
  }

  /* ---------- body ---------- */
  function trackerLast(tr) {
    if (tr.kind === 'cycle') { var ci = cycleInfo(tr); return ci.day ? t('cycleDay') + ' ' + ci.day + (ci.avg ? ' ' + t('outOf') + ' ' + ci.avg : '') : ''; }
    var l = S.tlogs.filter(function (x) { return x.tid === tr.id; }).sort(byNewest)[0];
    if (!l) return '';
    var p = [relDay(l.at)];
    if (l.intensity != null) p.push(t('intensity').toLowerCase() + ' ' + l.intensity);
    if (l.duration) p.push(l.duration);
    return p.join(', ');
  }
  function viewBody() {
    var b = ui.body;
    var h = header(t('bodyState'));
    h += '<div class="wrap">' + BODY_STATES.map(function (s) { return chip(t('body_' + s), b.state === s, 'data-a="bodyState" data-v="' + s + '"'); }).join('') + '</div>';
    if (b.state) {
      h += '<div class="card rows"><div><span>' + t('intensity') + '</span>' + dots('body.intensity', b.intensity) + '</div>' +
        '<div><input class="plain" type="text" data-m="body.context" value="' + esc(b.context) + '" placeholder="' + t('precisionPlaceholder') + '" aria-label="' + t('context') + '"></div>' +
        dateRow('body.date', b.date) + '</div><button class="btn primary big" data-a="saveBody">' + t(b.editId ? 'update' : 'save') + '</button>' + (b.editId ? '<button class="btn line" data-a="cancelEdit">' + t('cancel') + '</button>' : '');
    }
    h += '<div class="row between" style="margin-top:6px"><h2 class="h2">' + t('myTrackers') + '</h2><button class="btn line" data-a="toggle" data-m="addTracker">' + ic('plus') + t('newTracker') + '</button></div>';
    if (ui.addTracker) {
      h += '<form class="row" data-f="addTracker"><input class="grow" type="text" data-m="trName" value="' + esc(ui.trName) + '" placeholder="' + t('trackerName') + '" aria-label="' + t('trackerName') + '" data-focus>' + (hasCycle() ? '' : chip(t('cycle'), ui.trCycle, 'type="button" data-a="toggle" data-m="trCycle"', 'sq')) + '<button class="btn primary">' + t('create') + '</button></form>';
    }
    var trs = live(S.trackers), days = lastDays(14);
    if (!trs.length && !ui.addTracker) h += '<p class="empty">' + t('noTrackers') + '</p>';
    trs.forEach(function (tr) {
      var logged = {};
      S.tlogs.forEach(function (l) { if (l.tid === tr.id) logged[dayKey(l.at)] = 1; });
      var last = trackerLast(tr), f = tr.fields || {}, cyc = tr.kind === 'cycle';
      h += '<div class="card stack" style="gap:12px"><div class="row"><span class="dot" style="background:' + tr.color + '"></span><div class="grow"><div class="word" style="font-weight:700">' + esc(tr.name) + '</div>' +
        (last ? '<div class="sub">' + esc(last) + '</div>' : '') + '</div>' +
        '<button class="iconbtn" data-a="cfg" data-id="' + tr.id + '" aria-label="' + t('trackerSettings') + '" aria-expanded="' + (ui.openCfg === tr.id) + '">' + ic('settings') + '</button>' +
        '<button class="btn soft" data-a="openLog" data-id="' + tr.id + '" aria-expanded="' + (ui.openLog === tr.id) + '">' + t(cyc ? 'cycleStart' : 'note') + '</button></div>' +
        '<div class="strip" aria-hidden="true">' + days.map(function (d) { return '<span' + (logged[d] ? ' style="background:' + tr.color + '"' : '') + '></span>'; }).join('') + '</div>';
      if (ui.openCfg === tr.id) {
        h += '<div class="stack" style="gap:10px"><input type="text" data-rn="trackers" data-r data-id="' + tr.id + '" value="' + esc(tr.name) + '" aria-label="' + t('trackerName') + '">' + (cyc ? '' : '<div class="label">' + t('fieldsToLog') + '</div>') + '<div class="wrap">' + (cyc ? [] : ['intensity', 'duration', 'triggers', 'note']).map(function (k) {
          return chip(t('field_' + k), f[k], 'data-a="field" data-id="' + tr.id + '" data-v="' + k + '"', 'sq');
        }).join('') + '</div><button class="btn danger" data-a="delTracker" data-id="' + tr.id + '">' + ic('trash') + t('deleteTracker') + '</button></div>';
      }
      if (ui.openLog === tr.id) {
        var g = ui.log;
        h += '<div class="stack" style="gap:10px">' + (f.intensity ? '<div class="row between"><span>' + t('intensity') + '</span>' + dots('log.intensity', g.intensity) + '</div>' : '') +
          (f.duration ? '<input type="text" data-m="log.duration" value="' + esc(g.duration) + '" placeholder="' + t('duration') + ' (' + t('durationPlaceholder') + ')" aria-label="' + t('duration') + '">' : '') +
          (f.triggers ? '<input type="text" data-m="log.triggers" value="' + esc(g.triggers) + '" placeholder="' + t('field_triggers') + '" aria-label="' + t('field_triggers') + '">' : '') +
          (f.note ? '<input type="text" data-m="log.note" value="' + esc(g.note) + '" placeholder="' + t('notePlaceholder') + '" aria-label="' + t('field_note') + '">' : '') +
          dateRow('log.date', g.date) + '<button class="btn primary" data-a="saveLog" data-id="' + tr.id + '">' + t(g.editId ? 'update' : 'save') + '</button></div>';
      }
      h += '</div>';
    });
    var list = S.body.filter(function (x) { return dayKey(x.at) === today(); }).sort(byNewest);
    h += '<div class="label">' + t('today') + '</div>';
    h += list.length ? '<div class="card rows">' + list.map(function (x) {
      return '<div class="item"><button class="grow itemtap" data-a="editBody" data-id="' + x.id + '"><span class="word">' + t('body_' + x.state) + '</span><br><span class="sub">' + esc(t('intensity').toLowerCase() + ' ' + x.intensity + (x.context ? ' · ' + x.context : '')) +
        '</span></button><span class="sub">' + time(x.at) + '</span>' + trashBtn('data-a="del" data-k="body" data-id="' + x.id + '"') + '</div>';
    }).join('') + '</div>' : '<p class="empty">' + t('nothingYet') + '</p>';
    return h;
  }

  /* ---------- goals ---------- */
  function periodDays(h) {
    var out = [], now = new Date(), y = now.getFullYear(), m = now.getMonth(), i;
    if (h.period === 'day') return [today()];
    if (h.period === 'week') {
      var mon = addDays(now, -((now.getDay() + 6) % 7));
      for (i = 0; i < 7; i++) out.push(dayKey(addDays(mon, i)));
      return out;
    }
    if (h.period === 'month') { for (i = 1; i <= new Date(y, m + 1, 0).getDate(); i++) out.push(dayKey(new Date(y, m, i))); return out; }
    if (h.period === 'year') return null;
    return lastDays(7);
  }
  function countOn(h, day) { var c = S.checks.filter(function (x) { return x.hid === h.id && x.day === day; })[0]; return c ? c.count : 0; }
  function periodCount(h) {
    var days = periodDays(h), y = String(new Date().getFullYear());
    return S.checks.filter(function (x) { return x.hid === h.id && (days ? days.indexOf(x.day) >= 0 : x.day.slice(0, 4) === y); }).reduce(function (s, x) { return s + x.count; }, 0);
  }
  function streak(h) {
    var n = 0, cur = new Date();
    if (!countOn(h, dayKey(cur))) cur = addDays(cur, -1);
    while (countOn(h, dayKey(cur))) { n++; cur = addDays(cur, -1); }
    return n;
  }
  function per(p) { return t({ day: 'perDay', week: 'perWeek', month: 'perMonth', year: 'perYear' }[p] || 'rolling7').toLowerCase(); }
  function viewGoals() {
    var h = header(t('myGoals'), { small: '' }) + '<button class="btn line" style="align-self:flex-start" data-a="toggle" data-m="addGoal" aria-expanded="' + ui.addGoal + '">' + ic('plus') + t('newTracker') + '</button>';
    var g = ui.goal;
    if (ui.addGoal) {
      h += '<form class="card stack" style="gap:12px" data-f="addGoal"><input type="text" data-m="goal.name" value="' + esc(g.name) + '" placeholder="' + t('goalName') + '" aria-label="' + t('goalName') + '" data-focus>' +
        '<div class="wrap">' + ['daily', 'frequency', 'ceiling'].map(function (k) { return chip(t('type_' + k), g.type === k, 'type="button" data-a="set" data-m="goal.type" data-v="' + k + '"', 'sq'); }).join('') + '</div>';
      if (g.type !== 'daily') {
        h += '<div class="row between"><span>' + t(g.type === 'ceiling' ? 'ceiling' : 'targetLabel') + '</span><span class="stepper"><button type="button" class="iconbtn boxed" data-a="target" data-v="-1" aria-label="-1">' + ic('minus') + '</button>' + g.target +
          '<button type="button" class="iconbtn boxed" data-a="target" data-v="1" aria-label="+1">' + ic('plus') + '</button></span></div>' +
          '<div class="wrap">' + ['day', 'week', 'month', 'year'].map(function (k) { return chip(cap(per(k)), g.period === k, 'type="button" data-a="set" data-m="goal.period" data-v="' + k + '"', 'sq'); }).join('') + '</div>';
      }
      h += '<button class="btn primary">' + t('create') + '</button></form>';
    }
    var hs = live(S.habits), gday = ui.goalDay || today();
    if (hs.length) h += '<label class="daterow card" style="padding:6px 14px"><span>' + t('whenDate') + '</span><input type="date" data-m="goalDay" data-r value="' + gday + '" max="' + today() + '"></label>';
    if (!hs.length && !ui.addGoal) h += '<p class="empty">' + t('noGoals') + '</p>';
    hs.forEach(function (x) {
      var del = '<button class="iconbtn" data-a="goalCfg" data-id="' + x.id + '" aria-label="' + t('settings') + '" aria-expanded="' + (ui.openGoal === x.id) + '">' + ic('settings') + '</button>';
      var panel = ui.openGoal !== x.id ? '' : '<div class="stack" style="gap:10px"><input type="text" data-rn="habits" data-r data-id="' + x.id + '" value="' + esc(x.name) + '" aria-label="' + t('goalName') + '">' +
        (x.type === 'daily' ? '' : '<div class="row between"><span>' + t(x.type === 'ceiling' ? 'ceiling' : 'targetLabel') + '</span><span class="stepper"><button class="iconbtn boxed" data-a="goalTarget" data-id="' + x.id + '" data-v="-1" aria-label="-1">' + ic('minus') + '</button>' + x.target +
          '<button class="iconbtn boxed" data-a="goalTarget" data-id="' + x.id + '" data-v="1" aria-label="+1">' + ic('plus') + '</button></span></div>') +
        '<button class="btn danger" data-a="delGoal" data-id="' + x.id + '">' + ic('trash') + t('delete') + '</button></div>';
      if (x.type === 'daily') {
        var done = countOn(x, gday) > 0, st = streak(x), days = lastDays(7);
        h += '<div class="card stack" style="gap:12px"><div class="row"><div class="grow"><div class="word" style="font-weight:700">' + esc(x.name) + '</div><div class="sub">' + t('type_daily') +
          (st > 0 ? ', ' + st + ' ' + t(st > 1 ? 'days' : 'day') + ' ' + t('inARow') : '') + '</div></div>' + del +
          '<button class="btn ' + (done ? 'done' : 'primary') + '" data-a="bump" data-id="' + x.id + '" data-v="1" aria-pressed="' + done + '">' + (done ? ic('check') + t('validated') : t('validate')) + '</button></div>' +
          '<div class="week" aria-hidden="true">' + days.map(function (d, i) {
            var wd = new Date(d + 'T12:00:00').toLocaleDateString(locale(), { weekday: 'narrow' });
            return '<div class="' + (countOn(x, d) ? 'on' : '') + (d === gday ? ' now' : '') + '"><span></span>' + wd + '</div>';
          }).join('') + '</div>' + panel + '</div>';
        return;
      }
      var n = periodCount(x), ceil = x.type === 'ceiling', ok = ceil ? n <= x.target : n >= x.target;
      var color = ceil ? (ok ? 'var(--accent)' : 'var(--bad)') : 'var(--ok)';
      h += '<div class="card stack" style="gap:12px"><div class="row"><div class="grow"><div class="word" style="font-weight:700">' + esc(x.name) + '</div><div class="sub">' +
        (ceil ? t('type_ceiling') + ' ' + x.target + ' ' + per(x.period) : x.target + ' ' + t('times') + ' ' + per(x.period)) + '</div></div>' + del +
        '<button class="iconbtn boxed" data-a="bump" data-id="' + x.id + '" data-v="-1" aria-label="' + t('less') + '"' + (countOn(x, gday) ? '' : ' disabled') + '>' + ic('minus') + '</button>' +
        '<button class="btn soft" data-a="bump" data-id="' + x.id + '" data-v="1">+1</button></div>' +
        '<div class="row"><div class="bar"><i style="width:' + Math.min(100, Math.round(n / x.target * 100)) + '%;background:' + color + '"></i></div><b style="font-size:13px">' + n + ' / ' + x.target + (ceil ? ' ' + t('max') : '') + '</b>' +
        (!ceil && ok ? '<span class="pill" style="background:none;color:var(--ok);padding:0">' + ic('check') + t('reached') + '</span>' : '') + '</div>' + panel + '</div>';
    });
    return h;
  }

  /* ---------- insights ---------- */
  function entriesByDay() {
    var m = {};
    function add(list, kind) { list.forEach(function (x) { var k = dayKey(x.at); (m[k] = m[k] || { emotions: [], body: [], tlogs: [] })[kind].push(x); }); }
    add(S.emotions, 'emotions'); add(S.body, 'body'); add(S.tlogs, 'tlogs');
    return m;
  }
  function badgeCtx() {
    var by = entriesByDay(), days = Object.keys(by).sort(), best = days.length ? 1 : 0, cur = 1;
    for (var i = 1; i < days.length; i++) {
      if (Math.round((new Date(days[i]) - new Date(days[i - 1])) / 86400000) === 1) { cur++; best = Math.max(best, cur); } else cur = 1;
    }
    var words = {}, goalDays = {};
    S.emotions.forEach(function (e) { if (e.word) words[e.word.toLowerCase()] = 1; });
    S.checks.forEach(function (c) { if (c.count > 0) goalDays[c.day] = (goalDays[c.day] || 0) + 1; });
    return {
      maxStreak: best, words: Object.keys(words).length, activeDays: days.length,
      three: days.some(function (d) { return by[d].emotions.length && by[d].body.length && goalDays[d]; }),
      both: S.emotions.some(function (e) { return e.whose === 'self'; }) && S.emotions.some(function (e) { return e.whose === 'other'; }),
      threeGoals: Object.keys(goalDays).some(function (d) { return goalDays[d] >= 3; })
    };
  }
  function unlocked() { var x = badgeCtx(); return BADGES.filter(function (b) { return b[1](x); }).map(function (b) { return b[0]; }); }
  function checkBadges() {
    var now = unlocked(), seen = S.badgesSeen;
    if (seen && now.some(function (id) { return seen.indexOf(id) < 0; })) confetti();
    S.badgesSeen = now;
  }
  function topCore(emos) {
    var n = {}, best = null;
    emos.forEach(function (e) { n[e.core] = (n[e.core] || 0) + 1; if (!best || n[e.core] > n[best]) best = e.core; });
    return best ? { core: best, pct: Math.round(n[best] / emos.length * 100) } : null;
  }
  function links() {
    var by = entriesByDay(), out = [];
    function emosOn(days) { var l = []; days.forEach(function (d) { if (by[d]) l = l.concat(by[d].emotions); }); return l; }
    function withDays(name, daySet, raw) {
      var days = Object.keys(daySet), emos = emosOn(days), top = topCore(emos);
      if (days.length >= 3 && emos.length >= 3 && top) {
        out.push((raw ? name : t('daysWith') + ' <b>' + esc(name) + '</b>') + ', ' + t('mostFrequentEmotion') + ' <b>' + t('emo_' + top.core) + '</b> (' + top.pct + ' % ' + t('ofEmotionsThoseDays') + ').');
      }
    }
    live(S.trackers).forEach(function (tr) {
      var ds = {}; S.tlogs.forEach(function (l) { if (l.tid === tr.id) ds[dayKey(l.at)] = 1; });
      if (tr.kind !== 'cycle') { withDays(tr.name, ds); return; }
      var pre = {}, first = {};
      Object.keys(ds).forEach(function (k) { for (var i = 1; i <= 5; i++) { pre[keyAdd(k, -i)] = 1; first[keyAdd(k, i - 1)] = 1; } });
      withDays(t('cyclePre'), pre, true); withDays(t('cycleFirst'), first, true);
    });
    BODY_STATES.forEach(function (s) {
      var ds = {}; S.body.forEach(function (b) { if (b.state === s) ds[dayKey(b.at)] = 1; }); withDays(t('body_' + s), ds);
    });
    live(S.habits).forEach(function (h) {
      if (h.type === 'ceiling') return;
      var on = {}; S.checks.forEach(function (c) { if (c.hid === h.id && c.count > 0) on[c.day] = 1; });
      var since = dayKey(h.created || 0), a = [], b = [];
      Object.keys(by).forEach(function (d) { if (d >= since) (on[d] ? a : b).push.apply(on[d] ? a : b, by[d].emotions); });
      if (a.length < 3 || b.length < 3) return;
      var top = topCore(a), other = Math.round(b.filter(function (e) { return e.core === top.core; }).length / b.length * 100);
      if (top.pct - other >= 15) out.push(t('goalLinkA') + ' <b>' + esc(h.name) + '</b> ' + t('goalLinkB') + ' <b>' + t('emo_' + top.core) + '</b> ' + t('represents') + ' ' + top.pct + ' % ' + t('ofEmotions') + ' ' + other + ' % ' + t('otherDays') + '.');
    });
    return out;
  }
  function journalList(q) {
    q = (q || '').trim().toLowerCase();
    var names = {}, cols = {}, rows = [], h = '', day = '';
    S.trackers.forEach(function (tr) { names[tr.id] = tr.name; cols[tr.id] = tr.color; });
    S.emotions.forEach(function (x) { rows.push({ at: x.at, a: 'editEmo', id: x.id, col: (core(x.core) || {}).color || '#888', title: x.word, sub: [t('emo_' + x.core), x.context].filter(Boolean).join(' · ') }); });
    S.body.forEach(function (x) { rows.push({ at: x.at, a: 'editBody', id: x.id, col: 'var(--sub)', title: t('body_' + x.state), sub: [t('intensity').toLowerCase() + ' ' + x.intensity, x.context].filter(Boolean).join(' · ') }); });
    S.tlogs.forEach(function (x) { rows.push({ at: x.at, a: 'editLog', id: x.id, col: cols[x.tid] || 'var(--sub)', title: names[x.tid] || '', sub: [x.intensity != null ? t('intensity').toLowerCase() + ' ' + x.intensity : '', x.duration, x.triggers, x.note].filter(Boolean).join(' · ') }); });
    if (q) rows = rows.filter(function (r) { return (r.title + ' ' + r.sub).toLowerCase().indexOf(q) >= 0; });
    if (!rows.length) return '<p class="empty">' + t('noResult') + '</p>';
    rows.sort(byNewest).slice(0, 300).forEach(function (r) {
      var k = dayKey(r.at);
      if (k !== day) { h += (day ? '</div>' : '') + '<div class="label" style="margin-top:6px">' + cap(new Date(r.at).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })) + '</div><div class="card rows">'; day = k; }
      h += '<button class="item" data-a="' + r.a + '" data-id="' + r.id + '"><span class="dot" style="background:' + r.col + '"></span><span class="grow"><span class="word">' + esc(r.title) + '</span>' + (r.sub ? '<br><span class="sub">' + esc(r.sub) + '</span>' : '') + '</span><span class="sub">' + time(r.at) + '</span></button>';
    });
    return h + '</div>';
  }
  function moodCard(days, by, plain) {
    var pts = [];
    days.forEach(function (d, i) {
      var e = by[d] && by[d].emotions; if (!e || !e.length) return;
      var sum = 0; e.forEach(function (x) { sum += (core(x.core) || { val: 0 }).val; });
      pts.push({ d: d, i: i, v: sum / e.length });
    });
    if (!pts.length) return '';
    var W = 320, H = 124, L = 70, R = 10, T = 12, B = 24, n = days.length, r = n > 10 ? 3.5 : 4.5, step = n > 1 ? (W - L - R) / (n - 1) : 0;
    function X(i) { return n > 1 ? L + i * step : W / 2; }
    function Y(v) { return T + (2 - v) * (H - T - B) / 4; }
    function lab(k) { return new Date(k + 'T12:00:00').toLocaleDateString(locale(), { day: 'numeric', month: 'short' }); }
    var sel = !plain && ui.moodDay && by[ui.moodDay] && days.indexOf(ui.moodDay) >= 0 ? ui.moodDay : null;
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t('moodAria') + '" style="width:100%;height:auto;display:block">' +
      '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(0) + '" y2="' + Y(0) + '" stroke="var(--line)" stroke-width="1.500" stroke-dasharray="3 4"/>' +
      '<text class="ax" x="0" y="' + (Y(2) + 4) + '">' + t('positive') + '</text><text class="ax" x="0" y="' + (Y(-2) + 4) + '">' + t('negative') + '</text>' +
      '<text class="ax" x="' + L + '" y="' + (H - 4) + '">' + lab(days[0]) + '</text><text class="ax" text-anchor="end" x="' + (W - R) + '" y="' + (H - 4) + '">' + lab(days[n - 1]) + '</text>' +
      (pts.length > 1 ? '<polyline fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="' + pts.map(function (p) { return X(p.i).toFixed(1) + ',' + Y(p.v).toFixed(1); }).join(' ') + '"/>' : '') +
      pts.map(function (p) {
        return '<circle cx="' + X(p.i).toFixed(1) + '" cy="' + Y(p.v).toFixed(1) + '" r="' + (p.d === sel ? r + 1.500 : r) + '" fill="var(--accent)" stroke="var(--' + (p.d === sel ? 'ink' : 'surface') + ')" stroke-width="2"/>' +
          (plain ? '' : '<rect x="' + (X(p.i) - Math.max(12, step) / 2).toFixed(1) + '" y="0" width="' + Math.max(12, step).toFixed(1) + '" height="' + H + '" fill="transparent" data-a="moodDay" data-v="' + p.d + '"/>');
      }).join('') + '</svg>';
    var detail = sel ? '<p style="font-size:14px"><b>' + longDate(sel + 'T12:00:00') + '</b> : ' + esc(by[sel].emotions.map(function (x) { return x.word; }).join(', ')) + '</p>' : '';
    return '<div class="card stack" style="gap:6px"><h2 class="h2" style="font-size:15px">' + t('mood') + '</h2>' + svg + detail + '</div>';
  }
  function report(y, m) {
    var by = entriesByDay(), days = [], n = new Date(y, m + 1, 0).getDate(), emos = [], body = [], tl = [], active = 0, i;
    for (i = 1; i <= n; i++) days.push(y + '-' + pad(m + 1) + '-' + pad(i));
    days.forEach(function (d) { if (!by[d]) return; active++; emos = emos.concat(by[d].emotions); body = body.concat(by[d].body); tl = tl.concat(by[d].tlogs); });
    var title = 'Nuancia, ' + new Date(y, m, 1).toLocaleDateString(locale(), { month: 'long', year: 'numeric' }) + (S.name ? ' · ' + S.name : ''), sec = [];
    var words = {}; emos.forEach(function (e) { if (e.word) words[e.word] = (words[e.word] || 0) + 1; });
    sec.push(['', [(emos.length + body.length + tl.length) + ' ' + t('statMoments').toLowerCase() + ', ' + Object.keys(words).length + ' ' + t('statWords').toLowerCase() + ', ' + active + ' ' + t('statActiveDays').toLowerCase()]]);
    var ce = CORES.map(function (c) { return [t('emo_' + c.id), emos.filter(function (e) { return e.core === c.id; }).length]; }).filter(function (x) { return x[1]; }).sort(function (a, b) { return b[1] - a[1]; });
    if (ce.length) sec.push([t('yourEmotions'), ce.map(function (x) { return x[0] + ' : ' + x[1]; })]);
    var top = Object.keys(words).sort(function (a, b) { return words[b] - words[a]; }).slice(0, 8);
    if (top.length) sec.push([t('reportWords'), [top.map(function (w) { return w + ' (' + words[w] + ')'; }).join(', ')]]);
    function avg(list) { var l = list.filter(function (x) { return x.intensity != null; }); return l.length ? ', ' + t('avgIntensity') + ' ' + num(l.reduce(function (s, x) { return s + x.intensity; }, 0) / l.length) : ''; }
    var bs = BODY_STATES.map(function (st) { var l = body.filter(function (b) { return b.state === st; }); return l.length ? t('body_' + st) + ' : ' + l.length + avg(l) : null; }).filter(Boolean);
    if (bs.length) sec.push([t('tabBody'), bs]);
    var tr = live(S.trackers).map(function (x) {
      var l = tl.filter(function (g) { return g.tid === x.id; }); if (!l.length) return null;
      var dd = {}; l.forEach(function (g) { dd[dayKey(g.at)] = 1; }); var ks = Object.keys(dd).sort();
      if (x.kind === 'cycle') return x.name + ' : ' + t('startOn') + ' ' + ks.map(function (k) { return new Date(k + 'T12:00:00').toLocaleDateString(locale(), { day: 'numeric', month: 'short' }); }).join(', ');
      return x.name + ' : ' + ks.length + ' ' + t(ks.length > 1 ? 'days' : 'day') + avg(l);
    }).filter(Boolean);
    if (tr.length) sec.push([t('reportTrackers'), tr]);
    var gs = live(S.habits).map(function (h) {
      var l = S.checks.filter(function (c) { return c.hid === h.id && days.indexOf(c.day) >= 0 && c.count > 0; }); if (!l.length) return null;
      return h.name + ' : ' + (h.type === 'daily' ? l.length + ' ' + t(l.length > 1 ? 'days' : 'day') : l.reduce(function (s2, c) { return s2 + c.count; }, 0) + ' ' + t('times'));
    }).filter(Boolean);
    if (gs.length) sec.push([t('myGoals'), gs]);
    var lk = links();
    if (lk.length) sec.push([t('linksObserved'), lk.concat([t('linksNote')])]);
    var strip = function (x) { return x.replace(/<[^>]+>/g, ''); };
    return {
      title: title,
      text: title + '\n' + sec.map(function (s2) { return (s2[0] ? '\n' + s2[0] + '\n' : '') + s2[1].map(strip).join('\n'); }).join('\n') + '\n\n' + t('notMedical'),
      html: sec.map(function (s2, k) { return (s2[0] ? '<h2 class="h2" style="font-size:15px;margin-top:8px">' + s2[0] + '</h2>' : '') + s2[1].map(function (r2) { return '<p>' + (s2[0] === t('linksObserved') ? r2 : esc(r2)) + '</p>'; }).join('') + (k === 0 ? moodCard(days, by, true) : ''); }).join('')
    };
  }
  function viewInsights() {
    var h = header(t('tabInsights'), { small: '' });
    h += '<div class="seg" role="group">' + [['day', 'segDay'], ['week', 'segWeek'], ['month', 'segMonth']].map(function (s) {
      return '<button aria-pressed="' + (ui.seg === s[0]) + '" data-a="set" data-m="seg" data-v="' + s[0] + '">' + t(s[1]) + '</button>';
    }).join('') + '</div>';
    var days = lastDays(ui.seg === 'day' ? 1 : ui.seg === 'week' ? 7 : 30), by = entriesByDay(), emos = [], moments = 0, active = 0, words = {};
    days.forEach(function (d) {
      if (!by[d]) return;
      active++; moments += by[d].emotions.length + by[d].body.length + by[d].tlogs.length; emos = emos.concat(by[d].emotions);
    });
    emos.forEach(function (e) { if (e.word) words[e.word.toLowerCase()] = 1; });
    h += '<div class="stats"><div class="card"><b>' + moments + '</b><span>' + t('statMoments') + '</span></div><div class="card"><b>' + Object.keys(words).length + '</b><span>' + t('statWords') +
      '</span></div><div class="card"><b>' + active + '</b><span>' + t('statActiveDays') + '</span></div></div>';
    if (ui.seg !== 'day') h += moodCard(days, by);
    var counts = CORES.map(function (c) { return { c: c, n: emos.filter(function (e) { return e.core === c.id; }).length }; }).filter(function (x) { return x.n; }).sort(function (a, b) { return b.n - a.n; });
    h += '<div class="card stack" style="gap:10px"><h2 class="h2" style="font-size:15px">' + t('yourEmotions') + '</h2>' + (counts.length ? '<div class="emobars">' + counts.map(function (x) {
      return '<span>' + t('emo_' + x.c.id) + '</span><div class="bar"><i style="width:' + Math.round(x.n / counts[0].n * 100) + '%;background:' + x.c.color + '"></i></div><span>' + x.n + '</span>';
    }).join('') + '</div>' : '<p class="empty">' + t('noEmotionPeriod') + '</p>') + '</div>';
    var lk = links();
    h += '<div class="card stack" style="gap:8px"><h2 class="h2" style="font-size:15px">' + t('linksObserved') + '</h2>' +
      (lk.length ? lk.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="sub">' + t('linksNote') + '</p>' : '<p class="empty">' + t('noLinks') + '</p>') + '</div>';
    var now = new Date(), view = new Date(now.getFullYear(), now.getMonth() + ui.calOff, 1), y = view.getFullYear(), m = view.getMonth();
    var first = (view.getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(), cells = '';
    for (var w = 0; w < 7; w++) cells += '<span class="wd">' + new Date(2024, 0, 1 + w).toLocaleDateString(locale(), { weekday: 'narrow' }) + '</span>';
    for (var i = 0; i < first; i++) cells += '<i></i>';
    for (var d = 1; d <= n; d++) {
      var k = y + '-' + pad(m + 1) + '-' + pad(d), e = by[k], c = e ? e.emotions.length + e.body.length + e.tlogs.length : 0;
      cells += '<button class="' + (c >= 4 ? 'l3' : c >= 2 ? 'l2' : c ? 'l1' : '') + (k === today() ? ' today' : '') + '" data-a="calDay" data-v="' + k + '" aria-pressed="' + (ui.calDay === k) + '"' + (c ? '' : ' disabled style="opacity:1"') + '>' + d + '</button>';
    }
    h += '<div class="card stack" style="gap:10px"><div class="row between"><button class="iconbtn" data-a="cal" data-v="-1" aria-label="' + t('previous') + '">' + ic('left') + '</button><h2 class="h2" style="font-size:15px">' +
      cap(view.toLocaleDateString(locale(), { month: 'long', year: 'numeric' })) + '</h2><button class="iconbtn" data-a="cal" data-v="1" aria-label="' + t('following') + '"' + (ui.calOff >= 0 ? ' disabled' : '') + '>' + ic('right') + '</button></div><div class="cal">' + cells + '</div>';
    if (ui.calDay && by[ui.calDay]) {
      var e2 = by[ui.calDay], names = {}, cols = {};
      S.trackers.forEach(function (tr) { names[tr.id] = tr.name; cols[tr.id] = tr.color; });
      h += '<div class="stack" style="gap:8px;border-top:1px solid var(--line);padding-top:12px"><b>' + longDate(ui.calDay + 'T12:00:00') + '</b>' +
        e2.emotions.map(function (x) { return '<div class="row"><span class="dot" style="background:' + ((core(x.core) || {}).color || '#888') + '"></span><span class="grow"><button class="itemtap" data-a="editEmo" data-id="' + x.id + '"><b>' + esc(x.word) + '</b></button>' + (x.context ? ' <span class="sub">' + esc(x.context) + '</span>' : '') + '</span><span class="sub">' + t('emo_' + x.core) + '</span>' + trashBtn('data-a="del" data-k="emotions" data-id="' + x.id + '"') + '</div>'; }).join('') +
        e2.body.map(function (x) { return '<div class="row"><span class="dot" style="background:var(--sub)"></span><span class="grow"><button class="itemtap" data-a="editBody" data-id="' + x.id + '"><b>' + t('body_' + x.state) + '</b></button> <span class="sub">' + esc(x.context || '') + '</span></span><span class="sub">' + t('tabBody') + ' ' + x.intensity + '</span>' + trashBtn('data-a="del" data-k="body" data-id="' + x.id + '"') + '</div>'; }).join('') +
        e2.tlogs.map(function (x) { return '<div class="row"><span class="dot" style="background:' + (cols[x.tid] || 'var(--sub)') + '"></span><span class="grow"><button class="itemtap" data-a="editLog" data-id="' + x.id + '"><b>' + esc(names[x.tid] || '') + '</b></button> <span class="sub">' + esc([x.duration, x.triggers, x.note].filter(Boolean).join(' · ')) + '</span></span>' + (x.intensity != null ? '<span class="sub">' + x.intensity + '</span>' : '') + trashBtn('data-a="del" data-k="tlogs" data-id="' + x.id + '"') + '</div>'; }).join('') + '</div>';
    }
    h += '<div class="row"><button class="btn line grow" data-a="journal">' + t('journal') + '</button><button class="btn line grow" data-a="report">' + t('report') + '</button></div></div>';
    var got = unlocked();
    h += '<div class="label">' + t('badges') + '</div><div class="badges">' + BADGES.map(function (b) {
      var on = got.indexOf(b[0]) >= 0;
      return '<div class="card badge' + (on ? '' : ' locked') + '"><span class="ic">' + ic(on ? 'star' : 'lock') + '</span><b>' + t('badge_' + b[0] + '_name') + '</b><span>' + t('badge_' + b[0] + '_desc') + '</span></div>';
    }).join('') + '</div>';
    return h;
  }

  /* ---------- settings ---------- */
  function viewSettings() {
    var h = header(t('settings'), { back: true, small: '' });
    h += '<div class="field"><label class="label" for="name">' + t('firstName') + '</label><input id="name" type="text" data-s="name" value="' + esc(S.name) + '" autocomplete="given-name"></div>';
    h += '<div class="stack" style="gap:8px"><div class="label">' + t('language') + '</div><div class="wrap">' + chip(t('langFr'), lang() === 'fr', 'data-a="lang" data-v="fr"', 'sq') + chip(t('langEn'), lang() === 'en', 'data-a="lang" data-v="en"', 'sq') + '</div></div>';
    h += '<div class="stack" style="gap:8px"><div class="label">' + t('theme') + '</div><div class="themes">' + Object.keys(THEMES).map(function (id) {
      var th = THEMES[id];
      return '<button class="theme" aria-pressed="' + (S.theme === id) + '" data-a="theme" data-v="' + id + '"><i style="background:' + th.accent + '"></i><i style="background:' + th.bg + '"></i>' + th[lang()] + '</button>';
    }).join('') + '</div></div>';
    function rowBtn(a, icon, title, sub) {
      return '<button data-a="' + a + '" style="text-align:left"><span class="grow"><b>' + title + '</b>' + (sub ? '<br><span class="sub">' + sub + '</span>' : '') + '</span>' + ic(icon) + '</button>';
    }
    h += '<div class="stack" style="gap:8px"><div class="label">' + t('dailyReminder') + '</div><div class="card rows"><label class="daterow"><span>' + t('reminderAt') + '</span><input type="time" data-s="remindAt" value="' + esc(S.remindAt) + '"></label>' + rowBtn('ics', 'plus', t('calAdd'), '') + '</div></div>';
    h += '<div class="stack" style="gap:8px"><div class="label">' + t('privacyData') + '</div><div class="card rows">' +
      rowBtn('export', 'down', t('exportData'), t('lastBackup') + ' : ' + ago(S.lastExport)) + rowBtn('import', 'up', t('importData'), t('importSub')) +
      rowBtn(S.pin ? 'pinOff' : 'pinSet', 'lock', t('pin'), t(S.pin ? 'pinOn' : 'pinSub')) + rowBtn('replay', 'play', t('onbReplay'), '') + '<button data-a="erase" style="text-align:left;color:var(--bad)"><span class="grow"><b>' + t('eraseData') + '</b></span>' + ic('trash') + '</button></div>' +
      '<input type="file" id="file" accept="application/json,.json" hidden></div>';
    h += '<p class="sub" style="text-align:center">' + t('version') + '<br>' + t('privacySub') + '</p>';
    return h;
  }

  /* ---------- layers ---------- */
  var timers = [];
  function clearTimers() { timers.forEach(function (x) { clearTimeout(x); clearInterval(x); }); timers = []; }
  function closeBtn() { return '<button class="iconbtn close" data-a="closeLayer" aria-label="' + t('close') + '">' + ic('x') + '</button>'; }
  function renderLayer() {
    var L = ui.layer, el = document.getElementById('layer'), h = '';
    if (!L) { el.innerHTML = ''; return; }
    if (L.type === 'onb') {
      var keys = ['Welcome', 'Emotion', 'Body', 'Goals', 'Insights'], k = keys[L.i], last = L.i === keys.length - 1;
      h = '<div class="full"><button class="btn close" data-a="onbDone" style="color:var(--sub)">' + t('onbSkip') + '</button><div class="mid">' + LOGO.replace('class="logo"', 'class="logo" style="width:96px;height:96px"') +
        '<h1 class="h1">' + t('onb' + k + 'Title') + '</h1><p class="sub" style="font-size:16px">' + t('onb' + k + 'Text') + '</p><div class="onbdots">' + keys.map(function (_, i) { return '<i class="' + (i === L.i ? 'on' : '') + '"></i>'; }).join('') + '</div></div>' +
        '<button class="btn primary big" data-a="' + (last ? 'onbDone' : 'onbNext') + '">' + t(last ? 'onbStart' : 'onbNext') + '</button></div>';
    } else if (L.type === 'breathe') {
      h = '<div class="full">' + closeBtn() + '<h1 class="h1">' + t('breatheTitle') + '</h1><div class="mid"><div class="breath" id="breath"></div><div class="phase" id="phase" aria-live="polite">' + t('bIn') + '</div><div class="sub" id="left">60 s</div></div></div>';
    } else if (L.type === 'ground') {
      var n = 5 - L.i, lastG = L.i === 4;
      h = '<div class="full">' + closeBtn() + '<h1 class="h1">' + t('groundTitle') + '</h1><div class="mid"><div class="big">' + n + '</div><p style="font-size:20px;font-weight:700">' + t('g' + n) + '</p></div>' +
        '<button class="btn primary big" data-a="' + (lastG ? 'closeLayer' : 'groundNext') + '">' + t(lastG ? 'finish' : 'next') + '</button></div>';
    } else if (L.type === 'confirm') {
      h = '<div class="scrim" data-a="closeLayer"><div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dlg"><h2 class="h2" id="dlg">' + esc(L.title) + '</h2>' + (L.msg ? '<p class="sub" style="font-size:14px">' + esc(L.msg) + '</p>' : '') +
        '<div class="row"><button class="btn line" data-a="closeLayer">' + t('cancel') + '</button><button class="btn primary" style="background:var(--bad)" data-a="confirmOk">' + esc(L.ok) + '</button></div></div></div>';
    }
    if (L.type === 'pinset') {
      var pi = function (m, lbl, foc) { return '<input type="password" inputmode="numeric" maxlength="4" autocomplete="off" data-m="pin.' + m + '" placeholder="' + lbl + '" aria-label="' + lbl + '"' + (foc ? ' data-focus' : '') + '>'; };
      h = '<div class="scrim" data-a="closeLayer"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlg"><h2 class="h2" id="dlg">' + t('pinSet') + '</h2>' + pi('a', t('pinEnter'), 1) + pi('b', t('pinRepeat')) +
        '<div class="row"><button class="btn line" data-a="closeLayer">' + t('cancel') + '</button><button class="btn primary" data-a="pinSave">' + t('validate') + '</button></div></div></div>';
    }
    if (L.type === 'lock') {
      h = '<div class="full"><div class="mid">' + LOGO.replace('class="logo"', 'class="logo" style="width:96px;height:96px"') + '<h1 class="h1">Nuancia</h1>' +
        '<input type="password" inputmode="numeric" maxlength="4" autocomplete="off" data-lock data-focus aria-label="' + t('pinEnter') + '" style="text-align:center;font-size:28px;letter-spacing:10px;max-width:200px">' +
        '<button class="btn" style="color:var(--sub)" data-a="pinForgot">' + t('pinForgot') + '</button></div></div>';
    }
    if (L.type === 'journal') {
      h = '<div class="full report"><div class="row"><input class="grow" type="search" data-q value="' + esc(ui.journalQ) + '" placeholder="' + t('search') + '" aria-label="' + t('search') + '">' + closeBtn() + '</div><div id="jlist" class="stack" style="gap:8px">' + journalList(ui.journalQ) + '</div></div>';
    }
    if (L.type === 'report') {
      var rp = report(L.y, L.m);
      h = '<div class="full report"><div class="row noprint"><button class="btn primary" data-a="print">' + t('print') + '</button><button class="btn line" data-a="shareReport">' + t('share') + '</button><span class="grow"></span>' + closeBtn() + '</div><h1 class="h1">' + esc(rp.title) + '</h1>' + rp.html + '<p class="sub">' + t('notMedical') + '</p></div>';
    }
    el.innerHTML = h;
    var foc = el.querySelector('[data-focus]'); if (foc) foc.focus();
    if (L.type === 'breathe') startBreath();
  }
  function startBreath() {
    var left = 60, stop = false;
    function set(cls, label) { var b = document.getElementById('breath'), p = document.getElementById('phase'); if (!b) return; b.className = 'breath ' + cls; p.textContent = t(label); }
    function cycle() {
      if (stop) return;
      set('in', 'bIn');
      timers.push(setTimeout(function () { if (!stop) set('hold', 'bHold'); }, 4000));
      timers.push(setTimeout(function () { if (!stop) set('out', 'bOut'); }, 8000));
      timers.push(setTimeout(cycle, 14200));
    }
    timers.push(setTimeout(cycle, 60));
    timers.push(setInterval(function () {
      left--; var el = document.getElementById('left');
      if (el) el.textContent = Math.max(0, left) + ' s';
      if (left <= 0) { stop = true; clearTimers(); set('', 'bDone'); }
    }, 1000));
  }
  function ask(title, msg, ok, fn) { ui.layer = { type: 'confirm', title: title, msg: msg, ok: ok, fn: fn }; renderLayer(); }
  function closeLayer() { clearTimers(); ui.layer = (ui.layer && ui.layer.back) || null; renderLayer(); }
  var hiddenAt = 0;
  function lock() { clearTimers(); ui.layer = { type: 'lock' }; renderLayer(); }
  function unlock() { ui.layer = null; renderLayer(); if (!S.onb) { ui.layer = { type: 'onb', i: 0 }; renderLayer(); } }
  function tryUnlock(el) { sha(S.pin.salt + el.value).then(function (h) { if (h === S.pin.hash) unlock(); else { el.value = ''; toast(t('pinWrong')); } }); }

  var toastTimer;
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1800);
  }
  function confetti() {
    var box = document.createElement('div'), cols = ['#8B5CF6', '#3B82F6', '#10B981', '#EC4899', '#FBBF24'];
    box.className = 'confetti';
    for (var i = 0; i < 40; i++) {
      var p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%'; p.style.background = cols[i % 5];
      p.style.setProperty('--dx', (Math.random() - .5) * 120 + 'px'); p.style.animationDelay = Math.random() * .25 + 's';
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 2400);
  }

  /* ---------- render ---------- */
  var VIEWS = { emotion: viewEmotion, body: viewBody, goals: viewGoals, insights: viewInsights, settings: viewSettings };
  function applyTheme() {
    var th = THEMES[S.theme] || THEMES.lavande, r = document.documentElement;
    ['bg', 'surface', 'soft', 'ink', 'sub', 'line', 'accent', 'tint', 'on', 'ok', 'bad'].forEach(function (k) { r.style.setProperty('--' + k, th[k]); });
    r.lang = lang();
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = th.bg;
  }
  function render(keepScroll) {
    var v = document.getElementById('view'), top = v.scrollTop;
    v.innerHTML = '<div class="stack">' + VIEWS[ui.tab]() + '</div>';
    v.scrollTop = keepScroll === false ? 0 : top;
    document.getElementById('tabs').innerHTML = ['emotion', 'body', 'goals', 'insights'].map(function (k) {
      return '<button data-a="tab" data-v="' + k + '"' + (ui.tab === k ? ' aria-current="page"' : '') + '>' + ic(k) + t('tab' + cap(k)) + '</button>';
    }).join('');
    var f = v.querySelector('[data-focus]'); if (f && ui.focus) { f.focus(); ui.focus = false; }
  }
  function setPath(path, value) {
    var p = path.split('.'), o = ui;
    for (var i = 0; i < p.length - 1; i++) o = o[p[i]];
    o[p[p.length - 1]] = value;
  }
  function commit(msg) { checkBadges(); save(); render(); if (msg) toast(msg); }
  function find(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }

  var ACT = {
    tab: function (d) { ui.tab = d.v; ui.goalDay = ''; render(false); },
    settings: function () { ui.prev = ui.tab; ui.tab = 'settings'; render(false); },
    back: function () { ui.tab = ui.prev; render(false); },
    set: function (d) { setPath(d.m, d.n ? +d.v : d.v); render(); },
    toggle: function (d) { ui[d.m] = !ui[d.m]; ui.focus = ui[d.m]; render(); },
    core: function (d) { var e = ui.emo; if (e.core === d.v) { e.core = null; e.branch = null; e.leaf = null; } else { e.core = d.v; e.branch = null; e.leaf = null; } render(); },
    branch: function (d) { ui.emo.branch = ui.emo.branch === +d.v ? null : +d.v; ui.emo.leaf = null; render(); },
    leaf: function (d) { ui.emo.leaf = ui.emo.leaf === d.v ? null : d.v; render(); },
    saveEmo: function () {
      var e = ui.emo, cur = pickOf(e), picks = e.picks.concat(cur ? [cur] : []); if (!picks.length) return;
      var ctx = e.context.trim() || null;
      if (e.editId) {
        var x = find(S.emotions, e.editId);
        if (x && cur) { if (e.date && e.date !== dayKey(x.at)) x.at = stamp(e.date); x.core = cur.core; x.branch = cur.branch; x.word = cur.word; x.whose = e.whose; x.intensity = e.intensity; x.context = ctx; }
      } else {
        var at = stamp(e.date);
        picks.forEach(function (p) { S.emotions.push({ id: uid(), at: at, core: p.core, branch: p.branch, word: p.word, whose: e.whose, intensity: e.intensity, context: ctx }); });
      }
      ui.emo = newEmo(); commit(t('saved'));
    },
    addPick: function () { var e = ui.emo, p = pickOf(e); if (!p) return; e.picks.push(p); e.core = null; e.branch = null; e.leaf = null; render(); },
    unpick: function (d) { ui.emo.picks.splice(+d.v, 1); render(); },
    editEmo: function (d) {
      var x = find(S.emotions, d.id); if (!x) return;
      var c = core(x.core), bi = null, leaf = null;
      if (c) c.branches.forEach(function (b, i) {
        if (b.fr !== x.branch) return; bi = i;
        b.leaves.forEach(function (l) { if (l.fr === x.word || l.en === x.word) leaf = tx(l); });
      });
      ui.emo = { core: c ? c.id : null, branch: bi, leaf: leaf, whose: x.whose, intensity: x.intensity, context: x.context || '', date: dayKey(x.at), picks: [], editId: x.id };
      ui.tab = 'emotion'; ui.layer = null; renderLayer(); render(false);
    },
    editBody: function (d) {
      var x = find(S.body, d.id); if (!x) return;
      ui.body = { state: x.state, intensity: x.intensity, context: x.context || '', date: dayKey(x.at), editId: x.id };
      ui.tab = 'body'; ui.layer = null; renderLayer(); render(false);
    },
    cancelEdit: function () { ui.emo = newEmo(); ui.body = newBody(); render(); },
    snooze: function () { S.backupSnooze = new Date().toISOString(); save(); render(); },
    moodDay: function (d) { ui.moodDay = ui.moodDay === d.v ? null : d.v; render(); },
    report: function () { var v = new Date(new Date().getFullYear(), new Date().getMonth() + ui.calOff, 1); ui.layer = { type: 'report', y: v.getFullYear(), m: v.getMonth() }; renderLayer(); },
    print: function () { window.print(); },
    shareReport: function () {
      var rp = report(ui.layer.y, ui.layer.m);
      if (navigator.share) { navigator.share({ title: rp.title, text: rp.text }).catch(function () {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(rp.text).then(function () { toast(t('copied')); }, function () {});
    },
    ics: function () {
      var p = (S.remindAt || '20:00').split(':'), d = new Date(), url = location.href.split('#')[0];
      var day = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
      shareOrDownload('nuancia-rappel.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Nuancia//FR', 'BEGIN:VEVENT', 'UID:nuancia-daily@' + (location.hostname || 'nuancia'),
        'DTSTAMP:' + d.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', 'DTSTART:' + day + 'T' + p[0] + p[1] + '00', 'DURATION:PT5M', 'RRULE:FREQ=DAILY',
        'SUMMARY:Nuancia : ' + t('dailyNotifBody'), 'URL:' + url, 'DESCRIPTION:' + url, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Nuancia', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n', 'text/calendar');
    },
    pinSet: function () { ui.pin = { a: '', b: '' }; ui.layer = { type: 'pinset' }; renderLayer(); },
    pinSave: function () {
      var p = ui.pin;
      if (!/^\d{4}$/.test(p.a)) { toast(t('pinSet')); return; }
      if (p.a !== p.b) { toast(t('pinMismatch')); return; }
      var salt = uid();
      sha(salt + p.a).then(function (h) { S.pin = { salt: salt, hash: h }; save(); closeLayer(); render(); toast(t('pinOn')); });
    },
    pinOff: function () { ask(t('pinRemove'), '', t('remove'), function () { S.pin = null; save(); render(); toast(t('pinOff')); }); },
    pinForgot: function () {
      ui.layer = { type: 'confirm', title: t('eraseTitle'), msg: t('pinForgotMsg'), ok: t('erase'), back: { type: 'lock' }, fn: function () { S = Object.assign(blank(), { lang: S.lang, theme: S.theme, onb: true }); save(); unlock(); render(); } };
      renderLayer();
    },
    bodyState: function (d) { ui.body.state = ui.body.state === d.v ? null : d.v; render(); },
    saveBody: function () {
      var b = ui.body; if (!b.state) return;
      var ctx = b.context.trim() || null, x = b.editId && find(S.body, b.editId);
      if (x) { if (b.date && b.date !== dayKey(x.at)) x.at = stamp(b.date); x.state = b.state; x.intensity = b.intensity; x.context = ctx; }
      else S.body.push({ id: uid(), at: stamp(b.date), state: b.state, intensity: b.intensity, context: ctx });
      ui.body = newBody(); commit(t('saved'));
    },
    del: function (d) { ask(t('deleteEntry'), '', t('delete'), function () { S[d.k] = S[d.k].filter(function (x) { return x.id !== d.id; }); commit(); }); },
    cfg: function (d) { ui.openCfg = ui.openCfg === d.id ? null : d.id; ui.openLog = null; render(); },
    openLog: function (d) { ui.openLog = ui.openLog === d.id ? null : d.id; ui.openCfg = null; ui.log = newLog(); render(); },
    field: function (d) { var tr = find(S.trackers, d.id); tr.fields[d.v] = !tr.fields[d.v]; save(); render(); },
    delTracker: function (d) { var tr = find(S.trackers, d.id); ask(t('deleteTracker') + ' ?', tr.name, t('delete'), function () { tr.archived = new Date().toISOString(); ui.openCfg = null; commit(); }); },
    saveLog: function (d) {
      var tr = find(S.trackers, d.id), f = tr.fields, g = ui.log, x = g.editId && find(S.tlogs, g.editId);
      var v = { intensity: f.intensity ? g.intensity : null, duration: f.duration ? g.duration.trim() || null : null, triggers: f.triggers ? g.triggers.trim() || null : null, note: f.note ? g.note.trim() || null : null };
      if (x) { if (g.date && g.date !== dayKey(x.at)) x.at = stamp(g.date); Object.assign(x, v); }
      else S.tlogs.push(Object.assign({ id: uid(), tid: tr.id, at: stamp(g.date), start: tr.kind === 'cycle' || undefined }, v));
      ui.openLog = null; ui.log = newLog(); commit(t('saved'));
    },
    target: function (d) { ui.goal.target = Math.max(1, ui.goal.target + +d.v); render(); },
    delGoal: function (d) { var h = find(S.habits, d.id); ask(t('deleteGoal'), h.name, t('delete'), function () { h.archived = new Date().toISOString(); commit(); }); },
    bump: function (d) {
      var h = find(S.habits, d.id), day = ui.goalDay || today(), prev = countOn(h, day), before = periodCount(h);
      var next = h.type === 'daily' ? (prev ? 0 : 1) : Math.max(0, prev + +d.v);
      S.checks = S.checks.filter(function (x) { return !(x.hid === h.id && x.day === day); });
      if (next) S.checks.push({ hid: h.id, day: day, count: next });
      if ((h.type === 'daily' && next === 1) || (h.type === 'frequency' && before < h.target && periodCount(h) >= h.target)) confetti();
      commit();
    },
    goalCfg: function (d) { ui.openGoal = ui.openGoal === d.id ? null : d.id; render(); },
    goalTarget: function (d) { var h = find(S.habits, d.id); h.target = Math.max(1, h.target + +d.v); save(); render(); },
    journal: function () { ui.journalQ = ''; ui.layer = { type: 'journal' }; renderLayer(); },
    editLog: function (d) {
      var x = find(S.tlogs, d.id), tr = x && find(live(S.trackers), x.tid); if (!tr) return;
      ui.log = { intensity: x.intensity || 3, duration: x.duration || '', triggers: x.triggers || '', note: x.note || '', date: dayKey(x.at), editId: x.id };
      ui.openLog = tr.id; ui.openCfg = null; ui.tab = 'body'; ui.layer = null; renderLayer(); render(false);
      var b = document.querySelector('[data-a="saveLog"]'); if (b) b.scrollIntoView({ block: 'center' });
    },
    cal: function (d) { ui.calOff = Math.min(0, ui.calOff + +d.v); ui.calDay = null; render(); },
    calDay: function (d) { ui.calDay = ui.calDay === d.v ? null : d.v; render(); },
    lang: function (d) { S.lang = d.v; save(); applyTheme(); render(); },
    theme: function (d) { S.theme = d.v; save(); applyTheme(); render(); },
    breathe: function () { ui.layer = { type: 'breathe' }; renderLayer(); },
    ground: function () { ui.layer = { type: 'ground', i: 0 }; renderLayer(); },
    groundNext: function () { ui.layer.i++; renderLayer(); },
    closeLayer: function () { closeLayer(); },
    confirmOk: function () { var fn = ui.layer.fn; closeLayer(); fn(); },
    onbNext: function () { ui.layer.i++; renderLayer(); },
    onbDone: function () { S.onb = true; save(); closeLayer(); },
    replay: function () { ui.layer = { type: 'onb', i: 0 }; renderLayer(); },
    export: function () {
      var d = Object.assign({ app: 'nuancia', exported_at: new Date().toISOString() }, S); delete d.pin; delete d.lastExport; delete d.backupSnooze;
      shareOrDownload('nuancia-' + today() + '.json', JSON.stringify(d, null, 2), 'application/json');
      S.lastExport = new Date().toISOString(); save(); render();
    },
    import: function () { document.getElementById('file').click(); },
    erase: function () { ask(t('eraseTitle'), t('eraseMsg'), t('erase'), function () { var keep = { lang: S.lang, theme: S.theme, pin: S.pin }; S = Object.assign(blank(), keep, { onb: true }); save(); render(); toast(t('erased')); }); }
  };
  var FORMS = {
    addTracker: function () {
      var cyc = ui.trCycle && !hasCycle(), name = ui.trName.trim() || (cyc ? t('cycle') : ''); if (!name) return;
      S.trackers.push({ id: uid(), name: name, kind: cyc ? 'cycle' : undefined, color: PALETTE[S.trackers.length % PALETTE.length], fields: cyc ? { note: true } : { intensity: true, duration: false, triggers: false, note: true }, created: new Date().toISOString() });
      ui.trName = ''; ui.addTracker = false; ui.trCycle = false; commit();
    },
    addGoal: function () {
      var g = ui.goal, name = g.name.trim(); if (!name) return;
      S.habits.push({ id: uid(), name: name, type: g.type, target: g.type === 'daily' ? 1 : g.target, period: g.type === 'daily' ? 'week' : g.period, created: new Date().toISOString() });
      ui.goal = newGoal(); ui.addGoal = false; commit();
    }
  };

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-a]');
    if (!el || el.disabled) return;
    if (el.classList.contains('scrim') && ev.target !== el) return;
    var fn = ACT[el.dataset.a];
    if (fn) { if (el.type !== 'submit' && el.tagName === 'BUTTON' && el.form) ev.preventDefault(); fn(el.dataset, el); }
  });
  document.addEventListener('input', function (ev) {
    var el = ev.target;
    if (el.dataset.m) setPath(el.dataset.m, el.value);
    if (el.dataset.s) { S[el.dataset.s] = el.value.trim(); save(); }
    if (el.dataset.lock != null && el.value.length >= 4) tryUnlock(el);
    if (el.dataset.rn) { var o = find(S[el.dataset.rn], el.dataset.id); if (o && el.value.trim()) { o.name = el.value.trim(); save(); } }
    if (el.dataset.q != null) { ui.journalQ = el.value; document.getElementById('jlist').innerHTML = journalList(el.value); }
  });
  document.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var fn = FORMS[ev.target.dataset.f]; if (fn) fn();
  });
  document.addEventListener('change', function (ev) {
    if (ev.target.dataset.r != null) { render(); return; }
    if (ev.target.id !== 'file' || !ev.target.files[0]) return;
    var r = new FileReader();
    r.onload = function () {
      var d; try { d = JSON.parse(r.result); } catch (e) { d = null; }
      if (!d || d.app !== 'nuancia' || !Array.isArray(d.emotions)) { toast(t('importBad')); return; }
      ask(t('importTitle'), t('importMsg'), t('replace'), function () { var pin = S.pin; S = normalize(d); S.pin = pin; S.onb = true; save(); applyTheme(); render(); toast(t('imported')); });
    };
    r.readAsText(ev.target.files[0]);
    ev.target.value = '';
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && ui.layer && ui.layer.type !== 'onb' && ui.layer.type !== 'lock') closeLayer(); });

  applyTheme();
  if (S.badgesSeen == null) S.badgesSeen = unlocked();
  render();
  if (S.pin) lock(); else if (!S.onb) { ui.layer = { type: 'onb', i: 0 }; renderLayer(); }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (S.pin && hiddenAt && Date.now() - hiddenAt > 5 * 60000 && !(ui.layer && (ui.layer.type === 'lock' || (ui.layer.back && ui.layer.back.type === 'lock')))) lock();
  });
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
})();

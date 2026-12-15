/* Dutch Daily: spaced-repetition practice for vocabulary, verbs and tenses. */
(function () {
  'use strict';

  // ---------- Icons ----------
  const I = {
    fire: '<svg viewBox="0 0 24 24"><path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
    verb: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h10M4 17h6"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    spark: '<svg viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    chev: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
    target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
    redo: '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>',
    pen: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z"/></svg>',
    cards: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>',
    trophy: '<svg viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/></svg>',
    flame: '<svg viewBox="0 0 24 24"><path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z"/></svg>',
  };

  // ---------- Utilities ----------
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  function dateStr(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dayNum(s) { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); }
  const today = () => dayNum(dateStr());
  const norm = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[.!?,;]+$/g, '').replace(/\s+/g, ' ').trim();
  const plain = s => norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  const alts = s => String(s).split('/').map(x => x.trim()).filter(Boolean);
  const first = s => alts(s)[0];

  // Exact Dutch form check. Returns {ok, note}
  function checkForm(input, expected, { typo = false } = {}) {
    const u = norm(input);
    if (!u) return { ok: false };
    for (const e of alts(expected)) {
      if (u === norm(e)) return { ok: true };
      if (plain(u) === plain(e)) return { ok: true, note: 'Mind the accents: ' + e };
      if (typo && norm(e).length >= 5 && lev(u, norm(e)) === 1) return { ok: true, note: 'Small typo, correct spelling: ' + e };
    }
    return { ok: false };
  }

  // Lenient English meaning check
  function enParts(en) {
    return en.toLowerCase().replace(/\(.*?\)/g, ' ').split(/[,/;]| or /).map(x => x.trim().replace(/^(to|a|an|the)\s+/, '').trim()).filter(Boolean);
  }
  function checkMeaning(input, en) {
    let u = norm(input).replace(/^(to|a|an|the)\s+/, '');
    if (!u) return { ok: false };
    const parts = enParts(en);
    if (parts.some(p => p === u)) return { ok: true };
    if (parts.some(p => u.length >= 3 && (p.split(' ').includes(u) || u.split(' ').includes(p)))) return { ok: true };
    if (parts.some(p => p.length >= 5 && lev(u, p) <= 1)) return { ok: true, note: 'Small typo' };
    return { ok: false };
  }

  // ---------- Content ----------
  const ITEMS = {};      // id -> item
  const WORD_ITEMS = []; // ordered for introduction
  const VERB_ITEMS = [];
  const BY_EN = {};      // english -> [dutch answers]
  const CATS = Object.keys(WORDS);
  const VERB_GROUPS = [
    { id: 'top', label: 'Top 50 verbs', test: v => v.rank < 50 },
    { id: 'irr', label: 'All irregular verbs', test: v => v.irr && !v.sep },
    { id: 'R', label: 'Regular verbs', test: v => v.cat === 'R' },
    { id: 'sep', label: 'Separable verbs', test: v => !!v.sep },
    { id: 'U', label: 'Irregular: unique (zijn, hebben…)', test: v => v.cat === 'U' },
    { id: 'I', label: 'Class I: ij → ee', test: v => v.cat === 'I' },
    { id: 'II', label: 'Class II: ie/ui → oo', test: v => v.cat === 'II' },
    { id: 'III', label: 'Class III: i/e → o', test: v => v.cat === 'III' },
    { id: 'IV', label: 'Class IV: ee → a/aa → o', test: v => v.cat === 'IV' },
    { id: 'V', label: 'Class V: i/ee → a/aa → ee', test: v => v.cat === 'V' },
    { id: 'VI', label: 'Class VI: aa → oe', test: v => v.cat === 'VI' },
    { id: 'VII', label: 'Class VII: → ie/i', test: v => v.cat === 'VII' },
    { id: 'VIII', label: 'Mixed: regular past, strong participle', test: v => v.cat === 'VIII' },
  ];
  const NO_CLOZE = ['zullen', 'hoeven', 'kunnen', 'moeten', 'mogen', 'willen'];

  function addEn(en, nl) { (BY_EN[en.toLowerCase()] = BY_EN[en.toLowerCase()] || []).push(nl); }

  // Interleave categories so new words come from all topics
  const perCat = CATS.map(c => WORDS[c].map(w => ({ ...w, cat: c })));
  for (let i = 0; perCat.some(l => i < l.length); i++) perCat.forEach(l => {
    const w = l[i]; if (!w) return;
    const id = 'w:' + w.nl + '|' + w.en;
    if (ITEMS[id]) return;
    const it = { id, kind: 'word', w }; ITEMS[id] = it; WORD_ITEMS.push(it);
    addEn(w.en, w.nl);
  });
  VERBS.slice().sort((a, b) => a.rank - b.rank).forEach(v => {
    const id = 'v:' + v.inf; const it = { id, kind: 'verb', v }; ITEMS[id] = it; VERB_ITEMS.push(it);
    addEn(v.en, v.inf);
  });

  const nounLabel = w => w.t === 'n' ? (w.art + ' ' + w.nl) : w.nl;
  const typeName = w => w.t === 'n' ? 'noun' : w.t === 'adj' ? 'adjective' : 'adverb / connector';

  // ---------- Storage ----------
  const KEY = 'dutchdaily.v1';
  const DEFAULTS = { goal: 25, newPerDay: 10, decks: { vocab: true, verbs: true, forms: true, tenses: true } };
  let S = load();
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.cards) { s.settings = { ...DEFAULTS, ...s.settings, decks: { ...DEFAULTS.decks, ...(s.settings || {}).decks } }; return s; } } catch (e) { }
    return { cards: {}, log: {}, settings: JSON.parse(JSON.stringify(DEFAULTS)), created: dateStr() };
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(S)); }
  const todayLog = () => (S.log[dateStr()] = S.log[dateStr()] || { done: 0, ok: 0, xp: 0, intro: 0 });
  const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120, 240];
  const card = k => S.cards[k];
  const box = k => (S.cards[k] ? S.cards[k].b : -1);

  function grade(k, ok) {
    const t = today();
    let c = S.cards[k];
    if (!c) { c = S.cards[k] = { b: 0, due: t, n: 0, w: 0, first: t }; todayLog().intro++; }
    c.n++; c.last = t;
    if (ok) { c.b = Math.min(c.b + 1, INTERVALS.length - 1); c.due = t + INTERVALS[c.b]; }
    else { c.w++; c.b = c.b >= 4 ? 2 : 0; c.due = t + (c.b ? 1 : 0); }
  }

  // ---------- Cards ----------
  // card key: itemId#type   types: r (recognise), p (produce), f (verb forms), c (tense sentence)
  function deckOf(k) {
    const [id, t] = k.split('#');
    const it = ITEMS[id]; if (!it) return null;
    if (it.kind === 'word') return 'vocab';
    if (t === 'f') return 'forms';
    if (t === 'c') return 'tenses';
    return 'verbs';
  }
  function cardOk(k) {
    const [id, t] = k.split('#'); const it = ITEMS[id];
    if (!it) return false;
    if (it.kind === 'verb' && t === 'c' && NO_CLOZE.includes(it.v.inf)) return false;
    if (it.kind === 'verb' && t === 'f' && !it.v.pp) return false;
    return S.settings.decks[deckOf(k)];
  }
  // Cards that unlock once their prerequisite is known
  function followUps() {
    const out = [];
    for (const it of WORD_ITEMS.concat(VERB_ITEMS)) {
      const r = box(it.id + '#r');
      if (r < 1) continue;
      if (r >= 2 && box(it.id + '#p') < 0) out.push(it.id + '#p');
      if (it.kind === 'verb') {
        if (box(it.id + '#f') < 0) out.push(it.id + '#f');
        else if (box(it.id + '#f') >= 2 && box(it.id + '#c') < 0) out.push(it.id + '#c');
      }
    }
    return out.filter(cardOk);
  }
  function freshItems() {
    const words = S.settings.decks.vocab ? WORD_ITEMS.filter(it => box(it.id + '#r') < 0) : [];
    const verbsOn = S.settings.decks.verbs || S.settings.decks.forms || S.settings.decks.tenses;
    const verbs = verbsOn ? VERB_ITEMS.filter(it => box(it.id + '#r') < 0) : [];
    const out = [];
    for (let i = 0; i < Math.max(words.length, verbs.length); i++) {
      if (verbs[i]) out.push(verbs[i].id + '#r');
      if (words[i]) out.push(words[i].id + '#r');
    }
    return out;
  }
  function dueCards() {
    const t = today();
    return Object.keys(S.cards).filter(k => S.cards[k].due <= t && cardOk(k))
      .sort((a, b) => S.cards[a].due - S.cards[b].due || S.cards[a].b - S.cards[b].b);
  }
  function dailyPlan(extra = false) {
    const goal = S.settings.goal;
    const due = dueCards().slice(0, goal);
    let room = goal - due.length;
    const fu = shuffle(followUps()).slice(0, Math.max(0, Math.min(room, Math.ceil(goal / 2))));
    room -= fu.length;
    const budget = extra ? room : Math.max(0, Math.min(room, S.settings.newPerDay - todayLog().intro));
    const fresh = freshItems().slice(0, budget);
    return { due, fu, fresh, all: shuffle(due.concat(fu)).concat(fresh).slice(0, goal) };
  }

  // ---------- Stats ----------
  function streak() {
    let n = 0; const t = today();
    const met = d => { const l = S.log[d]; return l && l.done >= Math.min(S.settings.goal, 10); };
    const ds = x => { const dt = new Date(); dt.setDate(dt.getDate() - x); return dateStr(dt); };
    let i = met(ds(0)) ? 0 : 1;
    for (; ; i++) { if (met(ds(i))) n++; else break; }
    return n;
  }
  const totalXP = () => Object.values(S.log).reduce((a, l) => a + (l.xp || 0), 0);
  function learnedOf(items, type = 'r', min = 3) { return items.filter(it => box(it.id + '#' + type) >= min).length; }
  function startedOf(items, type = 'r') { return items.filter(it => box(it.id + '#' + type) >= 0).length; }

  // ---------- Router ----------
  let tab = 'home', sub = null;
  function go(t, s = null) { tab = t; sub = s; render(); window.scrollTo(0, 0); }
  document.querySelectorAll('#tabbar button').forEach(b => b.onclick = () => go(b.dataset.tab));
  function render() {
    document.querySelectorAll('#tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    const v = $('#view');
    v.innerHTML = ({ home: viewHome, practice: viewPractice, verbs: viewVerbs, progress: viewProgress })[tab]();
    v.classList.remove('view-enter'); void v.offsetWidth; v.classList.add('view-enter');
    bind(v);
  }
  // delegate data-act clicks
  const ACTS = {};
  function bind(root) {
    root.querySelectorAll('[data-act]').forEach(el => el.onclick = e => { e.preventDefault(); ACTS[el.dataset.act](el.dataset.arg, el); });
  }

  function greeting() { const h = new Date().getHours(); return h < 12 ? 'Goedemorgen' : h < 18 ? 'Goedemiddag' : 'Goedenavond'; }
  const flag = '<div class="flag"><i style="background:#ae1c28"></i><i style="background:#fff"></i><i style="background:#21468b"></i></div>';
  const bar = (n, d) => `<div class="bar"><i style="width:${d ? Math.round(n / d * 100) : 0}%"></i></div>`;

  // ---------- Home ----------
  function viewHome() {
    const log = todayLog(); const plan = dailyPlan();
    const goal = S.settings.goal; const done = log.done;
    const pct = Math.min(100, Math.round(done / goal * 100));
    const learnedWords = learnedOf(WORD_ITEMS) + learnedOf(VERB_ITEMS);
    const irr = VERB_ITEMS.filter(it => it.v.irr && !it.v.sep), reg = VERB_ITEMS.filter(it => !it.v.irr || it.v.sep);
    const n = plan.all.length;
    const heroTitle = done >= goal ? 'Daily goal reached' : done > 0 ? 'Keep going' : "Today's session";
    const heroBtn = n ? (done >= goal ? 'Practice more' : 'Start · ' + n + ' exercises') : 'Learn extra words';
    return `
    <div class="top">${flag}<div class="hello"><small>${greeting()}!</small><b>Dutch Daily</b></div>
      <div class="pill">${I.fire}${streak()}</div></div>
    <div class="stats">
      <div class="stat"><div class="ic amber">${I.flame}</div><b>${streak()}</b><small>day streak</small></div>
      <div class="stat"><div class="ic purple">${I.bolt}</div><b>${totalXP().toLocaleString()}</b><small>total XP</small></div>
      <div class="stat"><div class="ic teal">${I.book}</div><b>${learnedWords}</b><small>learned</small></div>
    </div>
    <div class="hero">
      <h3>${heroTitle}</h3>
      <p>${done >= goal ? 'Nice work. Extra practice still counts.' : 'Reviews first, then new words and verbs.'}</p>
      <div class="meta"><span class="chip">${plan.due.length} reviews</span><span class="chip">${plan.fu.length} next steps</span><span class="chip">${plan.fresh.length} new</span></div>
      <div class="goalrow"><span>Daily goal</span><span>${done} / ${goal}</span></div>
      <div class="goalbar"><i style="width:${pct}%"></i></div>
      <button class="btn" data-act="startDaily">${heroBtn}</button>
    </div>
    <h2 class="section">Your path <small data-act="tab" data-arg="practice">Practice</small></h2>
    <div class="rows">
      ${pathRow('purple', I.book, 'Vocabulary', learnedOf(WORD_ITEMS), WORD_ITEMS.length, 'vocab')}
      ${pathRow('amber', I.verb, 'Irregular verbs', learnedOf(irr, 'f'), irr.length, 'irr')}
      ${pathRow('teal', I.pen, 'Regular & separable verbs', learnedOf(reg, 'f'), reg.length, 'reg')}
      ${pathRow('pink', I.clock, 'Tenses in sentences', learnedOf(VERB_ITEMS.filter(it => !NO_CLOZE.includes(it.v.inf)), 'c'), VERB_ITEMS.length - NO_CLOZE.length, 'tenses')}
      ${mistakesCount() ? `<button class="row" data-act="mistakes"><div class="ic pink">${I.redo}</div><div class="txt"><b>Fix your mistakes</b><small>${mistakesCount()} tricky cards</small></div><span class="go">${I.chev}</span></button>` : ''}
    </div>`;
  }
  function pathRow(color, icon, title, n, d, arg) {
    return `<button class="row" data-act="quick" data-arg="${arg}"><div class="ic ${color}">${icon}</div>
      <div class="txt"><b>${title}</b><small>${n} / ${d} mastered</small>${bar(n, d)}</div><span class="go">${I.chev}</span></button>`;
  }
  function mistakesList() {
    return Object.keys(S.cards).filter(k => S.cards[k].w > 0 && cardOk(k))
      .sort((a, b) => (S.cards[b].w / S.cards[b].n - S.cards[a].w / S.cards[a].n) || S.cards[a].b - S.cards[b].b);
  }
  const mistakesCount = () => mistakesList().filter(k => S.cards[k].b < 4).length;

  ACTS.tab = a => go(a);
  ACTS.startDaily = () => {
    let plan = dailyPlan();
    if (!plan.all.length) plan = dailyPlan(true);
    if (!plan.all.length) { alert('Nothing left to learn with the current settings.'); return; }
    startSession(plan.all, { daily: true });
  };
  ACTS.mistakes = () => startSession(shuffle(mistakesList().slice(0, 20)), {});
  ACTS.quick = a => {
    if (a === 'vocab') go('practice', { pane: 'vocab' });
    else if (a === 'irr') startPractice('verbs', 'irr', 'f');
    else if (a === 'reg') startPractice('verbs', 'R', 'f');
    else if (a === 'tenses') startPractice('verbs', 'top', 'c');
  };

  // ---------- Practice ----------
  let pType = { vocab: 'r', verbs: 'f' };
  function viewPractice() {
    const pane = (sub && sub.pane) || 'vocab';
    const seg = `<div class="seg"><button class="${pane === 'vocab' ? 'on' : ''}" data-act="pane" data-arg="vocab">Vocabulary</button><button class="${pane === 'verbs' ? 'on' : ''}" data-act="pane" data-arg="verbs">Verbs & tenses</button></div>`;
    let body = '';
    if (pane === 'vocab') {
      const t = pType.vocab;
      body = `<h2 class="section">Exercise</h2>
      <div class="seg">${[['r', 'Dutch → English'], ['p', 'English → Dutch']].map(([k, l]) => `<button class="${t === k ? 'on' : ''}" data-act="ptype" data-arg="vocab:${k}">${l}</button>`).join('')}</div>
      <h2 class="section">Topics</h2><div class="tiles">
      ${CATS.map((c, i) => { const its = WORD_ITEMS.filter(it => it.w.cat === c); const n = learnedOf(its); const col = ['purple', 'amber', 'teal', 'pink'][i % 4];
        return `<button class="tile" data-act="practice" data-arg="vocab|${esc(c)}"><div class="ic ${col}">${I.cards}</div><b>${esc(c)}</b><small>${n}/${its.length} mastered</small>${bar(n, its.length)}</button>`; }).join('')}
      </div>`;
    } else {
      const t = pType.verbs;
      body = `<h2 class="section">Exercise</h2>
      <div class="seg">${[['r', 'Meaning'], ['p', 'EN → NL'], ['f', 'Forms'], ['c', 'Tenses']].map(([k, l]) => `<button class="${t === k ? 'on' : ''}" data-act="ptype" data-arg="verbs:${k}">${l}</button>`).join('')}</div>
      <p class="muted mt" style="margin-left:4px">${{ r: 'See the verb, recall the meaning.', p: 'See the English, type the Dutch infinitive.', f: 'Present (ik, hij), past (sing./plural) and perfect with hebben or zijn.', c: 'Complete sentences in present, past, perfect and future.' }[t]}</p>
      <h2 class="section">Groups</h2><div class="rows">
      ${VERB_GROUPS.map((g, i) => { const its = VERB_ITEMS.filter(it => g.test(it.v)); const tt = t === 'p' ? 'r' : t; const n = learnedOf(its, tt); const col = ['amber', 'purple', 'teal', 'pink'][i % 4];
        return `<button class="row" data-act="practice" data-arg="verbs|${g.id}"><div class="ic ${col}">${I.verb}</div><div class="txt"><b>${g.label}</b><small>${its.length} verbs · ${n} mastered</small>${bar(n, its.length)}</div><span class="go">${I.chev}</span></button>`; }).join('')}
      </div>`;
    }
    return `<div class="page-title">Practice</div><p class="page-sub">Pick a topic. Results feed into your daily reviews.</p>${seg}${body}`;
  }
  ACTS.pane = a => go('practice', { pane: a });
  ACTS.ptype = a => { const [d, t] = a.split(':'); pType[d] = t; render(); };
  ACTS.practice = a => { const [d, id] = a.split('|'); startPractice(d, id, pType[d]); };
  function startPractice(deck, id, type) {
    let its;
    if (deck === 'vocab') its = WORD_ITEMS.filter(it => it.w.cat === id);
    else { const g = VERB_GROUPS.find(g => g.id === id); its = VERB_ITEMS.filter(it => g.test(it.v)); }
    let keys = its.map(it => it.id + '#' + type).filter(k => {
      const it = ITEMS[k.split('#')[0]];
      if (type === 'c' && NO_CLOZE.includes(it.v.inf)) return false;
      if (type === 'f' && !it.v.pp) return false;
      return true;
    });
    // weakest first, then random
    keys = shuffle(keys).sort((a, b) => box(a) - box(b)).slice(0, 15);
    startSession(shuffle(keys), {});
  }

  // ---------- Verb reference ----------
  let vQuery = '';
  function viewVerbs() {
    if (sub && sub.inf) return verbDetail(VERB_BY_INF[sub.inf]);
    return `<div class="page-title">Verbs</div><p class="page-sub">${VERBS.length} verbs: ${VERBS.filter(v => v.irr && !v.sep).length} irregular, ${VERBS.filter(v => v.cat === 'R').length} regular, ${VERBS.filter(v => v.sep).length} separable.</p>
    <div class="search">${'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'}<input id="vq" placeholder="Search Dutch or English" value="${esc(vQuery)}" autocomplete="off"></div>
    <div class="vlist" id="vlist">${verbList()}</div>`;
  }
  function verbList() {
    const q = vQuery.toLowerCase().trim();
    const list = VERBS.filter(v => !q || v.inf.includes(q) || v.en.toLowerCase().includes(q)).sort((a, b) => a.inf.localeCompare(b.inf));
    return list.slice(0, 120).map(v => `<button class="vitem" data-act="verb" data-arg="${v.inf}"><div class="l1"><b>${v.inf}${tagFor(v)}</b><span class="en">${esc(v.en)}</span></div>
      <div class="forms">${first(v.ps1)} · ${first(v.psp)} · ${v.pp ? auxWord(v) + ' ' + first(v.pp) : '—'}</div></button>`).join('') || '<p class="muted center mt">No verbs found.</p>';
  }
  const auxWord = v => v.aux === 'z' ? 'is' : v.aux === 'hz' ? 'heeft/is' : 'heeft';
  const tagFor = v => v.sep ? '<span class="tag">separable</span>' : v.irr ? `<span class="tag z">${v.cat === 'U' ? 'irregular' : v.cat === 'VIII' ? 'mixed' : 'irregular · ' + v.cat}</span>` : '<span class="tag reg">regular</span>';
  function verbDetail(v) {
    const P = ['ik', 'jij', 'hij/zij', 'wij', 'jullie', 'zij'];
    const tail = v.sep ? ' ' + v.sep : '';
    const pres = [v.pres[0], v.pres[1], v.pres[2], v.b.inf + tail, v.b.inf + tail, v.b.inf + tail];
    const past = [v.ps1, v.ps1, v.ps1, v.psp, v.psp, v.psp];
    const H = ['heb', 'hebt', 'heeft', 'hebben', 'hebben', 'hebben'], Z = ['ben', 'bent', 'is', 'zijn', 'zijn', 'zijn'];
    const aux = i => v.aux === 'z' ? Z[i] : v.aux === 'hz' ? H[i] + ' / ' + Z[i] : H[i];
    const F = ['zal', 'zult', 'zal', 'zullen', 'zullen', 'zullen'];
    const table = (rows) => `<table>${rows.map((r, i) => `<tr><td>${P[i]}</td><td><b>${esc(r)}</b></td></tr>`).join('')}</table>`;
    return `<div class="top"><button class="btn ghost sm" data-act="vback">${I.back} Back</button></div>
    <div class="card detail"><div class="page-title" style="margin:0">${v.inf}${tagFor(v)}</div><p class="muted">${esc(v.en)}</p>
      <h4>Present · presens</h4>${table(pres)}
      <h4>Past · imperfectum</h4>${table(past)}
      ${v.pp ? `<h4>Perfect · perfectum</h4>${table(P.map((_, i) => aux(i) + ' ' + first(v.pp)))}` : ''}
      <h4>Future · toekomende tijd</h4>${table(F.map(f => f + ' ' + v.inf))}
      ${v.aux === 'hz' ? '<p class="muted mt">Uses <b>zijn</b> when there is a destination or change of place (Ik ben naar huis gelopen), <b>hebben</b> for the activity itself (Ik heb gelopen).</p>' : ''}
      ${v.cat === 'R' || v.cat === 'SR' ? `<p class="muted mt">Regular: stem <b>${esc(v.b.pres[0])}</b> + ${/te$/.test(first(v.b.ps1)) ? '<b>-te</b> (stem ends in a \'t kofschip consonant)' : '<b>-de</b> (stem does not end in t, k, f, s, ch, p)'}.</p>` : ''}
    </div>
    <div class="two mt"><button class="btn soft" data-act="drill" data-arg="${v.inf}|f">Drill forms</button><button class="btn primary" data-act="drill" data-arg="${v.inf}|c">Drill tenses</button></div>`;
  }
  ACTS.verb = a => go('verbs', { inf: a });
  ACTS.vback = () => go('verbs');
  ACTS.drill = a => { const [inf, t] = a.split('|'); if (t === 'c' && NO_CLOZE.includes(inf)) { startSession(['v:' + inf + '#f'], {}); return; } startSession(Array(t === 'c' ? 5 : 1).fill('v:' + inf + '#' + t), { noRequeue: t === 'c' }); };
  document.addEventListener('input', e => { if (e.target.id === 'vq') { vQuery = e.target.value; const l = $('#vlist'); l.innerHTML = verbList(); bind(l); } });

  // ---------- Progress ----------
  function viewProgress() {
    const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(d); }
    const max = Math.max(S.settings.goal, ...days.map(d => (S.log[dateStr(d)] || {}).done || 0));
    const wk = days.reduce((a, d) => a + ((S.log[dateStr(d)] || {}).xp || 0), 0);
    const tot = Object.values(S.log).reduce((a, l) => ({ d: a.d + l.done, o: a.o + l.ok }), { d: 0, o: 0 });
    const ring = (frac, r, col) => { const c = 2 * Math.PI * r; return `<circle cx="65" cy="65" r="${r}" stroke="var(--line)" stroke-width="9" fill="none"/><circle cx="65" cy="65" r="${r}" stroke="${col}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${c * frac} ${c}" opacity="${frac > 0 ? 1 : 0}" transform="rotate(-90 65 65)"/>`; };
    const irr = VERB_ITEMS.filter(it => it.v.irr && !it.v.sep);
    const fV = learnedOf(WORD_ITEMS) / WORD_ITEMS.length, fI = learnedOf(irr, 'f') / irr.length, fT = learnedOf(VERB_ITEMS, 'c') / VERB_ITEMS.length;
    const st = S.settings;
    const sw = k => `<button class="switch ${st.decks[k] ? 'on' : ''}" data-act="deck" data-arg="${k}" aria-label="toggle"></button>`;
    return `<div class="page-title">Progress</div><p class="page-sub">${tot.d} exercises so far · ${tot.d ? Math.round(tot.o / tot.d * 100) : 0}% right first time</p>
    <div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>This week</b><span class="muted">${wk} XP</span></div>
      <div class="week">${days.map(d => { const n = (S.log[dateStr(d)] || {}).done || 0; return `<div class="col ${dateStr(d) === dateStr() ? 'today' : ''}"><div class="b" style="height:100%"><i style="height:${Math.round(n / max * 100)}%"></i></div><small>${'SMTWTFS'[d.getDay()]}</small></div>`; }).join('')}</div></div>
    <div class="card mt"><b>Mastery</b><div class="rings mt"><svg viewBox="0 0 130 130">${ring(fV, 56, 'var(--p)')}${ring(fI, 42, 'var(--amber)')}${ring(fT, 28, 'var(--pink)')}</svg>
      <div class="legend"><div><span><i style="background:var(--p)"></i>Vocabulary</span><b>${Math.round(fV * 100)}%</b></div><div><span><i style="background:var(--amber)"></i>Irregular verbs</span><b>${Math.round(fI * 100)}%</b></div><div><span><i style="background:var(--pink)"></i>Tenses</span><b>${Math.round(fT * 100)}%</b></div>
      <div class="muted">Mastered = answered right on 3 separate days in a row.</div></div></div></div>
    <h2 class="section">Settings</h2>
    <div class="card">
      <div class="set"><div>Daily goal<small>Exercises per day</small></div><div class="stepper"><button data-act="step" data-arg="goal:-5">−</button><span>${st.goal}</span><button data-act="step" data-arg="goal:5">+</button></div></div>
      <div class="set"><div>New words per day<small>Brand-new items introduced daily</small></div><div class="stepper"><button data-act="step" data-arg="newPerDay:-2">−</button><span>${st.newPerDay}</span><button data-act="step" data-arg="newPerDay:2">+</button></div></div>
      <div class="set"><div>Vocabulary</div>${sw('vocab')}</div>
      <div class="set"><div>Verb meanings</div>${sw('verbs')}</div>
      <div class="set"><div>Verb forms<small>Present, past, perfect</small></div>${sw('forms')}</div>
      <div class="set"><div>Tenses in sentences</div>${sw('tenses')}</div>
    </div>
    <h2 class="section">Backup & other devices</h2>
    <div class="card"><p class="muted">Progress is saved in this browser only. To move it to your phone or another computer: export here, then import there.</p>
      <div class="two mt"><button class="btn soft sm" data-act="export">Export</button><button class="btn ghost sm" data-act="import">Import</button></div>
      <textarea class="backup" id="backup" placeholder="Exported code appears here. To import, paste a code and press Import."></textarea></div>
    <p class="center mt"><button class="muted" style="text-decoration:underline" data-act="reset">Reset all progress</button></p>`;
  }
  ACTS.step = a => { const [k, d] = a.split(':'); const lim = { goal: [5, 200], newPerDay: [0, 50] }[k]; S.settings[k] = Math.max(lim[0], Math.min(lim[1], S.settings[k] + Number(d))); save(); render(); };
  ACTS.deck = a => { S.settings.decks[a] = !S.settings.decks[a]; save(); render(); };
  ACTS.export = async () => {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
    $('#backup').value = code;
    try { await navigator.clipboard.writeText(code); toast('Copied to clipboard'); } catch (e) { $('#backup').select(); toast('Select and copy the code'); }
  };
  ACTS.import = () => {
    const code = $('#backup').value.trim(); if (!code) { toast('Paste a code first'); return; }
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob(code))));
      if (!d.cards) throw 0;
      if (!confirm('Replace the progress on this device with the imported one?')) return;
      localStorage.setItem(KEY, JSON.stringify(d)); S = load(); render(); toast('Progress imported');
    } catch (e) { toast('That code is not valid'); }
  };
  ACTS.reset = () => { if (confirm('Delete all progress on this device?')) { localStorage.removeItem(KEY); S = load(); render(); } };
  function toast(msg) {
    const t = document.createElement('div'); t.textContent = msg;
    t.style.cssText = 'position:fixed;left:50%;top:20px;transform:translateX(-50%);background:var(--ink);color:var(--card);padding:10px 16px;border-radius:99px;font-weight:600;font-size:14px;z-index:99';
    document.body.appendChild(t); setTimeout(() => t.remove(), 1800);
  }

  // ---------- Session engine ----------
  let Q = null; // {queue, pos, total, opts, results:{k:ok}, firstTry, xp, current}
  function startSession(keys, opts) {
    if (!keys.length) { toast('Nothing to practise here yet'); return; }
    Q = { queue: keys.slice(), pos: 0, total: keys.length, opts, seen: {}, firstOk: 0, firstN: 0, xp: 0, retries: {} };
    $('#session').hidden = false; document.body.style.overflow = 'hidden';
    nextCard();
  }
  function closeSession() { $('#session').hidden = true; document.body.style.overflow = ''; Q = null; render(); }

  function shell(inner, foot) {
    const done = Math.min(Q.pos, Q.total);
    $('#session').innerHTML = `<div class="wrap"><div class="s-top"><button class="x" data-act="quit" aria-label="Close">${I.x}</button>
      <div class="s-prog"><i style="width:${Math.round(done / Q.total * 100)}%"></i></div><div class="s-count">${done}/${Q.total}</div></div>
      <div class="s-body">${inner}<div class="s-foot" id="foot">${foot}</div></div></div>`;
    bind($('#session'));
  }
  ACTS.quit = () => { if (Q && Q.pos > 0 && Q.pos < Q.total && !confirm('End the session? Answers so far are saved.')) return; closeSession(); };

  function nextCard() {
    if (Q.pos >= Q.queue.length) return finish();
    const k = Q.queue[Q.pos];
    const [id, t] = k.split('#'); const it = ITEMS[id];
    Q.current = { k, it, t, isNew: !S.cards[k] };
    ({ r: renderRecognise, p: renderProduce, f: renderForms, c: renderCloze })[t](it);
  }
  const kindLabel = (icon, text) => `<div class="kind">${icon}${text}${Q.current.isNew ? '<span class="new">NEW</span>' : ''}</div>`;

  // r: flashcard (self graded)
  function renderRecognise(it) {
    const isW = it.kind === 'word';
    const main = isW ? nounLabel(it.w) : it.v.inf;
    const small = isW ? typeName(it.w) : 'verb';
    shell(`${kindLabel(I.cards, isW ? 'Vocabulary' : 'Verb')}<div class="prompt-title">What does this mean?</div>
      <div class="bubble"><div class="spk">${I.chat}</div><div class="say">${esc(main)}<small>${small}</small></div></div><div id="rev"></div>`,
      `<button class="btn primary block" data-act="reveal">Show answer</button><div class="kbd">Space to reveal · 1 / 2 to answer</div>`);
  }
  ACTS.reveal = () => {
    const it = Q.current.it; const isW = it.kind === 'word';
    let sub = '';
    if (isW && it.w.t === 'n') sub = `Plural: <b>${esc(it.w.pl)}</b>`;
    if (!isW) { const v = it.v; sub = `Past: <b>${esc(first(v.ps1))}</b> · Perfect: <b>${v.pp ? auxWord(v) + ' ' + esc(first(v.pp)) : '—'}</b>`; }
    $('#rev').innerHTML = `<div class="reveal"><div class="big">${esc(isW ? it.w.en : it.v.en)}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div>`;
    $('#foot').innerHTML = `<div class="two"><button class="btn badb" data-act="self" data-arg="0">Not yet</button><button class="btn okb" data-act="self" data-arg="1">I knew it</button></div><div class="kbd">1 = not yet · 2 = knew it</div>`;
    bind($('#foot')); Q.current.revealed = true;
  };
  ACTS.self = a => answer(a === '1', true);

  // p: type the Dutch
  function renderProduce(it) {
    const isW = it.kind === 'word';
    const en = isW ? it.w.en : it.v.en;
    const hint = isW ? typeName(it.w) + (it.w.t === 'n' ? ' · include de/het if you like' : '') : 'verb · infinitive';
    shell(`${kindLabel(I.pen, 'Translate into Dutch')}<div class="prompt-title">${esc(en)}</div><p class="muted" style="margin:-10px 0 18px 2px">${hint}</p>
      <div class="field"><input class="inp" id="a0" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type in Dutch"></div><div id="fx0"></div>`,
      checkBtn());
    focusFirst();
  }
  function checkProduce() {
    const it = Q.current.it; const inp = $('#a0'); const val = norm(inp.value);
    const isW = it.kind === 'word';
    const target = isW ? it.w.nl : it.v.inf;
    const en = (isW ? it.w.en : it.v.en).toLowerCase();
    const accepted = [target].concat(BY_EN[en] || []);
    let res = { ok: false }, artNote = '';
    let word = val;
    if (isW && it.w.t === 'n') {
      const m = val.match(/^(de|het)\s+(.*)$/);
      if (m) { word = m[2]; if (m[1] !== it.w.art) artNote = `Article: <b>${it.w.art}</b> ${esc(it.w.nl)}`; }
    }
    for (const a of accepted) { const r = checkForm(word, a, { typo: true }); if (r.ok) { res = r; break; } }
    if (res.ok && artNote) res = { ok: false };
    mark(inp, res.ok);
    const full = isW && it.w.t === 'n' ? it.w.art + ' ' + it.w.nl : target;
    return { ok: res.ok, msg: res.ok ? (res.note || (word !== target ? 'Also: ' + full : '')) : (artNote || 'Answer: <b>' + esc(full) + '</b>'), answer: full };
  }

  // f: verb forms
  function formFields(v) {
    const f = [
      { pre: 'ik', label: 'Present', exp: v.pres[0] },
      { pre: 'hij', label: 'Present', exp: v.pres[2] },
      { pre: 'hij', label: 'Past (singular)', exp: v.ps1 },
      { pre: 'wij', label: 'Past (plural)', exp: v.psp },
    ];
    if (v.pp) f.push({ pre: 'hij', label: 'Perfect (heeft / is + participle)', exp: perfectExp(v), perfect: true });
    return f;
  }
  function perfectExp(v) {
    const aux = v.aux === 'z' ? ['is'] : v.aux === 'hz' ? ['heeft', 'is'] : ['heeft'];
    return aux.flatMap(a => alts(v.pp).map(p => a + ' ' + p)).join('/');
  }
  function renderForms(it) {
    const v = it.v;
    shell(`${kindLabel(I.verb, 'Verb forms')}<div class="prompt-title">${v.inf} <span class="muted" style="font-size:15px;font-weight:600">· ${esc(v.en)}</span></div>
      ${formFields(v).map((f, i) => `<div class="field"><label>${f.label}</label><div class="inrow"><span class="pre">${f.pre}</span><input class="inp" id="a${i}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${f.perfect ? 'heeft …' : ''}"></div><div id="fx${i}"></div></div>`).join('')}`,
      checkBtn());
    focusFirst();
  }
  function checkForms() {
    const v = Q.current.it.v; let all = true;
    formFields(v).forEach((f, i) => {
      const inp = $('#a' + i); const r = checkForm(inp.value, f.exp);
      mark(inp, r.ok);
      if (!r.ok) { all = false; $('#fx' + i).innerHTML = `<div class="fix">${esc(f.pre)} ${esc(f.exp.split('/').join(' / '))}</div>`; }
      else if (r.note) $('#fx' + i).innerHTML = `<div class="fix note">${esc(r.note)}</div>`;
    });
    return { ok: all, msg: all ? '' : 'Check the corrections above.', answer: '' };
  }

  // c: tense sentence
  const SUBJ = [
    { s: 'ik', p: 0 }, { s: 'jij', p: 1 }, { s: 'Anna', p: 2 }, { s: 'mijn broer', p: 2 },
    { s: 'wij', p: 3 }, { s: 'jullie', p: 4 }, { s: 'de kinderen', p: 5 },
  ];
  const TENSES = [
    { id: 'pres', label: 'present', w: 3, times: ['elke dag', 'vaak', 'nu', 'altijd'] },
    { id: 'past', label: 'past (imperfectum)', w: 3, times: ['gisteren', 'vorige week', 'toen'] },
    { id: 'perf', label: 'perfect (perfectum)', w: 3, times: ['gisteren', 'vorig jaar', 'al'] },
    { id: 'fut', label: 'future', w: 1, times: ['morgen', 'volgend jaar', 'straks'] },
  ];
  function buildCloze(v) {
    const sj = v.imp ? { s: 'het', p: 2 } : pick(SUBJ);
    const bag = TENSES.flatMap(t => Array(t.w).fill(t)); const T = pick(bag.filter(t => t.id !== 'perf' || v.pp));
    const time = pick(T.times); const b = v.b; const pl = sj.p >= 3; const tail = v.sep ? ' ' + v.sep : '';
    const H = ['heb', 'hebt', 'heeft', 'hebben', 'hebben', 'hebben'], Z = ['ben', 'bent', 'is', 'zijn', 'zijn', 'zijn'];
    const F = ['zal', 'zult/zal', 'zal', 'zullen', 'zullen', 'zullen'];
    const S0 = sj.s[0].toUpperCase() + sj.s.slice(1);
    const pres = pl ? b.inf : b.pres[Math.min(sj.p, 2)];
    let parts, exp;
    if (T.id === 'pres') { parts = [S0 + ' ', null, ' ' + time + tail + '.']; exp = [pres]; }
    else if (T.id === 'past') { parts = [S0 + ' ', null, ' ' + time + tail + '.']; exp = [pl ? b.psp : b.ps1]; }
    else if (T.id === 'perf') {
      const aux = v.aux === 'z' ? Z[sj.p] : v.aux === 'hz' ? H[sj.p] + '/' + Z[sj.p] : H[sj.p];
      parts = [S0 + ' ', null, ' ' + time + ' ', null, '.']; exp = [aux, v.pp];
    } else { parts = [S0 + ' ', null, ' ' + time + ' ', null, '.']; exp = [F[sj.p], v.inf]; }
    return { parts, exp, T };
  }
  function renderCloze(it) {
    const v = it.v; const cz = Q.current.cz = buildCloze(v);
    let n = 0;
    const html = cz.parts.map(p => p === null ? `<input class="inp" id="a${n++}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" size="7">` : esc(p)).join('');
    shell(`${kindLabel(I.clock, 'Complete the sentence')}<div class="prompt-title">Use the ${cz.T.label}</div>
      <div class="cloze">${html}</div><div class="cloze-hint">Verb: <b>${v.inf}</b> · ${esc(v.en)}${v.aux === 'hz' && cz.T.id === 'perf' ? ' · hebben or zijn both work here' : ''}</div><div id="fx0"></div>`,
      checkBtn());
    focusFirst();
  }
  function checkCloze() {
    const cz = Q.current.cz; let all = true; const right = [];
    cz.exp.forEach((e, i) => { const inp = $('#a' + i); const r = checkForm(inp.value, e); mark(inp, r.ok); if (!r.ok) all = false; right.push(first(e)); });
    let n = 0; const sentence = cz.parts.map(p => p === null ? '<b>' + esc(right[n++]) + '</b>' : esc(p)).join('');
    return { ok: all, msg: all ? '' : sentence, answer: '' };
  }

  // shared
  const checkBtn = () => `<button class="btn primary block" data-act="check">Check</button><div class="kbd">Enter to check</div>`;
  function focusFirst() { setTimeout(() => { const e = $('#a0'); if (e) e.focus(); }, 60); }
  function mark(inp, ok) { inp.classList.add(ok ? 'ok' : 'bad'); inp.readOnly = true; }
  ACTS.check = () => {
    if (Q.current.checked) return;
    const t = Q.current.t;
    const res = ({ p: checkProduce, f: checkForms, c: checkCloze })[t]();
    Q.current.checked = true;
    answer(res.ok, false, res.msg);
  };

  function answer(ok, self, msg = '') {
    const c = Q.current; c.result = ok;
    const firstTime = !Q.seen[c.k];
    Q.seen[c.k] = true;
    if (firstTime) { grade(c.k, ok); Q.firstN++; if (ok) Q.firstOk++; const l = todayLog(); l.done++; if (ok) l.ok++; }
    const xp = ok ? (firstTime ? 10 : 5) : 0; Q.xp += xp; todayLog().xp += xp;
    save();
    if (!ok && !Q.opts.noRequeue && (Q.retries[c.k] || 0) < 2) {
      Q.retries[c.k] = (Q.retries[c.k] || 0) + 1;
      Q.queue.splice(Math.min(Q.queue.length, Q.pos + 3 + Math.floor(Math.random() * 2)), 0, c.k);
      Q.total = Q.queue.length;
    }
    if (self) { Q.pos++; nextCard(); return; }
    const praise = pick(['Goed zo!', 'Prima!', 'Heel goed!', 'Uitstekend!', 'Lekker bezig!']);
    $('#foot').innerHTML = `<div class="feedback ${ok ? 'ok' : 'bad'}"><b>${ok ? praise : 'Not quite'}</b>${msg ? `<div>${msg}</div>` : ''}${!ok && firstTime ? '<button class="override" data-act="override">I was right, count it</button>' : ''}</div>
      <button class="btn ${ok ? 'okb' : 'badb'} block" data-act="next">Continue</button><div class="kbd">Enter to continue</div>`;
    bind($('#foot'));
  }
  ACTS.override = () => {
    const c = Q.current; const card = S.cards[c.k];
    // undo the lapse: treat as correct
    card.w = Math.max(0, card.w - 1); card.b = Math.min((c.prevBox ?? card.b) + 1, INTERVALS.length - 1);
    card.b = Math.max(card.b, 1); card.due = today() + INTERVALS[card.b];
    const l = todayLog(); l.ok++; l.xp += 10; Q.firstOk++; Q.xp += 10;
    // remove the re-queued copy
    const i = Q.queue.indexOf(c.k, Q.pos + 1); if (i > -1) { Q.queue.splice(i, 1); Q.total = Q.queue.length; }
    save(); ACTS.next();
  };
  ACTS.next = () => { Q.pos++; nextCard(); };

  function finish() {
    const acc = Q.firstN ? Math.round(Q.firstOk / Q.firstN * 100) : 0;
    const l = todayLog(); const goal = S.settings.goal;
    shell(`<div class="done-screen"><div class="medal">${I.trophy}</div><h3>${acc >= 80 ? 'Fantastisch!' : acc >= 50 ? 'Goed gedaan!' : 'Blijf oefenen!'}</h3>
      <p>${l.done >= goal ? 'Daily goal reached. Streak: ' + streak() + ' days.' : (goal - l.done) + ' more to reach today\'s goal.'}</p>
      <div class="stats"><div class="stat"><div class="ic purple">${I.bolt}</div><b>+${Q.xp}</b><small>XP</small></div>
      <div class="stat"><div class="ic ok">${I.target}</div><b>${acc}%</b><small>first try</small></div>
      <div class="stat"><div class="ic amber">${I.fire}</div><b>${streak()}</b><small>streak</small></div></div></div>`,
      `<button class="btn primary block" data-act="quit">Done</button>${Q.opts.daily ? '<button class="btn soft block mt" data-act="again">One more round</button>' : ''}`);
    Q.pos = Q.total;
  }
  ACTS.again = () => { closeSession(); ACTS.startDaily(); };

  // keyboard
  document.addEventListener('keydown', e => {
    if (!Q || $('#session').hidden) return;
    const c = Q.current; if (!c) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      const nb = document.querySelector('#foot [data-act="next"]'); if (nb) return ACTS.next();
      if (document.querySelector('#foot [data-act="check"]')) return ACTS.check();
      const q = document.querySelector('#foot [data-act="quit"]'); if (q) return ACTS.quit();
    }
    if (c.t === 'r') {
      if ((e.key === ' ' || e.key === 'Enter') && !c.revealed) { e.preventDefault(); ACTS.reveal(); }
      else if (c.revealed && (e.key === '1' || e.key === '2')) ACTS.self(e.key === '2' ? '1' : '0');
    }
  });

  // remember box before grading so override can restore it
  const _grade = grade;
  grade = function (k, ok) { if (Q && Q.current && Q.current.k === k) Q.current.prevBox = S.cards[k] ? S.cards[k].b : 0; _grade(k, ok); };

  render();
})();

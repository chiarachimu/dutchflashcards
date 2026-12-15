// Builds the full verb list (VERBS) from the raw data in data/verbs.js.
// Each verb: {inf, en, aux, cat, sep, pres:[ik,jij,hij], ps1, psp, pp, imp, irr}
(function (global) {
  const VOWELS = 'aeiouy';
  const isV = c => VOWELS.includes(c);
  const KOFSCHIP = ['t', 'k', 'f', 's', 'p', 'x'];

  function vowelGroups(s) { const m = s.match(/[aeiouyëïéè]+/g); return m ? m.length : 0; }

  // Stem: ik-form of the present tense.
  function stemOf(inf) {
    if (/aan$/.test(inf)) { const s = inf.slice(0, -2); return { stem: s, raw: s }; }           // gaan -> ga
    if (/^[^aeiouy]*(oe|ie)n$/.test(inf)) { const s = inf.slice(0, -1); return { stem: s, raw: s }; }      // doen -> doe, zien -> zie
    let s = inf.replace(/en$/, '');
    const raw = s;
    const L = s.length;
    if (L >= 2 && s[L - 1] === s[L - 2] && !isV(s[L - 1])) {
      s = s.slice(0, -1);                                       // zetten -> zet
    } else if (L >= 2 && !isV(s[L - 1]) && s[L - 1] !== 'w' && isV(s[L - 2]) && 'aeou'.includes(s[L - 2]) && (L < 3 || !isV(s[L - 3]))) {
      const v = s[L - 2];
      const schwa = v === 'e' && /e[lnrm]$/.test(s) && vowelGroups(s) > 1; // wandel, teken, luister
      if (!schwa) s = s.slice(0, L - 1) + v + s[L - 1];          // maken -> maak
    }
    if (s.endsWith('v')) s = s.slice(0, -1) + 'f';
    else if (s.endsWith('z')) s = s.slice(0, -1) + 's';
    return { stem: s, raw };
  }

  function addT(stem) { return /t$/.test(stem) ? stem : stem + 't'; }

  const INSEP = /^(be|ge|her|ont|ver|er)/;
  const GE_EXCEPTIONS = ['bellen', 'verven', 'ergeren', 'beven'];
  const NO_GE = ['overtuigen', 'mislukken', 'misbruiken', 'voltooien'];

  function trema(stem) {
    if (/^e/.test(stem)) return 'ë' + stem.slice(1);
    if (/^i/.test(stem)) return 'ï' + stem.slice(1);
    return stem;
  }

  function regularForms(inf, stOverride) {
    const { stem: s0, raw } = stemOf(inf);
    const stem = stOverride || s0;
    const last = raw.endsWith('ch') ? 'ch' : raw[raw.length - 1];
    const voiceless = last === 'ch' || KOFSCHIP.includes(last);
    const suf = voiceless ? 'te' : 'de';
    const ps1 = stem + suf;
    const psp = ps1 + 'n';
    const end = /[td]$/.test(stem) ? '' : (voiceless ? 't' : 'd');
    const noGe = (INSEP.test(inf) && !GE_EXCEPTIONS.includes(inf)) || NO_GE.includes(inf);
    const pp = noGe ? stem + end : 'ge' + trema(stem) + end;
    return { pres: presentOf(inf, stOverride), ps1, psp, pp };
  }

  function presentOf(inf, stOverride) {
    if (PRESENT_OVERRIDES[inf]) return PRESENT_OVERRIDES[inf].slice();
    const stem = stOverride || stemOf(inf).stem;
    if (/aan$/.test(inf)) { const t = inf.slice(0, -1) + 't'; return [stem, t, t]; } // ga, gaat
    return [stem, addT(stem), addT(stem)];
  }

  const VERBS = [];
  const byInf = {};

  IRREGULAR_RAW.trim().split('\n').forEach(line => {
    const [cat, inf, ps1, psp, pp, aux, en] = line.split('|');
    const v = { inf, en, aux, cat, ps1, psp, pp: pp === '—' ? null : pp, pres: presentOf(inf), irr: true };
    v.b = v; VERBS.push(v); byInf[inf] = v;
  });

  REGULAR_RAW.trim().split('\n').forEach(line => {
    const [inf, en, aux, flags = ''] = line.split('|');
    if (byInf[inf]) return;
    const st = (flags.match(/st=(\S+)/) || [])[1];
    const f = regularForms(inf, st);
    const v = { inf, en, aux: aux || 'h', cat: 'R', ...f, imp: /imp/.test(flags), irr: false };
    v.b = v; VERBS.push(v); byInf[inf] = v;
  });

  function sepJoin(forms, p) { return forms.split('/').map(f => f + ' ' + p).join('/'); }

  SEPARABLE_RAW.trim().split('\n').forEach(line => {
    const [inf, sep, aux, en] = line.split('|');
    const baseInf = inf.slice(sep.length);
    const base = byInf[baseInf] || { inf: baseInf, ...regularForms(baseInf), irr: false };
    const v = {
      inf, en, aux, sep, base: baseInf,
      cat: base.irr ? 'S' : 'SR',
      pres: base.pres.map(f => sepJoin(f, sep)),
      ps1: sepJoin(base.ps1, sep), psp: sepJoin(base.psp, sep),
      pp: base.pp.split('/').map(x => sep + x).join('/'),
      irr: !!base.irr, b: base,
    };
    VERBS.push(v); byInf[inf] = v;
  });

  // Order by frequency list, then file order
  const prio = VERB_PRIORITY.trim().split(/\s+/);
  VERBS.forEach((v, i) => { const p = prio.indexOf(v.inf); v.rank = p >= 0 ? p : 1000 + i; });

  global.VERBS = VERBS;
  global.VERB_BY_INF = byInf;
  global.regularForms = regularForms;
})(typeof window !== 'undefined' ? window : globalThis);

/* key.js — mesin chatbot + karakter (Scary & Nyanya).
   Isi jawaban ada di file topik (profile.js, trade.js, love.js, dst) lewat Bot.register({...}).
   Pencocokan: kata persis -> typo kecil -> kemiripan isi jawaban (tebakan terdekat). */
const Bot = (() => {
  const topics = [];
  const stem = w => (w.length > 5 ? w.replace(/(nya|lah|kah)$/, '') : w); // "risikonya" -> "risiko"
  const norm = s => ' ' + s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean).map(stem).join(' ') + ' ';
  const words = s => norm(s).trim().split(' ').filter(Boolean);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const lc = s => (s[1] && s[1] === s[1].toLowerCase()) ? s[0].toLowerCase() + s.slice(1) : s;

  // kata umum yang diabaikan saat mencocokkan isi jawaban
  const STOP = new Set('yang dan di ke dari itu ini apa aku gua lo kamu saya dong deh sih nih aja mau bisa ada buat untuk dengan atau tau kasih tolong gimana bagaimana kenapa berapa juga lagi sama pada oleh akan sudah belum kalau jadi bukan tidak enggak nggak gak ga'.split(' '));
  const vocab = new Set(STOP); // semua kata yang dikenal bot (kata yang sudah dikenal tidak dianggap typo)

  const lev = (a, b) => {
    const m = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      let p = m[0]; m[0] = i;
      for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; }
    }
    return m[b.length];
  };
  // a = kata dari user, b = kata kunci. Typo ditoleransi kalau kata user belum dikenal, awalan sama, dan mirip.
  const near = (a, b) => a === b || (!vocab.has(a) && a.length >= 5 && b.length >= 5 && a[0] === b[0] && lev(a, b) <= (Math.max(a.length, b.length) >= 9 ? 2 : 1));

  // skor kata kunci: persis 2 (frasa 3), mirip/typo 1 (frasa 2)
  const kscore = (q, qw, list = []) => list.reduce((n, w) => {
    const k = norm(w), kw = k.trim().split(' ');
    if (q.includes(k)) return n + (kw.length > 1 ? 3 : 2);
    return n + (kw.every(x => qw.some(y => near(y, x))) ? (kw.length > 1 ? 2 : 1) : 0);
  }, 0);
  // skor kemiripan isi jawaban (maks 4)
  const overlap = (qw, tok) => Math.min(4, tok.filter(t => t.length >= 4 && !STOP.has(t) && qw.some(y => near(y, t))).length);

  // Karakter. {nama} otomatis diganti nama panggilan user.
  const personas = {
    scary: {
      name: 'Scary', emoji: '👻', img: 'img/scary.png',
      hello: 'Hiii {nama}... gua Scary, hantu paling nggak serem sedunia. Tanya apa aja ya!',
      open: ['Buuu~ dengerin ya,', 'Sini gua bisikin,', 'Hehe, jadi gini,', 'Psst, {nama},'],
      guess: ['Hmm, kalau gua tebak sih maksud lo ini:', 'Bisikan lo agak samar, tapi kayaknya ini:'],
      link: ['Terus nih,', 'Satu bisikan lagi,', 'Oh iya,', 'Dan juga,'],
      end: ['Ada lagi yang mau dibisikin?', 'Buu~ lanjut?', '', ''],
      none: ['Hiii... bisikan lo nggak nyampe ke kepala gua, {nama}. Jawabannya belum ketemu.', 'Buu~ gua udah keliling kuburan nyari jawabannya, tapi nihil. Coba kata lain, {nama}?', 'Hehe, yang itu gua beneran nggak tau. Hantu juga ada batasnya, tau!'],
      tip: 'Coba bisikin gua soal: {topik}.'
    },
    nyanya: {
      name: 'Nyanya', emoji: '🐱', img: 'img/nyanya.png',
      hello: 'Nyaa~ halo {nama}! Gua Nyanya. Mau tanya apa hari ini?',
      open: ['Nyaa, gini ya,', 'Meong, dengerin {nama},', 'Oke nyaa,', 'Hmm, Nyanya tau nih,'],
      guess: ['Nyaa, kalau Nyanya tebak maksudnya ini:', 'Meong, kayaknya yang dimaksud ini:'],
      link: ['Terus nyaa,', 'Satu lagi meong,', 'Oh iya,', 'Dan juga,'],
      end: ['Mau nanya yang lain, nyaa?', 'Ada lagi, {nama}?', '', ''],
      none: ['Nyaa... Nyanya udah garuk-garuk kepala tapi jawabannya nggak ketemu, {nama}.', 'Meong? Yang itu belum ada di mangkuk pengetahuan Nyanya. Coba kata lain ya?', 'Hmm nyaa, Nyanya kurang ngerti maksudnya. Bisa tanya dengan cara lain?'],
      tip: 'Nyanya taunya soal: {topik}, nyaa.'
    }
  };
  Object.keys(personas).forEach(k => { personas[k].id = k; });
  const OPEN = ['Oke, jadi gini:', 'Singkatnya,', 'Nah,'], GUESS = ['Kalau gua tebak, maksud lo ini:'];
  const LINK = ['Selain itu,', 'Terus,', 'Oh iya,'], END = ['Ada lagi yang mau ditanya?', '', ''];
  const NONE = ['Hmm, gua belum punya jawabannya. Coba tanya dengan kata lain?'];
  const MORE = ['lagi', 'lanjut', 'lanjutin', 'lainnya', 'detail', 'jelasin', 'jelaskan', 'terus'];

  function register(t) {
    t.keys = [...(t.keys || []), t.label || t.id];
    t.facts = t.facts.map(f => typeof f === 'string' ? { t: f, k: [] } : f)
      .map(f => ({ t: f.t, k: f.k || [], tok: [...new Set(words(f.t))] }));
    t.keys.forEach(k => words(k).forEach(w => vocab.add(w)));
    t.facts.forEach(f => { f.tok.forEach(w => vocab.add(w)); f.k.forEach(k => words(k).forEach(w => vocab.add(w))); });
    topics.push(t);
  }

  const fscore = (c, f) => kscore(c.q, c.qw, f.k) + overlap(c.qw, f.tok);

  // rangkai jawaban dari satu topik. strict=true -> null kalau tidak ada fakta yang cocok
  function compose(t, c, strict, p, guess) {
    const ranked = t.facts.map(f => ({ t: f.t, ks: kscore(c.q, c.qw, f.k), s: fscore(c, f) }));
    // kalau ada fakta yang kata kuncinya kena, pakai itu saja (kemiripan isi cuma jadi nilai tambahan)
    const hit = ranked.filter(x => x.ks > 0), cand = hit.length ? hit : ranked.filter(x => x.s > 0);
    const rel = shuffle(cand).sort((a, b) => b.s - a.s).slice(0, 4); // tie diacak
    if (strict && !rel.length) return null;
    // fakta paling relevan selalu dipakai, sisanya diacak biar jawaban tidak baku
    const chosen = rel.length ? [rel[0], ...shuffle(rel.slice(1)).slice(0, 1 + (Math.random() < 0.4 ? 1 : 0))] : shuffle(ranked).slice(0, 2);
    const link = (p && p.link) || LINK;
    const parts = chosen.map((x, i) => i === 0 ? lc(x.t) : pick(link) + ' ' + lc(x.t));
    const open = guess ? ((p && p.guess) || GUESS) : ((p && p.open) || t.open || OPEN);
    // kelepasan: sesekali karakter keceplosan (diatur di topik lewat slips & slipChance)
    const pool = t.slips && ((p && t.slips[p.id]) || t.slips.any);
    const said = chosen.map(x => x.t).join(' ');
    const slip = pool && pool.length && !(t.slipSkip && said.includes(t.slipSkip)) && Math.random() < (t.slipChance || 0.3) ? pick(pool) : '';
    return [pick(open), ...parts, slip, pick((p && p.end) || END)].filter(Boolean).join(' ');
  }

  // o = { last: id topik sebelumnya, bot: 'scary'|'nyanya', name: nama panggilan }
  function answer(text, o = {}) {
    const c = { q: norm(text), qw: words(text) }, p = personas[o.bot], nm = s => s.replace(/\{nama\}/g, o.name || 'bro');
    // 1. topik dari kata kunci (persis atau typo kecil)
    let best = null, top = 0;
    topics.forEach(t => { const s = kscore(c.q, c.qw, t.keys); if (s > top) { top = s; best = t; } });
    if (best) return { text: nm(compose(best, c, false, p)), topic: best.id };
    // 2. lanjutkan topik sebelumnya
    const prev = topics.find(t => t.id === o.last);
    if (prev) {
      const r = compose(prev, c, true, p) || (kscore(c.q, c.qw, MORE) > 0 ? compose(prev, c, false, p) : null);
      if (r) return { text: nm(r), topic: prev.id };
    }
    // 3. tebakan terdekat: cari fakta paling mirip di semua topik
    let gb = null, gs = 0;
    topics.forEach(t => t.facts.forEach(f => { const s = fscore(c, f); if (s > gs) { gs = s; gb = t; } }));
    if (gb && gs >= 2) return { text: nm(compose(gb, c, false, p, true)), topic: gb.id };
    // 4. tidak ketemu
    const tip = ((p && p.tip) || 'Coba tanya soal: {topik}.').replace('{topik}', topics.map(t => t.label || t.id).join(', '));
    return { text: nm(pick((p && p.none) || NONE) + ' ' + tip), topic: null };
  }

  return { register, answer, personas, topics: () => topics };
})();

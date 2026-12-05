/* Mesin chatbot — membaca PACKAGES, TRANSPORTS, BLOGS, dan BOT (data-bot.js) */
const waktu = () => { const h = new Date().getHours(); return h < 11 ? "pagi" : h < 15 ? "siang" : h < 18 ? "sore" : "malam"; };
const _last = {};
/* ambil satu variasi kalimat secara acak (tidak sama dengan yang terakhir), isi {penanda} */
function say(key, vars = {}) {
  const arr = BOT.say[key]; if (!arr || !arr.length) return "";
  let i; do { i = Math.floor(Math.random() * arr.length); } while (arr.length > 1 && i === _last[key]);
  _last[key] = i;
  const v = Object.assign({ brand: SITE.name, waktu: waktu() }, vars);
  return arr[i].replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));
}

const H = {
  p: t => `<p>${t}</p>`,
  follow: key => { const t = say(key); return t ? `<p class="soft-note">${t}</p>` : ""; },
  wa: (text, label = "Chat WhatsApp") => `<a class="bot-act" target="_blank" rel="noopener" href="${waLink(text)}"><i class="fa-brands fa-whatsapp"></i>${label}</a>`,
  link: (href, label) => `<a class="bot-act ghost" href="${href}"><i class="fa-solid fa-up-right-from-square"></i>${label}</a>`,
  paketItem: p => `<a class="bot-item" href="package-detail.html?id=${p.id}"><span class="bi-main"><b>${p.name}</b><small>${p.duration} · ${p.location}</small></span><em>${rp(p.price)}</em></a>`,
  paketList: a => a.map(H.paketItem).join(""),
  transportItem: t => `<a class="bot-item" href="transport-detail.html?id=${t.id}"><span class="bi-main"><b>${t.name}</b><small>${t.type} · ${t.capacity} orang</small></span><em>${rp(t.price)}<br><small>${t.unit}</small></em></a>`,
  transportList: a => {
    const types = [...new Set(a.map(t => t.type))];
    return types.map(ty => `<div class="bot-group">${ty}</div>` + a.filter(t => t.type === ty).map(H.transportItem).join("")).join("");
  },
  blogItem: b => `<a class="bot-item" href="blog.html?post=${b.id}"><span class="bi-main"><b>${b.title}</b><small>${b.category} · ${fmtDate(b.date)}</small></span><em><i class="fa-solid fa-book-open"></i></em></a>`,
  blogList: a => a.map(H.blogItem).join("")
};

(function () {
  const $ = s => document.querySelector(s);
  const log = $("#log"), quick = $("#quick"), form = $("#form"), input = $("#msg");
  const KEY = "mantravel-chat";
  const W = BOT.words;
  let hist = [];

  const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  const has = (n, words) => words.some(w => w.length <= 3 ? new RegExp("\\b" + w + "\\b").test(n) : n.includes(w));
  const STOP = new Set(["paket", "wisata", "trip", "tour", "hari", "malam", "dengan", "untuk", "yang", "dari", "armada", "mobil", "bus", "tips", "cara", "tujuh", "daftar", "tiga", "tanpa"]);
  const tokens = s => norm(s).split(" ").filter(w => w.length >= 3 && !STOP.has(w));
  const P = (key, vars) => `<p>${say(key, vars)}</p>`;

  function score(qw, toks) {
    let c = 0;
    toks.forEach(t => { if (qw.includes(t) || qw.some(w => w.length >= 4 && t.length >= 4 && (t.startsWith(w) || w.startsWith(t)))) c++; });
    return c;
  }
  function best(items, qw, tokFn, min) {
    const sc = items.map(i => [i, score(qw, tokFn(i))]);
    const max = Math.max(0, ...sc.map(x => x[1]));
    return max >= min ? sc.filter(x => x[1] === max).map(x => x[0]) : [];
  }
  const pTok = p => tokens(p.name + " " + p.location + " " + (p.city || "") + " " + p.id);
  const tTok = t => tokens(t.name);
  const bTok = b => tokens(b.title);

  function parseMoney(raw) {
    const m = raw.match(/(\d{1,3}(?:\.\d{3})+|\d+(?:[.,]\d+)?)\s*(juta|jt|ribu|rb|k)?/);
    if (!m) return null;
    let v = /^\d{1,3}(\.\d{3})+$/.test(m[1]) ? parseFloat(m[1].replace(/\./g, "")) : parseFloat(m[1].replace(",", "."));
    const u = m[2];
    if (u === "juta" || u === "jt") v *= 1e6; else if (u) v *= 1e3; else if (v < 1000) return null;
    return v;
  }

  /* ---------- detail ---------- */
  function paketDetail(p, n) {
    const act = H.link(`package-detail.html?id=${p.id}`, "Lihat halaman detail") + H.wa(`Halo ${SITE.name}, saya tertarik dengan paket ${p.name} (${p.duration}).`, "Pesan paket ini");
    if (has(n, ["itinerary", "jadwal", "rencana", "hari ke"]) && p.itinerary)
      return P("itLead", { name: p.name }) + p.itinerary.map(d => `<p><b>${d.day} — ${d.title}</b></p><ul>${d.items.map(i => `<li>${i}</li>`).join("")}</ul>`).join("") + act;
    if (has(n, ["termasuk", "include", "exclude", "fasilitas"]))
      return P("incLead", { name: p.name }) + `<p><b>Sudah termasuk</b></p><ul>${p.include.map(i => `<li>${i}</li>`).join("")}</ul><p><b>Tidak termasuk</b></p><ul>${p.exclude.map(i => `<li>${i}</li>`).join("")}</ul>` + act;
    if (has(n, ["destinasi", "tempat", "kunjung", "lokasi"]) && p.destinations)
      return P("destLead", { name: p.name }) + `<ul>${p.destinations.map(d => `<li><b>${d[0]}</b> — ${d[1]}</li>`).join("")}</ul>` + act;
    return P("paketLead", { name: p.name }) + `<p>${p.desc}</p><ul>
      <li>Harga mulai <b>${rp(p.price)}</b> per orang</li>
      <li>Durasi: ${p.duration}</li><li>Lokasi: ${p.location}</li>
      ${p.destinations ? `<li>Destinasi: ${p.destinations.map(d => d[0]).join(", ")}</li>` : ""}</ul>` + H.follow("paketFollow") + act;
  }
  function transportDetail(t, n) {
    const inc = t.include || TRANSPORT_INCLUDE, exc = t.exclude || TRANSPORT_EXCLUDE;
    const act = H.link(`transport-detail.html?id=${t.id}`, "Lihat halaman detail") + H.wa(`Halo ${SITE.name}, saya ingin menyewa ${t.name}.`, "Sewa kendaraan ini");
    if (has(n, ["termasuk", "include", "exclude"]))
      return P("incLead", { name: t.name }) + `<p><b>Sudah termasuk</b></p><ul>${inc.map(i => `<li>${i}</li>`).join("")}</ul><p><b>Tidak termasuk</b></p><ul>${exc.map(i => `<li>${i}</li>`).join("")}</ul>` + act;
    return P("vehLead", { name: t.name }) + `<p>${t.desc}</p><ul>
      <li>Tarif <b>${rp(t.price)}</b> ${t.unit}</li><li>Kapasitas ${t.capacity} orang</li>
      <li>Tipe: ${t.type}</li><li>Fasilitas: ${t.features.join(", ")}</li></ul>` + H.follow("vehFollow") + act;
  }
  const blogDetail = b => P("blogLead") + `<h4>${b.title}</h4><p>${b.excerpt}</p><p><small>${b.category} · ${fmtDate(b.date)}</small></p>` + H.link(`blog.html?post=${b.id}`, "Baca artikel");

  const multi = (items, fn, key, vars) => P(key, vars) + fn(items);

  /* ---------- otak utama ---------- */
  function reply(q) {
    const raw = q.toLowerCase(), n = norm(q), qw = n.split(" ");
    if (!n) return BOT.fallback();
    const hasP = has(n, W.paket), hasV = has(n, W.transport), hasPr = has(n, W.harga), hasB = has(n, W.blog);
    const vehOnly = hasV && !hasP;
    const minPaket = rp(Math.min(...PACKAGES.map(p => p.price))), minVeh = rp(Math.min(...TRANSPORTS.map(t => t.price)));

    // 1) entitas spesifik
    let hit;
    if (hasB && (hit = best(BLOGS, qw, bTok, 1)).length)
      return hit.length === 1 ? blogDetail(hit[0]) : multi(hit, H.blogList, "multiBlog");
    if (!vehOnly && (hit = best(PACKAGES, qw, pTok, 1)).length)
      return hit.length === 1 ? paketDetail(hit[0], n) : multi(hit, H.paketList, "multiPaket");
    if ((!hasP || hasV) && (hit = best(TRANSPORTS, qw, tTok, 1)).length)
      return hit.length === 1 ? transportDetail(hit[0], n) : multi(hit, H.transportList, "multiVeh");
    if (!hasP && (hit = best(BLOGS, qw, bTok, 2)).length) return blogDetail(hit[0]);

    // 2) filter: kapasitas, budget, durasi, termurah/termahal, kategori, tipe
    const cap = n.match(/(\d+)\s*(orang|org|pax|peserta|penumpang)/);
    if (cap) {
      const need = +cap[1], ok = TRANSPORTS.filter(t => t.capacity >= need).sort((a, b) => a.price - b.price);
      if (ok.length) return multi(ok, H.transportList, "cap", { n: need }) + P("capBest", { name: ok[0].name, price: rp(ok[0].price), unit: ok[0].unit });
      const big = TRANSPORTS.slice().sort((a, b) => b.capacity - a.capacity)[0];
      return P("capOver", { n: need, name: big.name, cap: big.capacity, price: rp(big.price), unit: big.unit }) + H.transportItem(big) + H.wa(`Halo ${SITE.name}, kami rombongan ${need} orang, mohon penawaran armada.`, "Minta penawaran");
    }
    const budget = has(n, ["bawah", "kurang dari", "maksimal", "maks", "budget", "max", "dana", "murah dari"]) ? parseMoney(raw) : null;
    if (budget) {
      if (vehOnly) { const a = TRANSPORTS.filter(t => t.price <= budget); return a.length ? multi(a, H.transportList, "budgetVeh", { b: rp(budget) }) : P("budgetVehNone", { b: rp(budget), min: minVeh }); }
      const a = PACKAGES.filter(p => p.price <= budget).sort((x, y) => x.price - y.price);
      return a.length ? multi(a, H.paketList, "budgetPaket", { b: rp(budget) }) : P("budgetPaketNone", { b: rp(budget), min: minPaket });
    }
    const dur = n.match(/(\d+)\s*hari/);
    if (dur && !vehOnly) {
      const a = PACKAGES.filter(p => p.duration.startsWith(dur[1] + " Hari"));
      return a.length ? multi(a, H.paketList, "dur", { d: dur[1] }) : P("durNone", { d: dur[1], list: [...new Set(PACKAGES.map(p => p.duration))].join(", ") });
    }
    const cheap = has(n, ["murah", "termurah", "hemat", "ekonomis"]), pricey = has(n, ["mahal", "termahal", "mewah", "premium"]);
    if (cheap || pricey) {
      const pool = vehOnly ? TRANSPORTS : PACKAGES;
      const s = pool.slice().sort((a, b) => cheap ? a.price - b.price : b.price - a.price)[0];
      return P(vehOnly ? (cheap ? "cheapVeh" : "priceyVeh") : (cheap ? "cheapPaket" : "priceyPaket")) + (vehOnly ? H.transportItem(s) : H.paketItem(s));
    }
    const cat = [...new Set(PACKAGES.map(p => p.category))].find(c => qw.includes(c.toLowerCase()));
    if (cat && !vehOnly) return multi(PACKAGES.filter(p => p.category === cat), H.paketList, "cat", { c: cat });
    const type = [...new Set(TRANSPORTS.map(t => t.type))].find(t => qw.includes(t.toLowerCase()));
    if (type && hasV) return multi(TRANSPORTS.filter(t => t.type === type), H.transportList, "type", { t: type });

    // 3) intent tetap (rekomendasi, pesan, kontak, sapaan, dll)
    const crowded = hasP || hasV || hasPr || hasB;
    let top = null, topScore = 0;
    BOT.intents.forEach(it => {
      if (it.short && (qw.length > 4 || crowded)) return;
      const s = it.keywords.filter(k => has(n, [k])).length;
      if (s > topScore) { top = it; topScore = s; }
    });
    if (top) return top.reply(n);

    // 4) daftar lengkap
    if (hasB && !hasP && !hasV) return multi(BLOGS, H.blogList, "blogAll");
    if (hasP && !hasV) return multi(PACKAGES, H.paketList, "paketAll") + H.follow("listFollow");
    if (hasV && !hasP) return multi(TRANSPORTS, H.transportList, "transportAll") + H.follow("vehListFollow");
    if ((hasP && hasV) || hasPr)
      return P("bothPaket") + H.paketList(PACKAGES) + P("bothVeh") + H.transportList(TRANSPORTS);

    return BOT.fallback();
  }

  /* ---------- tampilan ---------- */
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(hist.slice(-30))); } catch (e) {} };
  function add(who, html, store = true) {
    const d = document.createElement("div");
    d.className = "msg " + who;
    d.innerHTML = (who === "bot" ? '<span class="mini"><i class="fa-solid fa-robot"></i></span>' : "") + `<div class="bub">${html}</div>`;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    if (store) { hist.push({ who, html }); save(); }
    return d;
  }
  function ask(text) {
    text = text.trim(); if (!text) return;
    add("user", esc(text));
    const t = add("bot", '<span class="typing"><i></i><i></i><i></i></span>', false);
    let html; try { html = reply(text); } catch (e) { console.error(e); html = BOT.fallback(); }
    const delay = Math.min(1100, 420 + html.length / 7 + Math.random() * 250);   // jeda mengetik bervariasi
    setTimeout(() => { t.remove(); add("bot", html); }, delay);
  }
  function start() {
    hist = []; log.innerHTML = ""; try { sessionStorage.removeItem(KEY); } catch (e) {}
    add("bot", BOT.greeting());
  }

  quick.innerHTML = BOT.quick.map(q => `<button type="button">${q}</button>`).join("");
  quick.onclick = e => { if (e.target.tagName === "BUTTON") ask(e.target.textContent); };
  form.onsubmit = e => { e.preventDefault(); const v = input.value; input.value = ""; ask(v); };
  $("#reset").onclick = start;

  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) {}
  if (saved && saved.length) { hist = saved; saved.forEach(m => add(m.who, m.html, false)); } else start();
})();

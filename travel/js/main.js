/* Logika render bersama — data dari packages.js, transport.js, data-blog.js */
const rp = n => "Rp " + Number(n).toLocaleString("id-ID");
const waLink = text => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
const fmtDate = d => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
const img = (src, alt) => `<img src="${src}" alt="${alt}" loading="lazy" onerror="this.remove()">`;
const $ = s => document.querySelector(s);
const qid = () => new URLSearchParams(location.search).get("id");
const slug = s => encodeURIComponent(s.toLowerCase().replace(/\s+/g, "-"));
const notFound = (back, label) => `<section><div class="wrap"><p class="empty">Data tidak ditemukan. <a class="link" href="${back}">${label}</a></p></div></section>`;

function packageCard(p) {
  return `
  <article class="card">
    <a href="package-detail.html?id=${p.id}" class="card-img">${img(p.image, p.name)}<span class="tag">${p.category}</span></a>
    <div class="card-body">
      <div class="meta"><span><i class="fa-solid fa-location-dot"></i>${p.location}</span><span><i class="fa-regular fa-clock"></i>${p.duration}</span><span class="rate"><i class="fa-solid fa-star"></i>${p.rating}</span></div>
      <h3><a href="package-detail.html?id=${p.id}">${p.name}</a></h3>
      <p>${p.desc}</p>
      <div class="card-foot">
        <div class="price"><small>mulai dari</small><b>${rp(p.price)}</b></div>
        <a class="btn btn-ghost btn-sm" href="package-detail.html?id=${p.id}">Lihat detail <i class="fa-solid fa-arrow-right-long"></i></a>
      </div>
    </div>
  </article>`;
}

function transportCard(t) {
  return `
  <article class="card t-card">
    <a href="transport-detail.html?id=${t.id}" class="card-img">${img(t.image, t.name)}<span class="tag">${t.type}</span></a>
    <div class="card-body">
      <h3><a href="transport-detail.html?id=${t.id}">${t.name}</a></h3>
      <div class="meta"><span><i class="fa-solid fa-users"></i>Kapasitas ${t.capacity} orang</span></div>
      <div class="chips">${t.features.map(f => `<span><i class="fa-solid fa-check"></i>${f}</span>`).join("")}</div>
      <div class="card-foot">
        <div class="price"><small>${t.unit}</small><b>${rp(t.price)}</b></div>
        <a class="btn btn-ghost btn-sm" href="transport-detail.html?id=${t.id}">Lihat detail <i class="fa-solid fa-arrow-right-long"></i></a>
      </div>
    </div>
  </article>`;
}

function blogCard(b) {
  return `
  <article class="card">
    <a href="blog.html?post=${b.id}" class="card-img">${img(b.image, b.title)}<span class="tag">${b.category}</span></a>
    <div class="card-body">
      <div class="meta"><span><i class="fa-regular fa-calendar"></i>${fmtDate(b.date)}</span></div>
      <h3><a href="blog.html?post=${b.id}">${b.title}</a></h3>
      <p>${b.excerpt}</p>
      <div class="card-foot"><a class="link" href="blog.html?post=${b.id}">Baca artikel<i class="fa-solid fa-arrow-right-long"></i></a></div>
    </div>
  </article>`;
}

const incBox = (cls, icon, title, arr, mark) =>
  `<div class="inc ${cls}"><h3>${title}</h3><ul>${arr.map(x => `<li><i class="fa-solid ${mark}"></i><span>${x}</span></li>`).join("")}</ul></div>`;

function renderPackageDetail() {
  const p = PACKAGES.find(x => x.id === qid());
  const root = $("#detail");
  if (!p) { root.innerHTML = notFound("packages.html", "Kembali ke paket wisata"); return; }
  document.title = p.name + " — " + SITE.name;
  const others = PACKAGES.filter(x => x.id !== p.id).slice(0, 3);
  const dests = (p.destinations || []).map(d => `
    <div class="dest"><div class="im">${img(`https://picsum.photos/seed/${slug(d[0])}/640/400`, d[0])}</div>
    <div class="tx"><b>${d[0]}</b><span>${d[1] || ""}</span></div></div>`).join("");
  const plan = (p.itinerary || []).map(d => `
    <div class="day"><div class="day-n"><small>${d.day}</small></div>
    <div class="day-b"><h3>${d.title}</h3><ul>${d.items.map(i => `<li>${i}</li>`).join("")}</ul></div></div>`).join("");
  root.innerHTML = `
  <div class="d-hero"><div class="wrap">
    <a class="back" href="packages.html"><i class="fa-solid fa-arrow-left-long"></i>Kembali ke paket wisata</a>
    <h1>${p.name}</h1>
    <div class="facts"><span><i class="fa-solid fa-location-dot"></i>${p.location}</span><span><i class="fa-regular fa-clock"></i>${p.duration}</span><span><i class="fa-solid fa-leaf"></i>${p.category}</span><span><i class="fa-solid fa-star" style="color:#c98d14"></i>${p.rating}</span></div>
    <div class="d-cover">${img(p.image, p.name)}</div>
  </div></div>
  <div class="wrap d-grid">
    <div class="d-main">
      <h2><i class="fa-solid fa-circle-info"></i>Tentang paket</h2><p>${p.desc}</p>
      ${dests ? `<h2><i class="fa-solid fa-mountain-sun"></i>Destinasi utama</h2><div class="dest-grid">${dests}</div>` : ""}
      ${plan ? `<h2><i class="fa-solid fa-route"></i>Itinerary</h2><div class="plan">${plan}</div>` : ""}
      <h2><i class="fa-solid fa-clipboard-list"></i>Rincian biaya</h2>
      <div class="inc-grid">
        ${incBox("yes", "", "Sudah termasuk", p.include || [], "fa-circle-check")}
        ${incBox("no", "", "Tidak termasuk", p.exclude || [], "fa-circle-xmark")}
      </div>
    </div>
    <aside class="book">
      <small>mulai dari, per orang</small><span class="big">${rp(p.price)}</span>
      <a class="btn" target="_blank" rel="noopener" href="${waLink(`Halo ${SITE.name}, saya tertarik dengan paket ${p.name} (${p.duration}).`)}"><i class="fa-brands fa-whatsapp"></i>Pesan via WhatsApp</a>
      <a class="btn btn-ghost" href="packages.html"><i class="fa-solid fa-list"></i>Lihat paket lain</a>
      <dl><div><dt>Durasi</dt><dd>${p.duration}</dd></div><div><dt>Lokasi</dt><dd>${p.location}</dd></div><div><dt>Kategori</dt><dd>${p.category}</dd></div></dl>
    </aside>
  </div>
  <section class="soft"><div class="wrap">
    <div class="sec-head"><h2>Paket lainnya</h2></div>
    <div class="grid grid-3">${others.map(packageCard).join("")}</div>
  </div></section>`;
}

function renderTransportDetail() {
  const t = TRANSPORTS.find(x => x.id === qid());
  const root = $("#detail");
  if (!t) { root.innerHTML = notFound("transport.html", "Kembali ke transport"); return; }
  document.title = t.name + " — " + SITE.name;
  const others = TRANSPORTS.filter(x => x.id !== t.id).slice(0, 3);
  root.innerHTML = `
  <div class="d-hero"><div class="wrap">
    <a class="back" href="transport.html"><i class="fa-solid fa-arrow-left-long"></i>Kembali ke transport</a>
    <h1>${t.name}</h1>
    <div class="facts"><span><i class="fa-solid fa-van-shuttle"></i>${t.type}</span><span><i class="fa-solid fa-users"></i>Kapasitas ${t.capacity} orang</span><span><i class="fa-solid fa-user-tie"></i>Termasuk sopir</span></div>
    <div class="d-cover">${img(t.image, t.name)}</div>
  </div></div>
  <div class="wrap d-grid">
    <div class="d-main">
      <h2><i class="fa-solid fa-circle-info"></i>Tentang armada</h2>
      <p>${t.desc || `${t.name} untuk ${t.capacity} penumpang, sudah termasuk sopir berpengalaman.`}</p>
      <h2><i class="fa-solid fa-star"></i>Fasilitas</h2>
      <div class="chips">${t.features.map(f => `<span><i class="fa-solid fa-check"></i>${f}</span>`).join("")}</div>
      <h2><i class="fa-solid fa-clipboard-list"></i>Rincian sewa</h2>
      <div class="inc-grid">
        ${incBox("yes", "", "Sudah termasuk", t.include || TRANSPORT_INCLUDE, "fa-circle-check")}
        ${incBox("no", "", "Tidak termasuk", t.exclude || TRANSPORT_EXCLUDE, "fa-circle-xmark")}
      </div>
    </div>
    <aside class="book">
      <small>${t.unit}</small><span class="big">${rp(t.price)}</span>
      <a class="btn" target="_blank" rel="noopener" href="${waLink(`Halo ${SITE.name}, saya ingin menyewa ${t.name}.`)}"><i class="fa-brands fa-whatsapp"></i>Sewa via WhatsApp</a>
      <a class="btn btn-ghost" href="transport.html"><i class="fa-solid fa-list"></i>Lihat armada lain</a>
      <dl><div><dt>Tipe</dt><dd>${t.type}</dd></div><div><dt>Kapasitas</dt><dd>${t.capacity} orang</dd></div></dl>
    </aside>
  </div>
  <section class="soft"><div class="wrap">
    <div class="sec-head"><h2>Armada lainnya</h2></div>
    <div class="grid grid-3">${others.map(transportCard).join("")}</div>
  </div></section>`;
}


/* ===== Card swiper: 3 kartu (PC), 2 (tablet), 1 (HP). Semua item tetap tampil, geser untuk melihat. ===== */
function mountSwiper(el, cards) {
  el.className = "cs";
  if (!cards.length) { el.innerHTML = '<p class="empty">Tidak ada hasil. Coba kata kunci atau kategori lain.</p>'; return; }
  el.innerHTML = `<div class="cs-track">${cards.map((c, i) => `<div class="cs-item" style="--i:${i}">${c}</div>`).join("")}</div>
    <div class="cs-ctrl"><button type="button" class="cs-btn prev" aria-label="Sebelumnya"><i class="fa-solid fa-arrow-left-long"></i></button><div class="cs-dots"></div><button type="button" class="cs-btn next" aria-label="Berikutnya"><i class="fa-solid fa-arrow-right-long"></i></button></div>`;
  const track = el.querySelector(".cs-track"), items = [...track.children], dotsEl = el.querySelector(".cs-dots");
  const prev = el.querySelector(".prev"), next = el.querySelector(".next"), ctrl = el.querySelector(".cs-ctrl");
  const pv = () => parseInt(getComputedStyle(track).getPropertyValue("--pv")) || 1;
  const stepW = () => items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : items[0].offsetWidth;
  const pages = () => Math.ceil(items.length / pv());
  const maxScroll = () => track.scrollWidth - track.clientWidth;

  function build() {
    const n = pages();
    ctrl.style.display = n > 1 ? "" : "none";
    dotsEl.innerHTML = Array.from({ length: n }, (_, i) => `<button type="button" aria-label="Halaman ${i + 1}"></button>`).join("");
    [...dotsEl.children].forEach((d, i) => d.onclick = () => track.scrollTo({ left: i * stepW() * pv(), behavior: "smooth" }));
    update();
  }
  function update() {
    const n = pages(), sl = track.scrollLeft;
    const idx = sl >= maxScroll() - 3 ? n - 1 : Math.min(n - 1, Math.round(sl / (stepW() * pv())));
    [...dotsEl.children].forEach((d, i) => d.classList.toggle("on", i === idx));
    prev.disabled = sl <= 2; next.disabled = sl >= maxScroll() - 2;
  }
  prev.onclick = () => track.scrollBy({ left: -stepW() * pv(), behavior: "smooth" });
  next.onclick = () => track.scrollBy({ left: stepW() * pv(), behavior: "smooth" });
  let raf; track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
  if (window.ResizeObserver) new ResizeObserver(build).observe(track); else window.addEventListener("resize", build);

  // geser dengan mouse (di HP sudah otomatis dengan jari)
  let down = false, sx = 0, sl0 = 0, moved = 0;
  track.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; sx = e.clientX; sl0 = track.scrollLeft; moved = 0; });
  window.addEventListener("pointermove", e => {
    if (!down) return;
    moved = Math.abs(e.clientX - sx);
    if (moved > 6) { track.style.scrollSnapType = "none"; track.classList.add("drag"); track.scrollLeft = sl0 - (e.clientX - sx); }
  });
  window.addEventListener("pointerup", () => {
    if (!down) return; down = false;
    if (track.classList.contains("drag")) {
      track.classList.remove("drag");
      const to = Math.round(track.scrollLeft / stepW()) * stepW();
      track.style.scrollSnapType = ""; track.scrollTo({ left: to, behavior: "smooth" });
    }
  });
  track.addEventListener("click", e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
  build();
}

/* Filter generik: kategori + pencarian */
function setupList({ items, key, fields, render, gridId, filtersId, searchId }) {
  const cats = ["Semua", ...new Set(items.map(i => i[key]))];
  let cat = "Semua", q = "";
  const filters = $(filtersId), grid = $(gridId), search = $(searchId);
  const draw = () => {
    const res = items.filter(i =>
      (cat === "Semua" || i[key] === cat) &&
      fields.some(f => String(i[f]).toLowerCase().includes(q)));
    mountSwiper(grid, res.map(render));
  };
  filters.innerHTML = cats.map(c => `<button class="${c === cat ? "on" : ""}">${c}</button>`).join("");
  filters.onclick = e => {
    if (e.target.tagName !== "BUTTON") return;
    cat = e.target.textContent;
    [...filters.children].forEach(b => b.classList.toggle("on", b === e.target));
    draw();
  };
  search.oninput = () => { q = search.value.trim().toLowerCase(); draw(); };
  draw();
}

(function () {
  const page = document.body.dataset.page;
  if (page === "home") {
    mountSwiper($("#home-packages"), PACKAGES.map(packageCard));
    mountSwiper($("#home-transport"), TRANSPORTS.map(transportCard));
    mountSwiper($("#home-blog"), BLOGS.map(blogCard));
  }
  if (page === "packages") setupList({ items: PACKAGES, key: "category", fields: ["name", "location", "desc"], render: packageCard, gridId: "#grid", filtersId: "#filters", searchId: "#search" });
  if (page === "transport") setupList({ items: TRANSPORTS, key: "type", fields: ["name", "type"], render: transportCard, gridId: "#grid", filtersId: "#filters", searchId: "#search" });
  if (page === "package-detail") renderPackageDetail();
  if (page === "transport-detail") renderTransportDetail();
  if (page === "blog") {
    const b = BLOGS.find(x => x.id === new URLSearchParams(location.search).get("post"));
    if (b) {
      document.title = b.title + " — " + SITE.name;
      $("#blog-list").hidden = true;
      $("#blog-article").innerHTML = `
      <article class="article">
        <a class="back" href="blog.html"><i class="fa-solid fa-arrow-left-long"></i>Kembali ke blog</a>
        <h1>${b.title}</h1>
        <div class="meta"><span><i class="fa-solid fa-tag"></i>${b.category}</span><span><i class="fa-regular fa-calendar"></i>${fmtDate(b.date)}</span></div>
        <div class="cover">${img(b.image, b.title)}</div>
        ${b.content.map(p => `<p>${p}</p>`).join("")}
      </article>`;
    } else {
      $("#blog-article").hidden = true;
      setupList({ items: BLOGS, key: "category", fields: ["title", "excerpt", "category"], render: blogCard, gridId: "#grid", filtersId: "#filters", searchId: "#search" });
    }
  }
})();

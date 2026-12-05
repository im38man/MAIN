/* ===== Custom Trip: pilih kendaraan -> tujuan -> tempat wisata -> kirim WhatsApp =====
   Data diambil otomatis dari TRANSPORTS (kendaraan) dan PACKAGES
   (kota = p.city, tempat wisata = p.destinations). Edit di file data masing-masing. */
(function () {
  const $ = s => document.querySelector(s);
  const state = { veh: null, city: null, places: [] };
  let step = 0, sw = null;

  const slugName = s => encodeURIComponent(s.toLowerCase().replace(/\s+/g, "-"));
  const placeImg = n => `https://picsum.photos/seed/${slugName(n)}/640/440`;

  /* ---------- Swiper kartu (scroll-snap + animasi coverflow) ---------- */
  function Swiper(root, items, { multi = false, selected = () => false, onToggle }) {
    root.innerHTML = `
      <button class="sw-btn prev" type="button" aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left"></i></button>
      <div class="sw-track" tabindex="0" aria-label="Geser untuk memilih">
        ${items.map((it, i) => `
        <article class="sw-card" data-i="${i}">
          <div class="im"><img src="${it.image}" alt="${it.title}" loading="lazy" onerror="this.remove()"><span class="chk"><i class="fa-solid fa-check"></i></span>${it.badge ? `<span class="tag">${it.badge}</span>` : ""}</div>
          <div class="tx"><b>${it.title}</b><span>${it.sub || ""}</span>${it.meta ? `<em>${it.meta}</em>` : ""}</div>
        </article>`).join("")}
      </div>
      <button class="sw-btn next" type="button" aria-label="Berikutnya"><i class="fa-solid fa-chevron-right"></i></button>
      <div class="sw-dots">${items.map(() => "<i></i>").join("")}</div>`;
    const track = root.querySelector(".sw-track"), cards = [...root.querySelectorAll(".sw-card")], dots = [...root.querySelectorAll(".sw-dots i")];
    const step_ = () => cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].offsetWidth;

    function paint() {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let near = 0, nd = 1e9;
      cards.forEach((c, i) => {
        const d = (c.offsetLeft + c.offsetWidth / 2 - mid) / step_();
        const a = Math.min(Math.abs(d), 1.4);
        c.style.transform = `perspective(900px) rotateY(${Math.max(-1, Math.min(1, d)) * -16}deg) scale(${1 - a * 0.13})`;
        c.style.opacity = 1 - a * 0.42;
        c.style.zIndex = 10 - Math.round(a * 4);
        if (Math.abs(d) < nd) { nd = Math.abs(d); near = i; }
      });
      dots.forEach((d, i) => d.classList.toggle("on", i === near));
      root.dataset.near = near;
    }
    const mark = () => cards.forEach((c, i) => c.classList.toggle("sel", !!selected(items[i])));
    let raf; track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); }, { passive: true });
    const go = i => cards[Math.max(0, Math.min(cards.length - 1, i))].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    root.querySelector(".prev").onclick = () => go(+root.dataset.near - 1);
    root.querySelector(".next").onclick = () => go(+root.dataset.near + 1);
    track.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(+root.dataset.near + 1); if (e.key === "ArrowLeft") go(+root.dataset.near - 1); });

    // drag dengan mouse
    let down = false, sx = 0, sl = 0, moved = 0;
    track.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; sx = e.clientX; sl = track.scrollLeft; moved = 0; track.style.scrollSnapType = "none"; track.classList.add("drag"); });
    window.addEventListener("pointermove", e => { if (!down) return; moved = Math.abs(e.clientX - sx); track.scrollLeft = sl - (e.clientX - sx); });
    window.addEventListener("pointerup", () => { if (!down) return; down = false; track.style.scrollSnapType = ""; track.classList.remove("drag"); });

    cards.forEach((c, i) => c.addEventListener("click", () => {
      if (moved > 6) { moved = 0; return; }
      onToggle(items[i]); mark(); go(i);
    }));
    mark(); paint();
    requestAnimationFrame(paint);
    return { paint, mark, go };
  }

  /* ---------- Data kartu ---------- */
  const vehCards = () => TRANSPORTS.map(t => ({ id: t.id, title: t.name, sub: `${t.type} · ${t.capacity} orang`, meta: `${rp(t.price)} ${t.unit}`, image: t.image, badge: t.type, ref: t }));
  const cityCards = () => PACKAGES.map(p => ({ id: p.id, title: p.city || p.location, sub: `${(p.destinations || []).length} tempat wisata`, meta: p.location, image: p.image, badge: p.category, ref: p }));
  const placeCards = () => (state.city.destinations || []).map(d => ({ id: d[0], title: d[0], sub: d[1], image: placeImg(d[0]) }));

  /* ---------- Langkah ---------- */
  const STEPS = [
    { icon: "fa-van-shuttle", label: "Kendaraan", title: "Pilih kendaraan Anda", sub: "Geser kartu, ketuk untuk memilih. Tarif sudah termasuk sopir." },
    { icon: "fa-location-dot", label: "Tujuan", title: "Mau ke mana?", sub: "Pilih kota tujuan perjalanan Anda." },
    { icon: "fa-mountain-sun", label: "Tempat", title: "Pilih tempat wisata", sub: "Boleh lebih dari satu. Ketuk kartu untuk memilih atau membatalkan." },
    { icon: "fa-paper-plane", label: "Kirim", title: "Lengkapi dan kirim ke WhatsApp", sub: "Tim kami akan membalas dengan penawaran." }
  ];

  function canNext() {
    return (step === 0 && state.veh) || (step === 1 && state.city) || (step === 2 && state.places.length) || step === 3;
  }

  function render(scroll) {
    const S = STEPS[step];
    $("#stepper").innerHTML = STEPS.map((s, i) => `<div class="stp ${i === step ? "on" : ""} ${i < step ? "done" : ""}"><span class="c"><i class="fa-solid ${i < step ? "fa-check" : s.icon}"></i></span><b>${s.label}</b></div>`).join("");
    $("#panel-title").textContent = S.title;
    $("#panel-sub").textContent = S.sub;
    const body = $("#panel-body");
    body.classList.remove("in"); void body.offsetWidth; body.classList.add("in");

    if (step < 3) {
      body.innerHTML = `<div class="sw" id="sw"></div><p class="sel-note" id="sel-note"></p>`;
      const cfg = [
        { items: vehCards, selected: it => state.veh && state.veh.id === it.id, onToggle: it => { state.veh = it.ref; } },
        { items: cityCards, selected: it => state.city && state.city.id === it.id, onToggle: it => { if (!state.city || state.city.id !== it.id) { state.city = it.ref; state.places = []; } } },
        { items: placeCards, multi: true, selected: it => state.places.includes(it.id), onToggle: it => { const k = state.places.indexOf(it.id); k >= 0 ? state.places.splice(k, 1) : state.places.push(it.id); } }
      ][step];
      const wrap = cfg.onToggle;
      cfg.onToggle = it => { wrap(it); note(); nav(); };
      sw = Swiper($("#sw"), cfg.items(), cfg);
      note();
    } else {
      body.innerHTML = summary();
      bindForm();
    }
    nav();
    if (scroll) $("#builder").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function note() {
    const el = $("#sel-note"); if (!el) return;
    el.innerHTML = step === 0 ? (state.veh ? `<i class="fa-solid fa-circle-check"></i> Dipilih: <b>${state.veh.name}</b>` : "Belum ada kendaraan dipilih")
      : step === 1 ? (state.city ? `<i class="fa-solid fa-circle-check"></i> Tujuan: <b>${state.city.city || state.city.location}</b>` : "Belum ada tujuan dipilih")
      : (state.places.length ? `<i class="fa-solid fa-circle-check"></i> <b>${state.places.length}</b> tempat dipilih: ${state.places.join(", ")}` : "Belum ada tempat dipilih");
  }
  function nav() {
    $("#btn-back").style.visibility = step ? "visible" : "hidden";
    const nx = $("#btn-next");
    nx.style.display = step === 3 ? "none" : "";
    nx.disabled = !canNext();
  }

  /* ---------- Ringkasan + form ---------- */
  function summary() {
    const d = state.city.destinations || [];
    const dur = parseInt(state.city.duration) || 2;
    return `
    <div class="sum">
      <div class="sum-card">
        <div class="sum-row"><span><i class="fa-solid fa-van-shuttle"></i>Kendaraan</span><b>${state.veh.name}<small>${state.veh.type} · ${state.veh.capacity} orang · ${rp(state.veh.price)} ${state.veh.unit}</small></b></div>
        <div class="sum-row"><span><i class="fa-solid fa-location-dot"></i>Tujuan</span><b>${state.city.city || state.city.location}</b></div>
        <div class="sum-row"><span><i class="fa-solid fa-mountain-sun"></i>Tempat</span><b>${state.places.map(p => `<span class="pill">${p}</span>`).join("")}</b></div>
        <div class="sum-est"><small>Estimasi sewa kendaraan</small><b id="est">-</b><small>belum termasuk tiket masuk, penginapan, dan makan</small></div>
      </div>
      <div class="sum-form">
        <label>Nama<input id="f-name" type="text" placeholder="Nama Anda" autocomplete="name"></label>
        <div class="two">
          <label>Tanggal berangkat<input id="f-date" type="date"></label>
          <label>Lama (hari)<input id="f-days" type="number" min="1" max="30" value="${dur}"></label>
        </div>
        <label>Jumlah peserta<input id="f-pax" type="number" min="1" max="200" value="2"></label>
        <p class="warn" id="f-warn" hidden></p>
        <label>Catatan (opsional)<textarea id="f-note" rows="3" placeholder="Titik jemput, request khusus, dll"></textarea></label>
        <button class="btn btn-primary send-wa" id="f-send" type="button"><i class="fa-brands fa-whatsapp"></i>Kirim ke WhatsApp</button>
      </div>
    </div>`;
  }

  function bindForm() {
    const q = id => $(id);
    q("#f-date").min = new Date().toISOString().slice(0, 10);
    const upd = () => {
      const days = Math.max(1, +q("#f-days").value || 1), pax = Math.max(1, +q("#f-pax").value || 1);
      q("#est").textContent = rp(state.veh.price * days);
      const w = q("#f-warn");
      if (pax > state.veh.capacity) { w.hidden = false; w.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Peserta melebihi kapasitas (${state.veh.capacity} orang). Pilih armada lebih besar atau tambah unit.`; }
      else w.hidden = true;
    };
    ["#f-days", "#f-pax"].forEach(i => q(i).addEventListener("input", upd));
    upd();
    q("#f-send").onclick = () => {
      const name = q("#f-name").value.trim();
      if (!name) { q("#f-name").focus(); q("#f-name").classList.add("bad"); return; }
      const days = Math.max(1, +q("#f-days").value || 1), pax = Math.max(1, +q("#f-pax").value || 1);
      const date = q("#f-date").value ? new Date(q("#f-date").value).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "belum ditentukan";
      const note = q("#f-note").value.trim();
      const msg = [
        `Halo ${SITE.name}, saya ingin custom trip:`,
        ``,
        `Nama: ${name}`,
        `Kendaraan: ${state.veh.name} (${state.veh.capacity} orang) - ${rp(state.veh.price)} ${state.veh.unit}`,
        `Tujuan: ${state.city.city || state.city.location}`,
        `Tempat wisata: ${state.places.join(", ")}`,
        `Tanggal berangkat: ${date}`,
        `Lama: ${days} hari`,
        `Peserta: ${pax} orang`,
        `Estimasi sewa kendaraan: ${rp(state.veh.price * days)}`,
        note ? `Catatan: ${note}` : null,
        ``, `Mohon info penawarannya, terima kasih.`
      ].filter(x => x !== null).join("\n");
      window.open(waLink(msg), "_blank", "noopener");
    };
    q("#f-name").addEventListener("input", e => e.target.classList.remove("bad"));
  }

  $("#btn-next").onclick = () => { if (canNext() && step < 3) { step++; render(true); } };
  $("#btn-back").onclick = () => { if (step > 0) { step--; render(true); } };
  $("#btn-reset") && ($("#btn-reset").onclick = () => { state.veh = state.city = null; state.places = []; step = 0; render(true); });
  render();
})();

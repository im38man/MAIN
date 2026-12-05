/* Ikuti Kami — tampilan akun sosial media berganti otomatis (jeda diatur di SITE.socialInterval, config.js).
   Isi akun (handle, link, angka) diatur di SITE.social pada include/navbar.js */
(function () {
  const INTERVAL = SITE.socialInterval || 5000;
  const S = SITE.social, ph = (s, w, h) => `https://picsum.photos/seed/${s}/${w}/${h}`;
  const av = ph("mantravel-logo", 160, 160);

  const slides = [
    { id: "instagram", name: "Instagram", icon: "fa-brands fa-instagram", color: "#e1306c",
      bg: "linear-gradient(45deg,#f9a03f,#e1306c,#833ab4)", handle: "@" + S.instagram.handle, url: S.instagram.url, cta: "Ikuti di Instagram",
      html: `
      <div class="ig">
        <div class="ig-head"><span>${S.instagram.handle} <i class="fa-solid fa-chevron-down" style="font-size:11px"></i></span><span><i class="fa-regular fa-square-plus"></i></span></div>
        <div class="ig-prof">
          <div class="ig-ring"><img src="${av}" alt=""></div>
          <div class="ig-stats"><div><b>${S.instagram.posts}</b><span>Postingan</span></div><div><b>${S.instagram.followers}</b><span>Pengikut</span></div><div><b>${S.instagram.following}</b><span>Mengikuti</span></div></div>
        </div>
        <div class="ig-bio"><b>${SITE.name} Tour &amp; Travel</b><br><span>Agen perjalanan</span><br>Open trip, private trip, dan sewa transport.<br>Pesan lewat WhatsApp di bawah</div>
        <div class="ig-btns"><a class="f" href="${S.instagram.url}" target="_blank" rel="noopener">Ikuti</a><a href="https://wa.me/${SITE.wa}" target="_blank" rel="noopener">Pesan</a></div>
        <div class="ig-tabs"><i class="fa-solid fa-table-cells"></i><i class="fa-regular fa-circle-play"></i><i class="fa-regular fa-user"></i></div>
        <div class="ig-grid">${[1,2,3,4,5,6,7,8,9].map(i => `<img src="${ph("ig" + i, 300, 300)}" alt="" loading="lazy">`).join("")}</div>
      </div>` },

    { id: "tiktok", name: "TikTok", icon: "fa-brands fa-tiktok", color: "#111111",
      bg: "linear-gradient(135deg,#111,#25f4ee 140%)", handle: "@" + S.tiktok.handle, url: S.tiktok.url, cta: "Ikuti di TikTok",
      html: `
      <div class="tt" style="background-image:url(${ph("tiktok-vid", 600, 1100)})">
        <div class="tt-top"><span>Mengikuti</span><b>Untuk Anda</b></div>
        <div class="tt-side">
          <div><div class="tt-av"><img src="${av}" alt=""><em><i class="fa-solid fa-plus" style="font-size:10px;margin:0"></i></em></div></div>
          <div><i class="fa-solid fa-heart"></i>${S.tiktok.likes}</div>
          <div><i class="fa-solid fa-comment-dots"></i>1.204</div>
          <div><i class="fa-solid fa-bookmark"></i>8.912</div>
          <div><i class="fa-solid fa-share"></i>Bagikan</div>
        </div>
        <div class="tt-bottom"><b>@${S.tiktok.handle}</b><p>Sunrise di Bromo, jeep sudah siap sebelum subuh #wisata #bromo #traveling</p><div class="tt-music"><i class="fa-solid fa-music"></i>suara asli - ${SITE.name}</div></div>
        <div class="tt-prog"></div>
        <div class="tt-nav"><i class="fa-solid fa-house"></i><i class="fa-solid fa-user-group"></i><span class="tt-plus"><i class="fa-solid fa-plus"></i></span><i class="fa-regular fa-comment-dots"></i><i class="fa-regular fa-user"></i></div>
      </div>` },

    { id: "facebook", name: "Facebook", icon: "fa-brands fa-facebook-f", color: "#1877f2",
      handle: S.facebook.name, url: S.facebook.url, cta: "Ikuti di Facebook",
      html: `
      <div class="fb">
        <div class="fb-top"><b>facebook</b><span><i class="fa-solid fa-magnifying-glass"></i><i class="fa-brands fa-facebook-messenger"></i></span></div>
        <div class="fb-card">
          <div class="fb-cover"><img src="${ph("fb-cover", 700, 300)}" alt=""></div>
          <div class="fb-head"><div class="fb-av"><img src="${av}" alt=""></div><div><b>${S.facebook.name} <i class="fa-solid fa-circle-check"></i></b><span>${S.facebook.likes} suka · ${S.facebook.followers} pengikut</span></div></div>
          <div class="fb-btns"><a class="f" href="${S.facebook.url}" target="_blank" rel="noopener"><i class="fa-solid fa-thumbs-up"></i> Suka</a><a href="https://wa.me/${SITE.wa}" target="_blank" rel="noopener"><i class="fa-brands fa-facebook-messenger"></i> Pesan</a></div>
        </div>
        <div class="fb-post">
          <div class="fb-ph"><img src="${av}" alt=""><div><b>${S.facebook.name}</b><span>2 jam · <i class="fa-solid fa-earth-asia"></i></span></div></div>
          <p>Sisa 4 kursi untuk Labuan Bajo Sailing akhir bulan ini. Yuk pesan sekarang!</p>
          <div class="pic"><img src="${ph("fb-post", 700, 420)}" alt="" loading="lazy"></div>
          <div class="fb-react"><span><i class="a fa-solid fa-thumbs-up"></i><i class="b fa-solid fa-heart"></i>318</span><span>42 komentar</span></div>
          <div class="fb-act"><span><i class="fa-regular fa-thumbs-up"></i>Suka</span><span><i class="fa-regular fa-comment"></i>Komentar</span><span><i class="fa-solid fa-share"></i>Bagikan</span></div>
        </div>
      </div>` },

    { id: "youtube", name: "YouTube", icon: "fa-brands fa-youtube", color: "#ff0000",
      handle: "@" + S.youtube.handle, url: S.youtube.url, cta: "Subscribe di YouTube",
      html: `
      <div class="yt">
        <div class="yt-top"><b><i class="fa-brands fa-youtube"></i>YouTube</b><span><i class="fa-solid fa-tower-broadcast"></i><i class="fa-solid fa-magnifying-glass"></i></span></div>
        <div class="yt-banner"><img src="${ph("yt-banner", 700, 200)}" alt=""></div>
        <div class="yt-ch"><div class="av"><img src="${av}" alt=""></div><div><b>${SITE.name}</b><span>@${S.youtube.handle} · ${S.youtube.subs} subscriber · ${S.youtube.videos} video</span></div></div>
        <div class="yt-sub"><a href="${S.youtube.url}" target="_blank" rel="noopener">Subscribe</a><a class="g" href="${S.youtube.url}" target="_blank" rel="noopener" aria-label="Notifikasi"><i class="fa-regular fa-bell"></i></a></div>
        <div class="yt-tabs"><span class="on">Beranda</span><span>Video</span><span>Shorts</span><span>Playlist</span></div>
        <div class="yt-vid">
          <div class="th"><img src="${ph("yt-thumb", 640, 360)}" alt="" loading="lazy"><span class="play"><i class="fa-solid fa-circle-play"></i></span><span class="dur">12:48</span><span class="pb"></span></div>
          <div class="tx"><b>Liburan 3 Hari di Yogyakarta, apa saja yang dikunjungi?</b><span>${SITE.name} · 120 rb x ditonton · 2 minggu lalu</span></div>
        </div>
      </div>` }
  ];

  const section = document.createElement("section");
  section.className = "social";
  section.id = "ikuti-kami";
  section.style.setProperty("--dur", INTERVAL + "ms");
  section.innerHTML = `
  <div class="wrap social-grid">
    <div>
      <h2>Ikuti perjalanan kami</h2>
      <p class="lead">Foto trip terbaru, video panduan destinasi, dan info promo ada di sosial media kami.</p>
      <div class="soc-tabs" role="tablist">
        ${slides.map((s, i) => `
        <button class="soc-tab" role="tab" data-i="${i}" style="--c:${s.color};--bg:${s.bg || s.color}">
          <span class="ic"><i class="${s.icon}"></i></span>
          <span><b>${s.name}</b><span>${s.handle}</span></span>
          <span class="soc-bar"></span>
        </button>`).join("")}
      </div>
      <a class="soc-open" id="soc-open" target="_blank" rel="noopener" href="#"></a>
    </div>
    <div class="stage" id="soc-stage">
      <div class="phone"><div class="screen">
        ${slides.map(s => `<div class="slide" data-id="${s.id}">${s.html}</div>`).join("")}
      </div></div>
    </div>
  </div>`;

  const slot = document.getElementById("footer");
  if (slot) slot.parentNode.insertBefore(section, slot); else document.body.appendChild(section);

  const tabs = [...section.querySelectorAll(".soc-tab")];
  const panes = [...section.querySelectorAll(".slide")];
  const stage = section.querySelector("#soc-stage");
  const open = section.querySelector("#soc-open");
  let cur = 0, timer;

  function show(i) {
    cur = i;
    tabs.forEach((t, k) => { t.classList.toggle("on", k === i); t.setAttribute("aria-selected", k === i); });
    panes.forEach((p, k) => p.classList.toggle("on", k === i));
    const s = slides[i];
    stage.style.setProperty("--c", s.color);
    open.style.setProperty("--c", s.color);
    open.style.setProperty("--bg", s.bg || s.color);
    open.innerHTML = `<i class="${s.icon}"></i>${s.cta}`;
    open.href = s.url;
    // restart animasi progress bar
    const bar = tabs[i].querySelector(".soc-bar"); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
    clearTimeout(timer);
    timer = setTimeout(() => show((cur + 1) % slides.length), INTERVAL);
  }

  tabs.forEach((t, i) => t.addEventListener("click", () => show(i)));
  // jeda saat kursor di atas bagian ini, lanjut saat keluar
  section.addEventListener("mouseenter", () => { clearTimeout(timer); section.classList.add("paused"); });
  section.addEventListener("mouseleave", () => { section.classList.remove("paused"); show(cur); });
  show(0);
})();

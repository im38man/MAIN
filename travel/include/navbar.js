/* Navbar */
(function () {
  const page = document.body.dataset.nav || document.body.dataset.page || "";
  const links = [
    ["home", "index.html", "fa-house", "Beranda"],
    ["packages", "packages.html", "fa-map-location-dot", "Paket Wisata"],
    ["custom", "custom.html", "fa-wand-magic-sparkles", "Custom Trip"],
    ["transport", "transport.html", "fa-van-shuttle", "Transport"],
    ["blog", "blog.html", "fa-newspaper", "Blog"]
  ];
  const html = `
  <header class="nav" id="nav">
    <div class="wrap nav-in">
      <a href="index.html" class="brand"><span class="brand-mark"><i class="fa-solid fa-mountain-sun"></i></span><span class="brand-txt">${SITE.name}<small>${SITE.tagline}</small></span></a>
      <nav class="menu" aria-label="Menu utama">
        ${links.map(l => `<a href="${l[1]}" class="${l[0] === page ? "active" : ""}"><i class="fa-solid ${l[2]}"></i>${l[3]}</a>`).join("")}
        <a href="chatbot.html" class="btn btn-primary"><i class="fa-solid fa-robot"></i>Chatbot</a>
      </nav>
      <button class="burger" aria-label="Buka menu" onclick="document.getElementById('nav').classList.toggle('open')"><span></span></button>
    </div>
  </header>`;
  const slot = document.getElementById("navbar");
  if (slot) slot.outerHTML = html;
})();

/* Pengaturan situs + Navbar — ubah nama, kontak, dan akun sosial media di sini */
window.SITE = {
  name: "Wanderlux",
  tagline: "Perjalanan yang dirancang dengan tenang dan elegan.",
  wa: "6281234567890",           // nomor WhatsApp (format 62xxx tanpa +)
  email: "hello@wanderlux.id",
  phone: "+62 812-3456-7890",
  address: "Jl. Malioboro No. 10, Yogyakarta",
  social: {
    instagram: { handle: "wanderlux.id", url: "https://instagram.com/", posts: "248", followers: "18,4 rb", following: "312" },
    tiktok:    { handle: "wanderlux.id", url: "https://tiktok.com/",    likes: "124 rb", followers: "52 rb" },
    facebook:  { name: "Wanderlux Tour & Travel", url: "https://facebook.com/", likes: "12 rb", followers: "14 rb" },
    youtube:   { handle: "wanderlux", url: "https://youtube.com/",      subs: "9,6 rb", videos: "86" }
  }
};

(function () {
  const page = document.body.dataset.nav || document.body.dataset.page || "";
  const links = [
    ["home", "index.html", "fa-house", "Beranda"],
    ["packages", "packages.html", "fa-map-location-dot", "Paket Wisata"],
    ["transport", "transport.html", "fa-van-shuttle", "Transport"],
    ["blog", "blog.html", "fa-newspaper", "Blog"]
  ];
  const html = `
  <header class="nav" id="nav">
    <div class="wrap nav-in">
      <a href="index.html" class="brand"><span class="brand-mark"><i class="fa-solid fa-mountain-sun"></i></span>${SITE.name}</a>
      <nav class="menu" aria-label="Menu utama">
        ${links.map(l => `<a href="${l[1]}" class="${l[0] === page ? "active" : ""}"><i class="fa-solid ${l[2]}"></i>${l[3]}</a>`).join("")}
        <a href="https://wa.me/${SITE.wa}" target="_blank" rel="noopener" class="btn btn-primary"><i class="fa-brands fa-whatsapp"></i>Hubungi Kami</a>
      </nav>
      <button class="burger" aria-label="Buka menu" onclick="document.getElementById('nav').classList.toggle('open')"><span></span></button>
    </div>
  </header>`;
  const slot = document.getElementById("navbar");
  if (slot) slot.outerHTML = html;
})();

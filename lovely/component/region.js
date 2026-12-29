// Komponen Region: bendera + nama region.
// Aturan nama file: img/flag-<nama-region>.png  (huruf kecil, spasi jadi "-")
//   Indonesia      -> img/flag-indonesia.png
//   Japan          -> img/flag-japan.png
//   South Korea    -> img/flag-south-korea.png
// Kalau .png tidak ada, otomatis dicoba .webp, .svg, .jpg, .jpeg dengan nama yang sama.
// Kalau tetap tidak ada, gambar disembunyikan dan nama region tetap tampil.
(function () {
  const SCRIPT = document.currentScript;
  const BASE = SCRIPT && SCRIPT.src ? new URL('../', SCRIPT.src).href : '';
  const EXT = ['png', 'webp', 'svg', 'jpg', 'jpeg'];

  // Alias: nama di data -> nama file bendera utama (tanpa "flag-" dan ekstensi). Kunci huruf kecil.
  const alias = {
    'korea': 'south-korea'
    // 'uk': 'united-kingdom'
  };
  // Nama file lain yang juga dicoba kalau file utama tidak ada (Inggris / Indonesia).
  // Jadi flag-spain.png ATAU flag-spanyol.png sama-sama terbaca.
  const GROUPS = [
    ['spain', 'spanyol', 'spanish'],
    ['taiwan'],
    ['russia', 'russian', 'rusia'],
    ['germany', 'jerman', 'german'],
    ['vietnam'],
    ['america', 'amerika', 'usa', 'us', 'united-states', 'united-states-of-america'],
    ['italy', 'italia', 'italian'],
    ['south-korea', 'korea'],
    ['japan', 'jepang'],
    ['china', 'tiongkok'],
    ['thailand', 'thai']
  ];

  const slug = name => {
    const key = String(name).trim().toLowerCase();
    if (alias[key]) return alias[key];
    return key.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  };
  // daftar nama file yang dicoba, berurutan
  const bases = name => {
    const sl = slug(name), g = GROUPS.find(x => x.includes(sl));
    return [...new Set([sl, ...(g || [])])].map(x => BASE + 'img/flag-' + x);
  };
  const base = name => bases(name)[0];
  const url = name => base(name) + '.' + EXT[0];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Gagal dimuat -> coba kombinasi nama file x ekstensi berikutnya, habis -> sembunyikan
  // (berlaku untuk gambar buatan DOM maupun innerHTML)
  document.addEventListener('error', e => {
    const im = e.target;
    if (!im || im.tagName !== 'IMG' || !im.classList.contains('flag')) return;
    const bs = (im.dataset.bases || '').split('|').filter(Boolean);
    const i = (Number(im.dataset.i) || 0) + 1;
    if (bs.length && i < bs.length * EXT.length) {
      im.dataset.i = i;
      im.src = bs[Math.floor(i / EXT.length)] + '.' + EXT[i % EXT.length];
    } else {
      im.remove();
    }
  }, true);

  // <img> bendera (null kalau nama kosong)
  function img(name) {
    if (!name || !slug(name)) return null;
    const im = document.createElement('img');
    im.className = 'flag';
    im.dataset.bases = bases(name).join('|');
    im.dataset.i = 0;
    im.alt = '';
    im.src = url(name);
    return im;
  }
  // isi elemen (mis. chip) dengan bendera + nama
  function fill(node, name) {
    const im = img(name);
    if (im) node.append(im);
    node.append(String(name));
    return node;
  }
  // versi string HTML untuk innerHTML (sudah di-escape)
  function html(name) {
    if (!name || !slug(name)) return esc(name || '');
    return '<img class="flag" data-bases="' + esc(bases(name).join('|')) + '" data-i="0" src="' + esc(url(name)) + '" alt="">' + esc(name);
  }

  window.Region = { slug, url, img, fill, html, alias };
})();

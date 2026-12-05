/* Footer profesional */
(function () {
  const S = SITE.social;
  const html = `
  <footer class="foot">
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <a href="index.html" class="brand"><span class="brand-mark"><i class="fa-solid fa-mountain-sun"></i></span><span class="brand-txt">${SITE.name}<small>${SITE.tagline}</small></span></a>
          <p style="margin-top:14px;max-width:34ch">Kami menyiapkan paket wisata, transport, dan panduan perjalanan untuk Anda.</p>
          <div class="foot-soc">
            <a href="${S.instagram.url}" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="${S.tiktok.url}" target="_blank" rel="noopener" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
            <a href="${S.facebook.url}" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="${S.youtube.url}" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
          </div>
        </div>
        <div>
          <h4>Jelajahi</h4>
          <ul>
            <li><a href="index.html">Beranda</a></li>
            <li><a href="packages.html">Paket Wisata</a></li>
            <li><a href="transport.html">Transport</a></li>
            <li><a href="blog.html">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4>Layanan</h4>
          <ul>
            <li>Paket wisata domestik</li>
            <li>Sewa mobil dan bus</li>
            <li>Private trip</li>
            <li>Study tour dan gathering</li>
          </ul>
        </div>
        <div>
          <h4>Kontak</h4>
          <ul>
            <li><i class="fa-solid fa-location-dot"></i>${SITE.address}</li>
            <li><i class="fa-solid fa-phone"></i><a href="tel:${SITE.phone.replace(/[^+\d]/g, "")}">${SITE.phone}</a></li>
            <li><i class="fa-solid fa-envelope"></i><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li><i class="fa-regular fa-clock"></i>Senin–Sabtu, 08.00–20.00</li>
          </ul>
        </div>
      </div>
      <div class="foot-bot">
        <span>© ${new Date().getFullYear()} ${SITE.name}. Hak cipta dilindungi.</span>
        <span>Harga dapat berubah sesuai musim dan ketersediaan.</span>
      </div>
    </div>
  </footer>
  <a class="wa-float" href="https://wa.me/${SITE.wa}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i>Chat WhatsApp</a>`;
  const slot = document.getElementById("footer");
  if (slot) slot.outerHTML = html;
})();

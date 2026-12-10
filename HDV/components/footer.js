/* ============================================================
   FOOTER (satu sumber untuk semua halaman)
   Butuh components/social-links.js dimuat lebih dulu.
   Cara pakai, taruh di tempat footer berada:
     <script src="components/social-links.js"></script>
     <script src="components/footer.js"></script>
   ============================================================ */
(function () {
    var icons = SOCIAL_LINKS.map(function (s) {
        var real = socialHasUrl(s);
        return '<a href="' + (real ? s.url : '#') + '" title="' + s.name + '"'
            + (real ? ' target="_blank" rel="noopener noreferrer"' : '')
            + '><i class="' + s.icon + '"></i></a>';
    }).join('\n                ');

    document.write(`
    <footer class="footer">
        <div class="footer-content">
            <div class="footer-logo">HDV<span class="footer-logo-domain">.com</span></div>
            <p class="footer-desc">Your ultimate video and movie gallery platform. Easily discover exciting content from various regions, categories, and exclusive channels.</p>
            <br>

            <div class="social-icons" style="flex-wrap: wrap;">
                ${icons}
            </div>

            <hr class="footer-divider">
            <p class="footer-copyright">&copy; 2026 HDV. All rights reserved.</p>
        </div>
    </footer>
`);
})();

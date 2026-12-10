/* ============================================================
   SHARE (tombol bulat "Salin tautan" dan "Bagikan" di halaman video)
   Otomatis menambah dua tombol ke .action-btns-group.

   Link yang dibagikan: <index>?watch=<judul video>
   Index dibaca dari window.HDV_SHARE_INDEX_URL kalau diisi,
   kalau tidak dipakai alamat halaman saat ini (untuk index.html).
   ============================================================ */
(function () {
    var css = ''
    + '.round-btn{flex:0 0 auto;width:38px;height:38px;border-radius:50%;border:1px solid #ddd;background:#f8f9fa;color:#555;display:inline-flex;align-items:center;justify-content:center;font-size:.95rem;cursor:pointer;transition:background .2s,color .2s,border-color .2s,transform .2s;padding:0}'
    + '.round-btn:hover,.round-btn.open{background:#e94560;border-color:#e94560;color:#fff;transform:translateY(-2px)}'
    + '.round-btn:focus-visible{outline:3px solid #e94560;outline-offset:2px}'
    + '.share-wrap{position:relative;display:inline-flex}'
    + '.share-pop{display:none;position:absolute;right:0;top:calc(100% + 10px);z-index:60;width:min(300px,calc(100vw - 40px));background:#fff;border:1px solid #eee;border-radius:14px;box-shadow:0 10px 28px rgba(0,0,0,.18);padding:16px 12px 12px}'
    + '.share-pop.open{display:block}'
    + '.share-pop-title{font-size:.8rem;font-weight:600;color:#777;margin:0 4px 12px}'
    + '.share-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 6px}'
    + '.share-item{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;cursor:pointer;color:#333;font-size:.7rem;font-weight:600;padding:0;text-decoration:none}'
    + '.share-ico{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:1.2rem;background:var(--c,#1a1a2e);transition:transform .2s}'
    + '.share-item:hover .share-ico{transform:scale(1.1)}'
    + '.share-item:focus-visible{outline:2px solid #e94560;outline-offset:2px;border-radius:8px}'
    + '.hdv-toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,20px);background:#1a1a2e;color:#fff;padding:10px 18px;border-radius:24px;font-size:.85rem;font-weight:500;box-shadow:0 6px 18px rgba(0,0,0,.3);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;z-index:100002;max-width:calc(100vw - 32px);text-align:center}'
    + '.hdv-toast.show{opacity:1;transform:translate(-50%,0)}'
    + '@media (max-width:1024px){.action-btns-group .round-btn{width:40px;height:40px}}';
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    function videoTitle() {
        var el = document.getElementById('videoTitle');
        return el ? el.textContent.trim() : '';
    }
    function shareUrl() {
        var base = window.HDV_SHARE_INDEX_URL || (location.origin + location.pathname);
        return base + '?' + new URLSearchParams({ watch: videoTitle() }).toString();
    }

    var toast;
    function showToast(msg) {
        if (!toast) { toast = document.createElement('div'); toast.className = 'hdv-toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast); }
        toast.textContent = msg; toast.classList.add('show');
        clearTimeout(showToast.t); showToast.t = setTimeout(function () { toast.classList.remove('show'); }, 2200);
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
        return new Promise(function (ok, fail) {
            var ta = document.createElement('textarea');
            ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy') ? ok() : fail(); } catch (e) { fail(e); }
            ta.remove();
        });
    }
    function copyLink(msg) {
        return copyText(shareUrl()).then(function () { showToast(msg || 'Link copied'); },
                                         function () { showToast('Could not copy. Copy it from the address bar.'); });
    }

    var targets = [
        { name: 'WhatsApp', icon: 'fa-brands fa-whatsapp', color: '#25d366', href: function (u, t) { return 'https://wa.me/?text=' + encodeURIComponent(t + '\n' + u); } },
        { name: 'Telegram', icon: 'fa-brands fa-telegram', color: '#229ed9', href: function (u, t) { return 'https://t.me/share/url?url=' + encodeURIComponent(u) + '&text=' + encodeURIComponent(t); } },
        { name: 'Facebook', icon: 'fa-brands fa-facebook-f', color: '#1877f2', href: function (u) { return 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u); } },
        { name: 'X', icon: 'fa-brands fa-x-twitter', color: '#000', href: function (u, t) { return 'https://x.com/intent/post?text=' + encodeURIComponent(t) + '&url=' + encodeURIComponent(u); } },
        // Instagram dan TikTok tidak punya link share web: salin tautan lalu buka aplikasinya
        { name: 'Instagram', icon: 'fa-brands fa-instagram', color: '#e1306c', open: 'https://www.instagram.com/', note: 'Link copied. Paste it in Instagram.' },
        { name: 'TikTok', icon: 'fa-brands fa-tiktok', color: '#010101', open: 'https://www.tiktok.com/', note: 'Link copied. Paste it in TikTok.' }
    ];

    function mount() {
        var group = document.querySelector('.action-btns-group');
        if (!group || group.querySelector('#copyLinkBtn')) return;

        var copyBtn = document.createElement('button');
        copyBtn.type = 'button'; copyBtn.id = 'copyLinkBtn'; copyBtn.className = 'round-btn';
        copyBtn.title = 'Copy link'; copyBtn.setAttribute('aria-label', 'Copy link');
        copyBtn.innerHTML = '<i class="fa-solid fa-link"></i>';
        copyBtn.addEventListener('click', function () { copyLink('Link copied'); });

        var wrap = document.createElement('div'); wrap.className = 'share-wrap';
        var shareBtn = document.createElement('button');
        shareBtn.type = 'button'; shareBtn.id = 'shareBtn'; shareBtn.className = 'round-btn';
        shareBtn.title = 'Share'; shareBtn.setAttribute('aria-label', 'Share'); shareBtn.setAttribute('aria-haspopup', 'true'); shareBtn.setAttribute('aria-expanded', 'false');
        shareBtn.innerHTML = '<i class="fa-solid fa-share-nodes"></i>';

        var pop = document.createElement('div'); pop.className = 'share-pop'; pop.setAttribute('role', 'menu');
        pop.innerHTML = '<p class="share-pop-title">Share this video</p><div class="share-grid"></div>';
        var grid = pop.querySelector('.share-grid');

        function addItem(t, onClick) {
            var el = document.createElement('button');
            el.type = 'button'; el.className = 'share-item'; el.setAttribute('role', 'menuitem');
            el.style.setProperty('--c', t.color);
            el.innerHTML = '<span class="share-ico"><i class="' + t.icon + '"></i></span><span>' + t.name + '</span>';
            el.addEventListener('click', function () { onClick(); close(); });
            grid.appendChild(el);
        }
        targets.forEach(function (t) {
            addItem(t, function () {
                if (t.href) window.open(t.href(shareUrl(), videoTitle()), '_blank', 'noopener,noreferrer');
                else copyLink(t.note).then(function () { window.open(t.open, '_blank', 'noopener,noreferrer'); });
            });
        });
        addItem({ name: 'Copy link', icon: 'fa-solid fa-link', color: '#1a1a2e' }, function () { copyLink('Link copied'); });
        if (navigator.share) {
            addItem({ name: 'More', icon: 'fa-solid fa-ellipsis', color: '#6c757d' }, function () {
                navigator.share({ title: videoTitle(), text: videoTitle(), url: shareUrl() }).catch(function () {});
            });
        }

        function open() { pop.classList.add('open'); shareBtn.classList.add('open'); shareBtn.setAttribute('aria-expanded', 'true'); }
        function close() { pop.classList.remove('open'); shareBtn.classList.remove('open'); shareBtn.setAttribute('aria-expanded', 'false'); }
        shareBtn.addEventListener('click', function (e) { e.stopPropagation(); pop.classList.contains('open') ? close() : open(); });
        pop.addEventListener('click', function (e) { e.stopPropagation(); });
        document.addEventListener('click', close);
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

        wrap.appendChild(shareBtn); wrap.appendChild(pop);
        group.appendChild(copyBtn); group.appendChild(wrap);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();

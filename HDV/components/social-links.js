/* ============================================================
   SOCIAL LINKS (dipakai footer di semua halaman dan bagian
   "Let's connect" di about.html)

   Ganti nilai "url" dengan link kamu sendiri.
   - url diisi link asli  -> tombol/ikon bisa diklik
   - url masih USERNAME   -> tampil, tapi belum bisa diklik
   - url dikosongkan ''   -> disembunyikan di footer dan about
   ============================================================ */
var SOCIAL_LINKS = [
    { name: 'WhatsApp',  cta: 'Chat with me',             icon: 'fa-brands fa-whatsapp',   color: '#25d366', url: 'https://wa.me/62XXXXXXXXXXX' },
    { name: 'Telegram',  cta: 'Join the conversation',    icon: 'fa-brands fa-telegram',   color: '#229ed9', url: 'https://t.me/USERNAME' },
    { name: 'Instagram', cta: 'Follow my updates',        icon: 'fa-brands fa-instagram',  color: '#e1306c', url: 'https://instagram.com/USERNAME' },
    { name: 'Facebook',  cta: 'Connect with me',          icon: 'fa-brands fa-facebook-f', color: '#1877f2', url: 'https://facebook.com/USERNAME' },
    { name: 'TikTok',    cta: 'Watch my short clips',     icon: 'fa-brands fa-tiktok',     color: '#010101', url: 'https://tiktok.com/@USERNAME' },
    { name: 'YouTube',   cta: 'Subscribe to the channel', icon: 'fa-brands fa-youtube',    color: '#ff0000', url: 'https://youtube.com/@USERNAME' },
    { name: 'X',         cta: 'Follow my thoughts',       icon: 'fa-brands fa-x-twitter',  color: '#000000', url: 'https://x.com/USERNAME' }
];

// Hapus yang url-nya kosong
SOCIAL_LINKS = SOCIAL_LINKS.filter(function (s) { return s.url; });

// true kalau url sudah diisi link asli (bukan placeholder USERNAME atau XXXX)
function socialHasUrl(s) {
    return /^https?:\/\//i.test(s.url) && !/USERNAME|X{4,}/.test(s.url);
}

/* =====================================================================
   DATA ARTICLE (diatur manual oleh admin di file ini)
   Dipakai oleh article/article.html

   articleSettings.latestLimit : jumlah article terbaru yang tampil di halaman awal
                                 (article lama tetap bisa dibuka lewat link langsung)

   Field tiap article:
     slug     : id unik tanpa spasi, dipakai di link article.html#read=SLUG
     title    : judul
     date     : YYYY-MM-DD (dipakai untuk mengurutkan: terbaru di atas)
     img      : gambar cover (path / URL). Kosongkan kalau belum ada
     summary  : penjelasan singkat, tampil di halaman awal
     imgHref  : link saat gambar cover diklik (opsional)
     author   : nama penulis (opsional)
     content  : isi article, array blok:
                  "teks biasa"                    -> paragraf
                  { h: "Sub judul" }              -> heading
                  { img: "url", caption: "...", href: "https://..." }
                                                  -> gambar (caption & href opsional;
                                                     kalau href diisi, gambar bisa diklik)
                  { quote: "kutipan" }            -> kutipan
                  { list: ["a", "b", "c"] }       -> daftar poin
   ===================================================================== */
const articleSettings = { latestLimit: 6 };

const articleDatabase = [
  {
    slug: 'games-wishlist',
    title: 'Games Wishlist',
    date: '2026-12-21',
    img: '../img/japan/games/games-wishlist.webp',
    summary: 'A quick tour of how the collection is organized: models, videos, categories, and the player page.',
    author: 'Admin',
    content: [
      'Always chasing that "first-time playthrough" feeling.',,
	  { h: 'a' },
      'A',
      { img: '../img/japan/games/.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/' },
      { quote: 'https://gogunlocked.com-free-download/' },
      'U',
      { img: '../img/japan/games/.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/hypnosiss-curse-free-download/' },
      { quote: 'https://gogunlocked.com/-curse-free-download/' }
    ]
  },
  {
    slug: 'older-article-example',
    title: 'An Older Article (Not Shown on the Landing Page)',
    date: '2026-10-15',
    img: '',
    summary: 'Only the newest articles are listed, but older ones can still be opened by their direct link.',
    author: 'Admin',
    content: ['This article is older than the latest six, so it is hidden from the list but available at article.html#read=older-article-example.']
  }
];

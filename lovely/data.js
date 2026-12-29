/* =====================================================================
   DATA VIDEO (diatur manual oleh admin di file ini)
   Dipakai oleh index.html (kartu) dan player.html (halaman putar).

   Field tiap video:
     slug      : id unik tanpa spasi, dipakai di link player.html?id=SLUG
     title     : judul
     img       : gambar cover (path / URL). Kosongkan kalau belum ada
     bio       : ringkasan singkat
     model     : nama model, atau slug dari lovely.js (boleh array)  -> hanya di player,
                 juga jadi acuan video terkait (prioritas 1)
     studio    : nama studio (string) -> menu Studio di navbar (4 terbanyak) + halaman semua studio
     region    : negara / wilayah. Satu: 'Japan'  atau lebih dari satu: ['Japan', 'South Korea']
     completed : true / false. Kalau true, muncul img/completed.png di pojok kanan bawah card (paling depan)
     imgHref   : (opsional) link untuk gambar cover. Klik gambar = zoom, tombol di viewer jadi "Open link" ke URL ini.
               Kalau kosong, tombolnya "Watch" ke player.html
     genre     : string atau array
     tag       : array tag                                           -> hanya di player,
                 juga jadi acuan video terkait (prioritas 2, setelah model)
     date      : YYYY-MM-DD
     duration  : mis. "45:12"
     rate      : angka 0 - 5 (boleh desimal, mis. 4.5)
     favorite  : true / false -> kalau true, video masuk halaman Favorites + ikon hati di kartu
     recommended: true / false -> kalau true, kartu dapat ribbon hitam "Recommended"
     views     : jumlah view (angka, mis. 1) -> ikon mata di kartu & player
     src       : link video (mp4 / webm / YouTube / embed https). Boleh kosong
     buttons   : tombol custom [{ text, img, bg, url }]
                   img = ikon kecil (boleh kosong), bg = warna hex, url = tujuan
     comments  : komentar admin [{ author, date, text }]

   MODEL OTOMATIS: nama model yang kamu tulis di field `model` dan belum ada
   di lovely.js akan otomatis dibuat di lovely.html (lihat component/sync.js).
   Kalau mau datanya lengkap (foto, umur, dll), tambahkan di lovely.js dengan
   nama yang sama persis, maka yang di lovely.js yang dipakai.
   ===================================================================== */
// Gambar cover contoh (SVG bawaan, tidak butuh file di folder img). Ganti dengan path gambarmu, mis. 'img/japan/video1.webp'
const _cover = (c1, c2, label, w = 640, h = 360) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
  '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
  '<rect width="' + w + '" height="' + h + '" fill="url(#g)"/><polygon points="' + (w / 2 - 26) + ',' + (h / 2 - 34) + ' ' + (w / 2 - 26) + ',' + (h / 2 + 34) + ' ' + (w / 2 + 38) + ',' + h / 2 + '" fill="rgba(255,255,255,.8)"/>' +
  '<text x="' + w / 2 + '" y="' + (h - 24) + '" font-family="sans-serif" font-size="' + Math.round(h / 14) + '" fill="#fff" text-anchor="middle">' + label + '</text></svg>');

const videoDatabase = [
  {
    slug: 'contoh-video-1',
    title: 'Contoh Video Pertama',
    img: _cover('#e94560', '#0f3460', 'Example video 1'),
    bio: 'Recommended, favorite and completed example. Replace this with your own notes about the video.',
    model: ['Mika Tanaka'],
    studio: 'Studio Alpha',
    completed: true,
    region: 'Japan',
    genre: ['Drama', 'Romance'],
    tag: ['hd', 'sub-indo', 'classic'],
    date: '2026-12-28',
    duration: '45:12',
    rate: 4.5,
    views: 120,
    favorite: true,
    recommended: true,
    src: '',
    buttons: [
      { text: 'Source', img: '', bg: '#e94560', url: 'https://example.com' },
      { text: 'Subtitle', img: '', bg: '#0f3460', url: 'https://example.com/sub' }
    ],
    comments: [
      { author: 'Admin', date: '2026-12-28', text: 'Great storyline and the picture quality is excellent.' }
    ]
  },
  {
    slug: 'contoh-video-2',
    title: 'Contoh Video Kedua dengan Judul yang Cukup Panjang Sekali Supaya Terpotong',
    img: _cover('#0f3460', '#16213e', 'Example video 2'),
    bio: 'Two models and two regions. The long title is trimmed on the card; the full title is on the player page.',
    model: ['Sora Kim', 'Anna Petrova'],
    studio: 'Studio Beta',
    region: ['South Korea', 'Russia'],
    genre: 'Comedy',
    tag: ['new', 'hd'],
    date: '2026-12-26',
    duration: '1:02:30',
    rate: 4,
    views: 54,
    favorite: false,
    recommended: false,
    src: '',
    buttons: [],
    comments: []
  },
  {
    slug: 'contoh-video-3',
    title: 'Nama Lain Model (Mika T.)',
    img: _cover('#16213e', '#e94560', 'Example video 3'),
    bio: 'Written as "Mika T." in model, but same.js treats it as Mika Tanaka, so it counts for her profile.',
    model: ['Mika T.'],
    studio: 'Studio Alpha',
    region: 'Japan',
    genre: ['Drama'],
    tag: ['classic'],
    date: '2026-12-24',
    duration: '38:40',
    rate: 3.5,
    views: 33,
    favorite: false,
    recommended: true,
    completed: true,
    src: '',
    buttons: [],
    comments: []
  },
  {
    slug: 'contoh-video-4',
    title: 'Model Otomatis (Lena Weber)',
    img: _cover('#1a1a2e', '#0f3460', 'Example video 4'),
    bio: 'Lena Weber is not in lovely.js. A profile is created automatically with img/unknown.webp.',
    model: ['Lena Weber'],
    studio: 'Studio Gamma',
    region: 'Germany',
    genre: ['Documentary'],
    tag: ['new'],
    date: '2026-12-22',
    duration: '52:10',
    rate: 4.2,
    views: 18,
    favorite: true,
    recommended: false,
    src: '',
    buttons: [{ text: 'Source', img: '', bg: '#e94560', url: 'https://example.com' }],
    comments: []
  },
  {
    slug: 'contoh-video-5',
    title: 'Alias Lena W. (Same Person)',
    img: _cover('#e94560', '#1a1a2e', 'Example video 5'),
    bio: 'Written as "Lena W." but grouped with Lena Weber in same.js.',
    model: ['Lena W.'],
    studio: 'Studio Gamma',
    region: 'Germany',
    genre: ['Documentary', 'Drama'],
    tag: ['hd'],
    date: '2026-12-20',
    duration: '47:05',
    rate: 3,
    views: 9,
    favorite: false,
    recommended: false,
    src: '',
    buttons: [],
    comments: []
  },
  {
    slug: 'contoh-video-6',
    title: 'Cover With Link (imgHref)',
    img: _cover('#0f3460', '#e94560', 'Example video 6'),
    imgHref: 'https://example.com',
    bio: 'Click the cover: the viewer button says "Open link" and goes to imgHref instead of the player.',
    model: ['Sora Kim'],
    studio: 'Studio Beta',
    region: 'South Korea',
    genre: ['Comedy', 'Pop'],
    tag: ['new', 'classic'],
    date: '2026-12-18',
    duration: '28:00',
    rate: 4.8,
    views: 210,
    favorite: false,
    recommended: true,
    src: '',
    buttons: [],
    comments: []
  },
  {
    slug: 'contoh-video-7',
    title: 'Portrait Cover (Blur Background)',
    img: _cover('#16213e', '#0f3460', 'Portrait', 360, 640),
    bio: 'A portrait image is shown whole; the empty sides are filled with a blur of the same image.',
    model: ['Anna Petrova'],
    studio: 'Studio Gamma',
    region: 'Russia',
    genre: ['Drama'],
    tag: ['hd'],
    date: '2026-12-15',
    duration: '1:10:00',
    rate: 4.1,
    views: 77,
    favorite: false,
    recommended: false,
    src: '',
    buttons: [],
    comments: []
  },
  {
    slug: 'contoh-video-8',
    title: 'Second Video for Sora',
    img: _cover('#e94560', '#16213e', 'Example video 8'),
    bio: 'More samples so pagination and the related list have something to show.',
    model: ['Sora Kim'],
    studio: 'Studio Beta',
    region: 'South Korea',
    genre: ['Pop'],
    tag: ['hd', 'new'],
    date: '2026-12-12',
    duration: '33:21',
    rate: 3.8,
    views: 41,
    favorite: false,
    recommended: false,
    src: '',
    buttons: [],
    comments: []
  }
];

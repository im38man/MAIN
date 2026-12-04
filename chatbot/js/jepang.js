/* jepang.js — wisata budaya Jepang, kotoba (kosakata), dan contoh kalimat sehari-hari.
   Format: romaji + arti. Tambah atau ubah sesuka lo. */
Bot.register({
  id: 'jepang',
  label: 'Jepang',
  keys: ['jepang', 'japan', 'nihon', 'nihongo', 'bahasa jepang', 'wisata jepang', 'liburan jepang', 'jalan jalan jepang', 'budaya jepang',
         'kotoba', 'kosakata', 'vocab', 'romaji', 'hiragana', 'katakana', 'kanji', 'contoh kalimat', 'kalimat jepang',
         'tokyo', 'kyoto', 'osaka', 'nara', 'hiroshima', 'sakura', 'hanami', 'onsen', 'matsuri', 'kimono', 'yukata', 'shinkansen',
         'arigatou', 'sumimasen', 'konnichiwa', 'ohayou', 'oishii', 'itadakimasu', 'sayounara', 'gomen nasai', 'yoroshiku'],
  facts: [
    // ---------- WISATA BUDAYA ----------
    { k: ['wisata', 'liburan', 'jalan jalan', 'tempat', 'rekomendasi', 'kyoto', 'budaya'], t: 'Kyoto itu pusat budaya tradisional Jepang: ada kuil Fushimi Inari dengan ribuan gerbang torii merah, Kinkaku-ji yang berlapis emas, dan distrik Gion tempat geisha.' },
    { k: ['wisata', 'liburan', 'jalan jalan', 'tempat', 'rekomendasi', 'tokyo', 'modern'], t: 'Tokyo memadukan modern dan tradisional: ada kuil Senso-ji di Asakusa, persimpangan Shibuya Crossing yang terkenal, dan Akihabara buat pecinta anime dan game.' },
    { k: ['wisata', 'liburan', 'tempat', 'rekomendasi', 'osaka', 'kuliner', 'makanan', 'makan'], t: 'Osaka terkenal sebagai surganya kuliner jalanan, terutama di Dotonbori: takoyaki, okonomiyaki, dan kushikatsu.' },
    { k: ['wisata', 'tempat', 'rekomendasi', 'nara', 'rusa', 'budha', 'buddha'], t: 'Di Nara ada Nara Park dengan rusa-rusa jinak yang berkeliaran bebas, plus kuil Todai-ji yang menyimpan patung Buddha raksasa.' },
    { k: ['wisata', 'tempat', 'rekomendasi', 'hiroshima', 'miyajima', 'sejarah'], t: 'Hiroshima punya Peace Memorial Park buat belajar sejarah, dan dari sana bisa naik feri ke Pulau Miyajima yang gerbang toriinya seperti terapung di laut.' },
    { k: ['sakura', 'hanami', 'musim', 'bunga', 'kapan', 'waktu'], t: 'Musim bunga sakura biasanya akhir Maret sampai awal April, dan orang Jepang merayakannya dengan hanami, yaitu piknik di bawah pohon sakura.' },
    { k: ['musim', 'kapan', 'waktu', 'gugur', 'momiji', 'salju', 'dingin'], t: 'Musim gugur sekitar November juga bagus buat wisata, karena daun momiji berubah merah dan oranye, sedangkan musim dingin cocok buat main salju dan onsen.' },
    { k: ['onsen', 'pemandian', 'air panas', 'aturan', 'etika'], t: 'Kalau mau berendam di onsen, bersihkan badan dulu di area shower sebelum masuk, dan umumnya berendam tanpa pakaian renang. Beberapa onsen membatasi pengunjung bertato.' },
    { k: ['etika', 'aturan', 'sopan', 'adat', 'budaya', 'tips'], t: 'Beberapa etika dasar di Jepang: lepas sepatu saat masuk rumah atau penginapan tradisional, tidak ada tradisi memberi tip, dan jangan menancapkan sumpit tegak di atas nasi.' },
    { k: ['etika', 'aturan', 'sopan', 'adat', 'tips', 'kereta', 'transportasi'], t: 'Di kereta dan tempat umum orang Jepang menjaga suasana tenang, jadi sebaiknya jangan telepon keras-keras dan taruh ponsel dalam mode senyap.' },
    { k: ['matsuri', 'festival', 'perayaan'], t: 'Matsuri itu festival tradisional, misalnya Gion Matsuri di Kyoto tiap Juli, lengkap dengan kereta hias raksasa dan pawai.' },
    { k: ['kimono', 'yukata', 'sewa', 'pakaian'], t: 'Di Kyoto dan Asakusa banyak tempat penyewaan kimono atau yukata, jadi bisa keliling kuil dengan pakaian tradisional.' },
    { k: ['teh', 'upacara', 'matcha', 'tradisi', 'budaya'], t: 'Upacara minum teh Jepang, atau chado, bisa dicoba di Kyoto, dan biasanya ditemani manisan tradisional bernama wagashi.' },
    { k: ['transportasi', 'kereta', 'shinkansen', 'suica', 'icoca', 'naik'], t: 'Antar kota besar bisa naik Shinkansen, dan buat kereta dalam kota gampang pakai kartu IC seperti Suica atau ICOCA, tinggal tap tanpa beli tiket satu per satu.' },
    { k: ['makanan', 'makan', 'kuliner', 'sushi', 'ramen', 'tempura'], t: 'Makanan wajib coba: sushi, ramen, tempura, okonomiyaki, dan es krim atau kue rasa matcha.' },

    // ---------- KOTOBA (KOSAKATA) ----------
    { k: ['sapaan', 'salam', 'halo', 'pagi', 'siang', 'malam', 'kotoba', 'kosakata', 'konnichiwa', 'ohayou'], t: 'Sapaan dasar: ohayou gozaimasu artinya selamat pagi, konnichiwa artinya selamat siang atau halo, dan konbanwa artinya selamat malam.' },
    { k: ['sapaan', 'salam', 'pamit', 'tidur', 'sampai jumpa', 'kotoba', 'sayounara'], t: 'Buat pamit: sayounara artinya selamat tinggal, mata ne artinya sampai jumpa lagi, dan oyasumi nasai artinya selamat tidur.' },
    { k: ['terima kasih', 'arigatou', 'kotoba', 'kosakata'], t: 'Terima kasih dalam bahasa Jepang itu arigatou buat yang akrab, arigatou gozaimasu buat yang sopan, dan doumo arigatou gozaimasu buat yang sangat sopan.' },
    { k: ['maaf', 'permisi', 'sumimasen', 'gomen', 'kotoba', 'kosakata'], t: 'Sumimasen itu serbaguna: bisa berarti permisi, maaf, atau memanggil pelayan. Kalau minta maaf yang lebih tulus, pakai gomen nasai.' },
    { k: ['ya', 'tidak', 'mengerti', 'paham', 'hai', 'iie', 'wakarimasen', 'kotoba', 'kosakata'], t: 'Hai artinya ya, iie artinya tidak, wakarimashita artinya saya mengerti, dan wakarimasen artinya saya tidak mengerti.' },
    { k: ['angka', 'hitung', 'bilangan', 'satu', 'dua', 'tiga', 'kotoba', 'kosakata'], t: 'Angka 1 sampai 10: ichi, ni, san, yon atau shi, go, roku, nana atau shichi, hachi, kyuu, juu.' },
    { k: ['makan', 'makanan', 'minum', 'enak', 'oishii', 'itadakimasu', 'kotoba', 'kosakata'], t: 'Kosakata makan: gohan artinya nasi atau makan, mizu air, ocha teh, dan oishii artinya enak. Sebelum makan ucapkan itadakimasu, sesudahnya gochisousama deshita.' },
    { k: ['jalan', 'arah', 'stasiun', 'toilet', 'kotoba', 'kosakata', 'traveling'], t: 'Kosakata buat jalan-jalan: eki artinya stasiun, toire artinya toilet, doko artinya di mana, dan ikura artinya berapa harganya.' },
    { k: ['kenalan', 'perkenalan', 'nama', 'kotoba', 'kosakata'], t: 'Waktu kenalan, ucapkan hajimemashite yang artinya salam kenal, dan tutup dengan yoroshiku onegaishimasu yang artinya mohon bantuannya atau senang bekerja sama.' },

    // ---------- CONTOH KALIMAT SEHARI-HARI ----------
    { k: ['contoh kalimat', 'kalimat', 'perkenalan', 'kenalan', 'sehari hari'], t: 'Contoh perkenalan: Hajimemashite. Watashi wa {nama} desu. Indonesia kara kimashita. Yoroshiku onegaishimasu. Artinya: salam kenal, saya {nama}, saya datang dari Indonesia, mohon bantuannya.' },
    { k: ['contoh kalimat', 'kalimat', 'jalan', 'stasiun', 'tanya', 'sehari hari'], t: 'Contoh nanya arah: Sumimasen, eki wa doko desu ka? Artinya: permisi, stasiunnya di mana? Buat toilet ganti jadi: Toire wa doko desu ka?' },
    { k: ['contoh kalimat', 'kalimat', 'belanja', 'harga', 'beli', 'sehari hari'], t: 'Contoh belanja: Kore wa ikura desu ka? Artinya: ini berapa harganya? Kalau mau beli, bilang: Kore o kudasai, yang artinya tolong yang ini.' },
    { k: ['contoh kalimat', 'kalimat', 'makan', 'restoran', 'minta', 'sehari hari'], t: 'Contoh di restoran: Mizu o kudasai artinya minta air putih, dan Oishii desu ne artinya enak ya.' },
    { k: ['contoh kalimat', 'kalimat', 'bantuan', 'ulang', 'pelan', 'tunggu', 'sehari hari'], t: 'Contoh minta tolong: Mou ichido onegaishimasu artinya tolong sekali lagi, Yukkuri hanashite kudasai artinya tolong bicara pelan-pelan, dan Chotto matte kudasai artinya tunggu sebentar.' },
    { k: ['contoh kalimat', 'kalimat', 'bahasa', 'ngobrol', 'sehari hari'], t: 'Contoh nanya bahasa: Indonesia-go ga hanasemasu ka? artinya bisa bahasa Indonesia? Kalau kamu masih belajar, bilang: Nihongo wa mada heta desu, artinya bahasa Jepang saya masih belum bagus.' },
    { k: ['contoh kalimat', 'kalimat', 'pagi', 'semangat', 'sehari hari'], t: 'Contoh sapaan pagi: Ohayou gozaimasu. Kyou mo ganbarimashou! Artinya: selamat pagi, mari semangat juga hari ini!' },

    // ---------- STRUKTUR & TULISAN ----------
    { k: ['struktur', 'susunan', 'grammar', 'tata bahasa', 'partikel', 'kalimat', 'belajar'], t: 'Urutan kalimat Jepang itu subjek, objek, predikat. Contohnya Watashi wa ringo o tabemasu, yang artinya saya makan apel.' },
    { k: ['partikel', 'wa', 'ga', 'tata bahasa', 'grammar', 'belajar'], t: 'Partikel itu penanda fungsi kata: wa menandai topik, o menandai objek, ni menandai tujuan atau waktu, dan de menandai tempat kegiatan atau alat.' },
    { k: ['sopan', 'formal', 'akrab', 'masu', 'desu', 'tingkat', 'grammar'], t: 'Bentuk -masu dan -desu itu bentuk sopan yang aman dipakai ke orang baru. Bentuk biasa lebih santai dan dipakai ke teman akrab.' },
    { k: ['tulisan', 'huruf', 'hiragana', 'katakana', 'kanji', 'romaji', 'belajar', 'baca'], t: 'Jepang punya tiga jenis tulisan: hiragana buat kata asli Jepang, katakana buat kata serapan, dan kanji dari Tiongkok. Pemula bisa mulai dari romaji, lalu hafalkan hiragana dulu.' },
    { k: ['belajar', 'tips', 'cara', 'mulai', 'pemula'], t: 'Tips belajar buat pemula: hafal sedikit kotoba tiap hari, tonton anime atau drama dengan subtitle, dan latihan kalimat pendek yang sering dipakai.' },
    'Mau lanjut ke kotoba, contoh kalimat, atau rekomendasi tempat wisata di Jepang?'
  ]
});

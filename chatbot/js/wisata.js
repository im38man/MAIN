/* wisata.js — bot nawarin paket wisata.
   Harga & isi paket di bawah cuma CONTOH. Ganti sesuai paket sebenarnya. */
Bot.register({
  id: 'wisata',
  label: 'Wisata',
  keys: ['wisata', 'paket', 'liburan', 'tour', 'travel', 'trip', 'jalan jalan', 'healing', 'piknik', 'harga', 'promo', 'booking', 'pesan',
         'yogyakarta', 'jogja', 'bali', 'bromo', 'labuan bajo', 'komodo', 'lombok'],
  open: ['Wah, lagi cari liburan ya?'],
  facts: [
    { k: ['paket', 'wisata', 'liburan', 'rekomendasi', 'tour', 'trip', 'healing'], t: 'Ada paket Yogyakarta 3 hari 2 malam: Borobudur, Prambanan, Malioboro, plus kuliner khas. Mulai Rp 1.200.000 per orang.' },
    { k: ['paket', 'wisata', 'liburan', 'rekomendasi', 'tour', 'trip', 'healing'], t: 'Ada juga paket Bali 4 hari 3 malam: Ubud, Tanah Lot, Uluwatu, dan pantai. Mulai Rp 2.500.000 per orang.' },
    { k: ['paket', 'wisata', 'liburan', 'rekomendasi', 'murah', 'trip'], t: 'Buat yang suka gunung, paket Bromo 2 hari 1 malam: sunrise Penanjakan, lautan pasir, dan Savana. Mulai Rp 750.000 per orang.' },
    { k: ['paket', 'wisata', 'liburan', 'rekomendasi', 'trip', 'komodo'], t: 'Paket Labuan Bajo 3 hari 2 malam naik kapal phinisi ke Pulau Padar dan Komodo. Mulai Rp 3.500.000 per orang.' },
    { k: ['paket', 'liburan', 'rekomendasi', 'pantai', 'lombok'], t: 'Paket Lombok 3 hari 2 malam: Gili, Mandalika, dan sunset di pantai. Mulai Rp 1.800.000 per orang.' },
    { k: ['yogyakarta', 'jogja', 'borobudur', 'prambanan', 'malioboro'], t: 'Paket Yogyakarta cocok buat yang mau budaya dan kuliner, pas buat liburan santai bareng keluarga.' },
    { k: ['bali', 'ubud', 'uluwatu', 'pantai'], t: 'Paket Bali bisa disesuaikan, mau yang santai di pantai atau yang padat keliling tempat ikonik.' },
    { k: ['bromo', 'gunung', 'sunrise'], t: 'Buat Bromo, berangkatnya dini hari biar ngejar sunrise, jadi bawa jaket tebal.' },
    { k: ['harga', 'biaya', 'murah', 'promo', 'diskon', 'berapa'], t: 'Harga tergantung jumlah peserta dan musim, makin banyak peserta biasanya makin murah per orang.' },
    { k: ['termasuk', 'include', 'fasilitas', 'dapat apa'], t: 'Umumnya paket sudah termasuk penginapan, transportasi selama trip, tiket masuk, dan pemandu.' },
    { k: ['pesan', 'booking', 'daftar', 'cara', 'hubungi'], t: 'Buat pesan, kasih tahu tujuan, tanggal, dan jumlah peserta, nanti dibantu hitung totalnya. [Isi: kontak / link booking]' },
    'Mau gua rekomendasiin yang paling pas? Tinggal bilang budget dan lamanya liburan.'
  ]
});

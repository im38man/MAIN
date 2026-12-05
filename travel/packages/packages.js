/* ===== DATA PAKET WISATA — edit/tambah wisata di sini =====
   city        : nama kota/tujuan untuk halaman Custom Trip
   category    : kategori bebas (otomatis jadi filter)
   price       : angka per orang (Rupiah)
   image       : URL gambar cover
   destinations: destinasi utama  -> [["Nama", "Deskripsi singkat"], ...]
   itinerary   : per hari         -> [{ day, title, items: ["...", "..."] }, ...]
   include     : sudah termasuk   -> ["...", ...]
   exclude     : tidak termasuk   -> ["...", ...]  (pakai EXCLUDE_UMUM atau tulis sendiri) */

const EXCLUDE_UMUM = [
  "Tiket pesawat, kereta, atau kapal menuju kota tujuan",
  "Makan dan minum di luar program",
  "Pengeluaran pribadi (belanja, laundry, telepon)",
  "Tip untuk pemandu dan sopir",
  "Asuransi perjalanan",
  "Biaya tambahan akibat kenaikan tiket masuk atau peak season"
];

const PACKAGES = [
  {
    id: "yogyakarta-3d2n", city: "Yogyakarta", name: "Yogyakarta Klasik", location: "Yogyakarta", category: "Budaya",
    duration: "3 Hari 2 Malam", price: 1450000, rating: 4.9,
    image: "https://picsum.photos/seed/trip1/900/700",
    desc: "Candi, keraton, dan kuliner khas Yogyakarta dalam ritme perjalanan yang santai.",
    destinations: [
      ["Candi Borobudur", "Candi Buddha terbesar di dunia, paling nyaman dikunjungi saat pagi atau sore."],
      ["Keraton Yogyakarta", "Istana sultan dengan koleksi pusaka, arsitektur Jawa, dan pertunjukan budaya."],
      ["Taman Sari", "Bekas taman air kesultanan dengan lorong, kolam, dan sumur gumuling."],
      ["Malioboro", "Jalan belanja ikonik untuk kerajinan, batik, dan kuliner malam."]
    ],
    itinerary: [
      { day: "Hari 1", title: "Kedatangan dan Candi", items: ["Penjemputan di bandara atau stasiun", "Check-in hotel dan istirahat", "Candi Borobudur dan menikmati sore", "Makan malam dan jalan santai di Malioboro"] },
      { day: "Hari 2", title: "Kota Budaya", items: ["Sarapan di hotel", "Keraton Yogyakarta dan Taman Sari", "Makan siang gudeg khas Yogyakarta", "Belanja bakpia dan batik", "Makan malam bebas"] },
      { day: "Hari 3", title: "Santai dan Pulang", items: ["Sarapan dan check-out", "Foto di Tugu Jogja", "Antar ke bandara atau stasiun"] }
    ],
    include: ["Hotel bintang 3 (2 malam)", "Transport AC selama program", "Tiket masuk wisata sesuai itinerary", "Makan sesuai program (2 sarapan, 2 makan siang)", "Pemandu lokal", "Air mineral harian"],
    exclude: EXCLUDE_UMUM
  },
  {
    id: "bali-4d3n", city: "Bali", name: "Bali Seaside Escape", location: "Bali", category: "Pantai",
    duration: "4 Hari 3 Malam", price: 3200000, rating: 4.8,
    image: "https://picsum.photos/seed/trip2/900/700",
    desc: "Pantai, pura di tebing, dan sore hari di Jimbaran bersama hidangan laut.",
    destinations: [
      ["Pura Uluwatu", "Pura di atas tebing karang dengan pemandangan samudra dan tari kecak saat sore."],
      ["Tanah Lot", "Pura di atas batu karang, terbaik dikunjungi saat matahari terbenam."],
      ["Pantai Jimbaran", "Pantai tenang untuk makan malam seafood di tepi pasir."],
      ["Ubud", "Sawah berundak Tegallalang, Monkey Forest, dan pasar seni."]
    ],
    itinerary: [
      { day: "Hari 1", title: "Tiba di Bali", items: ["Penjemputan di Bandara Ngurah Rai", "Check-in villa atau hotel", "Pantai Jimbaran dan makan malam seafood"] },
      { day: "Hari 2", title: "Pantai Selatan", items: ["Sarapan di hotel", "Pantai Pandawa", "Pura Uluwatu dan tari kecak", "Makan malam bebas"] },
      { day: "Hari 3", title: "Ubud dan Sawah", items: ["Tegallalang Rice Terrace", "Monkey Forest dan Pasar Seni Ubud", "Tanah Lot saat sunset"] },
      { day: "Hari 4", title: "Belanja dan Pulang", items: ["Sarapan dan check-out", "Belanja oleh-oleh Krisna", "Antar ke bandara"] }
    ],
    include: ["Villa atau hotel (3 malam)", "Transport AC selama program", "Tiket masuk wisata", "Sarapan harian dan 1 kali makan malam seafood", "Pemandu lokal", "Dokumentasi foto"],
    exclude: EXCLUDE_UMUM
  },
  {
    id: "bromo-2d1n", city: "Bromo", name: "Bromo Sunrise Trip", location: "Jawa Timur", category: "Alam",
    duration: "2 Hari 1 Malam", price: 980000, rating: 4.7,
    image: "https://picsum.photos/seed/trip3/900/700",
    desc: "Menyambut matahari terbit di lautan pasir dan kawah Bromo.",
    destinations: [
      ["Penanjakan 1", "Titik pandang terbaik melihat matahari terbit dengan latar Gunung Bromo dan Semeru."],
      ["Lautan Pasir", "Hamparan pasir luas di kaki Bromo, dilewati dengan jeep."],
      ["Kawah Bromo", "Mendaki anak tangga menuju bibir kawah yang aktif."],
      ["Savana Bukit Teletubbies", "Padang rumput hijau berbukit yang fotogenik."]
    ],
    itinerary: [
      { day: "Hari 1", title: "Menuju Bromo", items: ["Penjemputan di Malang atau Probolinggo", "Perjalanan ke Cemoro Lawang", "Check-in penginapan dan makan malam", "Istirahat lebih awal"] },
      { day: "Hari 2", title: "Sunrise dan Kawah", items: ["Berangkat 03.00 dengan jeep ke Penanjakan", "Menikmati matahari terbit", "Lautan Pasir dan Kawah Bromo", "Savana Bukit Teletubbies", "Sarapan lalu antar kembali"] }
    ],
    include: ["Penginapan 1 malam", "Jeep Bromo (maks. 6 orang)", "Tiket masuk TNBTS", "Makan malam dan sarapan", "Dokumentasi", "Transport AC dari titik jemput"],
    exclude: EXCLUDE_UMUM
  },
  {
    id: "labuan-bajo-3d2n", city: "Labuan Bajo", name: "Labuan Bajo Sailing", location: "Nusa Tenggara Timur", category: "Pantai",
    duration: "3 Hari 2 Malam", price: 4750000, rating: 4.9,
    image: "https://picsum.photos/seed/trip4/900/700",
    desc: "Berlayar antar pulau, melihat komodo, dan snorkeling di perairan jernih.",
    destinations: [
      ["Pulau Padar", "Trekking singkat ke puncak dengan tiga teluk berwarna berbeda."],
      ["Pink Beach", "Pantai berpasir merah muda dengan air jernih untuk snorkeling."],
      ["Pulau Komodo", "Melihat komodo di habitat aslinya bersama ranger."],
      ["Manta Point", "Berenang dan snorkeling bersama ikan pari manta."]
    ],
    itinerary: [
      { day: "Hari 1", title: "Berlayar", items: ["Check-in kapal di pelabuhan Labuan Bajo", "Pulau Kelor dan Pulau Kalong", "Menikmati sunset di dek kapal", "Makan malam dan bermalam di kapal"] },
      { day: "Hari 2", title: "Komodo dan Pink Beach", items: ["Pulau Padar saat pagi", "Pink Beach dan snorkeling", "Pulau Komodo dan trekking ranger", "Manta Point"] },
      { day: "Hari 3", title: "Kembali", items: ["Sarapan di kapal", "Gili Lawa atau Pulau Kanawa", "Kembali ke Labuan Bajo dan antar ke bandara"] }
    ],
    include: ["Kapal phinisi (2 malam)", "Kabin ber-AC", "Seluruh makan di kapal", "Alat snorkeling", "Tiket taman nasional dan ranger", "Kru dan pemandu"],
    exclude: EXCLUDE_UMUM
  },
  {
    id: "bandung-2d1n", city: "Bandung", name: "Bandung Highland", location: "Jawa Barat", category: "Alam",
    duration: "2 Hari 1 Malam", price: 850000, rating: 4.6,
    image: "https://picsum.photos/seed/trip5/900/700",
    desc: "Kebun teh, kawah, dan kafe di dataran tinggi untuk akhir pekan yang tenang.",
    destinations: [
      ["Kawah Putih", "Danau kawah berwarna hijau toska di ketinggian Ciwidey."],
      ["Kebun Teh Rancabali", "Hamparan teh hijau dengan udara sejuk dan spot foto."],
      ["Lembang", "Wisata keluarga, kafe dengan pemandangan, dan kebun strawberry."],
      ["Kuliner Braga", "Jalan bersejarah dengan kafe dan makanan khas Bandung."]
    ],
    itinerary: [
      { day: "Hari 1", title: "Ciwidey", items: ["Penjemputan dan perjalanan ke Ciwidey", "Kawah Putih", "Kebun Teh Rancabali", "Check-in hotel dan makan malam di Braga"] },
      { day: "Hari 2", title: "Lembang", items: ["Sarapan di hotel", "Lembang dan kafe pemandangan", "Belanja oleh-oleh", "Antar ke titik pulang"] }
    ],
    include: ["Hotel (1 malam)", "Transport AC", "Tiket wisata sesuai itinerary", "Sarapan", "Driver berpengalaman"],
    exclude: EXCLUDE_UMUM
  },
  {
    id: "lombok-4d3n", city: "Lombok", name: "Lombok Hidden Coast", location: "Nusa Tenggara Barat", category: "Pantai",
    duration: "4 Hari 3 Malam", price: 3600000, rating: 4.8,
    image: "https://picsum.photos/seed/trip6/900/700",
    desc: "Gili, pantai selatan yang sepi, dan desa adat Sasak.",
    destinations: [
      ["Gili Trawangan", "Pulau tanpa kendaraan bermotor, cocok untuk snorkeling dan bersepeda."],
      ["Pantai Selong Belanak", "Pantai selatan berpasir lembut dengan ombak landai."],
      ["Desa Sade", "Desa adat suku Sasak dengan rumah tradisional dan tenun."],
      ["Air Terjun Tiu Kelep", "Air terjun di kaki Rinjani dengan kolam alami."]
    ],
    itinerary: [
      { day: "Hari 1", title: "Tiba di Lombok", items: ["Penjemputan di bandara", "Check-in hotel", "Pantai Senggigi saat sunset"] },
      { day: "Hari 2", title: "Tiga Gili", items: ["Boat ke Gili Trawangan", "Snorkeling dan bersepeda keliling pulau", "Kembali ke daratan sore hari"] },
      { day: "Hari 3", title: "Selatan dan Budaya", items: ["Desa Sade", "Pantai Selong Belanak", "Bukit Merese saat sore"] },
      { day: "Hari 4", title: "Air Terjun dan Pulang", items: ["Air Terjun Tiu Kelep", "Belanja oleh-oleh", "Antar ke bandara"] }
    ],
    include: ["Hotel (3 malam)", "Boat Gili pulang pergi", "Transport AC", "Tiket wisata", "Sarapan harian", "Pemandu lokal"],
    exclude: EXCLUDE_UMUM
  }
];

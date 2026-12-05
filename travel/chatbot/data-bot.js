/* ===== DATA CHATBOT — edit sapaan, kata kunci, dan variasi jawaban di sini =====
   Bot otomatis membaca data dari:
     packages/packages.js   (PACKAGES)  -> paket + harga + itinerary
     transport/transport.js (TRANSPORTS) -> kendaraan + harga
     blog/data-blog.js      (BLOGS)      -> artikel
   Jadi cukup edit file data itu, bot ikut update.

   say   : kumpulan kalimat. Setiap kunci berisi BEBERAPA variasi, bot memilih acak
           (dan tidak mengulang variasi yang sama berturut-turut). Tambah variasi baru
           dengan menambah kalimat ke array. Penanda {nama} diganti otomatis.
           String kosong "" artinya kadang bot tidak menambahkan kalimat itu.
   words : kata kunci pengenal topik (huruf kecil)
   intents: { id, keywords, short, reply }  short:true = hanya untuk pertanyaan pendek */

const BOT = {
  name: "Asisten " + SITE.name,
  greeting: () => `<p>${say("greet")}</p>`,

  quick: ["Semua paket wisata", "Harga kendaraan", "Artikel blog", "Paket termurah", "Sewa untuk 20 orang", "Paket di bawah 2 juta", "Rekomendasi dong", "Cara pesan", "Kontak"],

  fallback: () => `<p>${say("fallback")}</p>${H.wa("Halo " + SITE.name + ", saya ingin bertanya.", "Tanya tim via WhatsApp")}`,

  words: {
    paket: ["paket", "wisata", "tour", "trip", "destinasi", "liburan", "jalan jalan", "itinerary"],
    transport: ["transport", "kendaraan", "armada", "sewa", "rental", "mobil", "bus", "bis", "minibus", "vip", "sopir", "elf", "hiace"],
    harga: ["harga", "biaya", "tarif", "berapa", "price", "pricelist"],
    blog: ["blog", "artikel", "tips", "panduan", "cerita", "baca"]
  },

  say: {
    greet: [
      "Selamat {waktu}! Saya asisten {brand}. Saya bisa menunjukkan paket wisata lengkap dengan harganya, tarif sewa kendaraan, dan artikel blog kami. Mau mulai dari mana?",
      "Halo, selamat {waktu}! Saya siap bantu cari paket wisata, cek harga kendaraan, atau kasih bacaan dari blog. Tanya saja, misalnya \"paket di Bali\" atau \"sewa untuk 20 orang\".",
      "Hai! Saya asisten {brand}. Lagi cari liburan, mau sewa kendaraan, atau butuh inspirasi? Ketik saja, nanti saya carikan."
    ],
    sapa: ["Halo juga! Ada rencana ke mana nih?", "Hai, selamat {waktu}! Mau cari paket, kendaraan, atau baca artikel?", "Selamat {waktu}! Ada yang bisa saya bantu hari ini?", "Halo! Lagi cari apa, paket wisata atau sewa kendaraan?"],
    thanks: ["Sama-sama! Kalau ada yang mau ditanyakan lagi, saya di sini.", "Dengan senang hati! Semoga perjalanannya menyenangkan.", "Siap, kapan saja boleh tanya lagi ya.", "Sama-sama, semoga liburannya seru!"],
    kabar: ["Baik banget, terima kasih sudah bertanya! Anda sendiri lagi mau liburan ke mana?", "Baik! Siap bantu cari paket atau kendaraan. Ada yang mau dicari?"],
    bantuan: ["Banyak yang bisa saya bantu, antara lain:", "Beberapa hal yang bisa Anda tanyakan ke saya:", "Ini yang bisa saya bantu:"],
    pesan: ["Gampang kok, ini langkah pemesanannya:", "Cara memesannya seperti ini:", "Prosesnya singkat, begini alurnya:"],
    kontak: ["Ini kontak kami:", "Silakan hubungi kami lewat:", "Berikut cara menghubungi tim kami:"],
    jam: ["Tim kami melayani <b>Senin–Sabtu, 08.00–20.00</b>. Pesan di luar jam itu dibalas di hari kerja berikutnya.", "Kami buka <b>Senin–Sabtu pukul 08.00–20.00</b>. Kalau Anda kirim di luar jam itu, kami balas begitu jam kerja dimulai."],
    tentang: ["Saya asisten virtual {brand}. Saya membaca data paket, kendaraan, dan blog di situs ini supaya jawabannya selalu terbaru.", "Saya robot asisten {brand}. Tugas saya membantu Anda memilih paket wisata dan kendaraan."],
    fallback: [
      "Maaf, saya belum menangkap maksudnya. Coba tanya soal <b>paket wisata</b>, <b>harga kendaraan</b>, atau <b>blog</b>, atau langsung ke tim kami.",
      "Hmm, itu belum ada di pengetahuan saya. Saya paling paham soal paket, kendaraan, dan artikel blog. Atau tanyakan langsung ke tim kami:",
      "Wah, saya belum bisa jawab yang itu. Coba pakai kata lain, atau hubungi tim kami agar dibantu langsung."
    ],
    recommend: ["Kalau masih bingung, tiga paket ini rating-nya paling tinggi:", "Rekomendasi dari kami, yang paling disukai wisatawan:", "Boleh, ini tiga paket dengan rating terbaik:"],
    recommendFollow: ["Untuk kendaraannya, sebutkan jumlah pesertanya ya, nanti saya pilihkan.", "Kalau sudah ada bayangan, ketik saja kota atau budget Anda.", ""],

    paketAll: ["Ini semua paket wisata kami (harga per orang, mulai dari):", "Siap! Berikut paket wisata yang tersedia, harga per orang:", "Boleh, ini daftar lengkap paket kami beserta harganya (per orang):"],
    transportAll: ["Ini daftar kendaraan dan tarif sewanya (sudah termasuk sopir):", "Berikut armada kami beserta tarif per hari, sudah termasuk sopir:", "Siap, ini pilihan kendaraan yang bisa disewa:"],
    blogAll: ["Ini artikel yang ada di blog kami:", "Beberapa bacaan di blog kami:", "Silakan, ini daftar artikel blog:"],
    bothPaket: ["Ini rincian harganya. <b>Paket wisata</b> (per orang):", "Oke, saya tampilkan keduanya. <b>Paket wisata</b> (per orang):"],
    bothVeh: ["Lalu <b>kendaraan</b> (sewa per hari, termasuk sopir):", "<b>Kendaraan</b> (tarif sewa, termasuk sopir):"],
    listFollow: ["Ketuk salah satu untuk melihat detailnya.", "", "Mau yang paling hemat? Ketik \"paket termurah\".", "Atau sebutkan budget Anda, misalnya \"di bawah 2 juta\"."],
    vehListFollow: ["Sebutkan jumlah pesertanya, nanti saya pilihkan yang paling pas.", "", "Ketuk kendaraan untuk melihat detail."],

    multiPaket: ["Ada beberapa paket yang cocok:", "Mungkin salah satu ini yang Anda cari:"],
    multiVeh: ["Kendaraan yang cocok:", "Ini armada yang mungkin Anda maksud:"],
    multiBlog: ["Artikel yang cocok:", "Mungkin ini yang Anda cari:"],

    paketLead: ["Ini dia paket <b>{name}</b>:", "Paket <b>{name}</b>, ini infonya:", "Oke, soal <b>{name}</b>:"],
    itLead: ["Berikut itinerary <b>{name}</b>:", "Rencana perjalanan <b>{name}</b> per harinya:"],
    incLead: ["Untuk <b>{name}</b>, ini rincian biayanya:", "Ini yang termasuk dan tidak termasuk di <b>{name}</b>:"],
    destLead: ["Destinasi yang dikunjungi di <b>{name}</b>:", "Tempat-tempat yang dikunjungi di <b>{name}</b>:"],
    vehLead: ["Ini info <b>{name}</b>:", "Soal <b>{name}</b>, begini detailnya:"],
    blogLead: ["Saya menemukan artikelnya:", "Ini artikel yang cocok:", "Mungkin ini yang Anda cari:"],
    paketFollow: ["Mau saya tampilkan itinerary-nya juga?", "Kalau mau, tanyakan juga \"apa saja yang termasuk\".", "Perlu saya jelaskan destinasinya satu per satu?", ""],
    vehFollow: ["Butuh rekomendasi sesuai jumlah peserta? Sebutkan saja, misalnya \"15 orang\".", "", "Mau saya cek apa saja yang termasuk dalam sewa?"],

    cap: ["Untuk <b>{n} orang</b>, ini armada yang muat (urut dari termurah):", "Rombongan {n} orang ya. Armada yang cukup untuk itu (termurah dulu):"],
    capBest: ["Paling hemat: <b>{name}</b>, {price} {unit}.", "Pilihan paling pas untuk budget: <b>{name}</b> ({price} {unit})."],
    capOver: ["Untuk {n} orang dibutuhkan lebih dari satu unit. Armada terbesar kami <b>{name}</b> ({cap} orang), tarif {price} {unit} per unit.", "{n} orang itu cukup banyak, jadi perlu lebih dari satu unit. Yang terbesar: <b>{name}</b> ({cap} orang), {price} {unit} per unit."],
    budgetPaket: ["Paket dengan harga sampai <b>{b}</b> per orang:", "Sesuai budget {b} per orang, ini pilihannya:"],
    budgetPaketNone: ["Belum ada paket di bawah {b}. Paket termurah kami {min} per orang.", "Maaf, budget segitu belum ada yang cocok. Yang termurah {min} per orang."],
    budgetVeh: ["Kendaraan dengan tarif sampai <b>{b}</b>:", "Sesuai budget {b}, ini kendaraannya:"],
    budgetVehNone: ["Belum ada kendaraan di bawah {b}. Tarif terendah kami {min}.", "Maaf, belum ada yang sesuai. Tarif terendah kami {min}."],
    dur: ["Paket durasi <b>{d} hari</b>:", "Ini paket yang {d} hari:"],
    durNone: ["Belum ada paket {d} hari. Durasi yang tersedia: {list}.", "Paket {d} hari belum ada. Yang ada: {list}."],
    cheapPaket: ["Paket termurah kami:", "Yang paling hemat dari paket kami:"],
    priceyPaket: ["Paket paling premium kami:", "Paket dengan harga tertinggi:"],
    cheapVeh: ["Kendaraan termurah kami:", "Yang paling hemat untuk sewa:"],
    priceyVeh: ["Kendaraan paling premium kami:", "Armada dengan tarif tertinggi:"],
    cat: ["Paket kategori <b>{c}</b>:", "Untuk kategori <b>{c}</b>, ada ini:"],
    type: ["Kendaraan tipe <b>{t}</b>:", "Armada <b>{t}</b> kami:"]
  },

  intents: [
    { id: "sapa", short: true,
      keywords: ["halo", "hai", "hi", "hey", "pagi", "siang", "sore", "malam", "permisi", "assalamualaikum"],
      reply: () => `<p>${say("sapa")}</p>` },

    { id: "kabar", short: true,
      keywords: ["apa kabar", "kabar", "gimana kabar", "lagi apa"],
      reply: () => `<p>${say("kabar")}</p>` },

    { id: "terimakasih", short: true,
      keywords: ["terima kasih", "makasih", "thanks", "thx", "oke", "siap", "mantap"],
      reply: () => `<p>${say("thanks")}</p>` },

    { id: "rekomendasi",
      keywords: ["rekomendasi", "rekomen", "saran", "bingung", "enaknya", "bagus", "favorit", "populer", "terlaris", "terbaik"],
      reply: () => `<p>${say("recommend")}</p>` + H.paketList(PACKAGES.slice().sort((a, b) => b.rating - a.rating).slice(0, 3)) + H.follow("recommendFollow") },

    { id: "bantuan",
      keywords: ["bantuan", "help", "bisa apa", "menu", "fitur", "apa saja yang bisa"],
      reply: () => `<p>${say("bantuan")}</p><ul>
        <li>Daftar semua paket wisata dan harganya</li>
        <li>Detail paket: destinasi, itinerary, yang termasuk dan tidak</li>
        <li>Daftar kendaraan dan tarif sewa</li>
        <li>Rekomendasi kendaraan sesuai jumlah orang</li>
        <li>Cari paket sesuai budget, durasi, atau kategori</li>
        <li>Daftar artikel blog</li></ul>` },

    { id: "pesan",
      keywords: ["pesan", "booking", "book", "cara", "reservasi", "order", "daftar sekarang"],
      reply: () => `<p>${say("pesan")}</p><ol>
        <li>Pilih paket wisata atau kendaraan yang diinginkan.</li>
        <li>Kirim tanggal keberangkatan dan jumlah peserta lewat WhatsApp.</li>
        <li>Kami kirimkan penawaran dalam satu hari kerja.</li>
        <li>Konfirmasi, lalu kami siapkan perjalanan Anda.</li></ol>
        ${H.wa("Halo " + SITE.name + ", saya ingin memesan.", "Pesan via WhatsApp")}${H.link("custom.html", "Susun trip sendiri")}` },

    { id: "kontak",
      keywords: ["kontak", "hubungi", "telepon", "telpon", "nomor", "whatsapp", "wa", "email", "alamat", "lokasi", "kantor"],
      reply: () => `<p>${say("kontak")}</p>
        <p><span class="ic"><i class="fa-solid fa-location-dot"></i></span>${SITE.address}</p>
        <p><span class="ic"><i class="fa-solid fa-phone"></i></span>${SITE.phone}</p>
        <p><span class="ic"><i class="fa-solid fa-envelope"></i></span>${SITE.email}</p>
        <p><span class="ic"><i class="fa-regular fa-clock"></i></span>Senin–Sabtu, 08.00–20.00</p>
        ${H.wa("Halo " + SITE.name + ", saya ingin bertanya.")}` },

    { id: "jam",
      keywords: ["jam", "buka", "operasional", "tutup"],
      reply: () => `<p>${say("jam")}</p>` },

    { id: "tentang",
      keywords: ["siapa kamu", "siapa anda", "tentang", "kamu siapa", "anda siapa"],
      reply: () => `<p>${say("tentang")}</p>` }
  ]
};

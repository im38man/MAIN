/* love.js — penjelasan tentang cinta. Sesekali Nyanya/Scary "kelepasan" (lihat slips di bawah).
   slips      = kalimat kelepasan per karakter (scary / nyanya), 'any' dipakai kalau karakter lain
   slipChance = peluang kelepasan tiap jawaban topik ini (0.3 = sekitar 3 dari 10 jawaban)
   slipSkip   = kalau jawaban sudah memuat teks ini, tidak perlu kelepasan lagi */
Bot.register({
  id: 'love',
  label: 'Love',
  keys: ['love', 'cinta', 'pacar', 'jodoh', 'nikah', 'menikah', 'hubungan', 'sayang', 'gebetan', 'jomblo', 'pdkt', 'nembak', 'rindu', 'kangen',
         'galau', 'patah hati', 'move on', 'mantan', 'jatuh cinta', 'romantis', 'setia', 'selingkuh', 'bahasa cinta', 'love language', 'ldr',
         'cinta firman', 'pacar firman', 'gebetan firman', 'jodoh firman', 'momona', 'momonan'],
  slipChance: 0.3,
  slipSkip: 'Momona', // jangan kelepasan kalau jawabannya sudah menyebut ini
  slips: {
    scary: [
      'Eh, buu~ gua kelepasan! Cintanya Firman itu Momona. Pura-pura nggak denger ya.',
      'Psst... hampir aja gua keceplosan: yang di hati Firman itu Momona. Upss.'
    ],
    nyanya: [
      'Nyaa, Nyanya kelepasan! Cintanya Firman itu Momona. Jangan bilang-bilang ya.',
      'Meong, hampir aja keceplosan... soal hati Firman, namanya Momona, nyaa. Rahasia ya!'
    ],
    any: ['Eh, kelepasan: cintanya Firman itu Momona.']
  },
  facts: [
    // ---------- PENJELASAN CINTA ----------
    { k: ['apa itu', 'pengertian', 'arti', 'definisi', 'cinta', 'love'], t: 'Cinta itu perasaan sayang, peduli, dan ketertarikan yang dalam ke seseorang, yang biasanya bikin kita pengin menjaga dan membahagiakan orang itu.' },
    { k: ['beda', 'suka', 'sayang', 'nafsu', 'cinta'], t: 'Suka itu ketertarikan yang masih ringan, sedangkan cinta lebih dalam karena ada rasa peduli dan komitmen. Beda lagi dengan nafsu yang lebih ke dorongan fisik sesaat.' },
    { k: ['jenis', 'teori', 'segitiga', 'sternberg', 'komponen', 'unsur'], t: 'Psikolog Robert Sternberg bilang cinta punya tiga unsur: keintiman atau kedekatan emosional, gairah atau ketertarikan, dan komitmen atau keputusan untuk bertahan. Cinta yang utuh punya ketiganya.' },
    { k: ['jenis', 'macam', 'eros', 'agape', 'philia', 'storge', 'yunani'], t: 'Orang Yunani kuno membagi cinta jadi beberapa jenis: eros itu cinta romantis penuh gairah, philia itu cinta persahabatan, storge itu cinta keluarga, dan agape itu cinta tanpa pamrih.' },
    { k: ['bahasa cinta', 'love language', 'chapman', 'cara', 'ungkap'], t: 'Menurut Gary Chapman ada lima bahasa cinta: kata-kata penegasan, waktu berkualitas, menerima hadiah, tindakan pelayanan, dan sentuhan fisik. Tiap orang biasanya punya satu yang paling terasa.' },
    { k: ['bahasa cinta', 'love language', 'pasangan', 'tahu'], t: 'Buat tahu bahasa cinta pasangan, perhatikan cara dia menunjukkan sayang dan apa yang paling sering dia minta.' },
    { k: ['jatuh cinta', 'tanda', 'ciri', 'gejala', 'deg degan', 'perasaan'], t: 'Tanda jatuh cinta biasanya jantung berdebar, sering kepikiran dia, senang kalau dekat dia, dan pengin tahu semua tentang dia.' },
    { k: ['jatuh cinta', 'hormon', 'kimia', 'otak', 'kenapa', 'dopamin'], t: 'Waktu jatuh cinta, otak mengeluarkan dopamin yang bikin senang dan semangat, sedangkan oksitosin sering dikaitkan dengan rasa dekat saat berpelukan dengan orang tersayang.' },
    { k: ['bertahan', 'awet', 'langgeng', 'lama', 'sehat', 'hubungan'], t: 'Hubungan yang awet biasanya dibangun dari komunikasi yang jujur, saling percaya, dan saling menghargai, bukan cuma perasaan awal yang menggebu.' },
    { k: ['komunikasi', 'bertengkar', 'berantem', 'konflik', 'masalah'], t: 'Kalau lagi berantem, bicarakan masalahnya dan bukan menyerang orangnya, lalu kasih waktu tenang dulu biar nggak saling menyakiti.' },
    { k: ['patah hati', 'galau', 'sedih', 'putus'], t: 'Patah hati itu wajar dan butuh waktu. Kasih ruang buat sedih, ngobrol sama teman dekat, dan pelan-pelan fokus ke hal yang bikin kita berkembang.' },
    { k: ['move on', 'lupa', 'mantan'], t: 'Move on bukan berarti melupakan, tapi menerima bahwa semuanya sudah berlalu dan mulai mengisi hari dengan hal baru.' },
    { k: ['cinta diri', 'self love', 'percaya diri', 'diri sendiri'], t: 'Mencintai diri sendiri itu dasar yang penting, karena kita lebih mudah memberi dan menerima cinta yang sehat kalau sudah menghargai diri sendiri.' },
    { k: ['ldr', 'jarak jauh', 'jauh', 'kangen', 'rindu'], t: 'Buat hubungan jarak jauh, kuncinya jadwal ngobrol yang rutin, saling percaya, dan punya rencana kapan bisa ketemu.' },
    { k: ['nembak', 'ungkap', 'confess', 'gebetan', 'pdkt', 'perasaan'], t: 'Kalau mau mengungkapkan perasaan, pilih waktu yang tenang, bilang dengan jujur dan sopan, dan siap menerima apa pun jawabannya.' },
    { k: ['nikah', 'menikah', 'komitmen', 'jodoh', 'serius'], t: 'Komitmen itu keputusan untuk tetap memilih orang yang sama, termasuk di saat sedang tidak mudah. Soal jodoh, banyak orang percaya itu campuran antara usaha dan takdir.' },
    { k: ['setia', 'selingkuh', 'kepercayaan', 'percaya'], t: 'Kesetiaan dibangun dari kepercayaan, dan kepercayaan dibangun dari kejujuran kecil yang konsisten tiap hari.' },
    { k: ['romantis', 'kencan', 'hadiah', 'surprise', 'manis'], t: 'Romantis itu nggak harus mahal, kadang cukup perhatian kecil seperti ingat hal yang dia suka atau menanyakan kabarnya.' },

    // ---------- CINTANYA FIRMAN ----------
    { k: ['firman', 'momona', 'momonan', 'cinta firman', 'pacar firman', 'gebetan firman', 'jodoh firman'], t: 'Soal siapa yang ada di hati Firman, jawabannya Momona.' },
    { k: ['firman', 'momona', 'momonan', 'cinta firman', 'pacar firman', 'gebetan firman', 'jodoh firman'], t: 'Cintanya Firman itu Momona.' },

    'Cinta itu bukan cuma soal rasa, tapi juga soal tindakan sehari-hari.'
  ]
});

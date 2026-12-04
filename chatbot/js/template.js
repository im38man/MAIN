/* template.js — TEMPLATE buat nambah topik baru. File ini TIDAK dimuat oleh index.html.

   Cara pakai:
   1. Copy file ini, ganti namanya, misalnya manajemen.js
   2. Hapus tanda komentar di blok Bot.register di bawah, lalu isi
   3. Daftarin di index.html (di bawah script love.js dan wisata.js):
        <script src="js/manajemen.js"></script>
   4. Refresh halaman. Topik baru langsung muncul dan bisa dijawab.

   Penjelasan field:
   id     : nama unik topik, huruf kecil tanpa spasi
   label  : nama tampilan topik, otomatis ikut jadi kata pemicu
   keys   : kata/frasa yang bikin topik ini dipilih. Cocok per kata utuh, jadi
            "trader" dan "trading" harus ditulis dua-duanya. Akhiran -nya/-lah/-kah diabaikan.
            Frasa 2 kata (misal 'stop loss') nilainya lebih tinggi dari 1 kata.
   open   : (opsional) kalimat pembuka khusus topik. Kalau user pakai karakter, gaya karakter yang menang.
   facts  : bahan jawaban. Bot ngerangkai 2-3 fakta jadi jawaban yang beda tiap kali.
              'teks biasa'                     -> fakta umum, bisa muncul di pertanyaan apa pun di topik ini
              { k:['kata1','kata2'], t:'...' } -> diprioritaskan kalau pertanyaan memuat salah satu kata di k
   Tips: tulis fakta sebagai kalimat utuh yang berdiri sendiri, 1-2 kalimat.
         {nama} otomatis diganti nama panggilan user.
   Opsional: slips + slipChance bikin karakter sesekali "kelepasan" nyebut sesuatu. Contohnya lihat love.js.
          slips: { scary:['...'], nyanya:['...'], any:['...'] }, slipChance: 0.3

Bot.register({
  id: 'manajemen',
  label: 'Manajemen',
  keys: ['manajemen', 'management', 'atur waktu', 'prioritas', 'tim', 'proyek', 'deadline'],
  facts: [
    { k: ['apa itu', 'pengertian', 'arti'], t: 'Manajemen itu cara ngatur sumber daya dan orang supaya tujuan tercapai dengan efisien.' },
    { k: ['waktu', 'prioritas', 'deadline'], t: 'Mulai dari tugas yang penting dan mendesak, baru yang lain.' },
    { k: ['tim', 'proyek'], t: 'Bagi tugas dengan jelas, tiap orang tahu tanggung jawabnya.' },
    'Evaluasi rutin bikin rencana gampang disesuaikan.'
  ]
});
*/

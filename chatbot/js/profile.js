/* profile.js — kunci jawaban tentang diri lo. Ganti isinya sesuai fakta sebenarnya. */
Bot.register({
  id: 'profile',
  label: 'Profil',
  keys: ['profil', 'profile', 'siapa kamu', 'siapa lo', 'siapa gua', 'tentang', 'kamu', 'lo', 'hobi', 'kerja', 'umur', 'asal'],
  open: ['Oke, soal gua:', 'Kenalan dulu ya,', 'Singkatnya,'],
  facts: [
    { k: ['siapa', 'tentang', 'profil'], t: '[Isi: nama dan perkenalan singkat.]' },
    { k: ['kerja', 'pekerjaan', 'profesi'], t: '[Isi: pekerjaan atau aktivitas utama.]' },
    { k: ['hobi', 'suka'], t: '[Isi: hobi, misalnya ngoding dan trading.]' },
    { k: ['asal', 'tinggal', 'domisili'], t: '[Isi: asal atau domisili.]' },
    '[Isi: fakta umum lain tentang diri lo.]'
  ]
});

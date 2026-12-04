/* trade.js — kunci jawaban seputar trading.
   keys  = kata yang bikin topik ini terpilih
   facts = bahan jawaban. String biasa = fakta umum.
           {k:[kata], t:'teks'} = fakta yang diprioritaskan kalau pertanyaan memuat kata di k */
Bot.register({
  id: 'trade',
  label: 'Trading',
  keys: ['trading', 'trade', 'trader', 'xauusd', 'btc', 'btcusd', 'gold', 'emas', 'forex', 'entry', 'stop loss', 'take profit', 'lot', 'floating', 'profit', 'loss'],
  facts: [
    { k: ['apa itu', 'pengertian', 'arti', 'definisi'], t: 'Trading itu aktivitas jual-beli aset seperti emas atau crypto buat ngambil selisih harga.' },
    { k: ['apa itu', 'pengertian', 'arti'], t: 'Beda sama investasi, trading fokusnya jangka pendek dan sering buka tutup posisi.' },
    { k: ['risiko', 'rugi', 'loss', 'bahaya'], t: 'Risiko terbesarnya itu kehilangan modal, makanya stop loss wajib dipasang tiap entry.' },
    { k: ['risiko', 'lot', 'manajemen'], t: 'Risiko per trade sebaiknya kecil, misalnya 1-2% dari saldo.' },
    { k: ['xauusd', 'gold', 'emas'], t: 'XAUUSD itu pair emas terhadap dolar, pergerakannya cepat dan volatil.' },
    { k: ['btc', 'btcusd', 'crypto'], t: 'BTCUSD jalan 24 jam, jadi harus disiplin soal jam trading biar nggak overtrade.' },
    { k: ['jurnal', 'catatan', 'evaluasi'], t: 'Jurnal trading penting buat evaluasi: catat entry, alasan, hasil, dan emosi saat itu.' },
    { k: ['psikologi', 'emosi', 'sabar', 'disiplin'], t: 'Psikologi sering lebih menentukan daripada strategi, terutama soal sabar nunggu setup.' },
    'Konsisten ngikutin rencana lebih penting daripada menang di satu trade.'
  ]
});

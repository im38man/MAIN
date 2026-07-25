// 1. Deklarasi variabel data diri
var nama = 'Muhamad Firman Hidayat';
let umur = '24 tahun';
var alamat =
'Jl.Cihampelas Gg.Swadaya III RT 08 RW 02 Kec.Coblong Kel.Cipaganti Kota Bandung ';
let hobi = 'Berenang , Sepak Bola, Gym dan Coding';
var kampusAsal = 'Universitas Winaya Mukti';
let jurusan = 'Manajemen Bisnis';
let alasanSenangProgramming =
  'karena ngoding adalah hobi saya dan saya suka membuat suatu project.';

// 2. Console.log gabungan data diri
console.log(
  'Nama saya adalah ' +
    nama +
    ', Usia saya sekarang ' +
    umur +
    ', Alamat sesuai ktp adalah ' +
    alamat +
    ', Hobi saya itu ' +
    hobi +
    ', Pendidikan terakhir saya di ' +
    kampusAsal +
    ', Jurusan yang saya ambil ialah ' +
    jurusan +
    '. Alasan saya tertarik dengan programming ' +
    alasanSenangProgramming
);

// 3. Console.log perbedaan var, let, dan const
console.log(
  'Perbedaan var, let, dan const adalah: ' +
    'var memiliki cakupan fungsi (function-scoped) dan dapat dideklarasikan ulang serta diubah nilainya. ' +
    'let memiliki cakupan blok (block-scoped) dan nilainya dapat diubah, tetapi tidak dapat dideklarasikan ulang di dalam blok yang sama. ' +
    'const juga memiliki cakupan blok (block-scoped) seperti let, namun nilainya bersifat konstan atau tetap (tidak dapat diubah dan tidak dapat dideklarasikan ulang setelah diinisialisasi).'
);

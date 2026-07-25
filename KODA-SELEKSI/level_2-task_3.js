// ==========================================
// 1. KOMENTAR SATU BARIS & MULTILINE
// ==========================================

// Comment ini sepanjang satu baris

/* Tipe data di JavaScript terbagi menjadi dua kategori besar: Tipe Data Primitif dan Tipe Data Non-Primitif (Reference).
Berikut adalah penjelasan singkatnya:
1. String: Merepresentasikan data teks (diapit tanda kutip).
2. Number: Merepresentasikan angka, baik bilangan bulat maupun desimal (floating-point).
3. BigInt: Digunakan untuk merepresentasikan angka yang sangat besar.
4. Boolean: Menyatakan nilai kebenaran (true atau false).
5. Undefined: Variabel yang telah dideklarasikan tetapi belum diberi nilai.
6. Null: Merepresentasikan nilai kosong atau ketiadaan nilai secara disengaja.
7. Symbol: Nilai unik dan primitif yang sering digunakan sebagai pengenal.
8. Object: Kumpulan data kompleks yang terdiri dari pasangan kunci dan nilai (key-value).
*/

// ==========================================
// 2. DEKLARASI & ASSIGN TIPE DATA
// ==========================================

// Tipe data String di JavaScript
const namaDepan = 'Muhamad Firman';
const namaBelakang = 'Hidayat';
let alamat = 'Jl.Cihampelas Gg.Swadaya III RT 08 RW 02';

// Tipe data Number di JavaScript
const tanggalKelahiran = '03 Agusutus 2001';
const jenisKelamin = 'Laki-laki';
let umur = '24 tahun';

// Tipe data Boolean di JavaScript
const apakahWNI = true;
const statusPernikahan = false;
let statusAktif = true;

// Tipe data Undefined di JavaScript
let hobiBaru;
let makananFavorit;
let pekerjaanImpian;

// Tipe data Null di JavaScript
const pasanganHidup = null;
const dataSuntikanVaksin = null;
let catatanTambahan = null;

// Tipe data Object di JavaScript
const dataDomisili = { kota: 'Bandung', provinsi: 'Jawa Barat' };
const hobiList = ['Berenang', 'Coding', 'Sepak Bola'];
let profilPengguna = { role: 'Admin', level: 5 };

// --- CONSOLE.LOG OUTPUT UNTUK NOMOR 2 ---
console.log('=== OUTPUT NOMOR 2 (DATA DIRI & TIPE DATA) ===');
console.log('Nama Lengkap:', namaDepan + ' ' + namaBelakang);
console.log('Alamat (let):', alamat);
console.log('Kota Domisili:', dataDomisili.kota);
console.log('Jenis Kelamin (const):', jenisKelamin);
console.log('Umur (let):', umur);
console.log('Status WNI:', apakahWNI);
console.log('Status Pernikahan:', statusPernikahan);
console.log('Pasangan Hidup:', pasanganHidup);
console.log('Hobi Utama:', hobiList[1]);
console.log('Hobi Lainya:', hobiList[0] + ',' + hobiList[2]);
console.log('\n');

// ==========================================
// 3. OPERASI MATEMATIKA
// ==========================================

const bilanganKesatu = 365;
const bilanganKedua = 25;
let hasilPerhitungan;

console.log('=== OUTPUT NOMOR 3 (OPERASI MATEMATIKA) ===');
console.log('Bilangan Kesatu:', bilanganKesatu);
console.log('Bilangan Kedua:', bilanganKedua);
console.log('----------------------------------------');

// Penjumlahan
hasilPerhitungan = bilanganKesatu + bilanganKedua;
console.log('Penjumlahan:', hasilPerhitungan);

// Pengurangan
hasilPerhitungan = bilanganKesatu - bilanganKedua;
console.log('Pengurangan:', hasilPerhitungan);

// Perkalian
hasilPerhitungan = bilanganKesatu * bilanganKedua;
console.log('Perkalian:', hasilPerhitungan);

// Pembagian
hasilPerhitungan = bilanganKesatu / bilanganKedua;
console.log('Pembagian:', hasilPerhitungan);

// ==========================================
// 1. CARA MEMBUAT CONDITIONAL (IF ELSE)
// ==========================================

/* Cara membuat conditional if-else sederhana di JavaScript:
1. Gunakan keyword `if (kondisi)` untuk memeriksa apakah suatu ekspresi bernilai benar (true).
2. Jika kondisi pada `if` bernilai salah (false), program akan menjalankan blok kode di dalam `else`.
3. Contoh struktur:
   if (kondisi) {
       // kode dijalankan jika kondisi true
   } else {
       // kode dijalankan jika kondisi false
   }
*/


// ==========================================
// 2. MENENTUKAN HURUF VOKAL ATAU KONSONAN
// ==========================================

// Contoh 1: Huruf Vokal
const hurufPertama = "a";
const hurufKecil1 = hurufPertama.toLowerCase();

// Proses kondisi untuk menentukan vokal atau konsonan
if (hurufKecil1 === "a" || hurufKecil1 === "i" || hurufKecil1 === "u" || hurufKecil1 === "e" || hurufKecil1 === "o") {
    console.log(hurufPertama + " adalah huruf vokal");
} else {
    console.log(hurufPertama + " adalah huruf konsonan");
}


// Contoh 2: Huruf Konsonan
const hurufKedua = "b";
const hurufKecil2 = hurufKedua.toLowerCase();

// Proses kondisi untuk menentukan vokal atau konsonan
if (hurufKecil2 === "a" || hurufKecil2 === "i" || hurufKecil2 === "u" || hurufKecil2 === "e" || hurufKecil2 === "o") {
    console.log(hurufKedua + " adalah huruf vokal");
} else {
    console.log(hurufKedua + " adalah huruf konsonan");
}
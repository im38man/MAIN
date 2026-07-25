// ==========================================
// 1. PENGERTIAN PERULANGAN (LOOPING) & SYNTAX
// ==========================================

/* Apa yang dimaksud dengan "perulangan" atau "looping"?
Looping adalah fitur dalam pemrograman yang digunakan untuk mengeksekusi blok kode yang sama secara berulang-ulang kali berdasarkan kondisi tertentu, sehingga kita tidak perlu menulis kode yang berulang secara manual.

Contoh syntax looping di JavaScript:

- For Loop:
  for (let i = 0; i < 5; i++) {
      console.log(i);
  }

- While Loop:
  let i = 0;
  while (i < 5) {
      console.log(i);
      i++;
  }

- Do While Loop:
  let i = 0;
  do {
      console.log(i);
      i++;
  } while (i < 5);
*/

// ==========================================
// 2. LOOPING ANGKA DARI 99 SAMPAI 89
// ==========================================

// Menggunakan for loop untuk mencetak angka secara menurun dari 99 ke 89
for (let i = 99; i >= 89; i--) {
  console.log(i);
}

// ==========================================
// 3. LOOPING DARI 18 HINGGA 3 DENGAN KONDISI
// ==========================================

for (let i = 18; i >= 3; i--) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("fizzbuzz");
    } else if (i % 3 === 0) {
        console.log("buzz");
    } else if (i % 5 === 0) {
        console.log("fizz");
    } else {
        console.log(i);
    }
}
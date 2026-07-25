function triangle(n) {
  // Validasi apakah parameter adalah tipe data number dan bernilai positif (> 0)
  if (typeof n !== 'number' || isNaN(n) || n <= 0) {
    return 'Parameter harus bertipe data nomor dan harus nomor positif';
  }

  let hasil = '';

  // Loop untuk setiap baris dari 1 sampai n
  for (let i = 1; i <= n; i++) {
    let baris = [];

    // Loop untuk membuat deret angka pada setiap baris
    for (let j = 1; j <= i; j++) {
      baris.push(j);
    }

    // Menggabungkan angka dengan spasi dan menambahkannya ke hasil dengan baris baru
    hasil += baris.join(' ') + '\n';
  }

  return hasil.trim();
}

// --- Contoh Pengujian ---
console.log(triangle('abc'));
// Output: Parameter harus bertipe data nomor dan harus nomor positif

console.log(triangle(-1));
// Output: Parameter harus bertipe data nomor dan harus nomor positif

console.log(triangle(1));
// Output: 1

console.log(triangle(2));
// Output:
// 1
// 1 2

console.log(triangle(5));
// Output:
// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5

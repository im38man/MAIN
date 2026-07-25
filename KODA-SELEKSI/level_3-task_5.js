function countArray(arr) {
  // Memeriksa apakah parameter kosong atau bukan array
  if (!Array.isArray(arr) || arr.length === 0) {
      return 0;
  }

  // Menggunakan method reduce untuk mengalikan semua elemen di dalam array
  return arr.reduce((accumulator, currentValue) => accumulator * currentValue, 1);
}

// --- Contoh Pengujian Ini dikali ya jadi outputna begitu ---
console.log(countArray([1, 2, 3, 4, 5])); 
// Output : 120

console.log(countArray([2, 2, 2, 2, 2])); 
// Output : 32
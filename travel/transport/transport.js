/* ===== DATA TRANSPORT — edit/tambah armada di sini =====
   type : Mobil | Minibus | Bus | VIP (bebas, otomatis jadi filter)
   price: harga per hari (Rupiah), sudah termasuk sopir
   desc : deskripsi untuk halaman detail
   Daftar "termasuk" dan "tidak termasuk" di bawah berlaku untuk semua armada
   (bisa ditimpa per armada dengan menambah field include / exclude). */

const TRANSPORT_INCLUDE = ["Sopir berpengalaman", "Armada bersih dan terawat", "AC", "Asuransi kendaraan", "Air mineral"];
const TRANSPORT_EXCLUDE = ["BBM", "Tol dan parkir", "Biaya makan dan penginapan sopir (menginap)", "Overtime di atas 12 jam", "Tip sopir"];

const TRANSPORTS = [
  { id: "avanza", name: "Toyota Avanza", type: "Mobil", capacity: 6, price: 550000, unit: "per hari",
    image: "https://picsum.photos/seed/car1/900/600",
    desc: "Mobil keluarga ekonomis untuk perjalanan kota dan wisata kecil. Lincah di jalan sempit dan hemat bahan bakar.",
    features: ["AC", "Sopir", "Bagasi sedang"] },
  { id: "innova", name: "Toyota Innova Reborn", type: "Mobil", capacity: 7, price: 750000, unit: "per hari",
    image: "https://picsum.photos/seed/car2/900/600",
    desc: "Pilihan nyaman untuk perjalanan jauh dengan kabin luas dan suspensi empuk.",
    features: ["AC", "Sopir", "Kursi nyaman"] },
  { id: "hiace", name: "Toyota Hiace Commuter", type: "Minibus", capacity: 15, price: 1300000, unit: "per hari",
    image: "https://picsum.photos/seed/car3/900/600",
    desc: "Cocok untuk rombongan keluarga besar atau kantor dengan bagasi yang luas.",
    features: ["AC", "Sopir", "Bagasi luas"] },
  { id: "hiace-premio", name: "Hiace Premio", type: "VIP", capacity: 12, price: 1750000, unit: "per hari",
    image: "https://picsum.photos/seed/car4/900/600",
    desc: "Kabin premium dengan kursi captain, ideal untuk tamu VIP atau perjalanan panjang yang butuh kenyamanan lebih.",
    features: ["Kursi captain", "Wi-Fi", "USB charger"] },
  { id: "medium-bus", name: "Medium Bus", type: "Bus", capacity: 31, price: 2400000, unit: "per hari",
    image: "https://picsum.photos/seed/car5/900/600",
    desc: "Bus ukuran sedang untuk study tour, gathering, dan rombongan menengah.",
    features: ["AC", "Karaoke", "Reclining seat"] },
  { id: "big-bus", name: "Big Bus Pariwisata", type: "Bus", capacity: 50, price: 3600000, unit: "per hari",
    image: "https://picsum.photos/seed/car6/900/600",
    desc: "Bus besar untuk rombongan sekolah, instansi, dan wisata religi dengan bagasi besar.",
    features: ["AC", "Audio", "Bagasi besar"] }
];

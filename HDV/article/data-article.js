/* =====================================================================
   DATA ARTIKEL - semua isi article.html diedit di file ini saja.

   Isi artikel ditulis per blok. Satu blok = 1 gambar + caption + link:

       {
           img:     "https://link-gambar.jpg",
           caption: ["Paragraf 1.", "Paragraf 2."],
           links: [
               { label: "Tombol 1", url: "https://link-1.com" },
               { label: "Tombol 2", url: "https://link-2.com" }
           ]
       },

   Tambah blok: copy satu blok, tempel di bawahnya, lalu ganti isinya.
   Tampilan: PC 4 blok per baris, tablet 2, HP 1.

   img      : link gambar (https://...) atau file lokal ("../img/foto.jpg")
   caption  : 1 paragraf -> "Teks."   banyak -> ["Paragraf 1.", "Paragraf 2."]
   links    : boleh 1 atau banyak tombol, pisahkan dengan koma.
              Tulis links: [] kalau blok itu tidak perlu tombol
   region   : "Japan", "China", "Korea", "Indonesia", "Russian", atau ""
   id       : unik tanpa spasi, contoh "berita-3"

   Artikel baru: copy satu artikel penuh, tempel paling atas.
   Pisahkan tiap blok dengan koma. Tanda kutip di dalam teks ditulis \"
   ===================================================================== */

const articleData = [
    {
        id: "key-1",
        title: "",
        subtitle: "",
        region: "Japan",
        blocks: [
            {
                img:     "images/.png",
                caption: ["", ""],
				links: [
					{ label: "Embed", url: "" }
				]
            }
        ]
    }
];

// CONTOH DATA MODEL - ganti dengan data kamu sendiri.
// Foto contoh memakai gambar SVG bawaan (tidak butuh file di folder img).
const _photo = (c1, c2, label) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
    '<rect width="300" height="400" fill="url(#g)"/><circle cx="150" cy="150" r="58" fill="rgba(255,255,255,.35)"/>' +
    '<rect x="80" y="225" width="140" height="130" rx="60" fill="rgba(255,255,255,.35)"/>' +
    '<text x="150" y="385" font-family="sans-serif" font-size="22" fill="#fff" text-anchor="middle">' + label + '</text></svg>');

const rawModels = [
    {
        name: "Mika Tanaka",
        altName: "-",
        favorite: true,
        badge: "Top Pick",
        studioBadge: "Studio Alpha",
        photo: [_photo('#e94560', '#0f3460', 'Mika'), _photo('#0f3460', '#e94560', 'Mika 2')],
        region: "Japan",
        city: "Tokyo",
        birthday: "1998-04-12",
        height: 160,
        weight: 46,
        measurements: "84-58-86",
        cupSize: "C",
        bloodType: "A",
        studio: "Studio Alpha",
        debutYear: 2018,
        languages: ["Japanese", "English"],
        tags: ["Drama", "Romance"],
        instagram: "@mika.example",
        twitter: "@mika_example",
        bio: [
            "Example profile. Replace this with your own notes about the model.",
            "Second paragraph is optional."
        ],
        buttons: [
            { text: "Official Site", bg: "#e94560", color: "#ffffff", link: "https://example.com" },
            { text: "Fan Page", bg: "#8B0000", color: "#ffffff", link: "https://example.com/fans" }
        ],
        // Baris yang kamu tulis di sini DIPAKAI, walau judulnya sama dengan video di data.js.
        // Video lain dari data.js masuk otomatis ke tabel ini.
        dataTable: [
            {
                img: "",
                link: "player.html?id=contoh-video-1",
                code: "MIKA-001",
                date: "2026-12-10",
                deskripsi: "Contoh Video Pertama",
                ket: "Edited by me in lovely.js"
            }
        ]
    },
    {
        // Nama lain dari Mika Tanaka. Digabung lewat same.js (lihat same.js)
        name: "Mika T.",
        altName: "-",
        favorite: false,
        badge: "",
        studioBadge: "",
        photo: [_photo('#16213e', '#e94560', 'Mika T.')],
        region: "Japan",
        city: "-",
        birthday: "1998-04-12",
        height: 160,
        weight: 46,
        measurements: "-",
        cupSize: "-",
        bloodType: "A",
        studio: "Studio Alpha",
        debutYear: 2018,
        languages: ["Japanese"],
        tags: ["Pop"],
        instagram: "-",
        twitter: "-",
        bio: ["Stage name of Mika Tanaka."],
        buttons: [],
        dataTable: []
    },
    {
        name: "Sora Kim",
        altName: ["Sora K."],
        favorite: false,
        badge: "",
        studioBadge: "",
        photo: [_photo('#1a1a2e', '#0f3460', 'Sora')],
        region: "South Korea",
        city: "Seoul",
        birthday: "2000-09-03",
        height: 165,
        weight: 48,
        measurements: "-",
        cupSize: "-",
        bloodType: "O",
        studio: "Studio Beta",
        debutYear: 2020,
        languages: ["Korean", "English"],
        tags: ["Comedy", "Pop"],
        instagram: "@sora.example",
        twitter: "-",
        bio: ["Example profile for a second model."],
        buttons: [],
        dataTable: []
    },
    {
        name: "Anna Petrova",
        altName: "-",
        favorite: true,
        badge: "",
        studioBadge: "",
        photo: [_photo('#0f3460', '#16213e', 'Anna')],
        region: "Russia",
        city: "Moscow",
        birthday: "1996-01-25",
        height: 172,
        weight: 52,
        measurements: "-",
        cupSize: "-",
        bloodType: "-",
        studio: "Studio Gamma",
        debutYear: 2016,
        languages: ["Russian", "English"],
        tags: ["Drama"],
        instagram: "-",
        twitter: "-",
        bio: ["Example profile for a third model."],
        buttons: [],
        dataTable: []
    }
];

function makeSlug(text) {
    return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function calcAge(birthday) {
    const b = new Date(birthday);
    const t = new Date();
    let age = t.getFullYear() - b.getFullYear();
    const m = t.getMonth() - b.getMonth();
    if (m < 0 || (m === 0 && t.getDate() < b.getDate())) age--;
    return age;
}

const modelDatabase = rawModels
    .map(m => ({
        ...m,
        slug: makeSlug(m.name),
        age: calcAge(m.birthday),
        social: { instagram: m.instagram, twitter: m.twitter }
    }))
    .sort((a, b) => new Date(b.birthday) - new Date(a.birthday));

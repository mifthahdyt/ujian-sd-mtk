/**
 * DATA 20 SOAL UJIAN ONLINE — IPAS KELAS IV / FASE B (KURIKULUM MERDEKA)
 * Sumber: Paket_SAS_IPAS_Kelas_IV.pdf
 */

const SINJAI_MAP_SVG = `
<svg viewBox="0 0 540 270" role="img" aria-label="Peta Skematis Posisi Kabupaten Sinjai">
  <rect x="6" y="6" width="528" height="258" rx="14" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="2" />
  <text x="270" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">
    PETA SKEMATIS POSISI KABUPATEN SINJAI
  </text>

  <!-- Kompas Utara -->
  <g transform="translate(478, 52)">
    <circle cx="0" cy="0" r="20" fill="#FFFFFF" stroke="#2563EB" stroke-width="2" />
    <polygon points="0,-14 6,4 0,0 -6,4" fill="#DC2626" />
    <text x="0" y="15" text-anchor="middle" font-size="9" font-weight="800" fill="#0F172A">U</text>
  </g>

  <!-- Kabupaten Bone (Atas) -->
  <rect x="175" y="42" width="190" height="44" rx="8" fill="#FEF08A" stroke="#CA8A04" stroke-width="2" />
  <text x="270" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="#1E293B">KABUPATEN BONE</text>

  <!-- Kabupaten Gowa (Kiri / Barat) -->
  <rect x="24" y="104" width="145" height="62" rx="8" fill="#BBF7D0" stroke="#16A34A" stroke-width="2" />
  <text x="96.5" y="139" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E293B">KABUPATEN GOWA</text>

  <!-- Kabupaten Sinjai (Tengah) -->
  <rect x="190" y="104" width="160" height="62" rx="8" fill="#BFDBFE" stroke="#2563EB" stroke-width="2.5" />
  <text x="270" y="139" text-anchor="middle" font-size="12" font-weight="900" fill="#1E3A8A">KABUPATEN SINJAI</text>

  <!-- Teluk Bone (Kanan / Timur) -->
  <rect x="370" y="104" width="146" height="62" rx="8" fill="#93C5FD" stroke="#1D4ED8" stroke-width="2" stroke-dasharray="5,3" />
  <text x="443" y="139" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E293B">TELUK BONE</text>

  <!-- Kabupaten Bulukumba & Bantaeng (Bawah) -->
  <rect x="145" y="184" width="250" height="46" rx="8" fill="#FDE68A" stroke="#D97706" stroke-width="2" />
  <text x="270" y="205" text-anchor="middle" font-size="11" font-weight="800" fill="#1E293B">KABUPATEN BULUKUMBA</text>
  <text x="270" y="220" text-anchor="middle" font-size="11" font-weight="800" fill="#1E293B">DAN KABUPATEN BANTAENG</text>

  <text x="270" y="250" text-anchor="middle" font-size="10.5" font-style="italic" fill="#475569">
    Catatan: Peta skematis untuk latihan membaca arah (Utara di atas), tidak menunjukkan skala sebenarnya.
  </text>
</svg>
`;

const EXAM_CONFIG = {
  subject: "IPAS Kelas IV / Fase B",
  durationSeconds: 30 * 60, // 1.800 detik = 30 menit
  totalQuestions: 20,
  pointsPerQuestion: 5
};

const QUESTIONS = [
  {
    id: 1,
    type: "single",
    typeLabel: "Pilihan Ganda",
    topic: "Pengelolaan Uang & Kebutuhan",
    prompt: "Rani ingin membeli perlengkapan sekolah. Ia membutuhkan 2 buku tulis seharga Rp5.000,00 per buku, 1 pensil seharga Rp3.000,00, dan 1 penggaris seharga Rp4.000,00. Rani telah memiliki tabungan Rp12.000,00. Berapa rupiah lagi yang harus ditabung Rani agar dapat membeli semua perlengkapan tersebut?",
    options: [
      { key: "A", text: "Rp4.000,00" },
      { key: "B", text: "Rp5.000,00" },
      { key: "C", text: "Rp6.000,00" },
      { key: "D", text: "Rp7.000,00" }
    ],
    correctAnswer: "B",
    explanation: "Harga 2 buku tulis adalah 2 × Rp5.000,00 = Rp10.000,00. Ditambah pensil Rp3.000,00 dan penggaris Rp4.000,00, total belanja adalah Rp10.000,00 + Rp3.000,00 + Rp4.000,00 = Rp17.000,00. Karena Rani sudah punya tabungan Rp12.000,00, kekurangannya adalah Rp17.000,00 − Rp12.000,00 = Rp5.000,00."
  },
  {
    id: 2,
    type: "single",
    typeLabel: "Pilihan Ganda",
    topic: "Peta & Arah Mata Angin",
    visualSvg: SINJAI_MAP_SVG,
    prompt: "Pada peta skematis di atas, wilayah yang berada di sebelah barat Kabupaten Sinjai adalah ....",
    options: [
      { key: "A", text: "Kabupaten Bone" },
      { key: "B", text: "Kabupaten Gowa" },
      { key: "C", text: "Teluk Bone" },
      { key: "D", text: "Kabupaten Bulukumba" }
    ],
    correctAnswer: "B",
    explanation: "Pada peta, arah utara berada di bagian atas. Dengan demikian, sisi kiri menunjukkan arah barat. Kabupaten Gowa berada di sebelah kiri Kabupaten Sinjai, sehingga letaknya berada di sebelah barat Sinjai."
  },
  {
    id: 3,
    type: "single",
    typeLabel: "Pilihan Ganda",
    topic: "Perubahan Wujud Zat & Kalor",
    prompt: "Ibu memanaskan air dalam panci hingga muncul uap dari permukaannya. Setelah beberapa saat, jumlah air di dalam panci berkurang. Kesimpulan yang tepat tentang peristiwa tersebut adalah ....",
    options: [
      { key: "A", text: "Air menguap karena menerima kalor dari panas api." },
      { key: "B", text: "Air membeku karena kehilangan kalor." },
      { key: "C", text: "Air mengembun karena menerima kalor." },
      { key: "D", text: "Air mencair karena terkena udara dingin." }
    ],
    correctAnswer: "A",
    explanation: "Ketika air dipanaskan, air menerima kalor. Sebagian air berubah dari wujud cair menjadi gas atau uap air. Perubahan dari cair menjadi gas disebut menguap, sehingga jumlah air cair di panci berkurang."
  },
  {
    id: 4,
    type: "single",
    typeLabel: "Pilihan Ganda",
    topic: "Jenis Gaya",
    prompt: "Perhatikan kegiatan berikut: (1) menarik ketapel, (2) mendekatkan magnet ke paku, dan (3) mengayuh sepeda. Urutan jenis gaya yang bekerja pada ketiga kegiatan tersebut adalah ....",
    options: [
      { key: "A", text: "gaya gesek, gaya gravitasi, dan gaya magnet" },
      { key: "B", text: "gaya otot, gaya pegas, dan gaya magnet" },
      { key: "C", text: "gaya pegas, gaya magnet, dan gaya otot" },
      { key: "D", text: "gaya magnet, gaya otot, dan gaya gravitasi" }
    ],
    correctAnswer: "C",
    explanation: "Ketapel menggunakan karet elastis yang melontarkan benda sehingga bekerja gaya pegas. Magnet menarik paku karena gaya magnet. Mengayuh sepeda menggunakan tenaga otot kaki sehingga bekerja gaya otot."
  },
  {
    id: 5,
    type: "multiple",
    typeLabel: "Pilihan Ganda Kompleks",
    topic: "Pengelolaan Uang Bijak",
    prompt: "Dina mendapat uang saku Rp10.000,00. Tindakan yang menunjukkan pengelolaan uang secara bijak adalah ....",
    options: [
      { key: "A", text: "menyisihkan sebagian uang untuk ditabung" },
      { key: "B", text: "menghabiskan seluruh uang untuk membeli jajanan yang tidak diperlukan" },
      { key: "C", text: "mencatat uang yang digunakan agar pengeluaran dapat diketahui" },
      { key: "D", text: "membandingkan harga sebelum membeli perlengkapan sekolah" }
    ],
    correctAnswer: ["A", "C", "D"],
    explanation: "Menyisihkan uang untuk ditabung, mencatat pengeluaran, dan membandingkan harga sebelum membeli adalah kebiasaan bijak. Menghabiskan uang untuk jajanan yang tidak perlu sebaiknya dihindari."
  },
  {
    id: 6,
    type: "multiple",
    typeLabel: "Pilihan Ganda Kompleks",
    topic: "Peta Konvensional & Peta Digital",
    prompt: "Pernyataan yang benar tentang penggunaan peta konvensional dan peta digital adalah ....",
    options: [
      { key: "A", text: "judul peta menunjukkan wilayah atau tema yang dipetakan" },
      { key: "B", text: "simbol peta digunakan untuk mewakili objek tertentu" },
      { key: "C", text: "skala menunjukkan perbandingan jarak pada peta dengan jarak sebenarnya" },
      { key: "D", text: "peta digital tidak dapat membantu pengguna menemukan rute" }
    ],
    correctAnswer: ["A", "B", "C"],
    explanation: "Judul peta menunjukkan wilayah/tema, simbol mewakili objek, dan skala membandingkan jarak pada peta dengan jarak sebenarnya. Peta digital justru membantu menunjukkan lokasi dan rute sehingga pernyataan D tidak tepat."
  },
  {
    id: 7,
    type: "multiple",
    typeLabel: "Pilihan Ganda Kompleks",
    topic: "Pelepasan Kalor",
    prompt: "Peristiwa yang melepaskan kalor ke lingkungan adalah ....",
    options: [
      { key: "A", text: "titik-titik air terbentuk di bagian luar gelas berisi es" },
      { key: "B", text: "air berubah menjadi es di dalam freezer" },
      { key: "C", text: "kapur barus lama-kelamaan berubah menjadi gas" },
      { key: "D", text: "es batu berubah menjadi air" }
    ],
    correctAnswer: ["A", "B"],
    explanation: "Titik air di luar gelas es terjadi karena mengembun (melepaskan kalor) dan air menjadi es di freezer adalah membeku (melepaskan kalor). Menyublim dan mencair memerlukan penyerapan kalor."
  },
  {
    id: 8,
    type: "multiple",
    typeLabel: "Pilihan Ganda Kompleks",
    topic: "Pengaruh Gaya",
    prompt: "Perhatikan peristiwa berikut. Pengaruh gaya terhadap benda ditunjukkan oleh pernyataan ....",
    options: [
      { key: "A", text: "bola yang diam menjadi bergerak setelah ditendang" },
      { key: "B", text: "bola berubah arah setelah dipantulkan" },
      { key: "C", text: "tanah liat berubah bentuk ketika ditekan" },
      { key: "D", text: "buku yang diam di atas meja selalu berubah bentuk tanpa diberi gaya" }
    ],
    correctAnswer: ["A", "B", "C"],
    explanation: "Gaya dapat membuat benda diam bergerak, mengubah arah gerak, dan mengubah bentuk benda (seperti menekan tanah liat). Buku yang diam tidak berubah bentuk tanpa diberi gaya."
  },
  {
    id: 9,
    type: "matching",
    typeLabel: "Menjodohkan",
    topic: "Fungsi Uang",
    prompt: "Pasangkan fungsi uang dengan contoh penggunaannya.",
    items: [
      { id: "1", label: "1. Alat tukar" },
      { id: "2", label: "2. Satuan hitung" },
      { id: "3", label: "3. Penyimpan nilai" }
    ],
    choices: [
      { key: "A", text: "A. Menyimpan sebagian uang saku untuk digunakan nanti." },
      { key: "B", text: "B. Membayar roti yang dibeli di toko." },
      { key: "C", text: "C. Membandingkan harga dua buah buku." }
    ],
    correctAnswer: { "1": "B", "2": "C", "3": "A" },
    explanation: "Alat tukar dipakai untuk membayar barang (1-B), satuan hitung untuk menyatakan/membandingkan harga (2-C), dan penyimpan nilai untuk disimpan demi kebutuhan mendatang (3-A)."
  },
  {
    id: 10,
    type: "matching",
    typeLabel: "Menjodohkan",
    topic: "Unsur Peta",
    prompt: "Pasangkan unsur peta dengan kegunaannya.",
    items: [
      { id: "1", label: "1. Judul peta" },
      { id: "2", label: "2. Skala" },
      { id: "3", label: "3. Simbol" },
      { id: "4", label: "4. Arah mata angin" }
    ],
    choices: [
      { key: "A", text: "A. Menunjukkan perbandingan jarak pada peta dan jarak sebenarnya." },
      { key: "B", text: "B. Menunjukkan arah utara, selatan, timur, dan barat." },
      { key: "C", text: "C. Memberi informasi tentang wilayah atau tema peta." },
      { key: "D", text: "D. Mewakili objek tertentu, misalnya jalan atau sekolah." }
    ],
    correctAnswer: { "1": "C", "2": "A", "3": "D", "4": "B" },
    explanation: "Judul peta memberi informasi wilayah/tema (1-C), skala menunjukkan perbandingan jarak (2-A), simbol mewakili objek (3-D), dan arah mata angin menunjukkan arah (4-B)."
  },
  {
    id: 11,
    type: "matching",
    typeLabel: "Menjodohkan",
    topic: "Perubahan Wujud Zat & Kalor",
    prompt: "Pasangkan perubahan wujud zat dengan proses kalor yang terjadi. Pilihan dapat digunakan lebih dari satu kali.",
    items: [
      { id: "1", label: "1. Mencair" },
      { id: "2", label: "2. Membeku" },
      { id: "3", label: "3. Menguap" },
      { id: "4", label: "4. Mengembun" },
      { id: "5", label: "5. Menyublim" }
    ],
    choices: [
      { key: "A", text: "A. Menyerap kalor" },
      { key: "B", text: "B. Melepaskan kalor" }
    ],
    correctAnswer: { "1": "A", "2": "B", "3": "A", "4": "B", "5": "A" },
    explanation: "Mencair (padat ke cair), menguap (cair ke gas), dan menyublim (padat ke gas) merupakan proses menyerap kalor (A). Membeku (cair ke padat) dan mengembun (gas ke cair) melepaskan kalor (B)."
  },
  {
    id: 12,
    type: "matching",
    typeLabel: "Menjodohkan",
    topic: "Jenis & Pengaruh Gaya",
    prompt: "Pasangkan jenis gaya dengan pengaruh atau contohnya.",
    items: [
      { id: "1", label: "1. Gaya pegas" },
      { id: "2", label: "2. Gaya magnet" },
      { id: "3", label: "3. Gaya gravitasi" },
      { id: "4", label: "4. Gaya gesek" }
    ],
    choices: [
      { key: "A", text: "A. Menarik benda berbahan besi tanpa menyentuhnya." },
      { key: "B", text: "B. Membuat benda jatuh ke permukaan bumi." },
      { key: "C", text: "C. Menghambat gerak benda yang bergesekan." },
      { key: "D", text: "D. Melontarkan benda ketika karet ketapel dilepaskan." }
    ],
    correctAnswer: { "1": "D", "2": "A", "3": "B", "4": "C" },
    explanation: "Gaya pegas melontarkan benda dari ketapel (1-D), gaya magnet menarik besi (2-A), gaya gravitasi menarik benda ke bumi (3-B), dan gaya gesek menghambat gerak (4-C)."
  },
  {
    id: 13,
    type: "short",
    typeLabel: "Isian Singkat",
    topic: "Operasi Hitung Uang",
    prompt: "Di koperasi sekolah, harga sebuah buku tulis Rp6.000,00, sebuah pulpen Rp4.000,00, dan sebuah penghapus Rp2.500,00. Jika Siti membayar dengan uang Rp20.000,00, berapa uang kembalian yang diterima Siti?",
    placeholder: "Contoh: Rp7.500,00",
    acceptedAnswers: ["rp7.500,00", "rp7.500", "rp 7.500,00", "rp 7.500", "7.500", "7500"],
    correctDisplay: "Rp7.500,00",
    explanation: "Total harga belanja = Rp6.000,00 + Rp4.000,00 + Rp2.500,00 = Rp12.500,00. Uang kembalian Siti = Rp20.000,00 − Rp12.500,00 = Rp7.500,00."
  },
  {
    id: 14,
    type: "short",
    typeLabel: "Isian Singkat",
    topic: "Skala Peta",
    prompt: "Pada peta latihan, jarak antara Kecamatan Sinjai Timur dan sebuah tempat tujuan digambar 3 cm. Skala peta adalah 1 : 200.000. Berapa jarak sebenarnya antara kedua tempat tersebut dalam kilometer?",
    placeholder: "Contoh: 6 km",
    acceptedAnswers: ["6 km", "6km", "6 kilometer", "6"],
    correctDisplay: "6 km",
    explanation: "Jarak sebenarnya = 3 cm × 200.000 = 600.000 cm. Karena 100.000 cm = 1 km, maka 600.000 cm ÷ 100.000 = 6 km."
  },
  {
    id: 15,
    type: "short",
    typeLabel: "Isian Singkat",
    topic: "Perubahan Wujud Zat",
    prompt: "Air dimasukkan ke dalam freezer. Setelah beberapa jam, air berubah menjadi es. Perubahan wujud zat tersebut disebut ....",
    placeholder: "Tuliskan nama perubahan wujud zat",
    acceptedAnswers: ["membeku"],
    correctDisplay: "Membeku",
    explanation: "Perubahan wujud dari zat cair menjadi zat padat akibat melepaskan kalor di dalam freezer disebut membeku."
  },
  {
    id: 16,
    type: "short",
    typeLabel: "Isian Singkat",
    topic: "Gaya Gesek",
    prompt: "Sebuah mobil mainan didorong pada lantai licin dan lantai kasar dengan dorongan yang hampir sama. Mobil mainan bergerak lebih lambat di lantai kasar karena gaya gesek pada lantai kasar lebih .... daripada di lantai licin.",
    placeholder: "Tuliskan jawaban singkat",
    acceptedAnswers: ["besar", "lebih besar"],
    correctDisplay: "Besar",
    explanation: "Permukaan kasar memiliki gaya gesek yang lebih besar dibandingkan permukaan licin sehingga menghambat gerak mobil mainan lebih kuat."
  },
  {
    id: 17,
    type: "essay",
    typeLabel: "Esai",
    topic: "Perencanaan Keuangan",
    prompt: "Raka memiliki uang Rp40.000,00. Ia perlu membeli buku tulis seharga Rp12.000,00 dan pensil seharga Rp4.000,00. Ia juga perlu menyisihkan Rp8.000,00 untuk kebutuhan makan. Raka ingin membeli mainan seharga Rp30.000,00. Susunlah rencana penggunaan uang Raka secara bijak. Jelaskan apa yang sebaiknya dilakukan terhadap keinginan membeli mainan dan apa dampak rencana tersebut.",
    placeholder: "Tuliskan rencana penggunaan uang, sikap terhadap mainan, dan dampaknya...",
    keywords: ["24.000", "24000", "16.000", "16000", "14.000", "14000", "tabung", "kebutuhan", "mainan"],
    correctDisplay: "Dahulukan kebutuhan (Rp24.000,00), simpan sisa Rp16.000,00, tabung lagi Rp14.000,00 untuk mainan Rp30.000,00; kebutuhan terpenuhi dan belajar menabung.",
    explanation: "Kebutuhan Raka adalah buku (Rp12.000,00) + pensil (Rp4.000,00) + makan (Rp8.000,00) = Rp24.000,00. Sisa uang dari Rp40.000,00 adalah Rp16.000,00. Karena harga mainan Rp30.000,00, Raka menunda beli mainan dan menabung Rp14.000,00 lagi. Dampaknya kebutuhan utama terpenuhi dan Raka belajar mengelola uang."
  },
  {
    id: 18,
    type: "essay",
    typeLabel: "Esai",
    topic: "Peta & Arah Mata Angin",
    visualSvg: SINJAI_MAP_SVG,
    prompt: "Jelaskan dua kelebihan peta konvensional dan dua kelebihan peta digital. Berdasarkan peta skematis Kabupaten Sinjai pada soal nomor 2, jelaskan pula arah umum dari Kabupaten Sinjai menuju Kabupaten Gowa dan bagaimana arah tersebut diketahui dari peta.",
    placeholder: "Tuliskan kelebihan peta konvensional, peta digital, serta arah Sinjai ke Gowa...",
    keywords: ["konvensional", "digital", "barat", "gowa", "sinjai", "utara", "kiri"],
    correctDisplay: "Peta konvensional tanpa baterai/internet & menyeluruh; peta digital ada rute/lokasi; arah Sinjai ke Gowa ke barat (di sebelah kiri peta, utara di atas).",
    explanation: "Peta konvensional dapat dibaca tanpa baterai/internet dan terlihat menyeluruh di kertas. Peta digital membantu mencari rute/lokasi dan mudah diperbarui. Pada peta skematis, Gowa berada di sebelah kiri/barat Sinjai karena arah utara berada di bagian atas."
  },
  {
    id: 19,
    type: "essay",
    typeLabel: "Esai",
    topic: "Hubungan Kalor & Perubahan Wujud Zat",
    prompt: "Dalam percobaan, es batu diletakkan di tempat hangat hingga menjadi air. Air kemudian dipanaskan hingga menghasilkan uap. Uap menyentuh tutup panci yang dingin dan berubah menjadi titik-titik air. Ketika air dimasukkan ke freezer, air berubah menjadi es. Buatlah kesimpulan tentang hubungan kalor dengan perubahan wujud zat berdasarkan seluruh pengamatan tersebut.",
    placeholder: "Tuliskan kesimpulan hubungan kalor dan perubahan wujud zat...",
    keywords: ["kalor", "mencair", "menguap", "mengembun", "membeku", "menyerap", "melepaskan"],
    correctDisplay: "Perubahan wujud zat terjadi karena menerima atau melepaskan kalor: mencair & menguap menyerap kalor, sedangkan mengembun & membeku melepaskan kalor.",
    explanation: "Es mencair dan air menguap terjadi karena menerima kalor, sedangkan uap mengembun dan air membeku terjadi karena melepaskan kalor. Jadi, kalor yang diterima atau dilepaskan memengaruhi perubahan wujud zat."
  },
  {
    id: 20,
    type: "essay",
    typeLabel: "Esai",
    topic: "Jenis Gaya & Pengaruhnya",
    prompt: "Saat berolahraga, Beni menendang bola sehingga bola bergerak ke arah gawang. Bola yang menggelinding di rumput kasar menjadi lebih lambat. Bola yang ditendang tinggi akhirnya jatuh ke tanah. Ketika membersihkan perlengkapan olahraga, Beni juga meremas spons hingga bentuknya berubah. Sebutkan jenis gaya yang bekerja pada peristiwa-peristiwa tersebut dan jelaskan pengaruh gaya terhadap gerak, arah, atau bentuk benda.",
    placeholder: "Tuliskan jenis gaya dan pengaruhnya pada setiap peristiwa...",
    keywords: ["otot", "gesek", "gravitasi", "gerak", "arah", "bentuk", "spons", "bola"],
    correctDisplay: "Gaya otot (menendang & meremas spons), gaya gesek (memperlambat di rumput), gaya gravitasi (menarik jatuh ke tanah); memengaruhi gerak, arah, dan bentuk benda.",
    explanation: "Gaya otot bekerja saat menendang bola (menggerakkan dan mengarahkan) serta meremas spons (mengubah bentuk). Gaya gesek memperlambat bola di rumput, dan gaya gravitasi menarik bola jatuh ke tanah."
  }
];

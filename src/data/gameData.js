// Konfigurasi data level kesulitan (Level 1, 2, 3), skenario, soal, dan stiker.

export const DIFFICULTY_LEVELS = [
  {
    level: 1,
    name: 'Level 1',
    label: 'Mudah',
    description: 'Langkah awal belajar berbagi, kata ajaib, emosi, dan rapi.',
    badgeClass: 'bg-[#2E9E5B] text-white',
    bgClass: 'from-[#E7FBEF] to-[#C2F2D5]',
    borderClass: 'border-[#74D69B]',
    icon: '🌱',
  },
  {
    level: 2,
    name: 'Level 2',
    label: 'Sedang',
    description: 'Cerita baru dengan tantangan lebih seru! Selesaikan Level 1 untuk membuka.',
    badgeClass: 'bg-[#0288D1] text-white',
    bgClass: 'from-[#EBF8FF] to-[#C8ECFF]',
    borderClass: 'border-[#6EC7EE]',
    icon: '🌟',
  },
  {
    level: 3,
    name: 'Level 3',
    label: 'Hebat',
    description: 'Tantangan Anak Hebat! Selesaikan Level 2 untuk membuka.',
    badgeClass: 'bg-[#7E57C2] text-white',
    bgClass: 'from-[#F4EEFF] to-[#DFD1FF]',
    borderClass: 'border-[#B39DDB]',
    icon: '👑',
  },
];

export const DAILY_MISSIONS = [
  'Ucapkan "Terima Kasih" kepada Ayah, Bunda, atau Ibu Guru hari ini!',
  'Bagikan mainan atau camilan dengan teman atau adik hari ini!',
  'Rapikan mainanmu sendiri setelah selesai bermain hari ini!',
];

export const STAGES = [
  {
    id: 'stage-1',
    number: 1,
    title: 'Giliran Siapa?',
    subtitle: 'Berbagi & Antre',
    description: 'Belajar antre dengan sabar dan berbagi mainan bersama teman.',
    bgClass: 'bg-gradient-to-br from-[#FFF2EC] to-[#FFD9C8]',
    borderClass: 'border-[#FF9E7D]',
    accentColor: '#FF8A65',
    badgeClass: 'bg-[#FF7043] text-white',
    stickerId: 'sticker-share',
    stickerName: 'Bintang Berbagi',
    type: 'choice',
  },
  {
    id: 'stage-2',
    number: 2,
    title: 'Kotak Kata Ajaib',
    subtitle: 'Kata Sopan',
    description: 'Pilih kata ajaib yang sopan saat meminta bantuan, bersalah, atau diberi sesuatu.',
    bgClass: 'bg-gradient-to-br from-[#EBF8FF] to-[#C8ECFF]',
    borderClass: 'border-[#6EC7EE]',
    accentColor: '#4FC3F7',
    badgeClass: 'bg-[#0288D1] text-white',
    stickerId: 'sticker-magic-words',
    stickerName: 'Pita Kata Ajaib',
    type: 'magic-words',
  },
  {
    id: 'stage-3',
    number: 3,
    title: 'Tebak & Tenangkan Emosi',
    subtitle: 'Kenal Emosi',
    description: 'Kenali perasaan teman dan pilih cara menenangkan diri yang baik.',
    bgClass: 'bg-gradient-to-br from-[#F4EEFF] to-[#DFD1FF]',
    borderClass: 'border-[#B39DDB]',
    accentColor: '#9575CD',
    badgeClass: 'bg-[#7E57C2] text-white',
    stickerId: 'sticker-emotion',
    stickerName: 'Hati Tenang',
    type: 'emotion',
  },
  {
    id: 'stage-4',
    number: 4,
    title: 'Beres-Beres Seru',
    subtitle: 'Tanggung Jawab',
    description: 'Rapikan mainan ke kotak mainan dan buang sampah ke tempat sampah.',
    bgClass: 'bg-gradient-to-br from-[#E7FBEF] to-[#C2F2D5]',
    borderClass: 'border-[#74D69B]',
    accentColor: '#4CAF50',
    badgeClass: 'bg-[#2E9E5B] text-white',
    stickerId: 'sticker-tidy',
    stickerName: 'Jagoan Rapi',
    type: 'tidy',
  },
  {
    id: 'stage-5',
    number: 5,
    title: 'Napas Balon Ajaib',
    subtitle: 'Tenang & Fokus',
    description: 'Tiup balon warna-warni dengan napas pelan supaya hati jadi tenang dan gembira.',
    bgClass: 'bg-gradient-to-br from-[#FFF6DC] to-[#FFE29A]',
    borderClass: 'border-[#F6C453]',
    accentColor: '#F59E0B',
    badgeClass: 'bg-[#D97706] text-white',
    stickerId: 'sticker-breathing',
    stickerName: 'Balon Tenang',
    type: 'breathing',
  },
  {
    id: 'stage-6',
    number: 6,
    title: 'Kebun Kebaikan',
    subtitle: 'Peduli & Rawat',
    description: 'Rawat bunga di kebun dengan air, sinar matahari, dan kata-kata baik agar mekar indah!',
    bgClass: 'bg-gradient-to-br from-[#FFEAF3] to-[#FFCBE1]',
    borderClass: 'border-[#F28BB2]',
    accentColor: '#EC4899',
    badgeClass: 'bg-[#DB2777] text-white',
    stickerId: 'sticker-garden',
    stickerName: 'Penjaga Kebun',
    type: 'garden',
  },
];

// ================= STAGE 1: BERBAGI & ANTRE =================
export const STAGE_1_BY_LEVEL = {
  1: [
    {
      id: 's1-l1-1',
      illustration: 'swing-queue',
      situation:
        'Di taman bermain, ada satu ayunan kosong. Dina dan Budi datang bersamaan. Apa yang sebaiknya mereka lakukan?',
      praise: 'Hebat! Bermain bergantian dan antre membuat semua teman senang.',
      options: [
        { id: 'opt-1', label: 'Main bergantian dan antre dengan sabar', emoji: '🤝', isCorrect: true },
        { id: 'opt-2', label: 'Langsung lari dan merebut ayunan duluan', emoji: '🏃', isCorrect: false },
        { id: 'opt-3', label: 'Mendorong teman supaya menjauh', emoji: '🙅', isCorrect: false },
      ],
    },
    {
      id: 's1-l1-2',
      illustration: 'blocks-share',
      situation:
        'Edo punya banyak balok warna-warni, sedangkan Siti tidak kebagian balok untuk bermain. Apa yang sebaiknya Edo lakukan?',
      praise: 'Wah, baik sekali! Berbagi mainan membuat bermain jadi lebih seru.',
      options: [
        { id: 'opt-1', label: 'Menyembunyikan semua balok di belakang badan', emoji: '🙈', isCorrect: false },
        { id: 'opt-2', label: 'Membagi sebagian balok untuk main bersama Siti', emoji: '🧱', isCorrect: true },
        { id: 'opt-3', label: 'Pergi menjauh supaya Siti tidak melihat', emoji: '🚶', isCorrect: false },
      ],
    },
    {
      id: 's1-l1-3',
      illustration: 'slide-queue',
      situation:
        'Teman-teman sedang mengantre di tangga perosotan. Kamu ingin sekali cepat meluncur. Apa yang harus kamu lakukan?',
      praise: 'Pintar! Mengantre dengan tertib menjaga semua anak tetap aman.',
      options: [
        { id: 'opt-1', label: 'Berdiri rapi di barisan dan menunggu giliran', emoji: '😊', isCorrect: true },
        { id: 'opt-2', label: 'Menyerobot masuk ke barisan paling depan', emoji: '😤', isCorrect: false },
      ],
    },
  ],
  2: [
    {
      id: 's1-l2-1',
      illustration: 'blocks-share',
      situation:
        'Saat jam makan siang, Rina membawa dua kue, sedangkan temannya lupa membawa bekal. Apa sikap Rina yang baik?',
      praise: 'Keren! Berbagi makanan membuat teman merasa disayangi.',
      options: [
        { id: 'opt-1', label: 'Menawarkan satu kue kepada teman dengan senang hati', emoji: '🍪', isCorrect: true },
        { id: 'opt-2', label: 'Memakan keduanya dengan cepat sambil berbalik', emoji: '😋', isCorrect: false },
        { id: 'opt-3', label: 'Menertawakan teman yang lupa bawa bekal', emoji: '😝', isCorrect: false },
      ],
    },
    {
      id: 's1-l2-2',
      illustration: 'slide-queue',
      situation:
        'Di depan wastafel, ada tiga teman sedang mengantre cuci tangan. Tanganmu sudah kotor sekali. Apa yang kamu lakukan?',
      praise: 'Hebat! Tetap antre dengan sabar meski sedang terburu-buru.',
      options: [
        { id: 'opt-1', label: 'Menyelip di antara teman yang paling depan', emoji: '💨', isCorrect: false },
        { id: 'opt-2', label: 'Ikut berdiri di belakang barisan dan menunggu giliran', emoji: '🧼', isCorrect: true },
        { id: 'opt-3', label: 'Berteriak menyuruh teman cepat selesai', emoji: '📢', isCorrect: false },
      ],
    },
    {
      id: 's1-l2-3',
      illustration: 'swing-queue',
      situation:
        'Ibu Guru hanya punya satu kotak krayon untuk satu meja. Kamu dan dua temanmu sama-sama ingin mewarnai. Bagaimana caranya?',
      praise: 'Bagus sekali! Meletakkan krayon di tengah meja membuat semua bisa memakai bersama.',
      options: [
        { id: 'opt-1', label: 'Meletakkan krayon di tengah meja agar dipakai bersama', emoji: '🖍️', isCorrect: true },
        { id: 'opt-2', label: 'Memeluk kotak krayon supaya hanya kamu yang pakai', emoji: '😠', isCorrect: false },
        { id: 'opt-3', label: 'Membuang krayon ke lantai', emoji: '💥', isCorrect: false },
      ],
    },
  ],
  3: [
    {
      id: 's1-l3-1',
      illustration: 'swing-queue',
      situation:
        'Kamu sudah bermain ayunan cukup lama, dan melihat ada teman baru berdiri menunggu sambil malu-malu. Apa yang sebaiknya kamu lakukan?',
      praise: 'Luar biasa! Menawarkan giliran kepada teman baru menunjukkan hati yang ramah.',
      options: [
        { id: 'opt-1', label: 'Terus bermain sampai bel pulang berbunyi', emoji: '🙄', isCorrect: false },
        { id: 'opt-2', label: 'Mengajak teman baru itu bergantian naik ayunan', emoji: '🌟', isCorrect: true },
        { id: 'opt-3', label: 'Pura-pura tidak melihat teman tersebut', emoji: '🙈', isCorrect: false },
        { id: 'opt-4', label: 'Menyuruhnya pergi bermain di tempat lain', emoji: '👋', isCorrect: false },
      ],
    },
    {
      id: 's1-l3-2',
      illustration: 'blocks-share',
      situation:
        'Adik kecilmu ingin meminjam mobil mainan kesayanganmu, tapi kamu takut mainanmu rusak. Apa cara terbaik yang bisa kamu lakukan?',
      praise: 'Bijak sekali! Bermain bersama sambil mengajari adik merawat mainan sangat hebat.',
      options: [
        { id: 'opt-1', label: 'Mengajak adik bermain bersama dan mengajari cara memainkannya pelan-pelan', emoji: '🚗', isCorrect: true },
        { id: 'opt-2', label: 'Memarahi adik dengan suara keras', emoji: '😡', isCorrect: false },
        { id: 'opt-3', label: 'Menyembunyikan mainan di lemari tinggi', emoji: '🔒', isCorrect: false },
        { id: 'opt-4', label: 'Menangis dan melempar mainan', emoji: '😢', isCorrect: false },
      ],
    },
    {
      id: 's1-l3-3',
      illustration: 'slide-queue',
      situation:
        'Saat mengantre perosotan, ada teman di belakangmu yang tersandung dan terjatuh. Apa yang sebaiknya kamu lakukan?',
      praise: 'Mulia sekali! Menolong teman yang terjatuh lebih penting daripada terburu-buru bermain.',
      options: [
        { id: 'opt-1', label: 'Tetap lari naik perosotan duluan', emoji: '🏃', isCorrect: false },
        { id: 'opt-2', label: 'Menertawakannya karena tersandung', emoji: '🤭', isCorrect: false },
        { id: 'opt-3', label: 'Membantu teman berdiri dan menanyakan keadaannya', emoji: '🩹', isCorrect: true },
        { id: 'opt-4', label: 'Berjalan menjauh tanpa peduli', emoji: '🚶', isCorrect: false },
      ],
    },
  ],
};

// ================= STAGE 2: KOTAK KATA AJAIB =================
export const MAGIC_WORD_BUTTONS = [
  {
    id: 'tolong',
    label: 'Tolong',
    bgClass: 'bg-[#FFF3C4] hover:bg-[#FFE89E]',
    borderClass: 'border-[#F6C453]',
    textClass: 'text-[#6B4A00]',
    emoji: '🙏',
  },
  {
    id: 'maaf',
    label: 'Maaf',
    bgClass: 'bg-[#FFE1EB] hover:bg-[#FFC9DC]',
    borderClass: 'border-[#F28BB2]',
    textClass: 'text-[#73183A]',
    emoji: '💛',
  },
  {
    id: 'terima-kasih',
    label: 'Terima Kasih',
    bgClass: 'bg-[#DFF7E8] hover:bg-[#C6F0D6]',
    borderClass: 'border-[#6FD099]',
    textClass: 'text-[#0E512D]',
    emoji: '🌟',
  },
  {
    id: 'permisi',
    label: 'Permisi',
    bgClass: 'bg-[#EFE9FD] hover:bg-[#E1D4FC]',
    borderClass: 'border-[#B39DDB]',
    textClass: 'text-[#4A2594]',
    emoji: '🙇',
  },
];

export const STAGE_2_BY_LEVEL = {
  1: [
    {
      id: 's2-l1-1',
      illustration: 'reach-book',
      situation:
        'Raka ingin mengambil buku cerita di rak yang tinggi, tapi tangannya tidak sampai. Kata ajaib apa yang diucapkan Raka saat meminta bantuan Ibu Guru?',
      correctWordId: 'tolong',
      availableWords: ['tolong', 'maaf', 'terima-kasih'],
      praise: 'Betul! Saat butuh bantuan, kita ucapkan kata Tolong dengan sopan.',
    },
    {
      id: 's2-l1-2',
      illustration: 'bump-bottle',
      situation:
        'Saat berjalan di kelas, Lala tidak sengaja menyenggol botol minum teman hingga terjatuh. Kata ajaib apa yang harus Lala ucapkan?',
      correctWordId: 'maaf',
      availableWords: ['tolong', 'maaf', 'terima-kasih'],
      praise: 'Bagus sekali! Mengucapkan Maaf menunjukkan anak yang berani dan peduli.',
    },
    {
      id: 's2-l1-3',
      illustration: 'gift-box',
      situation:
        'Hari ini Kiki mendapat kado gambar indah dari temannya. Kata ajaib apa yang diucapkan Kiki?',
      correctWordId: 'terima-kasih',
      availableWords: ['tolong', 'maaf', 'terima-kasih'],
      praise: 'Keren! Mengucapkan Terima Kasih membuat pemberi hadiah merasa senang.',
    },
  ],
  2: [
    {
      id: 's2-l2-1',
      illustration: 'reach-book',
      situation:
        'Tali sepatu Dino lepas dan ia kesulitan mengikatnya sendiri. Dino ingin meminta bantuan Ayah. Kata ajaib apa yang diucapkan Dino?',
      correctWordId: 'tolong',
      availableWords: ['tolong', 'maaf', 'terima-kasih', 'permisi'],
      praise: 'Tepat! Mengucapkan Tolong saat meminta bantuan membuat orang tua senang membantu.',
    },
    {
      id: 's2-l2-2',
      illustration: 'slide-queue',
      situation:
        'Sari hendak berjalan melewati depan Ibu Guru dan teman-teman yang sedang duduk melingkar. Kata ajaib apa yang diucapkan Sari?',
      correctWordId: 'permisi',
      availableWords: ['tolong', 'maaf', 'terima-kasih', 'permisi'],
      praise: 'Hebat! Mengucapkan Permisi saat lewat di depan orang lain adalah sikap yang sangat sopan.',
    },
    {
      id: 's2-l2-3',
      illustration: 'bump-bottle',
      situation:
        'Edo tidak sengaja mencoret kertas gambar milik adiknya. Kata ajaib apa yang harus Edo ucapkan?',
      correctWordId: 'maaf',
      availableWords: ['tolong', 'maaf', 'terima-kasih', 'permisi'],
      praise: 'Pintar! Segera meminta Maaf saat berbuat salah membuat masalah cepat selesai.',
    },
  ],
  3: [
    {
      id: 's2-l3-1',
      illustration: 'gift-box',
      situation:
        'Temanmu meminjamkan penghapus saat kamu membutuhkannya, lalu mengembalikannya kepadamu. Saat menerima bantuan itu, apa yang kamu ucapkan?',
      correctWordId: 'terima-kasih',
      availableWords: ['tolong', 'maaf', 'terima-kasih', 'permisi'],
      praise: 'Luar biasa! Mengucapkan Terima Kasih menghargai kebaikan teman.',
    },
    {
      id: 's2-l3-2',
      illustration: 'slide-queue',
      situation:
        'Kamu ingin bertanya kepada Ibu Guru yang sedang berbicara sebentar dengan orang tua murid. Kata ajaib apa yang kamu ucapkan sebelum bertanya?',
      correctWordId: 'permisi',
      availableWords: ['tolong', 'maaf', 'terima-kasih', 'permisi'],
      praise: 'Sopan sekali! Mengucapkan Permisi sebelum menyela pembicaraan sangat terpuji.',
    },
    {
      id: 's2-l3-3',
      illustration: 'reach-book',
      situation:
        'Kamu kesusahan membuka tutup botol minum yang sangat rapat. Kamu menghampiri kakak untuk meminta bantuan. Kata ajaib apa yang kamu ucapkan?',
      correctWordId: 'tolong',
      availableWords: ['tolong', 'maaf', 'terima-kasih', 'permisi'],
      praise: 'Betul sekali! Kakak pasti senang membantu jika kamu mengucap Tolong.',
    },
    {
      id: 's2-l3-4',
      illustration: 'bump-bottle',
      situation:
        'Saat berlari di halaman, kamu tidak sengaja menginjak kaki temanmu. Apa kata ajaib pertama yang harus kamu ucapkan?',
      correctWordId: 'maaf',
      availableWords: ['tolong', 'maaf', 'terima-kasih', 'permisi'],
      praise: 'Bagus! Mengucapkan Maaf dan menanyakan keadaan teman adalah sikap Anak Hebat.',
    },
  ],
};

// ================= STAGE 3: TEBAK & TENANGKAN EMOSI =================
export const EMOTION_OPTIONS = [
  { id: 'senang', label: 'Senang', bgClass: 'bg-[#FFF3C4]', borderClass: 'border-[#F6C453]' },
  { id: 'sedih', label: 'Sedih', bgClass: 'bg-[#DCEEFF]', borderClass: 'border-[#7FB8F5]' },
  { id: 'marah', label: 'Marah', bgClass: 'bg-[#FFE0DA]', borderClass: 'border-[#F58B78]' },
  { id: 'takut', label: 'Takut', bgClass: 'bg-[#EFE4FF]', borderClass: 'border-[#B693F6]' },
];

export const STAGE_3_BY_LEVEL = {
  1: [
    {
      id: 's3-l1-1',
      illustration: 'fallen-tower',
      situation:
        'Menara balok yang sudah disusun Andi tiba-tiba roboh. Mata Andi berkaca-kaca. Bagaimana perasaan Andi sekarang?',
      emotionChoices: ['senang', 'sedih', 'marah'],
      correctEmotion: 'sedih',
      emotionPraise: 'Tepat! Andi merasa sedih. Sekarang yuk bantu Andi menenangkan diri.',
      calmingPrompt: 'Bagaimana cara menenangkan diri yang baik saat sedang sedih?',
      calmingOptions: [
        { id: 'c1', label: 'Tarik napas pelan lalu cerita ke Ibu Guru', emoji: '🌬️', isCorrect: true },
        { id: 'c2', label: 'Melempar semua balok ke lantai', emoji: '💥', isCorrect: false },
      ],
      finalPraise: 'Hebat! Menarik napas dan bercerita ke guru membuat hati terasa lebih lega.',
    },
    {
      id: 's3-l1-2',
      illustration: 'grabbed-toy',
      situation:
        'Mainan mobil Budi diambil tanpa izin oleh temannya. Alis Budi berkerut dan tangannya mengepal. Bagaimana perasaan Budi?',
      emotionChoices: ['senang', 'marah', 'takut'],
      correctEmotion: 'marah',
      emotionPraise: 'Benar! Budi sedang merasa marah. Yuk pilih cara tenang yang baik.',
      calmingPrompt: 'Saat merasa marah, apa yang sebaiknya dilakukan Budi?',
      calmingOptions: [
        { id: 'c1', label: 'Berteriak keras dan memukul meja', emoji: '💢', isCorrect: false },
        { id: 'c2', label: 'Tarik napas, hitung 1 sampai 5, lalu bicara baik-baik', emoji: '🕊️', isCorrect: true },
      ],
      finalPraise: 'Luar biasa! Menarik napas dan bicara baik-baik menyelesaikan masalah dengan damai.',
    },
    {
      id: 's3-l1-3',
      illustration: 'thunder-cloud',
      situation:
        'Di luar kelas terdengar suara petir menggelegar. Dira menutup telinga dan memeluk bonekanya. Apa yang dirasakan Dira?',
      emotionChoices: ['takut', 'senang', 'marah'],
      correctEmotion: 'takut',
      emotionPraise: 'Betul! Dira merasa takut. Mari bantu Dira merasa aman kembali.',
      calmingPrompt: 'Apa yang bisa dilakukan Dira agar merasa lebih tenang dan aman?',
      calmingOptions: [
        { id: 'c1', label: 'Mendekat ke Ibu Guru sambil menarik napas tenang', emoji: '🤗', isCorrect: true },
        { id: 'c2', label: 'Lari bersembunyi sendirian tanpa bilang siapa-siapa', emoji: '🏃', isCorrect: false },
      ],
      finalPraise: 'Pintar sekali! Meminta pelukan dan menemui orang dewasa membuat kita aman.',
    },
  ],
  2: [
    {
      id: 's3-l2-1',
      illustration: 'fallen-tower',
      situation:
        'Gambar pemandangan milik Tia tidak sengaja terkena tumpahan air minum hingga basah. Tia menunduk sedih. Apa yang dirasakan Tia?',
      emotionChoices: ['senang', 'sedih', 'marah', 'takut'],
      correctEmotion: 'sedih',
      emotionPraise: 'Benar, Tia merasa sedih! Yuk pilih cara menenangkan diri yang baik.',
      calmingPrompt: 'Apa yang bisa dilakukan Tia supaya hatinya tenang kembali?',
      calmingOptions: [
        { id: 'c1', label: 'Merobek semua kertas gambar teman', emoji: '💢', isCorrect: false },
        { id: 'c2', label: 'Tarik napas, lap airnya, dan coba menggambar lagi', emoji: '🎨', isCorrect: true },
        { id: 'c3', label: 'Menangis keras sepanjang hari', emoji: '😭', isCorrect: false },
      ],
      finalPraise: 'Hebat! Tidak apa-apa mencoba lagi dengan hati yang tenang.',
    },
    {
      id: 's3-l2-2',
      illustration: 'grabbed-toy',
      situation:
        'Antrean perosotan diserobot oleh anak lain padahal Dino sudah menunggu lama. Wajah Dino memerah kesal. Apa perasaan Dino?',
      emotionChoices: ['senang', 'sedih', 'marah', 'takut'],
      correctEmotion: 'marah',
      emotionPraise: 'Tepat! Dino merasa marah. Sekarang pilih cara bersikap yang tenang.',
      calmingPrompt: 'Saat kesal karena antrean diserobot, apa yang sebaiknya Dino lakukan?',
      calmingOptions: [
        { id: 'c1', label: 'Mendorong anak itu sampai jatuh', emoji: '🙅', isCorrect: false },
        { id: 'c2', label: 'Tarik napas dan ingatkan dengan sopan atau lapor Ibu Guru', emoji: '🗣️', isCorrect: true },
        { id: 'c3', label: 'Berteriak di telinga teman', emoji: '📢', isCorrect: false },
      ],
      finalPraise: 'Keren! Mengingatkan dengan sopan dan tenang adalah sikap anak dewasa.',
    },
    {
      id: 's3-l2-3',
      illustration: 'thunder-cloud',
      situation:
        'Lampu di ruang kelas tiba-tiba mati saat hujan deras dan ruangan menjadi gelap. Siska merapatkan diri ke dekat temannya. Apa yang dirasakan Siska?',
      emotionChoices: ['senang', 'sedih', 'marah', 'takut'],
      correctEmotion: 'takut',
      emotionPraise: 'Betul! Siska merasa takut di tempat gelap.',
      calmingPrompt: 'Bagaimana cara menenangkan diri saat merasa takut gelap?',
      calmingOptions: [
        { id: 'c1', label: 'Tarik napas pelan dan pegang tangan Ibu Guru atau teman', emoji: '🤝', isCorrect: true },
        { id: 'c2', label: 'Berlari kencang tanpa melihat jalan', emoji: '🏃', isCorrect: false },
        { id: 'c3', label: 'Melempar kursi di kelas', emoji: '💥', isCorrect: false },
      ],
      finalPraise: 'Pintar! Tetap tenang dan mencari orang dewasa menjaga kita tetap aman.',
    },
  ],
  3: [
    {
      id: 's3-l3-1',
      illustration: 'gift-box',
      situation:
        'Hari ini Bima berhasil menyelesaikan tugas menempel kertas warna dengan rapi dan mendapat pujian dari Ibu Guru! Bagaimana perasaan Bima?',
      emotionChoices: ['senang', 'sedih', 'marah', 'takut'],
      correctEmotion: 'senang',
      emotionPraise: 'Tepat! Bima merasa sangat senang dan bangga.',
      calmingPrompt: 'Saat merasa sangat senang, sikap apa yang paling baik dilakukan Bima?',
      calmingOptions: [
        { id: 'c1', label: 'Tersenyum, mengucap syukur, dan menyemangati teman lain', emoji: '🌟', isCorrect: true },
        { id: 'c2', label: 'Mengejek teman yang belum selesai', emoji: '😝', isCorrect: false },
        { id: 'c3', label: 'Melompat ke atas meja kelas', emoji: '🪑', isCorrect: false },
      ],
      finalPraise: 'Luar biasa! Anak hebat tetap rendah hati dan menyemangati teman saat senang.',
    },
    {
      id: 's3-l3-2',
      illustration: 'grabbed-toy',
      situation:
        'Karya plastisin yang baru saja kamu buat terinjak tidak sengaja hingga gepeng. Kamu merasa kesal sekali. Emosi apa yang muncul?',
      emotionChoices: ['senang', 'sedih', 'marah', 'takut'],
      correctEmotion: 'marah',
      emotionPraise: 'Benar, wajar jika muncul rasa marah. Mari kita kelola dengan baik!',
      calmingPrompt: 'Apa cara terbaik menenangkan hati saat karya kita rusak tidak sengaja?',
      calmingOptions: [
        { id: 'c1', label: 'Merusak karya milik teman sebagai balasan', emoji: '💢', isCorrect: false },
        { id: 'c2', label: 'Tarik napas 3 kali, lalu bilang dengan tenang agar lain kali lebih hati-hati', emoji: '🌬️', isCorrect: true },
        { id: 'c3', label: 'Membanting kotak plastisin', emoji: '💥', isCorrect: false },
      ],
      finalPraise: 'Hebat sekali! Mengelola rasa marah dengan tenang membuat kita jadi pemenang.',
    },
    {
      id: 's3-l3-3',
      illustration: 'fallen-tower',
      situation:
        'Saat lomba lari di halaman sekolah, kamu terjatuh dan tidak juara, padahal kamu sudah berusaha keras. Kamu merasa kecewa. Emosi apa itu?',
      emotionChoices: ['senang', 'sedih', 'marah', 'takut'],
      correctEmotion: 'sedih',
      emotionPraise: 'Tepat! Merasa sedih saat kalah itu wajar. Yuk pilih sikap sportif!',
      calmingPrompt: 'Bagaimana cara menenangkan diri dan bersikap sportif setelah kalah lomba?',
      calmingOptions: [
        { id: 'c1', label: 'Tarik napas, beri selamat pada teman, dan tetap bangga sudah mencoba', emoji: '🏅', isCorrect: true },
        { id: 'c2', label: 'Menuduh teman berbuat curang tanpa bukti', emoji: '😤', isCorrect: false },
        { id: 'c3', label: 'Tidak mau berteman lagi dengan pemenang', emoji: '🙅', isCorrect: false },
      ],
      finalPraise: 'Luar biasa! Anak sportif selalu bangga pada usahanya dan ikut senang untuk teman.',
    },
  ],
};

// ================= STAGE 4: BERES-BERES SERU =================
export const STAGE_4_BY_LEVEL = {
  1: [
    { id: 'item-bear', name: 'Boneka Beruang', illustration: 'bear', target: 'toybox' },
    { id: 'item-banana', name: 'Kulit Pisang', illustration: 'banana', target: 'trashbin' },
    { id: 'item-car', name: 'Mobil Kayu', illustration: 'car', target: 'toybox' },
    { id: 'item-paper', name: 'Kertas Remas', illustration: 'paper', target: 'trashbin' },
    { id: 'item-ball', name: 'Bola Warna', illustration: 'ball', target: 'toybox' },
    { id: 'item-cup', name: 'Gelas Plastik', illustration: 'cup', target: 'trashbin' },
  ],
  2: [
    { id: 'l2-bear', name: 'Boneka Beruang', illustration: 'bear', target: 'toybox' },
    { id: 'l2-banana', name: 'Kulit Pisang', illustration: 'banana', target: 'trashbin' },
    { id: 'l2-car', name: 'Mobil Kayu', illustration: 'car', target: 'toybox' },
    { id: 'l2-paper', name: 'Kertas Remas', illustration: 'paper', target: 'trashbin' },
    { id: 'l2-ball', name: 'Bola Warna', illustration: 'ball', target: 'toybox' },
    { id: 'l2-cup', name: 'Gelas Bekas', illustration: 'cup', target: 'trashbin' },
    { id: 'l2-car2', name: 'Truk Mini', illustration: 'car', target: 'toybox' },
    { id: 'l2-paper2', name: 'Tisu Kotor', illustration: 'paper', target: 'trashbin' },
  ],
  3: [
    { id: 'l3-bear', name: 'Boneka Beruang', illustration: 'bear', target: 'toybox' },
    { id: 'l3-banana', name: 'Kulit Pisang', illustration: 'banana', target: 'trashbin' },
    { id: 'l3-car', name: 'Mobil Kayu', illustration: 'car', target: 'toybox' },
    { id: 'l3-paper', name: 'Kertas Remas', illustration: 'paper', target: 'trashbin' },
    { id: 'l3-ball', name: 'Bola Warna', illustration: 'ball', target: 'toybox' },
    { id: 'l3-cup', name: 'Gelas Bekas', illustration: 'cup', target: 'trashbin' },
    { id: 'l3-bear2', name: 'Boneka Kecil', illustration: 'bear', target: 'toybox' },
    { id: 'l3-banana2', name: 'Sisa Buah', illustration: 'banana', target: 'trashbin' },
    { id: 'l3-ball2', name: 'Bola Karet', illustration: 'ball', target: 'toybox' },
    { id: 'l3-cup2', name: 'Botol Bekas', illustration: 'cup', target: 'trashbin' },
  ],
};

// ================= STAGE 6: KEBUN KEBAIKAN =================
export const GARDEN_TOOLS = [
  { id: 'water', label: 'Siram Air', emoji: '💧', bgClass: 'bg-[#E3F5FC]', borderClass: 'border-[#6EC7EE]' },
  { id: 'sun', label: 'Sinar Matahari', emoji: '☀️', bgClass: 'bg-[#FFF3C4]', borderClass: 'border-[#F6C453]' },
  { id: 'kindness', label: 'Senyum & Puji', emoji: '💛', bgClass: 'bg-[#FFEAF3]', borderClass: 'border-[#F28BB2]' },
];

export const STAGE_6_BY_LEVEL = {
  1: [
    {
      id: 'p1-1',
      name: 'Bunga Matahari',
      needs: ['water'],
      prompt: 'Bunga Matahari terlihat haus dan layu. Apa yang harus kita berikan?',
      praise: 'Segar sekali! Air membuat Bunga Matahari kembali tegak dan ceria.',
      color: '#FFD54F',
    },
    {
      id: 'p1-2',
      name: 'Bunga Tulip',
      needs: ['sun'],
      prompt: 'Bunga Tulip kedinginan karena tertutup awan. Apa yang dibutuhkannya?',
      praise: 'Hangat sekali! Sinar matahari membantu Bunga Tulip tumbuh mekar.',
      color: '#FF8A80',
    },
    {
      id: 'p1-3',
      name: 'Bunga Lavender',
      needs: ['kindness'],
      prompt: 'Bunga Lavender ingin ditemani supaya cepat berbunga. Apa yang kita lakukan?',
      praise: 'Indah sekali! Kata baik dan senyuman membuat kebun penuh cinta.',
      color: '#B39DDB',
    },
  ],
  2: [
    {
      id: 'p2-1',
      name: 'Bunga Mawar',
      needs: ['water', 'sun'],
      prompt: 'Bunga Mawar butuh 2 hal: disiram air dan dihangatkan matahari! Ayo rawat satu per satu.',
      praise: 'Wah, Bunga Mawar mekar indah sekali karena dirawat dengan sabar!',
      color: '#F48FB1',
    },
    {
      id: 'p2-2',
      name: 'Bunga Melati',
      needs: ['sun', 'kindness'],
      prompt: 'Bunga Melati butuh sinar matahari dan kata-kata baik untuk mekar!',
      praise: 'Harum sekali! Bunga Melati tersenyum bahagia.',
      color: '#81D4FA',
    },
    {
      id: 'p2-3',
      name: 'Bunga Aster',
      needs: ['water', 'kindness'],
      prompt: 'Bunga Aster sedang haus dan ingin dipuji. Berikan air lalu senyum & puji ya!',
      praise: 'Keren! Bunga Aster mekar cerah di kebun.',
      color: '#FFB74D',
    },
  ],
  3: [
    {
      id: 'p3-1',
      name: 'Bunga Anggrek',
      needs: ['water', 'sun', 'kindness'],
      prompt: 'Bunga Anggrek spesial butuh semua perawatan: Air, Matahari, dan Senyum & Puji!',
      praise: 'Sempurna! Bunga Anggrek mekar megah karena perawatan lengkapmu.',
      color: '#CE93D8',
    },
    {
      id: 'p3-2',
      name: 'Bunga Teratai',
      needs: ['water', 'sun', 'kindness'],
      prompt: 'Ayo rawat Bunga Teratai dengan Air, Matahari, dan Senyum & Puji!',
      praise: 'Cantik sekali! Bunga Teratai mekar penuh warna.',
      color: '#80CBC4',
    },
    {
      id: 'p3-3',
      name: 'Bunga Pelangi',
      needs: ['water', 'sun', 'kindness'],
      prompt: 'Terakhir, rawat Bunga Pelangi dengan ketiga kebaikan agar kebun bersinar!',
      praise: 'Luar biasa! Seluruh Kebun Kebaikan kini penuh bunga yang mekar indah.',
      color: '#FFAB91',
    },
  ],
};

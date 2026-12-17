# InvestaKidz — Game Edukasi Sosial & Karakter Anak TK (Usia 4–6 Tahun)

**InvestaKidz** adalah aplikasi game edukasi web interaktif yang dirancang khusus untuk anak usia Taman Kanak-Kanak (4–6 tahun) dengan tema **Sosial dan Karakter**. Aplikasi ini menggabungkan ilustrasi buku cerita pastel yang hangat, animasi membal yang ceria, efek suara sintetis, serta narasi suara berbahasa Indonesia otomatis.

---

## Fitur Utama

### 1. Ramah Anak TK (4–6 Tahun)
- **Tombol Besar & Lega**: Ukuran tombol minimal `64px–80px` dengan sudut membulat (`rounded-3xl`) agar mudah disentuh di tablet maupun ponsel.
- **Tanpa Hukuman**: Tidak ada *game over*, pengurangan nyawa, *timer*, atau kata *"Salah!"* berwarna merah.
- **Umpan Balik Suportif**: Jika pilihan kurang tepat, kartu bergoyang lembut (*shake animation*) dan muncul pesan penyemangat seperti *"Yuk, coba pilih cara yang lebih baik lagi."*

### 2. Audio Sintetis & Narasi Otomatis (`id-ID`)
- **Web Audio API**: Efek suara klik tombol, jawaban tepat, nada lembut (*gentle nudge*), dan *fanfare* selesai stage dihasilkan secara sintetis tanpa file MP3 eksternal.
- **Web Speech API**: Membacakan situasi cerita, pilihan aksi, dan pujian secara otomatis menggunakan `window.speechSynthesis` (`lang: 'id-ID'`), lengkap dengan tombol **Ulangi Suara** dan **Mute/Unmute** global.

### 3. Alur & 4 Mini-Game Stage
Alur permainan: **Layar Judul** → **Peta Dunia TK** → **Layar Gameplay** → **Modal Apresiasi Bintang & Stiker**.

| Stage | Judul | Tema Karakter | Aktivitas Anak |
| :---: | :--- | :--- | :--- |
| **1** | **Giliran Siapa?** | Berbagi & Antre | Memilih sikap berbagi mainan dan antre dengan sabar di taman bermain. |
| **2** | **Kotak Kata Ajaib** | Kata Ajaib | Mengetuk tombol kata *"Tolong"*, *"Maaf"*, atau *"Terima Kasih"* sesuai 3 skenario pendek. |
| **3** | **Tebak & Tenangkan Emosi** | Kenal Emosi | Dua langkah per soal: (1) menebak ekspresi wajah sesuai cerita, (2) memilih cara menenangkan diri yang positif. |
| **4** | **Beres-Beres Seru** | Tanggung Jawab | Memindahkan mainan ke **Kotak Mainan** dan sampah ke **Tempat Sampah** (mendukung *ketuk-untuk-memindahkan* dan *drag-and-drop*). |

### 4. Penyimpanan Progres & Area Orang Tua/Guru
- Progres bintang tiap stage, stiker yang terbuka, dan pengaturan *mute* tersimpan otomatis di `localStorage` (`tk_sosial_karakter_v1`).
- Tersedia menu **Area Orang Tua / Guru** di Layar Judul untuk mengatur ulang (*reset*) progres jika diperlukan.

---

## Tech Stack

- **React** (functional components + hooks)
- **Vite** (bundler & dev server)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (animasi transisi layar, efek membal tombol, *shake*, dan konfeti)
- **Inline SVG** (seluruh ilustrasi karakter, adegan, emosi, item, dan stiker)

---

## Struktur Proyek

```text
game-tk-sosial-karakter/
├── index.html                        # Halaman HTML utama & Google Fonts (Fredoka, Nunito)
├── package.json                      # Daftar dependensi & skrip npm
├── vite.config.js                    # Konfigurasi Vite + React + Tailwind CSS
└── src/
    ├── main.jsx                      # Entry point React
    ├── App.jsx                       # Manajemen state, layar, & localStorage
    ├── index.css                     # Styling global, tombol taktil, & animasi CSS
    ├── data/
    │   └── gameData.js               # Konfigurasi stage, skenario soal, & stiker
    ├── utils/
    │   ├── soundEffects.js           # Efek suara sintetis (Web Audio API)
    │   └── speech.js                 # Narasi otomatis bahasa Indonesia (Web Speech API)
    └── components/
        ├── PlayfulBackground.jsx     # Latar buku cerita (pelangi, awan, bukit rumput)
        ├── TopBar.jsx                # Navigasi kembali, skor bintang, ulangi suara, mute
        ├── TitleScreen.jsx           # Layar judul & Area Orang Tua/Guru
        ├── WorldMapScreen.jsx        # Peta Dunia TK & Buku Stiker InvestaKidz
        ├── FeedbackBanner.jsx        # Banner pujian/saran & efek konfeti bintang
        ├── RewardModal.jsx           # Modal apresiasi 3 bintang & stiker baru
        ├── Illustrations.jsx         # Kumpulan ilustrasi SVG inline
        └── stages/
            ├── Stage1Sharing.jsx     # Mini-game Stage 1
            ├── Stage2MagicWords.jsx  # Mini-game Stage 2
            ├── Stage3Emotion.jsx     # Mini-game Stage 3
            └── Stage4TidyUp.jsx      # Mini-game Stage 4
```

---

## Cara Menjalankan Secara Lokal

### Prasyarat
- **Node.js** versi 18 atau lebih baru
- **npm**

### Langkah Instalasi & Menjalankan

1. Masuk ke direktori proyek:
   ```bash
   cd game-tk-sosial-karakter
   ```

2. Instal dependensi (jika belum terinstal):
   ```bash
   npm install
   ```

3. Jalankan server pengembangan (*development server*):
   ```bash
   npm run dev
   ```
   Buka URL lokal yang muncul di terminal (biasanya `http://localhost:5173`) melalui browser.

4. Untuk membuat *build* produksi:
   ```bash
   npm run build
   ```
   Hasil *build* akan tersimpan di folder `dist/`. Untuk meninjau hasil *build* secara lokal:
   ```bash
   npm run preview
   ```

---

## Panduan Kustomisasi Konten

### Menambah atau Mengubah Soal
Buka file `src/data/gameData.js`:
- **Stage 1**: Tambahkan objek baru ke array `STAGE_1_SCENARIOS`.
- **Stage 2**: Tambahkan objek baru ke array `STAGE_2_SCENARIOS` dengan `correctWordId` berupa `'tolong'`, `'maaf'`, atau `'terima-kasih'`.
- **Stage 3**: Tambahkan objek baru ke array `STAGE_3_SCENARIOS` beserta `correctEmotion` (`'senang'`, `'sedih'`, `'marah'`, `'takut'`) dan `calmingOptions`.
- **Stage 4**: Tambahkan benda baru ke array `STAGE_4_ITEMS` dengan `target: 'toybox'` atau `'trashbin'`.

### Menambah atau Mengganti Ilustrasi
Buka file `src/components/Illustrations.jsx` dan tambahkan `case` baru sesuai nama kunci ilustrasi yang digunakan di `gameData.js`:
- `SceneIllustration`: untuk adegan Stage 1, 2, dan 3.
- `EmotionFaceSVG`: untuk ikon ekspresi wajah Stage 3.
- `TidyItemSVG`: untuk benda dan wadah di Stage 4.
- `StickerSVG`: untuk stiker penghargaan tiap stage.

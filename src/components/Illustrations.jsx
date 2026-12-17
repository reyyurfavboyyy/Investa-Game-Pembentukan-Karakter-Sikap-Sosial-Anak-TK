import React from 'react';

// Mascot untuk Layar Judul: Dua sahabat TK melambai di taman cerah
export function TitleMascotSVG({ className = 'w-64 h-48' }) {
  return (
    <svg viewBox="0 0 320 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Latar langit & rumput pastel */}
      <circle cx="265" cy="48" r="26" fill="#FFE082" />
      <circle cx="265" cy="48" r="34" fill="#FFE082" fillOpacity="0.35" />
      <path d="M20 185 Q160 155 300 185 L300 210 L20 210 Z" fill="#C8F0D4" />
      <ellipse cx="62" cy="52" rx="28" ry="14" fill="#FFFFFF" fillOpacity="0.85" />
      <ellipse cx="82" cy="48" rx="20" ry="12" fill="#FFFFFF" fillOpacity="0.85" />

      {/* Anak 1 (kiri, baju coral) */}
      <g>
        <rect x="86" y="122" width="48" height="54" rx="20" fill="#FF9E80" />
        <circle cx="110" cy="92" r="30" fill="#FFD9B8" />
        {/* Rambut */}
        <path d="M80 88 C80 62 140 62 140 88 C132 76 88 76 80 88 Z" fill="#5D4037" />
        {/* Mata & senyum */}
        <circle cx="99" cy="92" r="3.8" fill="#3B3355" />
        <circle cx="121" cy="92" r="3.8" fill="#3B3355" />
        <circle cx="92" cy="100" r="4.5" fill="#FF8A80" fillOpacity="0.5" />
        <circle cx="128" cy="100" r="4.5" fill="#FF8A80" fillOpacity="0.5" />
        <path d="M101 102 Q110 111 119 102" stroke="#3B3355" strokeWidth="3.2" strokeLinecap="round" />
        {/* Tangan melambai */}
        <path d="M86 135 Q64 115 68 98" stroke="#FFD9B8" strokeWidth="11" strokeLinecap="round" />
        <path d="M134 135 Q150 142 154 152" stroke="#FFD9B8" strokeWidth="11" strokeLinecap="round" />
      </g>

      {/* Anak 2 (kanan, baju biru langit) */}
      <g>
        <rect x="186" y="122" width="48" height="54" rx="20" fill="#7EC8E3" />
        <circle cx="210" cy="92" r="30" fill="#F8CBA6" />
        {/* Rambut ikat dua */}
        <circle cx="182" cy="76" r="10" fill="#4E342E" />
        <circle cx="238" cy="76" r="10" fill="#4E342E" />
        <path d="M180 88 C182 62 238 62 240 88 C228 74 192 74 180 88 Z" fill="#4E342E" />
        {/* Mata & senyum */}
        <circle cx="199" cy="92" r="3.8" fill="#3B3355" />
        <circle cx="221" cy="92" r="3.8" fill="#3B3355" />
        <circle cx="192" cy="100" r="4.5" fill="#FF8A80" fillOpacity="0.5" />
        <circle cx="228" cy="100" r="4.5" fill="#FF8A80" fillOpacity="0.5" />
        <path d="M201 102 Q210 111 219 102" stroke="#3B3355" strokeWidth="3.2" strokeLinecap="round" />
        {/* Tangan melambai */}
        <path d="M234 135 Q256 115 252 98" stroke="#F8CBA6" strokeWidth="11" strokeLinecap="round" />
        <path d="M186 135 Q170 142 166 152" stroke="#F8CBA6" strokeWidth="11" strokeLinecap="round" />
      </g>

      {/* Hati kecil di tengah */}
      <path
        d="M160 112 C160 105 150 102 146 109 C142 116 160 128 160 128 C160 128 178 116 174 109 C170 102 160 105 160 112 Z"
        fill="#FF80AB"
      />
    </svg>
  );
}

// Ilustrasi adegan untuk Stage 1, 2, dan 3
export function SceneIllustration({ name, className = 'w-full h-44' }) {
  switch (name) {
    case 'swing-queue':
      return (
        <svg viewBox="0 0 320 180" className={className} fill="none">
          <rect width="320" height="180" rx="24" fill="#FFF7EB" />
          <path d="M0 145 Q160 130 320 145 L320 180 L0 180 Z" fill="#C7EFCF" />
          {/* Tiang ayunan */}
          <path d="M175 28 L145 152 M265 28 L295 152 M165 28 L275 28" stroke="#A1887F" strokeWidth="8" strokeLinecap="round" />
          <line x1="205" y1="28" x2="205" y2="108" stroke="#BCAAA4" strokeWidth="4" />
          <line x1="238" y1="28" x2="238" y2="108" stroke="#BCAAA4" strokeWidth="4" />
          <rect x="195" y="108" width="53" height="11" rx="5" fill="#FFB74D" />
          {/* Dua anak datang */}
          <circle cx="72" cy="95" r="18" fill="#FFD9B8" />
          <rect x="57" y="114" width="30" height="36" rx="12" fill="#FF8A65" />
          <circle cx="66" cy="94" r="2.5" fill="#3B3355" />
          <circle cx="78" cy="94" r="2.5" fill="#3B3355" />
          <path d="M67 101 Q72 106 77 101" stroke="#3B3355" strokeWidth="2.5" strokeLinecap="round" />

          <circle cx="122" cy="95" r="18" fill="#F8CBA6" />
          <rect x="107" y="114" width="30" height="36" rx="12" fill="#64B5F6" />
          <circle cx="116" cy="94" r="2.5" fill="#3B3355" />
          <circle cx="128" cy="94" r="2.5" fill="#3B3355" />
          <path d="M117 101 Q122 106 127 101" stroke="#3B3355" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'blocks-share':
      return (
        <svg viewBox="0 0 320 180" className={className} fill="none">
          <rect width="320" height="180" rx="24" fill="#FFF7EB" />
          <rect x="20" y="138" width="280" height="24" rx="12" fill="#FFE0B2" />
          {/* Edo dengan banyak balok */}
          <circle cx="88" cy="78" r="22" fill="#FFD9B8" />
          <rect x="68" y="102" width="40" height="42" rx="14" fill="#81C784" />
          <circle cx="81" cy="77" r="3" fill="#3B3355" />
          <circle cx="95" cy="77" r="3" fill="#3B3355" />
          <path d="M82 86 Q88 91 94 86" stroke="#3B3355" strokeWidth="2.5" strokeLinecap="round" />
          {/* Balok warna-warni */}
          <rect x="128" y="116" width="24" height="24" rx="5" fill="#FF8A65" />
          <rect x="155" y="116" width="24" height="24" rx="5" fill="#FFD54F" />
          <rect x="142" y="90" width="24" height="24" rx="5" fill="#4FC3F7" />
          {/* Siti melihat ingin main */}
          <circle cx="232" cy="78" r="22" fill="#F8CBA6" />
          <rect x="212" y="102" width="40" height="42" rx="14" fill="#F48FB1" />
          <circle cx="225" cy="77" r="3" fill="#3B3355" />
          <circle cx="239" cy="77" r="3" fill="#3B3355" />
          <circle cx="232" cy="87" r="3" fill="#3B3355" fillOpacity="0.4" />
        </svg>
      );

    case 'slide-queue':
      return (
        <svg viewBox="0 0 320 180" className={className} fill="none">
          <rect width="320" height="180" rx="24" fill="#FFF7EB" />
          <path d="M0 148 Q160 135 320 148 L320 180 L0 180 Z" fill="#C7EFCF" />
          {/* Perosotan */}
          <path d="M180 44 L180 148 M160 66 L180 66 M160 92 L180 92 M160 118 L180 118" stroke="#90CAF9" strokeWidth="7" strokeLinecap="round" />
          <path d="M182 46 Q225 50 245 100 Q262 142 292 142" stroke="#FFB74D" strokeWidth="14" strokeLinecap="round" />
          {/* Anak-anak antre rapi */}
          <circle cx="70" cy="100" r="16" fill="#FFD9B8" />
          <rect x="57" y="117" width="26" height="32" rx="10" fill="#BA68C8" />
          <circle cx="115" cy="100" r="16" fill="#F8CBA6" />
          <rect x="102" y="117" width="26" height="32" rx="10" fill="#4DB6AC" />
          <circle cx="155" cy="100" r="16" fill="#FFD9B8" />
          <rect x="142" y="117" width="26" height="32" rx="10" fill="#FF8A65" />
        </svg>
      );

    case 'reach-book':
      return (
        <svg viewBox="0 0 320 180" className={className} fill="none">
          <rect width="320" height="180" rx="24" fill="#EEF9FF" />
          {/* Rak buku tinggi */}
          <rect x="190" y="24" width="95" height="132" rx="10" fill="#D7CCC8" />
          <rect x="200" y="38" width="75" height="10" rx="4" fill="#8D6E63" />
          <rect x="205" y="20" width="16" height="22" rx="3" fill="#FF8A65" />
          <rect x="225" y="18" width="16" height="24" rx="3" fill="#4FC3F7" />
          <rect x="245" y="20" width="16" height="22" rx="3" fill="#FFD54F" />
          {/* Anak mencoba menggapai */}
          <circle cx="122" cy="96" r="22" fill="#FFD9B8" />
          <rect x="104" y="119" width="36" height="40" rx="14" fill="#4FC3F7" />
          <path d="M138 122 L176 72" stroke="#FFD9B8" strokeWidth="10" strokeLinecap="round" />
          <circle cx="116" cy="94" r="3" fill="#3B3355" />
          <circle cx="129" cy="94" r="3" fill="#3B3355" />
          <path d="M118 104 Q123 101 128 104" stroke="#3B3355" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'bump-bottle':
      return (
        <svg viewBox="0 0 320 180" className={className} fill="none">
          <rect width="320" height="180" rx="24" fill="#EEF9FF" />
          <rect x="20" y="142" width="280" height="18" rx="9" fill="#E0F2FE" />
          {/* Anak kaget tidak sengaja */}
          <circle cx="112" cy="82" r="24" fill="#F8CBA6" />
          <rect x="92" y="108" width="40" height="42" rx="14" fill="#F48FB1" />
          <circle cx="104" cy="80" r="3.5" fill="#3B3355" />
          <circle cx="120" cy="80" r="3.5" fill="#3B3355" />
          <ellipse cx="112" cy="93" rx="5" ry="6" fill="#3B3355" />
          {/* Botol jatuh */}
          <g transform="rotate(68 205 130)">
            <rect x="188" y="102" width="28" height="52" rx="8" fill="#64B5F6" />
            <rect x="194" y="92" width="16" height="12" rx="4" fill="#FFD54F" />
          </g>
          <path d="M168 122 L156 112 M172 135 L155 135" stroke="#90CAF9" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'gift-box':
      return (
        <svg viewBox="0 0 320 180" className={className} fill="none">
          <rect width="320" height="180" rx="24" fill="#EEF9FF" />
          {/* Anak senang menerima kado */}
          <circle cx="108" cy="82" r="24" fill="#FFD9B8" />
          <rect x="88" y="108" width="40" height="42" rx="14" fill="#81C784" />
          <circle cx="100" cy="80" r="3" fill="#3B3355" />
          <circle cx="116" cy="80" r="3" fill="#3B3355" />
          <path d="M99 90 Q108 98 117 90" stroke="#3B3355" strokeWidth="2.8" strokeLinecap="round" />
          {/* Kotak Kado */}
          <rect x="172" y="76" width="76" height="68" rx="12" fill="#FFCC80" />
          <rect x="166" y="64" width="88" height="20" rx="8" fill="#FFB74D" />
          <rect x="204" y="64" width="12" height="80" fill="#F06292" />
          <circle cx="202" cy="56" r="10" stroke="#F06292" strokeWidth="5" />
          <circle cx="218" cy="56" r="10" stroke="#F06292" strokeWidth="5" />
        </svg>
      );

    case 'fallen-tower':
      return (
        <svg viewBox="0 0 320 180" className={className} fill="none">
          <rect width="320" height="180" rx="24" fill="#F5F0FF" />
          <rect x="20" y="142" width="280" height="20" rx="10" fill="#E6DCFA" />
          {/* Andi sedih */}
          <circle cx="106" cy="84" r="24" fill="#FFD9B8" />
          <rect x="86" y="110" width="40" height="40" rx="14" fill="#7986CB" />
          <circle cx="98" cy="82" r="3" fill="#3B3355" />
          <circle cx="114" cy="82" r="3" fill="#3B3355" />
          <path d="M98 96 Q106 89 114 96" stroke="#3B3355" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="95" cy="90" r="3" fill="#64B5F6" />
          {/* Balok roboh */}
          <rect x="176" y="122" width="26" height="22" rx="4" transform="rotate(-15 176 122)" fill="#FF8A65" />
          <rect x="210" y="124" width="26" height="22" rx="4" transform="rotate(22 210 124)" fill="#FFD54F" />
          <rect x="242" y="118" width="26" height="22" rx="4" transform="rotate(-8 242 118)" fill="#4FC3F7" />
        </svg>
      );

    case 'grabbed-toy':
      return (
        <svg viewBox="0 0 320 180" className={className} fill="none">
          <rect width="320" height="180" rx="24" fill="#F5F0FF" />
          {/* Budi marah */}
          <circle cx="106" cy="84" r="24" fill="#F8CBA6" />
          <rect x="86" y="110" width="40" height="40" rx="14" fill="#FF8A65" />
          <path d="M93 74 L103 79 M119 74 L109 79" stroke="#3B3355" strokeWidth="3" strokeLinecap="round" />
          <circle cx="98" cy="83" r="3" fill="#3B3355" />
          <circle cx="114" cy="83" r="3" fill="#3B3355" />
          <path d="M98 96 Q106 90 114 96" stroke="#3B3355" strokeWidth="2.8" strokeLinecap="round" />
          {/* Mobil mainan di kejauhan */}
          <rect x="188" y="108" width="66" height="28" rx="10" fill="#4FC3F7" />
          <rect x="202" y="92" width="38" height="20" rx="8" fill="#81D4FA" />
          <circle cx="204" cy="138" r="9" fill="#3B3355" />
          <circle cx="238" cy="138" r="9" fill="#3B3355" />
        </svg>
      );

    case 'thunder-cloud':
      return (
        <svg viewBox="0 0 320 180" className={className} fill="none">
          <rect width="320" height="180" rx="24" fill="#F5F0FF" />
          {/* Awan & petir */}
          <ellipse cx="220" cy="52" rx="34" ry="18" fill="#B0BEC5" />
          <ellipse cx="244" cy="56" rx="24" ry="15" fill="#B0BEC5" />
          <path d="M225 68 L212 92 L226 92 L216 116" stroke="#FFD54F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Dira kaget/takut */}
          <circle cx="106" cy="92" r="24" fill="#FFD9B8" />
          <rect x="86" y="118" width="40" height="38" rx="14" fill="#BA68C8" />
          <circle cx="98" cy="89" r="3.5" fill="#3B3355" />
          <circle cx="114" cy="89" r="3.5" fill="#3B3355" />
          <ellipse cx="106" cy="102" rx="5" ry="6" fill="#3B3355" />
        </svg>
      );

    default:
      return null;
  }
}

// Ikon ekspresi emosi untuk Stage 3
export function EmotionFaceSVG({ emotion, className = 'w-16 h-16' }) {
  switch (emotion) {
    case 'senang':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="40" cy="40" r="34" fill="#FFE082" stroke="#F6C453" strokeWidth="4" />
          <circle cx="28" cy="34" r="4" fill="#3B3355" />
          <circle cx="52" cy="34" r="4" fill="#3B3355" />
          <circle cx="22" cy="43" r="4.5" fill="#FF8A80" fillOpacity="0.55" />
          <circle cx="58" cy="43" r="4.5" fill="#FF8A80" fillOpacity="0.55" />
          <path d="M26 48 Q40 62 54 48" stroke="#3B3355" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'sedih':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="40" cy="40" r="34" fill="#BBDEFB" stroke="#7FB8F5" strokeWidth="4" />
          <circle cx="28" cy="35" r="4" fill="#3B3355" />
          <circle cx="52" cy="35" r="4" fill="#3B3355" />
          <circle cx="25" cy="44" r="3.5" fill="#4FC3F7" />
          <path d="M28 56 Q40 46 52 56" stroke="#3B3355" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'marah':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="40" cy="40" r="34" fill="#FFCCBC" stroke="#F58B78" strokeWidth="4" />
          <path d="M22 27 L34 33 M58 27 L46 33" stroke="#3B3355" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="28" cy="38" r="3.8" fill="#3B3355" />
          <circle cx="52" cy="38" r="3.8" fill="#3B3355" />
          <path d="M29 56 Q40 48 51 56" stroke="#3B3355" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'takut':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="40" cy="40" r="34" fill="#E1BEE7" stroke="#B693F6" strokeWidth="4" />
          <circle cx="28" cy="34" r="4.5" fill="#3B3355" />
          <circle cx="52" cy="34" r="4.5" fill="#3B3355" />
          <ellipse cx="40" cy="53" rx="6" ry="8" fill="#3B3355" />
        </svg>
      );
    default:
      return null;
  }
}

// Item & Wadah untuk Stage 4 (Beres-Beres Seru)
export function TidyItemSVG({ name, className = 'w-20 h-20' }) {
  switch (name) {
    case 'bear':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="24" cy="24" r="10" fill="#BCAAA4" />
          <circle cx="56" cy="24" r="10" fill="#BCAAA4" />
          <circle cx="40" cy="42" r="24" fill="#D7CCC8" />
          <ellipse cx="40" cy="48" rx="11" ry="9" fill="#EFEBE9" />
          <circle cx="32" cy="36" r="3.2" fill="#3B3355" />
          <circle cx="48" cy="36" r="3.2" fill="#3B3355" />
          <circle cx="40" cy="45" r="3.5" fill="#5D4037" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <rect x="12" y="38" width="56" height="22" rx="8" fill="#FF8A65" />
          <path d="M22 38 L30 22 L52 22 L60 38 Z" fill="#FFB74D" />
          <circle cx="24" cy="60" r="8" fill="#3B3355" />
          <circle cx="56" cy="60" r="8" fill="#3B3355" />
          <circle cx="24" cy="60" r="3" fill="#FFF" />
          <circle cx="56" cy="60" r="3" fill="#FFF" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="40" cy="40" r="26" fill="#4FC3F7" />
          <path d="M22 22 Q40 40 22 58" stroke="#FFE082" strokeWidth="6" strokeLinecap="round" />
          <path d="M58 22 Q40 40 58 58" stroke="#FF8A80" strokeWidth="6" strokeLinecap="round" />
          <circle cx="40" cy="40" r="26" stroke="#3B3355" strokeOpacity="0.15" strokeWidth="3" />
        </svg>
      );
    case 'banana':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <path d="M24 54 C20 34 40 18 58 24 C46 34 46 46 58 56 C44 62 28 60 24 54 Z" fill="#FFE082" stroke="#FBC02D" strokeWidth="3" />
          <rect x="53" y="20" width="7" height="6" rx="2" fill="#8D6E63" />
        </svg>
      );
    case 'paper':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <path
            d="M25 26 L42 18 L58 28 L62 46 L48 60 L26 58 L18 42 Z"
            fill="#ECEFF1"
            stroke="#B0BEC5"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M30 32 L46 42 M48 28 L34 48" stroke="#CFD8DC" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'cup':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <path d="M24 24 L56 24 L50 62 L30 62 Z" fill="#B3E5FC" stroke="#4FC3F7" strokeWidth="3" strokeLinejoin="round" />
          <rect x="21" y="18" width="38" height="7" rx="3.5" fill="#81D4FA" />
          <path d="M33 34 L36 52" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'toybox':
      return (
        <svg viewBox="0 0 110 95" className={className} fill="none">
          <rect x="12" y="26" width="86" height="58" rx="14" fill="#FFB74D" stroke="#F57C00" strokeWidth="3" />
          <rect x="6" y="16" width="98" height="16" rx="8" fill="#FFA726" stroke="#F57C00" strokeWidth="3" />
          <circle cx="55" cy="55" r="14" fill="#FFF3E0" />
          <path d="M55 46 L58 52 L64 53 L59 57 L60 63 L55 60 L50 63 L51 57 L46 53 L52 52 Z" fill="#FFB74D" />
        </svg>
      );
    case 'trashbin':
      return (
        <svg viewBox="0 0 110 95" className={className} fill="none">
          <path d="M24 28 L86 28 L78 84 C77 88 73 90 68 90 L42 90 C37 90 33 88 32 84 Z" fill="#81C784" stroke="#43A047" strokeWidth="3" />
          <rect x="18" y="16" width="74" height="13" rx="6" fill="#66BB6A" stroke="#43A047" strokeWidth="3" />
          <rect x="44" y="8" width="22" height="9" rx="4" fill="#43A047" />
          <line x1="42" y1="42" x2="44" y2="74" stroke="#E8F5E9" strokeWidth="4" strokeLinecap="round" />
          <line x1="55" y1="42" x2="55" y2="74" stroke="#E8F5E9" strokeWidth="4" strokeLinecap="round" />
          <line x1="68" y1="42" x2="66" y2="74" stroke="#E8F5E9" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

// Stiker Apresiasi untuk Modal & Koleksi
export function StickerSVG({ stickerId, unlocked = true, className = 'w-20 h-20' }) {
  const opacity = unlocked ? 1 : 0.25;
  return (
    <svg viewBox="0 0 90 90" className={className} style={{ opacity }} fill="none">
      <circle cx="45" cy="45" r="40" fill="#FFFDF7" stroke="#FFE082" strokeWidth="4" />
      {stickerId === 'sticker-share' && (
        <>
          <circle cx="45" cy="45" r="30" fill="#FFE8DF" />
          <path
            d="M45 20 L51 34 L66 36 L55 46 L58 61 L45 53 L32 61 L35 46 L24 36 L39 34 Z"
            fill="#FF8A65"
            stroke="#E65100"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </>
      )}
      {stickerId === 'sticker-magic-words' && (
        <>
          <circle cx="45" cy="45" r="30" fill="#E3F5FC" />
          <path d="M26 42 Q45 22 64 42 Q45 62 26 42 Z" fill="#4FC3F7" />
          <circle cx="45" cy="42" r="9" fill="#FFF" />
          <path d="M35 55 L28 70 L39 64 Z M55 55 L62 70 L51 64 Z" fill="#FFD54F" />
        </>
      )}
      {stickerId === 'sticker-emotion' && (
        <>
          <circle cx="45" cy="45" r="30" fill="#EFE9FD" />
          <path
            d="M45 62 C45 62 24 49 24 36 C24 28 31 24 38 27 C41 28.5 44 31 45 34 C46 31 49 28.5 52 27 C59 24 66 28 66 36 C66 49 45 62 45 62 Z"
            fill="#B388FF"
          />
        </>
      )}
      {stickerId === 'sticker-tidy' && (
        <>
          <circle cx="45" cy="45" r="30" fill="#E2F7EA" />
          <rect x="28" y="34" width="34" height="24" rx="6" fill="#66BB6A" />
          <path d="M35 46 L42 52 L56 38" stroke="#FFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {stickerId === 'sticker-breathing' && (
        <>
          <circle cx="45" cy="45" r="30" fill="#FFF3C4" />
          <ellipse cx="45" cy="39" rx="15" ry="18" fill="#FFB74D" />
          <path d="M45 57 Q42 65 47 71" stroke="#8D6E63" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="35" r="3" fill="#FFF" fillOpacity="0.6" />
        </>
      )}
      {stickerId === 'sticker-garden' && (
        <>
          <circle cx="45" cy="45" r="30" fill="#FFEAF3" />
          <circle cx="45" cy="36" r="7" fill="#FFD54F" />
          <circle cx="45" cy="25" r="6" fill="#F48FB1" />
          <circle cx="56" cy="36" r="6" fill="#F48FB1" />
          <circle cx="45" cy="47" r="6" fill="#F48FB1" />
          <circle cx="34" cy="36" r="6" fill="#F48FB1" />
          <rect x="43" y="48" width="4" height="16" rx="2" fill="#66BB6A" />
        </>
      )}
    </svg>
  );
}

// Avatar Sahabat Anak TK
export function AvatarSVG({ avatarId = 'kiki', className = 'w-14 h-14' }) {
  switch (avatarId) {
    case 'kiki':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <polygon points="18,32 24,12 36,26" fill="#FFAB91" />
          <polygon points="62,32 56,12 44,26" fill="#FFAB91" />
          <circle cx="40" cy="44" r="24" fill="#FFD5B8" />
          <circle cx="31" cy="41" r="3.5" fill="#3B3355" />
          <circle cx="49" cy="41" r="3.5" fill="#3B3355" />
          <polygon points="37,47 43,47 40,51" fill="#FF7043" />
          <path d="M34 54 Q40 59 46 54" stroke="#3B3355" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'bobo':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="22" cy="24" r="10" fill="#BCAAA4" />
          <circle cx="58" cy="24" r="10" fill="#BCAAA4" />
          <circle cx="40" cy="44" r="24" fill="#D7CCC8" />
          <ellipse cx="40" cy="50" rx="11" ry="8" fill="#FFF8E1" />
          <circle cx="31" cy="40" r="3.5" fill="#3B3355" />
          <circle cx="49" cy="40" r="3.5" fill="#3B3355" />
          <circle cx="40" cy="47" r="3.5" fill="#5D4037" />
        </svg>
      );
    case 'lulu':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <ellipse cx="29" cy="20" rx="7" ry="16" fill="#F8BBD0" />
          <ellipse cx="51" cy="20" rx="7" ry="16" fill="#F8BBD0" />
          <circle cx="40" cy="47" r="22" fill="#FFF0F5" stroke="#F8BBD0" strokeWidth="2.5" />
          <circle cx="32" cy="44" r="3.5" fill="#3B3355" />
          <circle cx="48" cy="44" r="3.5" fill="#3B3355" />
          <path d="M35 53 Q40 58 45 53" stroke="#3B3355" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'pipi':
    default:
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <path d="M36 18 Q40 8 44 18" stroke="#FFB300" strokeWidth="5" strokeLinecap="round" />
          <circle cx="40" cy="44" r="23" fill="#FFE082" />
          <circle cx="31" cy="41" r="3.5" fill="#3B3355" />
          <circle cx="49" cy="41" r="3.5" fill="#3B3355" />
          <polygon points="36,47 44,47 40,53" fill="#FF8F00" />
          <circle cx="24" cy="48" r="4" fill="#FF8A80" fillOpacity="0.45" />
          <circle cx="56" cy="48" r="4" fill="#FF8A80" fillOpacity="0.45" />
        </svg>
      );
  }
}

// Pot Bunga untuk Stage 6 (Kebun Kebaikan)
export function FlowerPotSVG({ color = '#FFD54F', bloomed = false, className = 'w-44 h-44' }) {
  return (
    <svg viewBox="0 0 180 180" className={className} fill="none">
      {/* Pot */}
      <path d="M52 120 L128 120 L118 164 L62 164 Z" fill="#FFAB91" stroke="#E65100" strokeWidth="3" strokeLinejoin="round" />
      <rect x="44" y="108" width="92" height="16" rx="8" fill="#FF8A65" stroke="#E65100" strokeWidth="3" />
      {/* Batang & Daun */}
      <path
        d={bloomed ? 'M90 108 L90 58' : 'M90 108 Q96 88 86 76'}
        stroke="#66BB6A"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <ellipse cx="72" cy="92" rx="14" ry="8" transform="rotate(-22 72 92)" fill="#81C784" />
      <ellipse cx="108" cy="86" rx="14" ry="8" transform="rotate(22 108 86)" fill="#81C784" />

      {bloomed ? (
        <g>
          <circle cx="90" cy="36" r="14" fill={color} />
          <circle cx="110" cy="50" r="14" fill={color} />
          <circle cx="102" cy="70" r="14" fill={color} />
          <circle cx="78" cy="70" r="14" fill={color} />
          <circle cx="70" cy="50" r="14" fill={color} />
          <circle cx="90" cy="54" r="14" fill="#FFF59D" stroke="#FBC02D" strokeWidth="2.5" />
          <circle cx="85" cy="52" r="2.2" fill="#3B3355" />
          <circle cx="95" cy="52" r="2.2" fill="#3B3355" />
          <path d="M85 58 Q90 62 95 58" stroke="#3B3355" strokeWidth="2" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <circle cx="86" cy="72" r="12" fill={color} fillOpacity="0.75" />
          <path d="M78 72 Q86 64 94 72" stroke="#66BB6A" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

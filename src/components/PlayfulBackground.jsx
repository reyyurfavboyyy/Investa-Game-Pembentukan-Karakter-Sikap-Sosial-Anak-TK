import React from 'react';

export default function PlayfulBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Gradien langit pagi pastel yang hangat dan cerah */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#CBEBFF] via-[#FFF5E4] to-[#FFE7D4]" />

      {/* Pelangi pastel lembut melengkung di langit */}
      <svg
        viewBox="0 0 900 420"
        className="absolute -top-8 left-1/2 -translate-x-1/2 w-[110%] max-w-5xl opacity-45"
        fill="none"
      >
        <path d="M80 400 A370 320 0 0 1 820 400" stroke="#FF9E80" strokeWidth="26" strokeLinecap="round" />
        <path d="M108 400 A342 294 0 0 1 792 400" stroke="#FFD54F" strokeWidth="26" strokeLinecap="round" />
        <path d="M136 400 A314 268 0 0 1 764 400" stroke="#A5D6A7" strokeWidth="26" strokeLinecap="round" />
        <path d="M164 400 A286 242 0 0 1 736 400" stroke="#81D4FA" strokeWidth="26" strokeLinecap="round" />
        <path d="M192 400 A258 216 0 0 1 708 400" stroke="#CE93D8" strokeWidth="26" strokeLinecap="round" />
      </svg>

      {/* Matahari tersenyum hangat di pojok kanan atas */}
      <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-[#FFE082]/45 blur-2xl" />
      <svg
        viewBox="0 0 120 120"
        className="absolute top-5 right-6 w-20 sm:w-24 animate-float-slow hidden sm:block"
        fill="none"
      >
        <circle cx="60" cy="60" r="46" fill="#FFE082" fillOpacity="0.35" />
        <circle cx="60" cy="60" r="32" fill="#FFD54F" />
        <circle cx="50" cy="56" r="3.2" fill="#6B4A00" />
        <circle cx="70" cy="56" r="3.2" fill="#6B4A00" />
        <path d="M51 66 Q60 73 69 66" stroke="#6B4A00" strokeWidth="3" strokeLinecap="round" />
      </svg>

      {/* Awan lembut berlapis */}
      <svg
        viewBox="0 0 200 90"
        className="absolute top-12 left-[4%] w-40 sm:w-52 text-white/85 drop-shadow-xs animate-float-slow"
        fill="currentColor"
      >
        <ellipse cx="60" cy="54" rx="42" ry="22" />
        <ellipse cx="105" cy="44" rx="46" ry="28" />
        <ellipse cx="148" cy="56" rx="34" ry="20" />
      </svg>

      <svg
        viewBox="0 0 200 90"
        className="absolute top-32 right-[8%] w-36 sm:w-44 text-white/80 drop-shadow-xs animate-float-reverse hidden md:block"
        fill="currentColor"
      >
        <ellipse cx="60" cy="54" rx="38" ry="20" />
        <ellipse cx="105" cy="44" rx="42" ry="26" />
        <ellipse cx="145" cy="56" rx="30" ry="18" />
      </svg>

      {/* Bintang & gelembung pastel berkilau */}
      <span className="absolute top-24 left-[22%] text-2xl text-[#FFB300] animate-twinkle select-none">✦</span>
      <span
        className="absolute top-48 right-[20%] text-xl text-[#FF7043] animate-twinkle select-none"
        style={{ animationDelay: '1.1s' }}
      >
        ✦
      </span>
      <span
        className="absolute bottom-40 left-[9%] text-2xl text-[#29B6F6] animate-twinkle select-none"
        style={{ animationDelay: '2s' }}
      >
        ★
      </span>
      <span
        className="absolute bottom-48 right-[11%] text-xl text-[#AB47BC] animate-twinkle select-none"
        style={{ animationDelay: '0.6s' }}
      >
        ★
      </span>

      {/* Bukit rumput berlapis & bunga kecil di bagian bawah */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-28 sm:h-40"
        fill="none"
      >
        <path
          d="M0 95 Q360 15 720 88 T1440 68 L1440 200 L0 200 Z"
          fill="#C5F0D0"
        />
        <path
          d="M0 125 Q420 60 840 122 T1440 105 L1440 200 L0 200 Z"
          fill="#A6E6B8"
        />
        <path
          d="M0 155 Q520 115 980 155 T1440 145 L1440 200 L0 200 Z"
          fill="#8DDA9F"
          fillOpacity="0.65"
        />
        {/* Bunga-bunga kecil */}
        <circle cx="140" cy="148" r="6" fill="#FF8A80" />
        <circle cx="140" cy="148" r="2.5" fill="#FFE082" />
        <circle cx="380" cy="162" r="6" fill="#FFFFFF" />
        <circle cx="380" cy="162" r="2.5" fill="#FFD54F" />
        <circle cx="1080" cy="156" r="6" fill="#F48FB1" />
        <circle cx="1080" cy="156" r="2.5" fill="#FFE082" />
        <circle cx="1290" cy="144" r="6" fill="#81D4FA" />
        <circle cx="1290" cy="144" r="2.5" fill="#FFE082" />
      </svg>
    </div>
  );
}

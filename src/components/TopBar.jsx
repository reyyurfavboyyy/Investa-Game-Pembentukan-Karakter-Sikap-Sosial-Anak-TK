import React from 'react';
import { motion } from 'framer-motion';

export default function TopBar({
  showBack = false,
  backLabel = 'Peta',
  onBack,
  totalStars = 0,
  isMuted = false,
  onToggleMute,
  onRepeatSpeech,
  showRepeatSpeech = false,
}) {
  return (
    <header className="w-full max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3 px-4 pt-4 pb-2">
      <div className="flex items-center gap-3">
        {showBack ? (
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            onClick={onBack}
            className="btn-tactile min-h-[64px] px-6 rounded-3xl bg-white/95 backdrop-blur-sm border-2 border-[#FFD59E] text-[#3B3355] font-display text-lg font-bold flex items-center gap-2 cursor-pointer"
            aria-label="Kembali"
          >
            <span className="text-2xl">⬅️</span>
            <span>{backLabel}</span>
          </motion.button>
        ) : (
          <div className="min-h-[64px] px-5 rounded-3xl bg-gradient-to-r from-[#FFF9E6] to-[#FFF0C2] border-2 border-[#FFD54F] flex items-center gap-2 shadow-sm">
            <span className="text-2xl">⭐</span>
            <span className="font-display text-xl font-bold text-[#9A5B00]">{totalStars} Bintang</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        {showBack && (
          <div className="min-h-[64px] px-5 rounded-3xl bg-gradient-to-r from-[#FFF9E6] to-[#FFF0C2] border-2 border-[#FFD54F] flex items-center gap-2 shadow-sm">
            <span className="text-2xl">⭐</span>
            <span className="font-display text-xl font-bold text-[#9A5B00]">{totalStars}</span>
          </div>
        )}

        {showRepeatSpeech && (
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            onClick={onRepeatSpeech}
            className="btn-tactile min-h-[64px] px-5 rounded-3xl bg-gradient-to-b from-[#E8F8FF] to-[#CBEFFF] border-2 border-[#6EC7EE] text-[#0D4F6B] font-display text-base sm:text-lg font-bold flex items-center gap-2 cursor-pointer"
            aria-label="Ulangi Suara"
          >
            <span className="text-2xl">🗣️</span>
            <span className="hidden sm:inline">Ulangi Suara</span>
          </motion.button>
        )}

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          onClick={onToggleMute}
          className={`btn-tactile min-h-[64px] px-5 rounded-3xl border-2 font-display text-base sm:text-lg font-bold flex items-center gap-2 cursor-pointer ${
            isMuted
              ? 'bg-gradient-to-b from-[#F5EFEA] to-[#E6DCD4] border-[#C9BCB4] text-[#6D5D56]'
              : 'bg-gradient-to-b from-[#FFF6CC] to-[#FFE58F] border-[#F6C453] text-[#6B4A00]'
          }`}
          aria-label={isMuted ? 'Nyalakan Suara' : 'Matikan Suara'}
        >
          <span className="text-2xl">{isMuted ? '🔇' : '🔊'}</span>
          <span className="hidden sm:inline">{isMuted ? 'Suara Mati' : 'Suara Nyala'}</span>
        </motion.button>
      </div>
    </header>
  );
}

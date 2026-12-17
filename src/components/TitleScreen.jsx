import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TitleMascotSVG } from './Illustrations';
import { DIFFICULTY_LEVELS, STAGES } from '../data/gameData';
import { FeedbackBanner } from './FeedbackBanner';

export default function TitleScreen({
  progress,
  unlockedLevels,
  onSelectLevelAndEnterMap,
  onResetProgress,
  totalStars,
}) {
  const [showParentReset, setShowParentReset] = useState(false);
  const [shakingLevel, setShakingLevel] = useState(null);
  const [lockNotice, setLockNotice] = useState(null);

  const handleLevelCardClick = (lvl) => {
    const ok = onSelectLevelAndEnterMap(lvl.level);
    if (!ok) {
      setShakingLevel(lvl.level);
      setLockNotice({
        type: 'nudge',
        message: `Yuk, selesaikan semua permainan di Level ${lvl.level - 1} dulu untuk membuka ${lvl.name}!`,
      });
      setTimeout(() => setShakingLevel(null), 500);
    } else {
      setLockNotice(null);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-88px)] flex flex-col items-center justify-center px-4 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        className="card-storybook relative w-full max-w-3xl rounded-[44px] bg-white/95 border-4 border-[#FFE0B2] p-6 sm:p-9 text-center overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-[#FF9E80] via-[#FFD54F] via-[#81D4FA] to-[#A5D6A7]" />

        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex justify-center mb-3 pt-2"
        >
          <div className="rounded-[32px] bg-gradient-to-b from-[#FFF9E6] to-[#FFF2D6] p-3 border-2 border-[#FFE8B3]">
            <TitleMascotSVG className="w-52 sm:w-60 h-auto" />
          </div>
        </motion.div>

        <span className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#FFE8DF] border border-[#FFB59A] text-[#C64927] font-display text-sm sm:text-base font-bold mb-2">
          <span>🌈</span>
          <span>Game Edukasi TK • Usia 4–6 Tahun</span>
        </span>

        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#3B3355] leading-tight mb-2">
          InvestaKidz
        </h1>

        <p className="text-base sm:text-lg text-[#5E547A] font-semibold max-w-lg mx-auto mb-6">
          Pilih level di bawah ini untuk masuk ke Peta Dunia dan mulai bermain!
        </p>

        {/* 3 Kartu Level Kesulitan di Beranda */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 text-left">
          {DIFFICULTY_LEVELS.map((lvl) => {
            const isUnlocked = unlockedLevels[lvl.level];
            const isShaking = shakingLevel === lvl.level;
            const doneCount = Object.values(progress.starsByLevel[lvl.level] || {}).filter(
              (s) => s > 0
            ).length;

            return (
              <motion.button
                key={lvl.level}
                animate={isShaking ? { x: [0, -10, 10, -8, 8, 0] } : { x: 0 }}
                transition={{ duration: 0.4 }}
                whileHover={isUnlocked ? { scale: 1.04, y: -3 } : {}}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleLevelCardClick(lvl)}
                className={`btn-tactile min-h-[145px] rounded-3xl p-4 sm:p-5 border-3 flex flex-col justify-between cursor-pointer transition-all ${
                  isUnlocked
                    ? `bg-gradient-to-br ${lvl.bgClass} ${lvl.borderClass}`
                    : 'bg-[#F2ECE6] border-[#D5C9BE] opacity-85'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`px-3 py-1 rounded-full font-display text-xs sm:text-sm font-bold ${
                      isUnlocked ? lvl.badgeClass : 'bg-[#A69B92] text-white'
                    }`}
                  >
                    {isUnlocked ? `${lvl.icon} ${lvl.name}` : `🔒 ${lvl.name}`}
                  </span>
                  <span className="font-display text-xs sm:text-sm font-bold text-[#3B3355] bg-white/85 px-2.5 py-0.5 rounded-full">
                    {doneCount}/{STAGES.length}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#3B3355]">
                    {lvl.label}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#52486E] font-semibold leading-snug mt-0.5">
                    {isUnlocked ? 'Ketuk untuk masuk peta!' : `Selesaikan Level ${lvl.level - 1} dulu`}
                  </p>
                </div>

                <div className="mt-3">
                  <span
                    className={`inline-block font-display text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-2xl ${
                      isUnlocked ? 'bg-white text-[#3B3355]' : 'bg-white/60 text-[#7A6F93]'
                    }`}
                  >
                    {isUnlocked ? '▶️ Buka Peta' : '🔒 Terkunci'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <FeedbackBanner feedback={lockNotice} />
      </motion.div>

      <div className="mt-6 flex items-center justify-center">
        <button
          onClick={() => setShowParentReset(true)}
          className="px-4 py-2 rounded-2xl text-sm font-bold text-[#7A6F93] bg-white/60 hover:text-[#3B3355] hover:bg-white/90 border border-[#E7DCCB]/70 transition cursor-pointer"
        >
          ⚙️ Area Orang Tua / Guru
        </button>
      </div>

      <AnimatePresence>
        {showParentReset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B3355]/40 backdrop-blur-xs p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md rounded-3xl bg-white border-4 border-[#FFE0B2] p-6 shadow-xl"
            >
              <h3 className="font-display text-2xl font-bold text-[#3B3355] mb-2">
                Area Orang Tua / Guru
              </h3>
              <p className="text-base text-[#5E547A] mb-6">
                Saat ini terkumpul <strong>{totalStars} bintang</strong>. Apakah Anda ingin mengatur ulang semua progres level, bintang, misi, dan stiker yang terbuka?
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowParentReset(false)}
                  className="btn-tactile min-h-[56px] flex-1 px-5 rounded-2xl bg-[#F3ECE6] text-[#3B3355] font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  onClick={() => {
                    onResetProgress();
                    setShowParentReset(false);
                  }}
                  className="btn-tactile min-h-[56px] flex-1 px-5 rounded-2xl bg-[#FFCCBC] text-[#7A271A] font-bold cursor-pointer"
                >
                  Reset Progres
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

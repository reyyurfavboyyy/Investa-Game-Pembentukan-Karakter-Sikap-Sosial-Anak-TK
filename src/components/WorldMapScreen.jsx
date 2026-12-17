import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { STAGES, DAILY_MISSIONS, DIFFICULTY_LEVELS } from '../data/gameData';
import { StickerSVG } from './Illustrations';
import { ConfettiBurst } from './FeedbackBanner';

const STAGE_ICONS = {
  'stage-1': '🎠',
  'stage-2': '🪄',
  'stage-3': '😊',
  'stage-4': '🧸',
  'stage-5': '🎈',
  'stage-6': '🌻',
};

export default function WorldMapScreen({
  progress,
  activeLevel,
  onSelectStage,
  onCompleteDailyMission,
}) {
  const [showConfetti, setShowConfetti] = useState(false);

  const missionText = DAILY_MISSIONS[0];
  const missionDone = Boolean(progress.dailyMissionDone);

  const handleDailyMissionClick = () => {
    if (missionDone) return;
    setShowConfetti(true);
    onCompleteDailyMission();
    setTimeout(() => setShowConfetti(false), 1200);
  };

  const currentStarsMap = progress.starsByLevel[activeLevel] || {};
  const activeLevelInfo = DIFFICULTY_LEVELS.find((l) => l.level === activeLevel) || DIFFICULTY_LEVELS[0];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-12 pt-2">
      <ConfettiBurst active={showConfetti} />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/90 border-2 border-[#FFE082] shadow-sm mb-2">
          <span className="text-2xl">{activeLevelInfo.icon}</span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#3B3355]">
            🗺️ Peta Dunia — {activeLevelInfo.name} ({activeLevelInfo.label})
          </h1>
        </div>
        <p className="text-lg text-[#5E547A] font-semibold">
          Ketuk pulau petualangan yang ingin kamu mainkan!
        </p>
      </motion.div>

      {/* Banner Misi Kebaikan Hari Ini */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`card-storybook rounded-[32px] p-4 sm:p-5 border-3 mb-7 flex flex-col sm:flex-row items-center justify-between gap-4 ${
          missionDone
            ? 'bg-gradient-to-r from-[#E6FAEE] to-[#CFF5DE] border-[#6FD099]'
            : 'bg-gradient-to-r from-[#FFF9E6] to-[#FFEAB5] border-[#F6C453]'
        }`}
      >
        <div className="flex items-center gap-3 text-center sm:text-left">
          <span className="text-4xl shrink-0">{missionDone ? '🌟' : '🎯'}</span>
          <div>
            <span className="font-display text-xs sm:text-sm uppercase tracking-wide font-bold text-[#8A5300]">
              Misi Kebaikan Hari Ini
            </span>
            <p className="font-display text-base sm:text-lg font-bold text-[#3B3355]">
              {missionText}
            </p>
          </div>
        </div>

        <motion.button
          whileHover={!missionDone ? { scale: 1.04 } : {}}
          whileTap={!missionDone ? { scale: 0.94 } : {}}
          onClick={handleDailyMissionClick}
          disabled={missionDone}
          className={`btn-tactile min-h-[64px] px-6 rounded-3xl font-display text-base sm:text-lg font-bold shrink-0 cursor-pointer ${
            missionDone
              ? 'bg-white/90 text-[#0E512D] border-2 border-[#6FD099]'
              : 'bg-[#FFD54F] hover:bg-[#FFCA28] text-[#4A3200] border-2 border-[#F5A623]'
          }`}
        >
          {missionDone ? '✅ Misi Selesai (+1 ⭐)' : '🙌 Sudah Aku Lakukan!'}
        </motion.button>
      </motion.div>

      {/* Grid 6 Pulau Stage */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {STAGES.map((stage, idx) => {
          const stars = currentStarsMap[stage.id] || 0;
          const isCompleted = stars > 0;
          const isStickerUnlocked = progress.unlockedStickers.includes(stage.stickerId);

          return (
            <motion.button
              key={`${activeLevel}-${stage.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, type: 'spring', stiffness: 240, damping: 20 }}
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onSelectStage(stage.id)}
              className={`btn-tactile card-storybook relative text-left rounded-[36px] p-6 border-4 ${stage.bgClass} ${stage.borderClass} flex flex-col justify-between min-h-[205px] cursor-pointer overflow-hidden`}
            >
              <div className="pointer-events-none absolute -right-8 -top-8 w-28 h-28 rounded-full bg-white/40" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`px-4 py-1.5 rounded-full font-display text-sm font-bold shadow-xs ${stage.badgeClass}`}>
                    {activeLevelInfo.name} • {stage.subtitle}
                  </span>
                  <div className="flex items-center gap-1 bg-white/90 px-3 py-1.5 rounded-full border border-white shadow-xs">
                    {[1, 2, 3].map((s) => (
                      <span
                        key={s}
                        className={`text-lg ${s <= stars ? 'opacity-100 scale-105' : 'opacity-25 grayscale'}`}
                      >
                        ⭐
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 mb-2">
                  <span className="w-12 h-12 rounded-2xl bg-white/90 flex items-center justify-center text-3xl shrink-0 shadow-xs">
                    {STAGE_ICONS[stage.id]}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#3B3355] leading-tight">
                      {stage.title}
                    </h3>
                    <p className="text-base text-[#52486E] font-semibold leading-snug mt-1">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-4 flex items-center justify-between">
                <span
                  className={`font-display text-base sm:text-lg font-bold px-5 py-2.5 rounded-2xl shadow-xs inline-flex items-center gap-2 ${
                    isCompleted
                      ? 'bg-[#E2F7EA] text-[#0E512D] border border-[#9BE2B6]'
                      : 'bg-white text-[#3B3355]'
                  }`}
                >
                  {isCompleted ? '✅ Selesai • Main Lagi' : '▶️ Ayo Main!'}
                </span>
                <div className="rounded-full bg-white/80 p-1 shadow-xs">
                  <StickerSVG
                    stickerId={stage.stickerId}
                    unlocked={isStickerUnlocked}
                    className="w-14 h-14"
                  />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Buku Koleksi Stiker */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card-storybook rounded-[36px] bg-white/95 border-4 border-[#FFE082] p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#3B3355] flex items-center gap-2">
            <span>🏆</span>
            <span>Buku Stiker InvestaKidz</span>
          </h3>
          <span className="px-4 py-1 rounded-full bg-[#FFF3C4] text-[#8A5300] font-display text-sm sm:text-base font-bold">
            {progress.unlockedStickers.length} / {STAGES.length} Terbuka
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {STAGES.map((stage) => {
            const unlocked = progress.unlockedStickers.includes(stage.stickerId);
            return (
              <div
                key={stage.stickerId}
                className={`rounded-3xl p-3 border-2 flex flex-col items-center text-center gap-1.5 transition-all ${
                  unlocked
                    ? 'bg-gradient-to-b from-[#FFFDF5] to-[#FFF6D6] border-[#FFD54F] shadow-sm'
                    : 'bg-[#F8F5F0] border-dashed border-[#D7CCC8]'
                }`}
              >
                <StickerSVG stickerId={stage.stickerId} unlocked={unlocked} className="w-14 h-14" />
                <span className="font-display text-xs sm:text-sm font-bold text-[#3B3355]">
                  {unlocked ? stage.stickerName : '🔒 Terkunci'}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

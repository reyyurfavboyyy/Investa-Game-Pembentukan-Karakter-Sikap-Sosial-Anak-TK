import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STAGE_4_BY_LEVEL } from '../../data/gameData';
import { TidyItemSVG } from '../Illustrations';
import { FeedbackBanner, ConfettiBurst } from '../FeedbackBanner';
import { playClick, playCorrect, playGentleNudge } from '../../utils/soundEffects';

export default function Stage4TidyUp({ difficultyLevel = 1, isMuted, onSpeak, onSetSpeechText, onComplete }) {
  const initialItems = STAGE_4_BY_LEVEL[difficultyLevel] || STAGE_4_BY_LEVEL[1];
  const [remainingItems, setRemainingItems] = useState(initialItems);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [draggingId, setDraggingId] = useState(null);
  const [shakingBin, setShakingBin] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const introPrompt =
    'Ayo beres-beres! Ketuk atau seret mainan ke Kotak Mainan, dan buang sampah ke Tempat Sampah.';

  useEffect(() => {
    onSetSpeechText(introPrompt);
    onSpeak(introPrompt);
  }, []);

  const processPlacement = (itemId, targetBin) => {
    const item = remainingItems.find((i) => i.id === itemId);
    if (!item) return;

    if (item.target === targetBin) {
      playCorrect(isMuted);
      setShowConfetti(true);
      const nextItems = remainingItems.filter((i) => i.id !== itemId);
      setRemainingItems(nextItems);
      setSelectedItemId(null);
      setDraggingId(null);

      const praise =
        targetBin === 'toybox'
          ? `Bagus! ${item.name} sudah rapi di kotak mainan.`
          : `Hebat! ${item.name} sudah masuk tempat sampah.`;
      setFeedback({ type: 'praise', message: praise });
      onSpeak(praise);

      setTimeout(() => setShowConfetti(false), 900);

      if (nextItems.length === 0) {
        setTimeout(() => {
          onComplete();
        }, 1100);
      }
    } else {
      playGentleNudge(isMuted);
      setShakingBin(targetBin);
      const nudge = `Yuk, coba perhatikan lagi. ${item.name} itu mainan atau sampah ya?`;
      setFeedback({ type: 'nudge', message: nudge });
      onSpeak(nudge);
      setTimeout(() => setShakingBin(null), 500);
    }
  };

  const handleSelectItem = (itemId) => {
    playClick(isMuted);
    setSelectedItemId((prev) => (prev === itemId ? null : itemId));
  };

  const handleBinClick = (binType) => {
    if (!selectedItemId) {
      const hint = 'Pilih salah satu benda di atas dulu ya, lalu ketuk kotaknya!';
      setFeedback({ type: 'nudge', message: hint });
      onSpeak(hint);
      return;
    }
    processPlacement(selectedItemId, binType);
  };

  const sortedCount = initialItems.length - remainingItems.length;

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-10">
      <ConfettiBurst active={showConfetti} />

      <div className="card-storybook rounded-[40px] bg-white/95 border-4 border-[#9BE2B6] p-5 sm:p-8">
        <div className="text-center mb-5">
          <div className="flex items-center justify-center gap-1.5 mb-2">
            {initialItems.map((it, idx) => (
              <span
                key={it.id}
                className={`text-xl transition-transform ${
                  idx < sortedCount ? 'scale-110 opacity-100' : 'opacity-25 grayscale'
                }`}
              >
                ⭐
              </span>
            ))}
          </div>
          <span className="inline-block px-4 py-1 rounded-full bg-[#E2F7EA] text-[#0E512D] font-display text-sm sm:text-base font-bold mb-2">
            Tersusun: {sortedCount} / {initialItems.length}
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#3B3355]">
            {introPrompt}
          </h2>
        </div>

        {/* Karpet Ruang Bermain */}
        <div className="min-h-[180px] rounded-[32px] bg-gradient-to-b from-[#F4FCF7] to-[#E9F9EF] border-3 border-dashed border-[#81D49E] p-4 sm:p-5 mb-6 flex flex-wrap items-center justify-center gap-4 shadow-inner">
          <AnimatePresence>
            {remainingItems.map((item) => {
              const isSelected = selectedItemId === item.id;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: isSelected ? 1.08 : 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  draggable
                  onDragStart={() => {
                    setDraggingId(item.id);
                    setSelectedItemId(item.id);
                  }}
                  onDragEnd={() => setDraggingId(null)}
                  onClick={() => handleSelectItem(item.id)}
                  className={`btn-tactile min-w-[116px] min-h-[116px] p-3 rounded-3xl border-3 flex flex-col items-center justify-center gap-1 cursor-pointer select-none transition-colors ${
                    isSelected
                      ? 'bg-[#FFF3C4] border-[#F5A623] ring-4 ring-[#FFE082]'
                      : 'bg-white border-[#DDF3E6] hover:border-[#81D49E]'
                  }`}
                >
                  <TidyItemSVG name={item.illustration} className="w-16 h-16 pointer-events-none" />
                  <span className="font-display text-sm sm:text-base font-bold text-[#3B3355]">
                    {item.name}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {remainingItems.length === 0 && (
            <motion.p
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="font-display text-2xl font-bold text-[#0E512D]"
            >
              ✨ Semua sudah rapi dan bersih! ✨
            </motion.p>
          )}
        </div>

        {/* Dua Wadah Tujuan: Kotak Mainan & Tempat Sampah */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-5">
          <motion.button
            animate={shakingBin === 'toybox' ? { x: [0, -10, 10, -8, 8, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleBinClick('toybox')}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (draggingId) processPlacement(draggingId, 'toybox');
            }}
            className={`btn-tactile min-h-[140px] p-4 rounded-3xl border-3 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${
              selectedItemId
                ? 'bg-[#FFF3E0] border-[#FFB74D] hover:bg-[#FFE0B2]'
                : 'bg-[#FFF9F0] border-[#FFCC80]'
            }`}
          >
            <TidyItemSVG name="toybox" className="w-24 h-20 pointer-events-none" />
            <span className="font-display text-lg sm:text-xl font-bold text-[#8A4B00]">
              Kotak Mainan
            </span>
          </motion.button>

          <motion.button
            animate={shakingBin === 'trashbin' ? { x: [0, -10, 10, -8, 8, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleBinClick('trashbin')}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (draggingId) processPlacement(draggingId, 'trashbin');
            }}
            className={`btn-tactile min-h-[140px] p-4 rounded-3xl border-3 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${
              selectedItemId
                ? 'bg-[#E8F5E9] border-[#66BB6A] hover:bg-[#C8E6C9]'
                : 'bg-[#F1FBF3] border-[#A5D6A7]'
            }`}
          >
            <TidyItemSVG name="trashbin" className="w-24 h-20 pointer-events-none" />
            <span className="font-display text-lg sm:text-xl font-bold text-[#1B5E20]">
              Tempat Sampah
            </span>
          </motion.button>
        </div>

        <FeedbackBanner feedback={feedback} />
      </div>
    </div>
  );
}

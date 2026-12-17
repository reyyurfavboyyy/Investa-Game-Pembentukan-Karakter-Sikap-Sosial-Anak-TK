import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STAGE_6_BY_LEVEL, GARDEN_TOOLS } from '../../data/gameData';
import { FlowerPotSVG } from '../Illustrations';
import { FeedbackBanner, ConfettiBurst } from '../FeedbackBanner';
import { playClick, playCorrect, playGentleNudge } from '../../utils/soundEffects';

export default function Stage6KindnessGarden({ difficultyLevel = 1, isMuted, onSpeak, onSetSpeechText, onComplete }) {
  const plants = STAGE_6_BY_LEVEL[difficultyLevel] || STAGE_6_BY_LEVEL[1];
  const [index, setIndex] = useState(0);
  const [appliedTools, setAppliedTools] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [shakingId, setShakingId] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const plant = plants[index];
  const bloomed = appliedTools.length === plant.needs.length;

  useEffect(() => {
    setAppliedTools([]);
    setFeedback(null);
    setShakingId(null);
    onSetSpeechText(plant.prompt);
    onSpeak(plant.prompt);
  }, [index]);

  const handleUseTool = (tool) => {
    if (bloomed) return;

    const isNeeded = plant.needs.includes(tool.id);
    const alreadyApplied = appliedTools.includes(tool.id);

    if (isNeeded && !alreadyApplied) {
      const nextApplied = [...appliedTools, tool.id];
      setAppliedTools(nextApplied);
      playCorrect(isMuted);

      if (nextApplied.length === plant.needs.length) {
        setShowConfetti(true);
        setFeedback({ type: 'praise', message: plant.praise });
        onSpeak(plant.praise);
        setTimeout(() => setShowConfetti(false), 1200);
      } else {
        const stepMsg = `Bagus! ${tool.label} sudah diberikan. Ayo beri perawatan berikutnya!`;
        setFeedback({ type: 'praise', message: stepMsg });
        onSpeak(stepMsg);
      }
    } else if (alreadyApplied) {
      playClick(isMuted);
      const msg = `${tool.label} sudah diberikan. Ayo pilih perawatan lain yang dibutuhkan!`;
      setFeedback({ type: 'nudge', message: msg });
      onSpeak(msg);
    } else {
      playGentleNudge(isMuted);
      setShakingId(tool.id);
      const nudge = `Yuk, coba lihat lagi apa yang dibutuhkan ${plant.name} saat ini.`;
      setFeedback({ type: 'nudge', message: nudge });
      onSpeak(nudge);
      setTimeout(() => setShakingId(null), 500);
    }
  };

  const handleNext = () => {
    playClick(isMuted);
    if (index + 1 < plants.length) {
      setIndex(index + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-10">
      <ConfettiBurst active={showConfetti} />

      <div className="flex items-center justify-center gap-3 mb-4">
        {plants.map((p, idx) => (
          <div
            key={p.id}
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg font-bold transition-all ${
              idx === index
                ? 'bg-[#EC4899] border-[#BE185D] text-white scale-110 shadow-sm'
                : idx < index
                ? 'bg-[#E2F7EA] border-[#6FD099] text-[#0E512D]'
                : 'bg-white/80 border-[#E7DCCB] text-[#9E93B8]'
            }`}
          >
            {idx < index ? '⭐' : idx + 1}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={plant.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24 }}
          className="card-storybook rounded-[40px] bg-white/95 border-4 border-[#F28BB2] p-5 sm:p-8 text-center"
        >
          <div className="mb-5 rounded-3xl border-3 border-[#FFEAF3] bg-gradient-to-b from-[#FFF5F9] to-[#E9F9EF] p-4 flex flex-col items-center justify-center">
            <motion.div
              animate={bloomed ? { scale: [1, 1.12, 1], rotate: [0, -3, 3, 0] } : {}}
              transition={{ duration: 0.6 }}
            >
              <FlowerPotSVG color={plant.color} bloomed={bloomed} className="w-40 h-40 sm:w-44 sm:h-44" />
            </motion.div>
            <span className="font-display text-lg font-bold text-[#9D174D] mt-1">
              {plant.name}
            </span>
            {/* Indikator perawatan yang dibutuhkan */}
            <div className="flex items-center gap-2 mt-2">
              {plant.needs.map((needId) => {
                const toolInfo = GARDEN_TOOLS.find((t) => t.id === needId);
                const done = appliedTools.includes(needId);
                return (
                  <span
                    key={needId}
                    className={`px-3 py-1 rounded-full text-sm font-bold border ${
                      done
                        ? 'bg-[#E2F7EA] border-[#6FD099] text-[#0E512D]'
                        : 'bg-white/80 border-[#F28BB2] text-[#9D174D] opacity-70'
                    }`}
                  >
                    {done ? '✅' : '⏳'} {toolInfo?.emoji}
                  </span>
                );
              })}
            </div>
          </div>

          <p className="font-display text-xl sm:text-2xl font-bold text-[#3B3355] leading-relaxed mb-6">
            {plant.prompt}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
            {GARDEN_TOOLS.map((tool) => {
              const isShaking = shakingId === tool.id;
              const isApplied = appliedTools.includes(tool.id);

              return (
                <motion.button
                  key={tool.id}
                  animate={isShaking ? { x: [0, -10, 10, -8, 8, 0] } : { x: 0 }}
                  transition={{ duration: 0.4 }}
                  whileHover={!bloomed ? { scale: 1.04 } : {}}
                  whileTap={!bloomed ? { scale: 0.94 } : {}}
                  onClick={() => handleUseTool(tool)}
                  disabled={bloomed}
                  className={`btn-tactile min-h-[84px] p-4 rounded-3xl border-3 flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                    tool.bgClass
                  } ${tool.borderClass} ${isApplied ? 'ring-4 ring-[#6FD099]' : ''}`}
                >
                  <span className="text-3xl">{tool.emoji}</span>
                  <span className="font-display text-lg font-bold text-[#3B3355]">{tool.label}</span>
                </motion.button>
              );
            })}
          </div>

          <FeedbackBanner feedback={feedback} />

          {bloomed && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 flex justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                className="btn-tactile min-h-[72px] px-10 rounded-3xl bg-[#FFD54F] border-2 border-[#F5A623] text-[#4A3200] font-display text-2xl font-bold cursor-pointer"
              >
                {index + 1 < plants.length ? 'Bunga Berikutnya ➡️' : 'Selesai! 🎉'}
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

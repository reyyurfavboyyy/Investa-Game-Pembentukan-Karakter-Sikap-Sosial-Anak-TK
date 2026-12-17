import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STAGE_2_BY_LEVEL, MAGIC_WORD_BUTTONS } from '../../data/gameData';
import { SceneIllustration } from '../Illustrations';
import { FeedbackBanner, ConfettiBurst } from '../FeedbackBanner';
import { playClick, playCorrect, playGentleNudge } from '../../utils/soundEffects';

export default function Stage2MagicWords({ difficultyLevel = 1, isMuted, onSpeak, onSetSpeechText, onComplete }) {
  const scenarios = STAGE_2_BY_LEVEL[difficultyLevel] || STAGE_2_BY_LEVEL[1];
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [solved, setSolved] = useState(false);
  const [shakingId, setShakingId] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const scenario = scenarios[index];
  const visibleButtons = MAGIC_WORD_BUTTONS.filter((b) =>
    (scenario.availableWords || ['tolong', 'maaf', 'terima-kasih']).includes(b.id)
  );

  useEffect(() => {
    const wordLabels = visibleButtons.map((b) => b.label).join(', ');
    onSetSpeechText(`${scenario.situation} Pilih kata ajaib: ${wordLabels}.`);
    onSpeak(scenario.situation);
    setFeedback(null);
    setSolved(false);
    setShakingId(null);
  }, [index]);

  const handleWordClick = (wordBtn) => {
    if (solved) return;

    if (wordBtn.id === scenario.correctWordId) {
      playCorrect(isMuted);
      setSolved(true);
      setShowConfetti(true);
      setFeedback({ type: 'praise', message: scenario.praise });
      onSpeak(scenario.praise);
      setTimeout(() => setShowConfetti(false), 1200);
    } else {
      playGentleNudge(isMuted);
      setShakingId(wordBtn.id);
      const nudgeMsg = 'Yuk, coba pilih kata ajaib yang lebih tepat lagi.';
      setFeedback({ type: 'nudge', message: nudgeMsg });
      onSpeak(nudgeMsg);
      setTimeout(() => setShakingId(null), 500);
    }
  };

  const handleNext = () => {
    playClick(isMuted);
    if (index + 1 < scenarios.length) {
      setIndex(index + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-10">
      <ConfettiBurst active={showConfetti} />

      <div className="flex items-center justify-center gap-3 mb-4">
        {scenarios.map((item, idx) => (
          <div
            key={item.id}
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg font-bold transition-all ${
              idx === index
                ? 'bg-[#38BDF8] border-[#0284C7] text-white scale-110 shadow-sm'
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
          key={scenario.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24 }}
          className="card-storybook rounded-[40px] bg-white/95 border-4 border-[#9AD7EE] p-5 sm:p-8"
        >
          <div className="mb-5 overflow-hidden rounded-3xl border-3 border-[#E3F5FC] bg-[#EEF9FF] p-1.5 shadow-inner">
            <SceneIllustration name={scenario.illustration} className="w-full h-44 sm:h-52 rounded-2xl" />
          </div>

          <p className="font-display text-xl sm:text-2xl font-bold text-[#3B3355] text-center leading-relaxed mb-6">
            {scenario.situation}
          </p>

          <div className={`grid grid-cols-1 ${visibleButtons.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-4 mb-5`}>
            {visibleButtons.map((wordBtn) => {
              const isShaking = shakingId === wordBtn.id;
              const isWinner = solved && wordBtn.id === scenario.correctWordId;

              return (
                <motion.button
                  key={wordBtn.id}
                  animate={isShaking ? { x: [0, -10, 10, -8, 8, 0] } : { x: 0 }}
                  transition={{ duration: 0.4 }}
                  whileHover={!solved ? { scale: 1.04 } : {}}
                  whileTap={!solved ? { scale: 0.95 } : {}}
                  onClick={() => handleWordClick(wordBtn)}
                  disabled={solved}
                  className={`btn-tactile min-h-[80px] px-4 py-4 rounded-3xl border-3 flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                    wordBtn.bgClass
                  } ${wordBtn.borderClass} ${wordBtn.textClass} ${
                    isWinner ? 'ring-4 ring-[#6FD099]' : ''
                  }`}
                >
                  <span className="text-3xl">{wordBtn.emoji}</span>
                  <span className="font-display text-xl sm:text-2xl font-bold">{wordBtn.label}</span>
                </motion.button>
              );
            })}
          </div>

          <FeedbackBanner feedback={feedback} />

          {solved && (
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
                {index + 1 < scenarios.length ? 'Lanjut ➡️' : 'Selesai! 🎉'}
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

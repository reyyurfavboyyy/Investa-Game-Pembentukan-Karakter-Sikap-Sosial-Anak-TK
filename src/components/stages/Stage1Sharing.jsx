import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STAGE_1_BY_LEVEL } from '../../data/gameData';
import { SceneIllustration } from '../Illustrations';
import { FeedbackBanner, ConfettiBurst } from '../FeedbackBanner';
import { playClick, playCorrect, playGentleNudge } from '../../utils/soundEffects';

export default function Stage1Sharing({ difficultyLevel = 1, isMuted, onSpeak, onSetSpeechText, onComplete }) {
  const scenarios = STAGE_1_BY_LEVEL[difficultyLevel] || STAGE_1_BY_LEVEL[1];
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [solved, setSolved] = useState(false);
  const [shakingId, setShakingId] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const scenario = scenarios[index];

  useEffect(() => {
    const optionsText = scenario.options.map((o) => o.label).join('. Atau, ');
    const fullSpeech = `${scenario.situation} Pilihannya: ${optionsText}`;
    onSetSpeechText(fullSpeech);
    onSpeak(scenario.situation);
    setFeedback(null);
    setSolved(false);
    setShakingId(null);
  }, [index]);

  const handleSelectOption = (option) => {
    if (solved) return;

    if (option.isCorrect) {
      playCorrect(isMuted);
      setSolved(true);
      setShowConfetti(true);
      setFeedback({ type: 'praise', message: scenario.praise });
      onSpeak(scenario.praise);
      setTimeout(() => setShowConfetti(false), 1200);
    } else {
      playGentleNudge(isMuted);
      setShakingId(option.id);
      const nudgeMsg = 'Yuk, coba pilih cara yang lebih baik lagi.';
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

      {/* Indikator Progres Bintang */}
      <div className="flex items-center justify-center gap-3 mb-4">
        {scenarios.map((item, idx) => (
          <div
            key={item.id}
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg font-bold transition-all ${
              idx === index
                ? 'bg-[#FF8A65] border-[#E65100] text-white scale-110 shadow-sm'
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
          className="card-storybook rounded-[40px] bg-white/95 border-4 border-[#FFB59A] p-5 sm:p-8"
        >
          <div className="mb-5 overflow-hidden rounded-3xl border-3 border-[#FFE8DF] bg-[#FFF7EB] p-1.5 shadow-inner">
            <SceneIllustration name={scenario.illustration} className="w-full h-44 sm:h-52 rounded-2xl" />
          </div>

          <p className="font-display text-xl sm:text-2xl font-bold text-[#3B3355] text-center leading-relaxed mb-6">
            {scenario.situation}
          </p>

          <div className="flex flex-col gap-4 mb-5">
            {scenario.options.map((option) => {
              const isShaking = shakingId === option.id;
              const isWinner = solved && option.isCorrect;

              return (
                <motion.button
                  key={option.id}
                  animate={isShaking ? { x: [0, -10, 10, -8, 8, 0] } : { x: 0 }}
                  transition={{ duration: 0.4 }}
                  whileHover={!solved ? { scale: 1.02 } : {}}
                  whileTap={!solved ? { scale: 0.97 } : {}}
                  onClick={() => handleSelectOption(option)}
                  disabled={solved}
                  className={`btn-tactile min-h-[72px] w-full px-6 py-4 rounded-3xl border-2 text-left flex items-center gap-4 cursor-pointer transition-colors ${
                    isWinner
                      ? 'bg-[#E2F7EA] border-[#6FD099] text-[#0E512D]'
                      : 'bg-[#FFF9F2] hover:bg-[#FFEFE6] border-[#FFD3C2] text-[#3B3355]'
                  }`}
                >
                  <span className="text-3xl shrink-0">{option.emoji}</span>
                  <span className="font-display text-lg sm:text-xl font-bold leading-snug">
                    {option.label}
                  </span>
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

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STAGE_3_BY_LEVEL, EMOTION_OPTIONS } from '../../data/gameData';
import { SceneIllustration, EmotionFaceSVG } from '../Illustrations';
import { FeedbackBanner, ConfettiBurst } from '../FeedbackBanner';
import { playClick, playCorrect, playGentleNudge } from '../../utils/soundEffects';

export default function Stage3Emotion({ difficultyLevel = 1, isMuted, onSpeak, onSetSpeechText, onComplete }) {
  const scenarios = STAGE_3_BY_LEVEL[difficultyLevel] || STAGE_3_BY_LEVEL[1];
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(1); // 1 = tebak emosi, 2 = cara menenangkan diri
  const [feedback, setFeedback] = useState(null);
  const [solved, setSolved] = useState(false);
  const [shakingId, setShakingId] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const scenario = scenarios[index];

  useEffect(() => {
    setStep(1);
    setFeedback(null);
    setSolved(false);
    setShakingId(null);
    onSetSpeechText(scenario.situation);
    onSpeak(scenario.situation);
  }, [index]);

  const handleSelectEmotion = (emotionId) => {
    if (step !== 1) return;

    if (emotionId === scenario.correctEmotion) {
      playCorrect(isMuted);
      setShowConfetti(true);
      setFeedback({ type: 'praise', message: scenario.emotionPraise });
      onSpeak(`${scenario.emotionPraise} ${scenario.calmingPrompt}`);
      onSetSpeechText(scenario.calmingPrompt);
      setTimeout(() => {
        setShowConfetti(false);
        setStep(2);
        setFeedback(null);
      }, 1500);
    } else {
      playGentleNudge(isMuted);
      setShakingId(emotionId);
      const nudgeMsg = 'Yuk, perhatikan wajahnya lagi. Kira-kira apa yang dirasakannya?';
      setFeedback({ type: 'nudge', message: nudgeMsg });
      onSpeak(nudgeMsg);
      setTimeout(() => setShakingId(null), 500);
    }
  };

  const handleSelectCalming = (option) => {
    if (solved) return;

    if (option.isCorrect) {
      playCorrect(isMuted);
      setSolved(true);
      setShowConfetti(true);
      setFeedback({ type: 'praise', message: scenario.finalPraise });
      onSpeak(scenario.finalPraise);
      setTimeout(() => setShowConfetti(false), 1200);
    } else {
      playGentleNudge(isMuted);
      setShakingId(option.id);
      const nudgeMsg = 'Yuk, coba pilih cara menenangkan diri yang lebih baik lagi.';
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

  const availableEmotions = EMOTION_OPTIONS.filter((e) =>
    scenario.emotionChoices.includes(e.id)
  );

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-10">
      <ConfettiBurst active={showConfetti} />

      <div className="flex items-center justify-center gap-3 mb-4">
        {scenarios.map((item, idx) => (
          <div
            key={item.id}
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg font-bold transition-all ${
              idx === index
                ? 'bg-[#8B5CF6] border-[#6D28D9] text-white scale-110 shadow-sm'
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
          className="card-storybook rounded-[40px] bg-white/95 border-4 border-[#C7B3F8] p-5 sm:p-8"
        >
          {/* Langkah Badge */}
          <div className="flex justify-center gap-2 mb-3">
            <span
              className={`px-4 py-1.5 rounded-full font-display text-sm sm:text-base font-bold transition-all ${
                step === 1
                  ? 'bg-[#8B5CF6] text-white shadow-xs'
                  : 'bg-[#E2F7EA] text-[#0E512D]'
              }`}
            >
              1️⃣ Tebak Perasaan
            </span>
            <span
              className={`px-4 py-1.5 rounded-full font-display text-sm sm:text-base font-bold transition-all ${
                step === 2
                  ? 'bg-[#8B5CF6] text-white shadow-xs'
                  : 'bg-[#F3EEFF] text-[#8E7AB8]'
              }`}
            >
              2️⃣ Tenangkan Hati
            </span>
          </div>

          <div className="mb-5 overflow-hidden rounded-3xl border-3 border-[#EFE9FD] bg-[#F5F0FF] p-1.5 shadow-inner">
            <SceneIllustration name={scenario.illustration} className="w-full h-44 sm:h-52 rounded-2xl" />
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <p className="font-display text-xl sm:text-2xl font-bold text-[#3B3355] text-center leading-relaxed mb-6">
                  {scenario.situation}
                </p>

                <div className={`grid ${availableEmotions.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-3 sm:gap-5 mb-5`}>
                  {availableEmotions.map((emo) => {
                    const isShaking = shakingId === emo.id;
                    return (
                      <motion.button
                        key={emo.id}
                        animate={isShaking ? { x: [0, -10, 10, -8, 8, 0] } : { x: 0 }}
                        transition={{ duration: 0.4 }}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => handleSelectEmotion(emo.id)}
                        className={`btn-tactile min-h-[116px] p-3 sm:p-4 rounded-3xl border-2 ${emo.bgClass} ${emo.borderClass} flex flex-col items-center justify-center gap-2 cursor-pointer`}
                      >
                        <EmotionFaceSVG emotion={emo.id} className="w-14 h-14 sm:w-16 sm:h-16" />
                        <span className="font-display text-lg sm:text-xl font-bold text-[#3B3355]">
                          {emo.label}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <p className="font-display text-xl sm:text-2xl font-bold text-[#3B3355] text-center leading-relaxed mb-6">
                  {scenario.calmingPrompt}
                </p>

                <div className="flex flex-col gap-4 mb-5">
                  {scenario.calmingOptions.map((option) => {
                    const isShaking = shakingId === option.id;
                    const isWinner = solved && option.isCorrect;

                    return (
                      <motion.button
                        key={option.id}
                        animate={isShaking ? { x: [0, -10, 10, -8, 8, 0] } : { x: 0 }}
                        transition={{ duration: 0.4 }}
                        whileHover={!solved ? { scale: 1.02 } : {}}
                        whileTap={!solved ? { scale: 0.97 } : {}}
                        onClick={() => handleSelectCalming(option)}
                        disabled={solved}
                        className={`btn-tactile min-h-[72px] w-full px-6 py-4 rounded-3xl border-2 text-left flex items-center gap-4 cursor-pointer ${
                          isWinner
                            ? 'bg-[#E2F7EA] border-[#6FD099] text-[#0E512D]'
                            : 'bg-[#F8F5FF] hover:bg-[#EFE9FD] border-[#D0C1F4] text-[#3B3355]'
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
              </motion.div>
            )}
          </AnimatePresence>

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

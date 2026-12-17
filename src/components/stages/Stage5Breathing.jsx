import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FeedbackBanner, ConfettiBurst } from '../FeedbackBanner';
import { playBreathChime, playBubblePop, playClick } from '../../utils/soundEffects';

const ALL_BALLOONS = [
  { id: 1, color: '#FF9E80', stroke: '#E65100', name: 'Balon Persik' },
  { id: 2, color: '#7EC8E3', stroke: '#0277BD', name: 'Balon Langit' },
  { id: 3, color: '#B39DDB', stroke: '#5E35B1', name: 'Balon Lavender' },
  { id: 4, color: '#81C784', stroke: '#2E7D32', name: 'Balon Mint' },
  { id: 5, color: '#FFD54F', stroke: '#F57F17', name: 'Balon Matahari' },
];

export default function Stage5Breathing({ difficultyLevel = 1, isMuted, onSpeak, onSetSpeechText, onComplete }) {
  const count = difficultyLevel === 1 ? 3 : difficultyLevel === 2 ? 4 : 5;
  const balloons = ALL_BALLOONS.slice(0, count);
  const hasHoldStep = difficultyLevel >= 2;

  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState('inhale'); // 'inhale' | 'hold' | 'exhale' | 'popped'
  const [feedback, setFeedback] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const balloon = balloons[round];

  useEffect(() => {
    const prompt = `Ayo tiup ${balloon.name}! Ketuk tombol Tarik Napas Pelan dulu ya.`;
    onSetSpeechText(prompt);
    onSpeak(prompt);
    setPhase('inhale');
    setFeedback(null);
  }, [round]);

  const handleInhale = () => {
    if (phase !== 'inhale') return;
    playBreathChime(isMuted);
    if (hasHoldStep) {
      setPhase('hold');
      const msg = 'Bagus! Tahan napas sebentar sambil berhitung 1, 2, 3!';
      setFeedback({ type: 'praise', message: msg });
      onSpeak(msg);
    } else {
      setPhase('exhale');
      const msg = 'Bagus! Sekarang ketuk Hembuskan Pelan untuk meniup balon!';
      setFeedback({ type: 'praise', message: msg });
      onSpeak(msg);
    }
  };

  const handleHold = () => {
    if (phase !== 'hold') return;
    playBreathChime(isMuted);
    setPhase('exhale');
    const msg = 'Hebat! Sekarang ketuk Hembuskan Pelan untuk menerbangkan balon!';
    setFeedback({ type: 'praise', message: msg });
    onSpeak(msg);
  };

  const handleExhale = () => {
    if (phase !== 'exhale') return;
    playBubblePop(isMuted);
    setPhase('popped');
    setShowConfetti(true);
    const praise = 'Wuuush! Balonnya terbang ceria! Hatimu pasti terasa lebih tenang.';
    setFeedback({ type: 'praise', message: praise });
    onSpeak(praise);
    setTimeout(() => setShowConfetti(false), 1100);
  };

  const handleNext = () => {
    playClick(isMuted);
    if (round + 1 < balloons.length) {
      setRound(round + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-10">
      <ConfettiBurst active={showConfetti} />

      <div className="flex items-center justify-center gap-3 mb-4">
        {balloons.map((b, idx) => (
          <div
            key={b.id}
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg font-bold transition-all ${
              idx === round
                ? 'bg-[#FFB300] border-[#D97706] text-white scale-110 shadow-sm'
                : idx < round
                ? 'bg-[#E2F7EA] border-[#6FD099] text-[#0E512D]'
                : 'bg-white/80 border-[#E7DCCB] text-[#9E93B8]'
            }`}
          >
            {idx < round ? '⭐' : idx + 1}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={balloon.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className="card-storybook rounded-[40px] bg-white/95 border-4 border-[#F6C453] p-5 sm:p-8 text-center"
        >
          <p className="font-display text-xl sm:text-2xl font-bold text-[#3B3355] mb-4">
            {phase === 'inhale'
              ? `Yuk, tarik napas pelan untuk mengisi ${balloon.name}!`
              : phase === 'hold'
              ? 'Tahan napas sebentar... 1, 2, 3!'
              : phase === 'exhale'
              ? 'Sekarang hembuskan napas pelan-pelan!'
              : 'Hore! Balonnya terbang tinggi!'}
          </p>

          <div className="h-56 rounded-3xl bg-gradient-to-b from-[#FFFDF5] to-[#FFF5D6] border-3 border-[#FFE8A3] flex items-center justify-center mb-6 overflow-hidden">
            <motion.div
              animate={
                phase === 'inhale'
                  ? { scale: 0.85, y: 8 }
                  : phase === 'hold'
                  ? { scale: 1.15, y: 0 }
                  : phase === 'exhale'
                  ? { scale: 1.35, y: -4 }
                  : { scale: 1.45, y: -180, opacity: 0 }
              }
              transition={{ type: 'spring', stiffness: 120, damping: 14 }}
              className="flex flex-col items-center"
            >
              <svg viewBox="0 0 120 150" className="w-32 h-40" fill="none">
                <ellipse
                  cx="60"
                  cy="58"
                  rx="42"
                  ry="50"
                  fill={balloon.color}
                  stroke={balloon.stroke}
                  strokeWidth="3.5"
                />
                <ellipse cx="44" cy="40" rx="10" ry="16" fill="#FFFFFF" fillOpacity="0.45" transform="rotate(-15 44 40)" />
                <polygon points="54,108 66,108 60,116" fill={balloon.color} />
                <path d="M60 116 Q52 132 62 146" stroke="#8D6E63" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </motion.div>

            {phase === 'popped' && (
              <motion.span
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1.15, opacity: 1 }}
                className="font-display text-3xl font-bold text-[#D97706]"
              >
                ✨ Wuuush! ✨
              </motion.span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-5">
            {phase === 'inhale' && (
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleInhale}
                className="btn-tactile min-h-[76px] px-10 rounded-3xl bg-gradient-to-b from-[#E3F5FC] to-[#BFE9FA] border-2 border-[#4FC3F7] text-[#0D4F6B] font-display text-2xl font-bold cursor-pointer"
              >
                🌬️ Tarik Napas Pelan
              </motion.button>
            )}

            {phase === 'hold' && (
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleHold}
                className="btn-tactile min-h-[76px] px-10 rounded-3xl bg-gradient-to-b from-[#EFE9FD] to-[#D8C7FC] border-2 border-[#9575CD] text-[#4A2594] font-display text-2xl font-bold cursor-pointer"
              >
                😌 Tahan Sebentar (1-2-3)
              </motion.button>
            )}

            {phase === 'exhale' && (
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleExhale}
                className="btn-tactile min-h-[76px] px-10 rounded-3xl bg-gradient-to-b from-[#FFE082] to-[#FFCA28] border-2 border-[#F5A623] text-[#4A3200] font-display text-2xl font-bold cursor-pointer"
              >
                💨 Hembuskan Pelan!
              </motion.button>
            )}
          </div>

          <FeedbackBanner feedback={feedback} />

          {phase === 'popped' && (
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
                {round + 1 < balloons.length ? 'Balon Berikutnya ➡️' : 'Selesai! 🎉'}
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

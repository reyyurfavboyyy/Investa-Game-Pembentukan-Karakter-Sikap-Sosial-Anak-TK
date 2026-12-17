import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { StickerSVG } from './Illustrations';
import { ConfettiBurst } from './FeedbackBanner';

export default function RewardModal({ stage, onReplay, onBackToMap }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (!stage) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#3B3355]/45 backdrop-blur-xs p-4">
      <ConfettiBurst active={true} />

      <motion.div
        initial={{ scale: 0.75, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="card-storybook relative w-full max-w-lg rounded-[42px] bg-[#FFFDF9] border-4 border-[#FFE082] p-6 sm:p-8 text-center overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-[#FF9E80] via-[#FFD54F] via-[#81D4FA] to-[#A5D6A7]" />

        <div className="inline-block px-5 py-1 rounded-full bg-[#FFF3C4] border border-[#F6C453] text-[#8A5300] font-display text-sm font-bold mb-3 mt-1">
          🎉 STAGE SELESAI! 🎉
        </div>

        {/* 3 Bintang Beranimasi */}
        <div className="flex items-center justify-center gap-4 mb-4">
          {[0, 1, 2].map((idx) => (
            <motion.span
              key={idx}
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: idx === 1 ? 1.18 : 1, rotate: 0 }}
              transition={{ delay: 0.15 + idx * 0.14, type: 'spring', stiffness: 300 }}
              className="text-5xl sm:text-6xl drop-shadow-sm"
            >
              ⭐
            </motion.span>
          ))}
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3B3355] mb-2">
          Hore! Kamu Hebat!
        </h2>
        <p className="text-lg text-[#5E547A] font-semibold mb-6">
          Kamu berhasil menyelesaikan <span className="font-bold text-[#3B3355]">{stage.title}</span> dan mendapat stiker baru!
        </p>

        {/* Stiker Baru dengan aura berkilau */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.45, type: 'spring', stiffness: 260 }}
          className="relative mx-auto w-fit px-7 py-5 rounded-[32px] bg-gradient-to-b from-[#FFF9E6] to-[#FFF1C2] border-3 border-[#FFD54F] flex flex-col items-center gap-2 mb-7 shadow-md"
        >
          <span className="absolute -top-3 -right-3 text-2xl animate-twinkle">✨</span>
          <span className="absolute -bottom-2 -left-3 text-2xl animate-twinkle" style={{ animationDelay: '0.8s' }}>✨</span>
          <StickerSVG stickerId={stage.stickerId} unlocked={true} className="w-24 h-24" />
          <span className="font-display text-lg font-bold text-[#9A5B00]">
            Stiker: {stage.stickerName}
          </span>
        </motion.div>

        {/* Tombol Aksi Besar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReplay}
            className="btn-tactile min-h-[68px] flex-1 px-6 rounded-3xl bg-[#E3F5FC] border-2 border-[#7EC8E3] text-[#0D4F6B] font-display text-xl font-bold cursor-pointer"
          >
            🔄 Main Lagi
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBackToMap}
            className="btn-tactile min-h-[68px] flex-1 px-6 rounded-3xl bg-gradient-to-b from-[#FFE066] to-[#FFCA28] border-2 border-[#F6B93B] text-[#5C3D00] font-display text-xl font-bold cursor-pointer"
          >
            🗺️ Peta Dunia
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

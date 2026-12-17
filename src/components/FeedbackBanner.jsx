import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function FeedbackBanner({ feedback }) {
  // feedback: { type: 'praise' | 'nudge', message: string } | null
  return (
    <AnimatePresence mode="wait">
      {feedback && (
        <motion.div
          key={feedback.message}
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className={`w-full rounded-3xl p-4 sm:p-5 border-2 flex items-center gap-3 shadow-sm ${
            feedback.type === 'praise'
              ? 'bg-gradient-to-r from-[#E6FAEE] to-[#CFF5DE] border-[#5AC88A] text-[#0E512D]'
              : 'bg-gradient-to-r from-[#FFF6DC] to-[#FFEAB5] border-[#F6BE45] text-[#6B4A00]'
          }`}
        >
          <span className="text-3xl shrink-0">
            {feedback.type === 'praise' ? '🌟' : '💛'}
          </span>
          <p className="font-display text-lg sm:text-xl font-semibold leading-snug">
            {feedback.message}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const CONFETTI_ITEMS = [
  { id: 1, x: -120, y: -90, color: '#FF8A65', shape: '★' },
  { id: 2, x: -70, y: -130, color: '#FFD54F', shape: '●' },
  { id: 3, x: 0, y: -145, color: '#4FC3F7', shape: '★' },
  { id: 4, x: 75, y: -125, color: '#81C784', shape: '●' },
  { id: 5, x: 125, y: -85, color: '#BA68C8', shape: '★' },
  { id: 6, x: -95, y: -40, color: '#F06292', shape: '✦' },
  { id: 7, x: 100, y: -45, color: '#FFB74D', shape: '✦' },
];

export function ConfettiBurst({ active }) {
  if (!active) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      {CONFETTI_ITEMS.map((item) => (
        <motion.span
          key={item.id}
          initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
          animate={{
            opacity: [1, 1, 0],
            x: item.x * 1.8,
            y: item.y * 1.6,
            scale: [0.5, 1.4, 0.9],
            rotate: item.id % 2 === 0 ? 180 : -180,
          }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          style={{ color: item.color }}
          className="absolute text-3xl sm:text-4xl font-bold select-none"
        >
          {item.shape}
        </motion.span>
      ))}
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export const CloseUpView = ({ cat, message, onReset }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 bg-neutral-900/90 backdrop-blur-md z-50">
      <div className="relative w-full max-w-lg mx-auto flex flex-col items-center">
        {/* 猫の画像 */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -5 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative z-10 w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10"
        >
          <img src={cat.url} alt="Selected Cat" className="w-full h-full object-cover" />
        </motion.div>

        {/* メッセージの吹き出し */}
        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.8 }}
          animate={{ y: -20, opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', damping: 20, stiffness: 100 }}
          className="relative z-20 px-6 py-4 bg-white text-neutral-800 text-lg md:text-xl font-bold rounded-2xl shadow-xl border-2 border-neutral-100 text-center"
        >
          {message}
          {/* 吹き出しの尻尾 */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rotate-45 border-l-2 border-t-2 border-neutral-100" />
        </motion.div>

        {/* リセットボタン */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={onReset}
          className="mt-8 px-6 py-3 flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-sm transition-colors font-medium cursor-pointer"
        >
          <RotateCcw size={20} />
          もう一度遊ぶ
        </motion.button>
      </div>
    </div>
  );
};

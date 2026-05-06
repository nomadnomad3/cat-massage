import React, { useState, useEffect, useRef } from 'react';
import { CatGrid } from './components/CatGrid';
import { CloseUpView } from './components/CloseUpView';
import { CAT_IMAGES, CAT_MESSAGES } from './data';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [mode, setMode] = useState('grid'); // 'grid' | 'closeup'
  const [selectedCat, setSelectedCat] = useState(null);
  const [message, setMessage] = useState('');
  
  // マウスアイドル状態の検知用
  const idleTimerRef = useRef(null);
  const isMovingRef = useRef(false);

  // コンポーネントのアンマウント時にタイマーをクリア
  useEffect(() => {
    return () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
    };
  }, []);

  const handleMouseMove = () => {
    if (mode !== 'grid') return;

    isMovingRef.current = true;
    
    // タイマーをリセット
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }

    // 1.5秒間マウスが止まったら選択
    idleTimerRef.current = setTimeout(() => {
      if (isMovingRef.current) {
        handleRandomSelection();
        isMovingRef.current = false;
      }
    }, 1500);
  };

  const handleRandomSelection = () => {
    const randomCat = CAT_IMAGES[Math.floor(Math.random() * CAT_IMAGES.length)];
    const randomMsg = CAT_MESSAGES[Math.floor(Math.random() * CAT_MESSAGES.length)];
    
    setSelectedCat(randomCat);
    setMessage(randomMsg);
    setMode('closeup');
  };

  const resetGame = () => {
    setMode('grid');
    setSelectedCat(null);
    setMessage('');
    isMovingRef.current = false;
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }
  };

  return (
    <div className="bg-neutral-900 min-h-screen font-sans text-neutral-100 overflow-hidden relative">
      
      {/* ヘッダー部分は常に表示（トップ画面のときだけ表示するようにもできる） */}
      <AnimatePresence>
        {mode === 'grid' && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-6 left-0 right-0 text-center z-10 pointer-events-none"
          >
            <h1 className="text-4xl font-extrabold text-white drop-shadow-lg tracking-wider font-serif italic">Cat Massage</h1>
            <p className="text-white/90 mt-3 text-sm drop-shadow-md font-medium">マウスを動かして、優しく撫でてね。手を止めると...</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {mode === 'grid' ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full"
          >
            <CatGrid cats={CAT_IMAGES} onMouseMove={handleMouseMove} />
          </motion.div>
        ) : (
          <motion.div
            key="closeup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full absolute inset-0"
          >
            <CloseUpView 
              cat={selectedCat} 
              message={message} 
              onReset={resetGame} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

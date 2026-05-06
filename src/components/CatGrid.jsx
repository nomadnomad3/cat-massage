import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CatCard = ({ cat, mousePos }) => {
  const cardRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [zIndex, setZIndex] = useState(0);

  useEffect(() => {
    if (!cardRef.current || !mousePos) {
      setScale(1);
      setZIndex(0);
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distance = Math.sqrt(
      Math.pow(mousePos.x - centerX, 2) + Math.pow(mousePos.y - centerY, 2)
    );

    const maxDistance = 250; // この距離以内で反応
    if (distance < maxDistance) {
      const zoom = 1 + (maxDistance - distance) / maxDistance * 0.6; // 最大1.6倍
      setScale(zoom);
      setZIndex(10);
    } else {
      setScale(1);
      setZIndex(0);
    }
  }, [mousePos]);

  return (
    <motion.div
      ref={cardRef}
      className="relative overflow-hidden rounded-xl shadow-md aspect-square bg-neutral-800"
      animate={{ scale, zIndex }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <img src={cat.url} alt={`Cat ${cat.id}`} className="object-cover w-full h-full pointer-events-none" loading="lazy" />
    </motion.div>
  );
};

export const CatGrid = ({ cats, onMouseMove }) => {
  const [mousePos, setMousePos] = useState(null);

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
    if (onMouseMove) {
      onMouseMove(e);
    }
  };

  return (
    <div 
      className="min-h-screen pt-24 pb-8 px-4 sm:px-8 bg-neutral-900"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePos(null)}
    >
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-2 sm:gap-4 max-w-7xl mx-auto">
        {cats.map((cat) => (
          <CatCard key={cat.id} cat={cat} mousePos={mousePos} />
        ))}
      </div>
    </div>
  );
};

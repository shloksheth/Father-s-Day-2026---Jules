'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameState } from '@/hooks/useGameState';

export const AnnoyingButton = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [attempts, setAttempts] = useState(0);
  const [isFrozen, setIsFrozen] = useState(false);
  const [message, setMessage] = useState("Almost done. Just click the button to continue.");
  const { completeSection } = useGameState();

  const messages = [
    "Nope.",
    "Not yet.",
    "You're too slow, Nirav.",
    "Try harder.",
    "Is that all?",
    "Getting warmer...",
    "Almost... not.",
    "Maybe next time.",
    "Concentrate!",
    "One more try?"
  ];

  const handleMouseEnter = () => {
    if (isFrozen) return;

    if (attempts < 12) {
      const newX = (Math.random() - 0.5) * 400;
      const newY = (Math.random() - 0.5) * 400;
      setPosition({ x: newX, y: newY });
      setAttempts(a => a + 1);
      setMessage(messages[Math.floor(Math.random() * messages.length)]);
    } else {
      setIsFrozen(true);
      setMessage("Fine. You got me. Keep going.");
    }
  };

  const handleClick = () => {
    if (isFrozen) {
      completeSection('button');
    }
  };

  return (
    <section className="h-screen bg-white flex flex-col items-center justify-center p-6 border-t border-gray-50 overflow-hidden relative">
      <div className="max-w-2xl w-full text-center space-y-12">
        <motion.h2
          key={message}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-playfair text-gray-900 h-32 flex items-center justify-center"
        >
          {message}
        </motion.h2>

        <div className="h-64 flex items-center justify-center relative">
          <motion.button
            animate={{
              x: position.x,
              y: position.y,
              rotate: isFrozen ? [0, -2, 2, -2, 0] : 0
            }}
            transition={{
              type: "spring",
              damping: 15,
              stiffness: 150,
              rotate: { repeat: isFrozen ? Infinity : 0, duration: 0.2 }
            }}
            onMouseEnter={handleMouseEnter}
            onClick={handleClick}
            className={cn(
              "px-12 py-5 rounded-2xl font-bold text-lg transition-all shadow-xl",
              isFrozen
                ? "bg-accent text-white hover:scale-105 active:scale-95"
                : "bg-white text-accent border-2 border-accent/20"
            )}
          >
            Click Me
          </motion.button>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest text-gray-300">
        Attempt Count: {attempts}
      </div>
    </section>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

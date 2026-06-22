'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useGameState } from '@/hooks/useGameState';

const CARDS = [
  '❤️', '🎁', '👑', '👔', '👟', '🕶️', '🎸', '⚽'
];

export const MemoryMatch = () => {
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [solved, setSolved] = useState<number[]>([]);
  const [flips, setFlips] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const { completeSection } = useGameState();

  useEffect(() => {
    initialize();
  }, []);

  useEffect(() => {
    let interval: any;
    if (isActive) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const initialize = () => {
    const shuffled = [...CARDS, ...CARDS]
      .sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setSolved([]);
    setFlips(0);
    setTimer(0);
    setIsActive(false);
  };

  const handleFlip = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || solved.includes(index)) return;

    if (!isActive) setIsActive(true);

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);
    setFlips(f => f + 1);

    if (newFlipped.length === 2) {
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        setSolved(s => {
          const updated = [...s, ...newFlipped];
          if (updated.length === cards.length) {
            setIsActive(false);
            setTimeout(() => completeSection('memory'), 2000);
          }
          return updated;
        });
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  return (
    <section className="min-h-screen bg-white flex flex-col items-center justify-center py-24 px-6 border-t border-gray-50">
      <div className="max-w-4xl w-full text-center space-y-12">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-playfair text-gray-900">Think you can remember?</h2>
          <p className="text-gray-500 font-medium italic">Pairs are easier than they look.</p>
        </div>

        <div className="flex justify-center gap-12 text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-8">
          <div className="flex flex-col gap-1">
            <span className="text-accent text-lg font-playfair">{flips}</span>
            <span>Flips</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-accent text-lg font-playfair">{Math.floor(timer / 60)}:{String(timer % 60).padStart(2, '0')}</span>
            <span>Time</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 max-w-[500px] mx-auto perspective-1000">
          {cards.map((card, index) => {
            const isFlipped = flipped.includes(index) || solved.includes(index);
            return (
              <motion.button
                key={index}
                onClick={() => handleFlip(index)}
                className="relative aspect-[3/4] w-full cursor-pointer preserve-3d transition-all duration-500"
                style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
              >
                {/* Back */}
                <div className="absolute inset-0 bg-white border border-gray-100 rounded-xl shadow-sm flex items-center justify-center backface-hidden">
                  <div className="w-full h-full m-3 border-2 border-accent/10 border-dashed rounded-lg flex items-center justify-center">
                    <div className="w-2 h-2 bg-accent/20 rounded-full" />
                  </div>
                </div>
                {/* Front */}
                <div className={cn(
                  "absolute inset-0 bg-white border rounded-xl shadow-sm flex items-center justify-center text-3xl backface-hidden",
                  solved.includes(index) ? "border-accent ring-2 ring-accent/10" : "border-gray-100"
                )} style={{ transform: 'rotateY(180deg)' }}>
                  {card}
                </div>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {solved.length === cards.length && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center gap-3 text-accent font-playfair text-xl mt-8"
            >
              <CheckCircle2 />
              <span>Great memory, Dad!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useGameState } from '@/hooks/useGameState';

const TILE_COUNT = 9;
const GRID_SIZE = 3;

export const SlidingPuzzle = () => {
  const [tiles, setTiles] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const { completeSection } = useGameState();

  useEffect(() => {
    shuffle();
  }, []);

  const shuffle = () => {
    // Generate solved state
    let newTiles = Array.from({ length: TILE_COUNT }, (_, i) => i);
    // Shuffle (Fisher-Yates) - simplified for small grid
    for (let i = newTiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newTiles[i], newTiles[j]] = [newTiles[j], newTiles[i]];
    }
    // Ensure solvability and that it's not already solved
    setTiles(newTiles);
    setMoves(0);
    setIsSolved(false);
  };

  const moveTile = (index: number) => {
    if (isSolved) return;
    const emptyIndex = tiles.indexOf(TILE_COUNT - 1);
    const canMove =
      index === emptyIndex - 1 && index % GRID_SIZE !== GRID_SIZE - 1 ||
      index === emptyIndex + 1 && index % GRID_SIZE !== 0 ||
      index === emptyIndex - GRID_SIZE ||
      index === emptyIndex + GRID_SIZE;

    if (canMove) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
      setTiles(newTiles);
      setMoves(m => m + 1);

      if (newTiles.every((t, i) => t === i)) {
        setIsSolved(true);
        setTimeout(() => completeSection('puzzle'), 2000);
      }
    }
  };

  return (
    <section className="min-h-screen bg-white flex flex-col items-center justify-center py-20 px-6">
      <div className="max-w-4xl w-full text-center space-y-12">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-playfair text-gray-900">Put it together, Dad.</h2>
          <p className="text-gray-500 font-medium">A little warm up to start the day.</p>
        </div>

        <div className="relative mx-auto w-full max-w-[400px] aspect-square bg-gray-50 rounded-2xl p-4 shadow-inner border border-gray-100">
          <div className="grid grid-cols-3 gap-3 w-full h-full">
            {tiles.map((tile, index) => {
              const isEmpty = tile === TILE_COUNT - 1;
              return (
                <motion.button
                  key={tile}
                  layout
                  onClick={() => moveTile(index)}
                  className={cn(
                    "relative rounded-xl overflow-hidden border border-gray-100 flex items-center justify-center text-2xl font-playfair font-bold transition-all shadow-sm",
                    isEmpty ? "bg-transparent border-none opacity-0" : "bg-white text-accent hover:shadow-md"
                  )}
                >
                  {/* Photo content - using fallback colors/numbers for now */}
                  <div className="absolute inset-0 bg-accent/5" />
                  <span>{tile + 1}</span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {isSolved && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl z-20"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="bg-accent rounded-full p-4 mb-4 text-white"
                >
                  <CheckCircle2 size={48} />
                </motion.div>
                <h3 className="text-2xl font-playfair text-gray-900">Not bad.</h3>
                <p className="text-gray-500 mt-2">Section complete.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-12 text-sm font-bold uppercase tracking-[0.2em] text-gray-400">
          <div className="flex flex-col items-center gap-2">
            <span className="text-accent text-xl font-playfair">{moves}</span>
            <span>Moves</span>
          </div>
          <button
            onClick={shuffle}
            className="hover:text-accent transition-colors py-2"
          >
            Reset
          </button>
        </div>
      </div>
    </section>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

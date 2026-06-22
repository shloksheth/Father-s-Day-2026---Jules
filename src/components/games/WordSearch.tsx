'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { useGameState } from '@/hooks/useGameState';

const WORDS = ["ACOSTA", "RATLAMI", "NIRAV", "DAD", "PAPA", "HERO", "KING", "LOVE", "STRONG", "LEGEND", "FAMILY", "HAPPY"];
const GRID_SIZE = 12;

export const WordSearch = () => {
  const [grid, setGrid] = useState<string[][]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [selection, setSelection] = useState<{start: {r:number, c:number}, end: {r:number, c:number}} | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const { completeSection } = useGameState();

  useEffect(() => {
    generateGrid();
  }, []);

  const generateGrid = () => {
    const newGrid = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(''));

    // Place words
    WORDS.forEach(word => {
      let placed = false;
      while (!placed) {
        const direction = Math.random() > 0.5 ? {r: 0, c: 1} : {r: 1, c: 0}; // Horizontal or Vertical
        const row = Math.floor(Math.random() * (GRID_SIZE - (direction.r ? word.length : 0)));
        const col = Math.floor(Math.random() * (GRID_SIZE - (direction.c ? word.length : 0)));

        let canPlace = true;
        for (let i = 0; i < word.length; i++) {
          const char = newGrid[row + i * direction.r][col + i * direction.c];
          if (char !== '' && char !== word[i]) {
            canPlace = false;
            break;
          }
        }

        if (canPlace) {
          for (let i = 0; i < word.length; i++) {
            newGrid[row + i * direction.r][col + i * direction.c] = word[i];
          }
          placed = true;
        }
      }
    });

    // Fill remaining
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (newGrid[r][c] === '') {
          newGrid[r][c] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
        }
      }
    }
    setGrid(newGrid);
  };

  const handleMouseDown = (r: number, c: number) => {
    setIsDragging(true);
    setSelection({ start: {r, c}, end: {r, c} });
  };

  const handleMouseEnter = (r: number, c: number) => {
    if (isDragging && selection) {
      setSelection({ ...selection, end: {r, c} });
    }
  };

  const handleMouseUp = () => {
    if (!selection) return;

    const word = getSelectedWord();
    const reversedWord = word.split('').reverse().join('');

    if (WORDS.includes(word) && !found.includes(word)) {
      const newFound = [...found, word];
      setFound(newFound);
      if (newFound.length === WORDS.length) {
        setTimeout(() => completeSection('wordsearch'), 2000);
      }
    } else if (WORDS.includes(reversedWord) && !found.includes(reversedWord)) {
       const newFound = [...found, reversedWord];
       setFound(newFound);
       if (newFound.length === WORDS.length) {
         setTimeout(() => completeSection('wordsearch'), 2000);
       }
    }

    setIsDragging(false);
    setSelection(null);
  };

  const getSelectedWord = () => {
    if (!selection) return "";
    const { start, end } = selection;
    let word = "";

    if (start.r === end.r) { // Horizontal
      const minC = Math.min(start.c, end.c);
      const maxC = Math.max(start.c, end.c);
      for (let c = minC; c <= maxC; c++) word += grid[start.r][c];
    } else if (start.c === end.c) { // Vertical
      const minR = Math.min(start.r, end.r);
      const maxR = Math.max(start.r, end.r);
      for (let r = minR; r <= maxR; r++) word += grid[r][start.c];
    }
    return word;
  };

  const isSelected = (r: number, c: number) => {
    if (!selection) return false;
    const { start, end } = selection;
    if (start.r === end.r && r === start.r) {
      return c >= Math.min(start.c, end.c) && c <= Math.max(start.c, end.c);
    }
    if (start.c === end.c && c === start.c) {
      return r >= Math.min(start.r, end.r) && r <= Math.max(start.r, end.r);
    }
    return false;
  };

  return (
    <section className="min-h-screen bg-white flex flex-col items-center justify-center py-24 px-6 border-t border-gray-50">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-playfair text-gray-900">Find what matters.</h2>
            <p className="text-gray-500 font-medium italic">Everything important is right here.</p>
          </div>

          <div
            className="inline-grid grid-cols-12 gap-1 p-2 bg-gray-50 rounded-2xl border border-gray-100 select-none touch-none"
            onMouseLeave={handleMouseUp}
          >
            {grid.map((row, r) => row.map((char, c) => (
              <div
                key={`${r}-${c}`}
                onMouseDown={() => handleMouseDown(r, c)}
                onMouseEnter={() => handleMouseEnter(r, c)}
                onMouseUp={handleMouseUp}
                className={cn(
                  "w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-sm md:text-base font-bold transition-all cursor-pointer rounded-lg",
                  isSelected(r, c) ? "bg-accent text-white scale-110 z-10" : "hover:bg-white hover:shadow-sm text-gray-700"
                )}
              >
                {char}
              </div>
            )))}
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">Word List</h3>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            {WORDS.map(word => (
              <div
                key={word}
                className={cn(
                  "flex items-center gap-3 text-sm font-medium transition-all",
                  found.includes(word) ? "text-accent line-through opacity-50" : "text-gray-600"
                )}
              >
                <div className={cn(
                  "w-5 h-5 rounded-full border flex items-center justify-center transition-all",
                  found.includes(word) ? "bg-accent border-accent text-white" : "border-gray-200"
                )}>
                  {found.includes(word) && <Check size={12} />}
                </div>
                {word}
              </div>
            ))}
          </div>

          {found.length === WORDS.length && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 pt-8 border-t border-gray-100 text-center font-playfair text-accent text-lg"
            >
              Found them all!
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameState } from '@/hooks/useGameState';

export const TriviaShowdown = () => {
  const [isStarted, setIsStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({ p1: 0, p2: 0 });
  const [buzzed, setBuzzed] = useState<'p1' | 'p2' | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const { completeSection } = useGameState();

  // 3 Marvel, 2 DC, 1 Movies, 4 Geography, 2 Math, 2 Riddles, 2 Random = 16
  const questions = [
    { type: 'mc', category: 'Geography', q: "Which country has the most natural lakes?", a: "Canada", options: ["Russia", "Canada", "USA", "Brazil"] },
    { type: 'mc', category: 'Geography', q: "What is the smallest country in the world?", a: "Vatican City", options: ["Monaco", "Vatican City", "Malta", "Nauru"] },
    { type: 'mc', category: 'Geography', q: "Which desert is the largest in the world?", a: "Antarctic Desert", options: ["Sahara", "Gobi", "Antarctic Desert", "Arctic Desert"] },
    { type: 'mc', category: 'Geography', q: "Mount Kilimanjaro is the highest point in which continent?", a: "Africa", options: ["Asia", "Africa", "South America", "Europe"] },

    { type: 'buzz', category: 'Marvel', q: "What is the name of Thor's hammer?", a: "Mjolnir" },
    { type: 'buzz', category: 'Marvel', q: "Who was the first Avenger to be introduced in the MCU?", a: "Captain America" },
    { type: 'buzz', category: 'Marvel', q: "What is the real name of the Black Panther?", a: "T'Challa" },

    { type: 'buzz', category: 'DC', q: "What is the name of Batman's butler?", a: "Alfred Pennyworth" },
    { type: 'buzz', category: 'DC', q: "What is Wonder Woman's hidden home island called?", a: "Themyscira" },

    { type: 'buzz', category: 'Movies', q: "In 'Inception', what object does Cobb use as his totem?", a: "A spinning top" },

    { type: 'buzz', category: 'Math', q: "If a clock strikes 13 times, what time is it?", a: "Time to get a new clock (or 1 PM/1 AM)" },
    { type: 'buzz', category: 'Math', q: "A bat and a ball cost $1.10. The bat costs $1.00 more than the ball. How much is the ball?", a: "5 cents" },

    { type: 'buzz', category: 'Riddles', q: "What has keys but no locks, space but no room, and allows you to enter but never leave?", a: "A keyboard" },
    { type: 'buzz', category: 'Riddles', q: "What is full of holes but still holds water?", a: "A sponge" },

    { type: 'buzz', category: 'Random', q: "What is the national animal of Scotland?", a: "Unicorn" },
    { type: 'buzz', category: 'Random', q: "Which company was originally called 'Cadabra'?", a: "Amazon" },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isStarted || buzzed || showAnswer) return;
      if (questions[currentQuestion].type !== 'buzz') return;

      if (e.key.toLowerCase() === 'z') setBuzzed('p1');
      if (e.key === '/') setBuzzed('p2');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isStarted, buzzed, showAnswer, currentQuestion]);

  const handleMC = (option: string) => {
    if (option === questions[currentQuestion].a) {
      // For simplicity in MC, P1 gets point if they click (it's personal play anyway)
      setScores(s => ({ ...s, p1: s.p1 + 1 }));
      next();
    } else {
      setScores(s => ({ ...s, p1: s.p1 - 1 }));
    }
  };

  const handleBuzzerResult = (correct: boolean) => {
    if (!buzzed) return;
    setScores(s => ({
      ...s,
      [buzzed]: correct ? s[buzzed] + 1 : s[buzzed] - 1
    }));
    setShowAnswer(true);
  };

  const next = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(c => c + 1);
      setBuzzed(null);
      setShowAnswer(false);
    } else {
      setIsStarted(false); // Game Over
      completeSection('arcade');
    }
  };

  if (!isStarted) {
    return (
      <div className="text-center space-y-8 w-full max-w-xl">
        <button
          onClick={() => setIsStarted(true)}
          className="absolute top-2 left-2 w-4 h-4 opacity-0 hover:opacity-10 cursor-pointer"
        />

        <div className="space-y-4">
          <h3 className="text-2xl font-playfair text-gray-400">Placeholder Trivia</h3>
          <p className="text-sm text-gray-300">Nothing to see here yet. Waiting for the host...</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="h-12 bg-gray-50 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-8">
      {/* Score Header */}
      <div className="w-full flex justify-between items-center px-12">
        <div className={cn("text-center transition-all", buzzed === 'p1' ? "scale-125 text-accent" : "text-gray-400")}>
          <div className="text-4xl font-playfair font-bold">{scores.p1}</div>
          <div className="text-[10px] uppercase font-bold tracking-widest">Player 1 (Z)</div>
        </div>

        <div className="text-center px-8 py-2 bg-gray-50 rounded-full border border-gray-100 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
          Question {currentQuestion + 1} / {questions.length} • {q.category}
        </div>

        <div className={cn("text-center transition-all", buzzed === 'p2' ? "scale-125 text-accent" : "text-gray-400")}>
          <div className="text-4xl font-playfair font-bold">{scores.p2}</div>
          <div className="text-[10px] uppercase font-bold tracking-widest">Player 2 (/)</div>
        </div>
      </div>

      {/* Main Question Area */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl text-center space-y-12">
        <motion.h2
          key={currentQuestion}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl md:text-5xl font-playfair text-gray-900 leading-tight"
        >
          {q.q}
        </motion.h2>

        {q.type === 'mc' && (
          <div className="grid grid-cols-2 gap-4 w-full">
            {q.options?.map(opt => (
              <button
                key={opt}
                onClick={() => handleMC(opt)}
                className="py-4 px-6 bg-white border border-gray-200 rounded-2xl font-bold hover:border-accent hover:text-accent transition-all shadow-sm"
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {q.type === 'buzz' && !buzzed && (
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-accent animate-pulse">
              Buzzer Mode: Ready
            </div>
            <p className="text-gray-400 text-sm">First to press their key gets to answer!</p>
          </div>
        )}

        {buzzed && !showAnswer && (
          <div className="space-y-8">
            <div className="text-6xl font-bold text-accent animate-bounce">
              {buzzed.toUpperCase()} BUZZED!
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => handleBuzzerResult(true)}
                className="px-8 py-3 bg-green-500 text-white rounded-xl font-bold shadow-lg"
              >
                Correct
              </button>
              <button
                onClick={() => handleBuzzerResult(false)}
                className="px-8 py-3 bg-red-500 text-white rounded-xl font-bold shadow-lg"
              >
                Wrong
              </button>
            </div>
          </div>
        )}

        {showAnswer && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="space-y-6"
          >
            <div className="text-sm font-bold uppercase tracking-widest text-gray-400">The Answer is:</div>
            <div className="text-4xl font-playfair text-accent">{q.a}</div>
            <button
              onClick={next}
              className="mt-4 px-12 py-3 bg-gray-900 text-white rounded-xl font-bold"
            >
              Next Question
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

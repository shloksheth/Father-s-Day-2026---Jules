'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { MousePointer2, Trash2, X, Bird, Star, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IntroSectionProps {
  onUnlock: () => void;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ onUnlock }) => {
  const [stage, setStage] = useState<'narrative' | 'chaos' | 'shatter'>('narrative');
  const [textIndex, setTextIndex] = useState(0);
  const [chaosPoints, setChaosPoints] = useState(0);
  const [isTrashOpen, setIsTrashOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [progress, setProgress] = useState(0);
  const [glitch, setGlitch] = useState(false);

  const narrative = [
    "This is not a website.",
    "There is nothing here.",
    "Please close this tab."
  ];

  useEffect(() => {
    if (stage === 'narrative') {
      const timer = setTimeout(() => {
        if (textIndex < narrative.length - 1) {
          setTextIndex(textIndex + 1);
        } else {
          setStage('chaos');
        }
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [textIndex, stage]);

  useEffect(() => {
    if (stage === 'chaos') {
      const interval = setInterval(() => {
        setProgress(p => (p < 100 ? p + 0.1 : 100));
        if (Math.random() > 0.95) setGlitch(true);
        else setGlitch(false);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [stage]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const triggerChaos = () => {
    setChaosPoints(p => p + 1);
    if (chaosPoints >= 5) {
      setStage('shatter');
      setTimeout(onUnlock, 2000);
    }
  };

  const handleCloseClick = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C9933A', '#FFFFFF']
    });
    triggerChaos();
  };

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        {stage === 'narrative' && (
          <motion.div
            key="narrative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            className="text-center px-6 max-w-2xl"
          >
            <motion.h1
              key={textIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl md:text-6xl font-playfair text-gray-900 leading-tight"
            >
              {narrative[textIndex]}
            </motion.h1>
          </motion.div>
        )}

        {stage === 'chaos' && (
          <motion.div
            key="chaos"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative w-full h-full flex flex-col items-center justify-center"
          >
            {/* Glitchy Text */}
            <h1 className={cn(
              "text-5xl md:text-8xl font-playfair mb-12 transition-all duration-75 select-none text-center px-4",
              glitch ? "translate-x-2 skew-x-12 text-accent opacity-50 blur-[2px]" : "text-gray-900"
            )}>
              {glitch ? "ERROR: SYSTEM FAILURE" : "This is not a website."}
            </h1>

            {/* Close Button Trap */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleCloseClick}
              className="bg-gray-50 border border-gray-200 px-8 py-3 rounded-xl font-medium shadow-sm hover:shadow-md transition-all z-10"
            >
              Close Tab
            </motion.button>

            {/* Fake Progress Bar */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-64 space-y-2">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-400">
                <span>Loading: Nothing</span>
                <span>{Math.floor(progress)}%</span>
              </div>
              <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-accent"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Cursor Following Eye */}
            <div
              className="fixed pointer-events-none z-0 opacity-20"
              style={{ left: mousePos.x - 20, top: mousePos.y - 20 }}
            >
              <div className="w-10 h-10 border-2 border-accent rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-accent rounded-full" />
              </div>
            </div>

            {/* Floating Chaos Elements */}
            <motion.div
              animate={{
                x: [0, 50, -30, 0],
                y: [0, 300, 600, 1000],
                rotate: [0, 180, 360]
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute left-1/4 top-0 cursor-pointer p-4 group"
              onClick={() => { setIsTrashOpen(true); triggerChaos(); }}
            >
              <Trash2 className="text-gray-300 group-hover:text-accent transition-colors" size={40} />
              <span className="absolute left-full top-0 ml-2 whitespace-nowrap text-[10px] font-bold text-accent bg-accent/10 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                Oh. Same as India.
              </span>
            </motion.div>

            <motion.div
              animate={{
                x: [-100, window.innerWidth + 100],
                y: [200, 150, 250, 200]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute pointer-events-none"
            >
              <Bird className="text-gray-200" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ scale: 1.5, rotate: 180 }}
              onClick={triggerChaos}
              className="absolute top-10 right-10 cursor-pointer text-accent"
            >
              <Star fill="currentColor" size={24} />
            </motion.div>

            {/* Shatter Hint */}
            <div className="absolute top-4 left-4 text-[10px] text-gray-300 font-mono">
              CHAOS_LEVEL: {chaosPoints}/6
            </div>
          </motion.div>
        )}

        {stage === 'shatter' && (
          <motion.div
            key="shatter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center space-y-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.8 }}
              className="w-32 h-32 bg-accent/10 rounded-full flex items-center justify-center"
            >
              <div className="w-16 h-16 bg-accent rounded-full animate-ping" />
            </motion.div>

            <div className="text-center space-y-4">
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-2xl font-medium text-gray-500 uppercase tracking-[0.3em]"
              >
                Okay fine.
              </motion.h2>
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-5xl md:text-7xl font-playfair text-accent"
              >
                Happy Father's Day, Nirav.
              </motion.h1>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trash Popup Modal */}
      <AnimatePresence>
        {isTrashOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-6"
            onClick={() => setIsTrashOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              className="bg-white p-12 rounded-3xl max-w-md w-full text-center relative overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-accent" />
              <div className="mb-8 flex justify-center">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
                  <Trash2 size={48} className="text-accent" />
                </div>
              </div>
              <h3 className="text-3xl font-playfair mb-4">Oh.</h3>
              <p className="text-xl text-gray-600 font-medium">Same as India.</p>
              <button
                onClick={() => setIsTrashOpen(false)}
                className="mt-10 text-xs font-bold uppercase tracking-widest text-accent hover:text-accent/80"
              >
                Continue Chaos
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

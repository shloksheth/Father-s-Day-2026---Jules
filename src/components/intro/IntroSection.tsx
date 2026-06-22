'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { cn } from '@/lib/utils';

interface IntroSectionProps {
  onUnlock: () => void;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ onUnlock }) => {
  const [narratorText, setNarratorText] = useState("");
  const [chaosLevel, setChaosLevel] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isShattered, setIsShattered] = useState(false);
  const [triggeredElements, setTriggeredElements] = useState<Set<string>>(new Set());
  const [closeButtonPos, setCloseButtonPos] = useState({ x: 50, y: 60 });
  const [showError, setShowError] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false);

  const fullText = "This is not a website. There is nothing here. Please close this tab.";
  const CHAOS_THRESHOLD = 5;

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = 1;
      utterance.rate = 0.9;
      const voices = window.speechSynthesis.getVoices();
      const googleVoice = voices.find(v => v.name.includes('Google') && v.lang.includes('en'));
      if (googleVoice) utterance.voice = googleVoice;
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setNarratorText(fullText.slice(0, index));
      index++;
      if (index === 1) speak(fullText);
      if (index > fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (chaosLevel >= CHAOS_THRESHOLD) {
      setTimeout(() => {
        setIsShattered(true);
        setTimeout(() => {
          setIsRevealing(true);
          setTimeout(onUnlock, 2000);
        }, 1500);
      }, 1000);
    }
  }, [chaosLevel, onUnlock]);

  const triggerChaos = (id: string) => {
    if (!triggeredElements.has(id)) {
      setTriggeredElements(prev => new Set(prev).add(id));
      setChaosLevel(prev => prev + 1);
      setProgress(prev => Math.min(100, (chaosLevel + 1) * (100 / CHAOS_THRESHOLD)));
    }
  };

  const handleCloseClick = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
    setCloseButtonPos({
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10
    });
    triggerChaos('close-button');
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-hidden flex flex-col items-center justify-center font-inter">
      <AnimatePresence>
        {!isShattered && (
          <motion.div
            className="relative w-full h-full flex flex-col items-center justify-center p-10"
            exit={{ opacity: 0, scale: 2, filter: "blur(10px)" }}
          >
            {/* Narrator Text */}
            <h1 className="text-2xl md:text-4xl text-center max-w-2xl font-light mb-12">
              {narratorText.split('').map((char, i) => (
                <motion.span
                  key={i}
                  className={cn(
                    "inline-block",
                    triggeredElements.has(`char-${i}`) && "animate-bounce text-accent"
                  )}
                  onClick={() => char !== ' ' && triggerChaos(`char-${i}`)}
                  whileHover={char !== ' ' ? { scale: 1.2, color: '#C9933A' } : {}}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </h1>

            {/* Close Tab Button */}
            <motion.button
              className="absolute px-6 py-2 bg-gray-100 border border-gray-300 rounded shadow-sm hover:bg-gray-200 transition-colors"
              style={{ left: `${closeButtonPos.x}%`, top: `${closeButtonPos.y}%` }}
              onClick={handleCloseClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Close Tab
            </motion.button>

            {/* Cursor Following Eye */}
            <div
              className="fixed pointer-events-none z-50"
              style={{
                left: mousePos.x,
                top: mousePos.y,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div className="w-12 h-12 bg-white border-2 border-black rounded-full flex items-center justify-center overflow-hidden">
                <motion.div
                  className="w-4 h-4 bg-black rounded-full"
                  animate={{
                    x: typeof window !== 'undefined' ? (mousePos.x - window.innerWidth / 2) / 50 : 0,
                    y: typeof window !== 'undefined' ? (mousePos.y - window.innerHeight / 2) / 50 : 0,
                  }}
                />
              </div>
            </div>

            {/* Loading Nothing Progress Bar */}
            <div className="absolute bottom-20 w-64 h-8 border border-gray-300 p-1">
              <div
                className="h-full bg-accent transition-all duration-500"
                style={{ width: `${progress}%` }}
                onClick={() => triggerChaos('progress-bar')}
              />
              <span className="absolute -top-6 left-0 text-xs text-gray-500">Loading: Nothing</span>
            </div>

            {/* Tumbling Trash */}
            <motion.div
              className="absolute cursor-pointer"
              initial={{ top: -100, left: '20%', rotate: 0 }}
              animate={{
                top: '110%',
                rotate: 360,
                left: ['20%', '25%', '15%', '20%']
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              onClick={() => triggerChaos('trash')}
            >
              <div className="relative group">
                <span className="text-4xl">🗑️</span>
                <span className="absolute left-full ml-2 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">
                  Oh. Same as India.
                </span>
              </div>
            </motion.div>

            {/* Tiny Bird */}
            <motion.div
              className="absolute cursor-pointer text-2xl"
              initial={{ left: '-10%', top: '30%' }}
              animate={{ left: '110%', top: ['30%', '25%', '35%', '30%'] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              onClick={() => triggerChaos('bird')}
            >
              🐦
            </motion.div>

            {/* Tiny Star in Corner */}
            <motion.div
              className="absolute top-4 right-4 cursor-pointer text-accent"
              whileHover={{ scale: 1.5, rotate: 180 }}
              onClick={() => triggerChaos('star')}
            >
              ⭐
            </motion.div>

            {/* Fake Error Message */}
            {chaosLevel > 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-1/4 left-1/4 p-4 bg-red-50 border border-red-200 text-red-600 rounded shadow-lg max-w-xs"
              >
                <p className="font-bold">Error 404</p>
                <p className="text-sm">Meaning not found. Please stop clicking things.</p>
                <button
                  className="mt-2 text-xs underline"
                  onClick={() => setShowError(false)}
                >
                  Dismiss
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Improved Glass Shatter Effect */}
      {isShattered && !isRevealing && (
        <div className="fixed inset-0 z-[60] pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white border border-gray-100"
              initial={{
                clipPath: `polygon(${Math.random()*100}% ${Math.random()*100}%, ${Math.random()*100}% ${Math.random()*100}%, ${Math.random()*100}% ${Math.random()*100}%)`,
                top: 0, left: 0, right: 0, bottom: 0,
                opacity: 1
              }}
              animate={{
                y: [0, Math.random() * 2000 - 500],
                x: [0, (Math.random() - 0.5) * 1000],
                rotate: [0, (Math.random() - 0.5) * 720],
                opacity: [1, 1, 0]
              }}
              transition={{ duration: 1.5, ease: "circIn" }}
            />
          ))}
        </div>
      )}

      {/* Final Reveal */}
      <AnimatePresence>
        {isRevealing && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 flex flex-col items-center justify-center bg-white z-[70]"
          >
            <motion.h2
              className="text-4xl md:text-6xl font-playfair text-accent text-center px-6"
              initial={{ y: 20 }}
              animate={{ y: 0 }}
            >
              Okay fine. Happy Father's Day, Nirav.
            </motion.h2>
            <motion.div
              className="mt-8 w-24 h-24 rounded-full bg-accent"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

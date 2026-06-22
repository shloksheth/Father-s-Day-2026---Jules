'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Pong } from './Pong';
import { DotsAndBoxes } from './DotsAndBoxes';
import { WordScrambleRace } from './WordScrambleRace';
import { TriviaShowdown } from './TriviaShowdown';

const TABS = [
  { id: 'pong', label: '🏓 Pong' },
  { id: 'dots', label: '⬛ Dots & Boxes' },
  { id: 'scramble', label: '🔤 Scramble' },
  { id: 'trivia', label: '❓ Trivia' },
] as const;

export const ArcadeSection = () => {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]['id']>('pong');

  return (
    <section className="min-h-screen bg-white flex flex-col items-center py-24 px-6 border-t border-gray-50">
      <div className="max-w-6xl w-full flex flex-col items-center gap-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-playfair text-gray-900">Dad & Kid Arcade</h2>
          <p className="text-gray-500 font-medium">Player 1 vs Player 2. Who wins?</p>
        </div>

        {/* Tab Switcher */}
        <div className="bg-gray-50 p-2 rounded-2xl flex flex-wrap justify-center gap-2 border border-gray-100 shadow-inner">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-6 py-3 rounded-xl text-sm font-bold transition-all",
                activeTab === tab.id
                  ? "bg-white text-accent shadow-md scale-105"
                  : "text-gray-400 hover:text-gray-600"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Game Container */}
        <div className="w-full bg-white rounded-[2rem] border border-gray-100 shadow-2xl overflow-hidden aspect-video md:aspect-auto md:min-h-[600px] relative">
          <div className="absolute inset-0 p-8 flex items-center justify-center">
            {activeTab === 'pong' && <Pong />}
            {activeTab === 'dots' && <DotsAndBoxes />}
            {activeTab === 'scramble' && <WordScrambleRace />}
            {activeTab === 'trivia' && <TriviaShowdown />}
          </div>
        </div>

        <div className="flex gap-12 text-[10px] font-bold uppercase tracking-widest text-gray-300 italic">
          <span>P1: W/S or Z</span>
          <span>P2: ↑/↓ or /</span>
        </div>
      </div>
    </section>
  );
};

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Pong } from './Pong';
import { DotsAndBoxes } from './DotsAndBoxes';
import { WordScrambleRace } from './WordScrambleRace';
import { TriviaShowdown } from './TriviaShowdown';

const TABS = [
  { id: 'pong', label: '🏓 Pong', component: Pong },
  { id: 'dots', label: '⬛ Dots & Boxes', component: DotsAndBoxes },
  { id: 'scramble', label: '🔤 Word Scramble', component: WordScrambleRace },
  { id: 'trivia', label: '❓ Trivia Showdown', component: TriviaShowdown },
];

export const ArcadeSection = () => {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  return (
    <section className="min-h-screen py-20 flex flex-col items-center bg-white border-t border-gray-50">
      <h2 className="text-4xl md:text-5xl font-playfair mb-12 text-center">Dad & Kid Arcade</h2>
      <div className="w-full max-w-6xl px-6">
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {TABS.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={cn("px-6 py-3 rounded-full font-bold", activeTab === tab.id ? "bg-accent text-white" : "bg-gray-100 text-gray-500")}>{tab.label}</button>
          ))}
        </div>
        <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full h-full">
              {(() => {
                const TabComponent = TABS.find(t => t.id === activeTab)?.component;
                return TabComponent ? <TabComponent /> : null;
              })()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

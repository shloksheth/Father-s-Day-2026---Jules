'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type SectionId = 'puzzle' | 'memory' | 'wordsearch' | 'arcade' | 'button' | 'gallery';

interface GameState {
  unlockedSections: SectionId[];
  completeSection: (id: SectionId) => void;
  isUnlocked: (id: SectionId) => boolean;
  skipTo: (id: SectionId) => void;
}

const GameStateContext = createContext<GameState | undefined>(undefined);

export const GameStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [unlockedSections, setUnlockedSections] = useState<SectionId[]>(['puzzle']);

  const completeSection = (id: SectionId) => {
    const sequence: SectionId[] = ['puzzle', 'memory', 'wordsearch', 'arcade', 'button', 'gallery'];
    const currentIndex = sequence.indexOf(id);
    if (currentIndex !== -1 && currentIndex < sequence.length - 1) {
      const nextSection = sequence[currentIndex + 1];
      if (!unlockedSections.includes(nextSection)) {
        setUnlockedSections((prev) => [...prev, nextSection]);
        // Auto scroll to next section
        setTimeout(() => {
          document.getElementById(nextSection)?.scrollIntoView({ behavior: 'smooth' });
        }, 1000);
      }
    }
  };

  const isUnlocked = (id: SectionId) => unlockedSections.includes(id);

  const skipTo = (id: SectionId) => {
    const sequence: SectionId[] = ['puzzle', 'memory', 'wordsearch', 'arcade', 'button', 'gallery'];
    const targetIndex = sequence.indexOf(id);
    const newUnlocked = sequence.slice(0, targetIndex + 1);
    setUnlockedSections(newUnlocked);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <GameStateContext.Provider value={{ unlockedSections, completeSection, isUnlocked, skipTo }}>
      {children}
    </GameStateContext.Provider>
  );
};

export const useGameState = () => {
  const context = useContext(GameStateContext);
  if (!context) throw new Error('useGameState must be used within GameStateProvider');
  return context;
};

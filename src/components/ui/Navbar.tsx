'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useGameState } from '@/hooks/useGameState';

const SECTIONS = [
  { id: 'puzzle', label: 'Puzzle' },
  { id: 'memory', label: 'Memory' },
  { id: 'wordsearch', label: 'Word Search' },
  { id: 'arcade', label: 'Arcade' },
  { id: 'button', label: 'The Button' },
  { id: 'gallery', label: 'Gallery' },
] as const;

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showDevMenu, setShowDevMenu] = useState(false);
  const [password, setPassword] = useState('');
  const [isAuth, setIsAuth] = useState(false);

  const { isUnlocked, skipTo } = useGameState();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'blehbleh') {
      setIsAuth(true);
    } else {
      alert('Wrong password');
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <span className="font-playfair text-xl text-accent font-bold tracking-tight">Nirav Sheth</span>

        <div className="hidden md:flex gap-8 items-center">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              disabled={!isUnlocked(s.id as any)}
              className={cn(
                "text-xs font-semibold uppercase tracking-widest transition-all duration-300",
                isUnlocked(s.id as any)
                  ? "text-gray-500 hover:text-accent cursor-pointer"
                  : "text-gray-200 cursor-not-allowed"
              )}
            >
              {s.label}
            </button>
          ))}

          <button
            onClick={() => setShowDevMenu(true)}
            className="text-gray-100 hover:text-gray-400 transition-colors p-2"
            aria-label="Settings"
          >
            <Settings size={14} />
          </button>
        </div>

        <button className="md:hidden text-accent" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-8 flex flex-col gap-6 md:hidden shadow-xl"
          >
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                disabled={!isUnlocked(s.id as any)}
                className={cn(
                  "text-2xl font-playfair text-left transition-colors",
                  isUnlocked(s.id as any) ? "text-gray-800" : "text-gray-200"
                )}
              >
                {s.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showDevMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl border border-gray-100"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-playfair text-2xl text-gray-900">Developer Menu</h3>
                <button onClick={() => setShowDevMenu(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={20} />
                </button>
              </div>

              {!isAuth ? (
                <form onSubmit={handleLogin} className="space-y-4">
                  <p className="text-sm text-gray-500">Enter password to unlock testing tools.</p>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="w-full bg-accent text-white py-3 rounded-xl font-semibold hover:bg-accent/90 transition-colors"
                  >
                    Login
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Skip to Section</p>
                  <div className="grid grid-cols-2 gap-3">
                    {SECTIONS.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => { skipTo(s.id as any); setShowDevMenu(false); }}
                        className="p-3 bg-gray-50 hover:bg-accent/10 text-gray-700 hover:text-accent rounded-xl text-sm font-medium border border-gray-100 transition-all text-left"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

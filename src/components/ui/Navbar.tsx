'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const SECTIONS = [
  { id: 'puzzle', label: 'Puzzle' },
  { id: 'memory', label: 'Memory' },
  { id: 'wordsearch', label: 'Word Search' },
  { id: 'arcade', label: 'Arcade' },
  { id: 'button', label: 'The Button' },
  { id: 'gallery', label: 'Gallery' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) { element.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); }
  };
  return (
    <nav className={cn("fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-6 py-4", scrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent")}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <span className="font-playfair text-xl text-accent font-bold">Nirav</span>
        <div className="hidden md:flex gap-8">
          {SECTIONS.map((s) => (<button key={s.id} onClick={() => scrollTo(s.id)} className="text-sm font-medium text-gray-500 hover:text-accent transition-colors">{s.label}</button>))}
        </div>
        <button className="md:hidden text-accent" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col gap-4 md:hidden">
            {SECTIONS.map((s) => (<button key={s.id} onClick={() => scrollTo(s.id)} className="text-lg font-playfair text-gray-800">{s.label}</button>))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const PhotoGallery = () => {
  // Array of placeholder photo data
  const photos = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    rotation: Math.random() * 8 - 4,
    scale: 0.95 + Math.random() * 0.1,
  }));

  return (
    <section className="min-h-screen bg-white py-32 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-5xl md:text-6xl font-playfair text-gray-900 tracking-tight">For you, Dad.</h2>
          <div className="w-24 h-1 bg-accent/20 mx-auto" />
          <p className="text-gray-500 font-medium max-w-xl mx-auto">
            A few memories from the journey so far. More to come.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {photos.map((photo) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: photo.id * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
              className="group relative"
              style={{ rotate: `${photo.rotation}deg` }}
            >
              <div className="bg-[#FAFAF8] p-4 pb-12 rounded-sm border border-gray-100 shadow-sm transition-all duration-500 group-hover:shadow-2xl">
                <div className="aspect-[4/5] bg-gray-100 overflow-hidden relative">
                   <img
                     src={`/images/gallery/photo${(photo.id % 6) + 1}.jpg`}
                     alt={`Memory ${photo.id + 1}`}
                     className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700"
                     onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://placehold.co/600x800/FAFAF8/C9933A?text=Photo+${photo.id + 1}`;
                     }}
                   />
                   <div className="absolute inset-0 bg-accent/5 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="mt-6 flex justify-between items-center px-1">
                  <div className="w-12 h-1 bg-gray-100 rounded-full" />
                  <span className="font-playfair text-[10px] text-gray-300 italic">2024</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

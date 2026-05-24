import React from 'react';
import { motion } from 'framer-motion';

// Generate static star properties once at module load to maintain purity during render
const STARS = Array.from({ length: 18 }).map((_, idx) => ({
  id: idx,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 1.5 + 1.2, // diameters from 1.2px to 2.7px
  duration: Math.random() * 3 + 3, // cycles from 3s to 6s
  delay: Math.random() * 4,
}));

export const BackgroundGrid: React.FC = () => {

  return (
    <div className="fixed inset-0 -z-50 w-full h-full bg-brand-bg overflow-hidden select-none">
      {/* Noise Grain Overlay Layer */}
      <div className="absolute inset-0 bg-noise pointer-events-none" />

      {/* Subtle modern Grid Pattern using linear gradients - moving */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_60%,transparent_100%)] opacity-70 animate-pan-grid" 
      />

      {/* Twinkling micro-stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-45">
        {STARS.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white will-change-transform"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              boxShadow: '0 0 6px rgba(255, 255, 255, 0.4)',
            }}
            animate={{
              opacity: [0.1, 0.8, 0.1],
              scale: [0.85, 1.15, 0.85],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Floating purple blob (top-left emphasis) */}
      <motion.div
        animate={{
          x: [0, 45, -30, 0],
          y: [0, -55, 35, 0],
          scale: [1, 1.12, 0.93, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute -top-24 left-[10%] w-[25rem] h-[25rem] rounded-full bg-brand-purple/15 blur-[8rem] pointer-events-none will-change-transform"
      />

      {/* Floating cyan blob (bottom-right emphasis) */}
      <motion.div
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 50, -45, 0],
          scale: [1, 0.95, 1.15, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute -bottom-32 right-[12%] w-[28rem] h-[28rem] rounded-full bg-brand-cyan/12 blur-[9rem] pointer-events-none will-change-transform"
      />

      {/* Floating pink blob (center organic motion) */}
      <motion.div
        animate={{
          x: [0, 35, -45, 0],
          y: [0, 40, 30, 0],
          scale: [1, 1.08, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute top-[35%] left-[30%] w-[18rem] h-[18rem] rounded-full bg-brand-pink/8 blur-[7rem] pointer-events-none will-change-transform"
      />
    </div>
  );
};

export default BackgroundGrid;

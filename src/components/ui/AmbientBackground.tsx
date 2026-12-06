import React from 'react';
import { motion } from 'framer-motion';

export const AmbientBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Subtle Tech Grid with Radial Mask */}
      <div 
        className="absolute inset-0 bg-tech-grid opacity-60"
        style={{
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black 20%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black 20%, transparent 80%)',
        }}
      />

      {/* Floating Ambient Glowing Orbs */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -30, 25, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 left-1/4 w-[550px] h-[550px] rounded-full bg-indigo-400/12 blur-[140px] will-change-transform"
      />

      <motion.div
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -30, 0],
          scale: [1, 0.9, 1.12, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3,
        }}
        className="absolute top-1/3 -right-20 w-[600px] h-[600px] rounded-full bg-purple-400/10 blur-[150px] will-change-transform"
      />

      <motion.div
        animate={{
          x: [0, 35, -25, 0],
          y: [0, -25, 35, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 6,
        }}
        className="absolute -bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-sky-400/10 blur-[130px] will-change-transform"
      />

      {/* Moving Ambient Light Beam (Top diagonal sweep) */}
      <div 
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" 
      />
    </div>
  );
};

export default AmbientBackground;

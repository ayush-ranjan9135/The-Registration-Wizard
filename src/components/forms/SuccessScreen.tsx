import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import Button from '../ui/Button';
import type { RegistrationFormData } from '../../types';

// Generate static particle coordinates once at module load to maintain purity during render
const PARTICLE_OFFSETS = Array.from({ length: 12 }).map((_, i) => {
  const angle = (i / 12) * 360;
  const distance = 50 + Math.random() * 25;
  const x = Math.cos((angle * Math.PI) / 180) * distance;
  const y = Math.sin((angle * Math.PI) / 180) * distance;
  return { x, y };
});

interface SuccessScreenProps {
  data: RegistrationFormData;
  onRestart: () => void;
}

export const SuccessScreen: React.FC<SuccessScreenProps> = ({ data, onRestart }) => {
  // Helper to format DOB nicely
  const formatDob = (dobStr: string) => {
    if (!dobStr) return '';
    try {
      const date = new Date(dobStr);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC'
      });
    } catch {
      return dobStr;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      className="flex flex-col items-center justify-center text-center gap-6 max-w-sm mx-auto"
    >
      {/* Handcrafted animated Checkmark SVG */}
      <div className="relative w-20 h-20 flex items-center justify-center">
        {/* Glow ambient background element */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 20, delay: 0.1 }}
          className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/20 rounded-full blur-[8px]"
        />
        
        {/* Neon Sparkle Particle Explosion Ring */}
        {PARTICLE_OFFSETS.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-brand-cyan/80 shadow-sm shadow-brand-cyan/50"
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{ x: particle.x, y: particle.y, scale: [0, 1.25, 0], opacity: [1, 1, 0] }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          />
        ))}
        
        {/* Border ring tracing */}
        <svg className="w-20 h-20 text-emerald-400 absolute" viewBox="0 0 100 100">
          <motion.circle
            cx="50"
            cy="50"
            r="44"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut", delay: 0.15 }}
          />
        </svg>

        {/* Checkmark mark path tracing */}
        <svg className="w-10 h-10 text-emerald-400 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <motion.path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.5 }}
          />
        </svg>
      </div>

      {/* Main Headers */}
      <div className="space-y-2">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-2xl font-extrabold text-white tracking-tight"
        >
          Registration Complete!
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-zinc-400 leading-relaxed"
        >
          Welcome aboard, <span className="text-zinc-200 font-semibold">{data.firstName}</span>. Your developer account has been set up successfully.
        </motion.p>
      </div>

      {/* Structured Summary display panel */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="w-full bg-zinc-950/40 border border-white/5 rounded-2xl p-5 text-left text-sm"
      >
        <span className="text-[10px] font-bold text-zinc-500 tracking-wider uppercase block mb-3 select-none">
          Submitted Profile Data
        </span>
        <div className="space-y-3">
          <div className="flex justify-between border-b border-white/[0.03] pb-2">
            <span className="text-zinc-500 select-none">Full Name</span>
            <span className="text-zinc-300 font-medium">
              {data.firstName} {data.lastName}
            </span>
          </div>
          <div className="flex justify-between border-b border-white/[0.03] pb-2">
            <span className="text-zinc-500 select-none">Date of Birth</span>
            <span className="text-zinc-300 font-medium">{formatDob(data.dob)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500 select-none">Email Address</span>
            <span className="text-zinc-300 font-medium break-all">{data.email}</span>
          </div>
        </div>
      </motion.div>

      {/* Reset Action */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="w-full mt-2"
      >
        <Button
          onClick={onRestart}
          variant="secondary"
          leftIcon={<RefreshCw size={14} />}
          className="w-full justify-center text-zinc-400 hover:text-white"
        >
          Reset & Restart Form
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default SuccessScreen;

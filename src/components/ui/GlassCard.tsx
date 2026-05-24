import React, { useRef } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { cn } from '../../lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, ...props }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // High-performance Framer Motion values to avoid triggering component re-renders on mousemove
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ clientX, clientY }: React.MouseEvent) {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  // Spotlight gradients following the cursor position
  const spotlightBg = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(139, 92, 246, 0.08), transparent 80%)`;
  const spotlightBorder = useMotionTemplate`radial-gradient(120px circle at ${mouseX}px ${mouseY}px, rgba(6, 182, 212, 0.15), transparent 80%)`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "glass-card rounded-3xl p-6 sm:p-8 md:p-10 w-full max-w-lg mx-auto relative overflow-hidden group/card transition-all duration-300 hover:border-white/10",
        className
      )}
      {...props}
    >
      {/* Dynamic Cursor Spotlight Background Glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 z-0"
        style={{ background: spotlightBg }}
      />

      {/* Dynamic Cursor Spotlight Border Glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 z-0"
        style={{
          background: spotlightBorder,
          WebkitMaskImage: useMotionTemplate`radial-gradient(120px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`,
        }}
      />
      
      {/* Static decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/4 via-transparent to-brand-cyan/4 pointer-events-none z-0" />
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  
  // Set default coordinates off-screen so the cursor doesn't flash in the corner on load
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth spring behavior parameters
  const springConfig = { damping: 28, stiffness: 280, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      // Shift by 16px to align the center of the 32px (w-8 h-8) container with pointer coordinates
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.cursor-pointer');
        
      if (isInteractive) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-cyan/30 pointer-events-none z-[9999] hidden md:block pointer-events-none"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        scale: hovered ? 1.45 : 1,
        backgroundColor: hovered ? 'rgba(6, 182, 212, 0.08)' : 'rgba(6, 182, 212, 0)',
        borderColor: hovered ? 'rgba(6, 182, 212, 0.7)' : 'rgba(6, 182, 212, 0.25)',
        boxShadow: hovered ? '0 0 15px rgba(6, 182, 212, 0.15)' : 'none',
      }}
    />
  );
};

export default CustomCursor;

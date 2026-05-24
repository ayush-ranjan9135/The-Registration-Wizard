import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Sparkles, Shield } from 'lucide-react';
import Magnetic from '../ui/Magnetic';
import Button from '../ui/Button';

const words = ["ENTERPRISE", "HANDCRAFTED", "TYPE-SAFE", "INTERACTIVE"];

export const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);

  // Rotate adjectives every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleLaunchClick = () => {
    const el = document.getElementById('register-wizard');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex flex-col justify-center items-center pt-24 pb-12 px-4 relative w-full overflow-hidden select-none"
    >
      {/* Title & Slogans Block */}
      <div className="text-center max-w-2xl mx-auto space-y-6 z-10">
        
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs font-semibold text-zinc-300"
        >
          <Sparkles size={12} className="text-brand-cyan animate-pulse" />
          <span>SaaS Residency Sprint MVP</span>
        </motion.div>

        {/* Headline with dynamic reveal */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
        >
          The Next Generation of <br />
          <span className="text-gradient-purple-cyan block sm:inline">Developer Onboarding</span>
        </motion.h1>

        {/* Description & Typewriter rotation */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-zinc-400 font-medium max-w-xl mx-auto min-h-[3rem]"
        >
          Architecting multi-step registration forms with {' '}
          <span className="inline-block min-w-[150px] text-left sm:text-center pl-1 sm:pl-0">
            <AnimatePresence mode="wait">
              <motion.span
                key={words[index]}
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="text-brand-cyan font-bold tracking-wider"
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </span>
          {' '} form states, schema constraints, and client integrations.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Magnetic>
            <Button
              onClick={handleLaunchClick}
              variant="primary"
              rightIcon={<ArrowDown size={14} className="animate-bounce" />}
              className="w-full sm:w-auto shadow-xl"
            >
              Launch Onboarding Wizard
            </Button>
          </Magnetic>
          
          <Button
            onClick={() => {
              const el = document.getElementById('tech-stack');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            variant="secondary"
            className="w-full sm:w-auto"
          >
            Review Core Specs
          </Button>
        </motion.div>
      </div>

      {/* Visual Form Dashboard Preview Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 18, delay: 0.4 }}
        className="w-full max-w-xl mx-auto mt-12 md:mt-16 px-4 relative z-10 group"
      >
        <div className="glass-card rounded-2xl p-4 border border-white/5 bg-zinc-950/45 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-white/10 hover:shadow-cyan-500/5">
          {/* Card header dots */}
          <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-4 select-none">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
            <span className="text-[10px] text-zinc-500 font-mono ml-2">registration_payload.json</span>
          </div>
          
          {/* Terminal / Code mockup */}
          <div className="font-mono text-left text-xs sm:text-sm text-zinc-400 space-y-2 p-2 bg-[#09090b]/40 rounded-xl border border-white/[0.02]">
            <div className="flex items-center gap-2 text-zinc-500">
              <Shield size={12} className="text-brand-purple" />
              <span>// Schema Verified Session Data</span>
            </div>
            <p><span className="text-brand-purple">const</span> registrationPayload = &#123;</p>
            <p className="pl-4">firstName: <span className="text-brand-cyan">"Jane"</span>,</p>
            <p className="pl-4">lastName: <span className="text-brand-cyan">"Doe"</span>,</p>
            <p className="pl-4">email: <span className="text-brand-cyan">"you@workspace.com"</span>,</p>
            <p className="pl-4">dob: <span className="text-brand-cyan">"2002-05-24"</span>,</p>
            <p className="pl-4">roles: [<span className="text-brand-cyan">"developer"</span>]</p>
            <p>&#125;;</p>
          </div>
          
          {/* Floating visual absolute elements */}
          <div className="absolute top-2 right-4 text-[9px] font-bold text-zinc-600 bg-white/5 rounded-md px-1.5 py-0.5 border border-white/5 uppercase">
            Live
          </div>
        </div>
      </motion.div>

      {/* Floating Scroll Indicator Bouncing */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 cursor-pointer hidden md:flex flex-col items-center gap-1"
        onClick={handleLaunchClick}
      >
        <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500">Scroll</span>
        <ArrowDown size={12} className="text-zinc-500" />
      </motion.div>
    </section>
  );
};

export default Hero;

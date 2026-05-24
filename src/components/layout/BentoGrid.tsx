import React from 'react';
import { motion } from 'framer-motion';
import { Layers, ShieldCheck, Flame, Palette } from 'lucide-react';
import { cn } from '../../lib/utils';

export const BentoGrid: React.FC = () => {
  const cards = [
    {
      id: 'rhf',
      title: 'State Engine',
      tech: 'React Hook Form',
      description: 'Lifts form data to the parent controller via Provider scopes. Isolates re-renders to inputs, optimizing DOM performance on complex view transitions.',
      icon: <Layers className="text-brand-purple" size={20} />,
      span: 'md:col-span-2',
      accent: 'border-brand-purple/20 shadow-brand-purple/5'
    },
    {
      id: 'zod',
      title: 'Type Safety',
      tech: 'Zod Validation',
      description: 'Enforces type-safe schema validation, email structures, and age limits (COPPA 13+ constraints) prior to view switches.',
      icon: <ShieldCheck className="text-brand-cyan" size={20} />,
      span: 'md:col-span-1',
      accent: 'border-brand-cyan/20 shadow-brand-cyan/5'
    },
    {
      id: 'motion',
      title: 'Visual Physics',
      tech: 'Framer Motion',
      description: 'Powers hardware-accelerated spring animations, cursor spotlight tracking, horizontal wobblying warnings, and self-tracing checkmarks.',
      icon: <Flame className="text-rose-400" size={20} />,
      span: 'md:col-span-1',
      accent: 'border-rose-500/20 shadow-rose-500/5'
    },
    {
      id: 'tailwind',
      title: 'Design System',
      tech: 'Tailwind CSS',
      description: 'Defines dark theme tokens, HSL neon overrides, ambient blurred overlays, and layout specifications without style sheet leakages.',
      icon: <Palette className="text-brand-pink" size={20} />,
      span: 'md:col-span-2',
      accent: 'border-brand-pink/20 shadow-brand-pink/5'
    }
  ];

  return (
    <section 
      id="tech-stack" 
      className="py-16 md:py-24 px-4 w-full max-w-4xl mx-auto z-10 relative select-none"
    >
      {/* Title block */}
      <div className="text-left mb-8 md:mb-12">
        <span className="text-[10px] font-bold text-brand-cyan tracking-widest uppercase">
          Engineering Architecture
        </span>
        <h2 className="text-3xl font-extrabold text-white mt-1 tracking-tight">
          How it is constructed.
        </h2>
        <p className="text-sm text-zinc-400 mt-2 max-w-md">
          A bento-grid analysis detailing the modular frameworks, schema-based contracts, and custom styled assets driving the wizard.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 18, delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className={cn(
              "glass-card rounded-2xl p-6 border bg-zinc-950/45 shadow-xl relative overflow-hidden transition-all duration-300 group/bento hover:border-white/10",
              card.span,
              card.accent
            )}
          >
            {/* Ambient hover light overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.01] via-transparent to-transparent pointer-events-none" />
            
            {/* Header info */}
            <div className="flex items-center justify-between mb-4">
              <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center transition-colors group-hover/bento:bg-white/10">
                {card.icon}
              </div>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest bg-white/[0.02] px-2 py-0.5 rounded border border-white/5">
                {card.tech}
              </span>
            </div>

            {/* Content text */}
            <div className="text-left space-y-2 relative z-10">
              <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider">{card.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                {card.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BentoGrid;

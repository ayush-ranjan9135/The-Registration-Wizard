import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Cpu, FormInput } from 'lucide-react';
import { cn } from '../../lib/utils';

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home', icon: <Sparkles size={13} />, href: '#home' },
    { id: 'tech-stack', label: 'Tech Stack', icon: <Cpu size={13} />, href: '#tech-stack' },
    { id: 'register-wizard', label: 'Wizard', icon: <FormInput size={13} />, href: '#register-wizard' },
  ];

  useEffect(() => {
    const sections = ['home', 'tech-stack', 'register-wizard'];
    
    // Focus observer to trigger when a section occupies the center 40% of viewport heights
    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -55% 0px',
      threshold: 0.05,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -60, x: '-50%', opacity: 0 }}
      animate={{ y: 0, x: '-50%', opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 18, delay: 0.2 }}
      className="fixed top-6 left-1/2 z-[50] w-[90%] max-w-sm mx-auto"
    >
      <div className="glass-card rounded-full px-4 py-2 flex items-center justify-between border border-white/10 shadow-2xl bg-zinc-950/70 backdrop-blur-xl">
        <div className="flex items-center justify-around w-full gap-0.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "relative px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors duration-250 select-none outline-none focus-visible:ring-1 focus-visible:ring-brand-purple/40",
                  isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                )}
              >
                {/* Slid-in bubble pill background indicator */}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-bubble"
                    className="absolute inset-0 bg-white/5 border border-white/10 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                {item.icon}
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

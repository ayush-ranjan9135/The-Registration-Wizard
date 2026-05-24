import React, { useState } from 'react';
import { cn } from '../../lib/utils';
import { Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className, type = 'text', ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPasswordType = type === 'password';
    const inputType = isPasswordType && showPassword ? 'text' : type;

    return (
      <div className="flex flex-col gap-1.5 w-full text-left">
        <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 select-none">
          {label}
        </label>
        <motion.div
          animate={error ? { x: [-6, 6, -6, 6, -3, 3, 0] } : { x: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="relative flex items-center w-full"
        >
          {/* Prefix Icon */}
          {icon && (
            <div className="absolute left-3.5 text-zinc-500 pointer-events-none transition-colors duration-200">
              {icon}
            </div>
          )}
          
          <input
            ref={ref}
            type={inputType}
            className={cn(
              "w-full bg-zinc-950/40 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none",
              "focus:border-brand-purple/80 focus:ring-4 focus:ring-brand-purple/10 focus:bg-zinc-950/60 transition-all duration-200",
              icon ? "pl-11" : "pl-4",
              isPasswordType ? "pr-11" : "pr-4",
              error ? "border-rose-500/80 focus:border-rose-500/80 focus:ring-rose-500/10" : "",
              className
            )}
            {...props}
          />
          
          {/* Suffix Icon for Password Toggle */}
          {isPasswordType && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 text-zinc-500 hover:text-zinc-300 p-1.5 rounded-lg hover:bg-white/5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-purple/40"
              title={showPassword ? 'Hide password' : 'Show password'}
              tabIndex={-1} // Avoid disrupting normal tab index flow
            >
              <motion.div
                initial={false}
                animate={{ scale: showPassword ? 0.95 : 1 }}
                transition={{ duration: 0.1 }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </motion.div>
            </button>
          )}
        </motion.div>
        
        {/* Animated Error Field */}
        <div className="min-h-[1.25rem] mt-0.5 overflow-hidden">
          <AnimatePresence initial={false}>
            {error && (
              <motion.span
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="text-xs text-rose-400 font-medium block pl-1"
              >
                {error}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;

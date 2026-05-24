import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  type = 'button',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold select-none outline-none transition-colors duration-200 w-full sm:w-auto relative overflow-hidden";
  
  const variants = {
    primary: "bg-gradient-to-r from-brand-purple to-brand-cyan text-white shadow-lg shadow-brand-purple/15 hover:shadow-brand-purple/25 border border-transparent",
    secondary: "bg-white/5 border border-white/10 text-zinc-200 hover:bg-white/10 hover:text-white",
    ghost: "hover:bg-white/5 text-zinc-400 hover:text-white border border-transparent",
    danger: "bg-rose-500/10 border border-rose-500/20 text-rose-300 hover:bg-rose-500/20"
  };

  const isDisabled = disabled || isLoading;

  return (
    <motion.button
      type={type}
      whileHover={isDisabled ? {} : { scale: 1.015, y: -1 }}
      whileTap={isDisabled ? {} : { scale: 0.985 }}
      disabled={isDisabled}
      className={cn(
        baseStyles,
        variants[variant],
        "px-5 py-3.5",
        isDisabled && "opacity-40 cursor-not-allowed hover:transform-none shadow-none",
        className
      )}
      {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {/* Decorative light shimmer overlay on hover for primary button */}
      {variant === 'primary' && !isDisabled && (
        <div className="absolute inset-0 bg-white/5 translate-y-[100%] hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
      )}

      {isLoading ? (
        <Loader2 className="animate-spin shrink-0" size={16} />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      
      <span className="truncate">{children}</span>
      
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </motion.button>
  );
};

export default Button;

import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { Step } from '../../types';
import { cn } from '../../lib/utils';

interface ProgressIndicatorProps {
  steps: Step[];
  currentStepIndex: number;
  onStepClick?: (stepIndex: number) => void;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  steps,
  currentStepIndex,
  onStepClick,
}) => {
  const totalSteps = steps.length;
  // Calculate percentage of complete progress
  const percentage = ((currentStepIndex + 1) / totalSteps) * 100;

  return (
    <div className="w-full max-w-lg mx-auto mb-8 text-left">
      {/* Header Info */}
      <div className="flex justify-between items-end mb-3 px-1 select-none">
        <div>
          <span className="text-[10px] font-bold text-brand-cyan tracking-widest uppercase">
            Registration Flow
          </span>
          <h2 className="text-xl font-bold text-zinc-100 mt-0.5">
            {steps[currentStepIndex].title}
          </h2>
        </div>
        <span className="text-xs font-semibold text-zinc-400 bg-white/5 border border-white/5 rounded-full px-3 py-1 select-none">
          Step {currentStepIndex + 1} of {totalSteps}
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mb-6 relative border border-white/[0.02]">
        <motion.div
          className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        />
      </div>

      {/* Milestone Checkpoints */}
      <div className="grid grid-cols-3 gap-3">
        {steps.map((step, idx) => {
          const isCompleted = idx < currentStepIndex;
          const isActive = idx === currentStepIndex;
          const isClickable = isCompleted;

          return (
            <button
              key={step.id}
              type="button"
              disabled={!isClickable}
              onClick={() => isClickable && onStepClick && onStepClick(idx)}
              className={cn(
                "flex items-center gap-2 text-left transition-all duration-200 outline-none select-none",
                isClickable 
                  ? "cursor-pointer hover:opacity-80 active:scale-95 focus-visible:ring-2 focus-visible:ring-brand-purple/40 rounded-lg p-1 -m-1" 
                  : "cursor-default"
              )}
            >
              {/* Checkpoint circle indicator */}
              <div
                className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all duration-300 shrink-0",
                  isCompleted
                    ? "bg-brand-purple/20 border-brand-purple text-brand-purple shadow-sm shadow-brand-purple/20"
                    : isActive
                    ? "bg-brand-cyan/20 border-brand-cyan text-brand-cyan shadow-sm shadow-brand-cyan/20 ring-4 ring-brand-cyan/5"
                    : "bg-[#09090b]/40 border-white/10 text-zinc-600"
                )}
              >
                {isCompleted ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <Check size={11} className="stroke-[3]" />
                  </motion.div>
                ) : (
                  <span>{idx + 1}</span>
                )}
              </div>
              
              {/* Step title label */}
              <span
                className={cn(
                  "text-xs font-semibold transition-colors duration-200 hidden sm:inline",
                  isActive ? "text-zinc-200" : isCompleted ? "text-zinc-400" : "text-zinc-600"
                )}
              >
                {step.id === 'personal' ? 'Personal' : step.id === 'account' ? 'Account' : 'Review'}
              </span>
              <span
                className={cn(
                  "text-xs font-semibold transition-colors duration-200 sm:hidden inline",
                  isActive ? "text-zinc-200" : isCompleted ? "text-zinc-400" : "text-zinc-600"
                )}
              >
                {step.id === 'personal' ? 'Info' : step.id === 'account' ? 'Creds' : 'Submit'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressIndicator;

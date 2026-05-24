import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { ArrowLeft, Edit2, CheckSquare, Square } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';
import type { RegistrationFormData } from '../../types';

interface StepReviewSubmitProps {
  onBack: () => void;
  onNavigateToStep: (stepIndex: number) => void;
  onSubmit: (data: RegistrationFormData) => void;
}

export const StepReviewSubmit: React.FC<StepReviewSubmitProps> = ({
  onBack,
  onNavigateToStep,
  onSubmit,
}) => {
  const { getValues } = useFormContext<RegistrationFormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Retrieve values directly from RHF context
  const values = getValues();

  // Helper to format DOB nicely (e.g. May 23, 1995)
  const formatDob = (dobStr: string) => {
    if (!dobStr) return '';
    try {
      const date = new Date(dobStr);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC' // standard UTC formatting for DOBs
      });
    } catch {
      return dobStr;
    }
  };

  const handleSubmitClick = async () => {
    if (!agreedToTerms) return;
    
    setIsSubmitting(true);
    
    // Simulate real-world SaaS database API check
    setTimeout(() => {
      setIsSubmitting(false);
      // Strip out confirmPassword from the submitted payload
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { confirmPassword, ...cleanPayload } = values;
      onSubmit(cleanPayload);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Visual Instruction Header */}
      <div className="text-left mb-2">
        <h3 className="text-lg font-bold text-zinc-100">Review your registration</h3>
        <p className="text-sm text-zinc-400 mt-1">Double check your details before finalizing your registration.</p>
      </div>

      <div className="flex flex-col gap-4 text-left">
        {/* Personal Details Card */}
        <div className="bg-zinc-950/20 border border-white/5 rounded-2xl p-5 relative overflow-hidden group">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-bold text-brand-purple tracking-wider uppercase select-none">
              Personal Information
            </span>
            <button
              onClick={() => onNavigateToStep(0)}
              className="text-xs text-zinc-400 hover:text-brand-cyan flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-white/5 transition-all duration-200"
              title="Edit personal details"
            >
              <Edit2 size={12} />
              <span>Edit</span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-zinc-500 block mb-0.5 select-none">Legal Name</span>
              <span className="text-zinc-200 font-medium">
                {values.firstName} {values.lastName}
              </span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 block mb-0.5 select-none">Date of Birth</span>
              <span className="text-zinc-200 font-medium">
                {formatDob(values.dob)}
              </span>
            </div>
          </div>
        </div>

        {/* Credentials Card */}
        <div className="bg-zinc-950/20 border border-white/5 rounded-2xl p-5 relative overflow-hidden group">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-bold text-brand-cyan tracking-wider uppercase select-none">
              Account Security
            </span>
            <button
              onClick={() => onNavigateToStep(1)}
              className="text-xs text-zinc-400 hover:text-brand-cyan flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-white/5 transition-all duration-200"
              title="Edit account credentials"
            >
              <Edit2 size={12} />
              <span>Edit</span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-zinc-500 block mb-0.5 select-none">Email Address</span>
              <span className="text-zinc-200 font-medium break-all">
                {values.email}
              </span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 block mb-0.5 select-none">Password</span>
              <span className="text-zinc-200 font-medium tracking-widest select-none">
                ••••••••
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Terms Checkbox */}
        <div className="mt-2">
          <button
            type="button"
            onClick={() => setAgreedToTerms(!agreedToTerms)}
            className="flex items-start gap-3 w-full text-left text-xs text-zinc-400 hover:text-zinc-300 transition-colors py-1 group"
          >
            <motion.span 
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="shrink-0 mt-0.5 cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={agreedToTerms ? "checked" : "unchecked"}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 22 }}
                >
                  {agreedToTerms ? (
                    <CheckSquare size={16} className="fill-brand-cyan/15 text-brand-cyan" />
                  ) : (
                    <Square size={16} className="text-zinc-500 hover:text-zinc-400" />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.span>
            <span className="leading-relaxed select-none">
              By checking this, I verify that the above information is accurate and I agree to the{' '}
              <a href="#" onClick={(e) => e.preventDefault()} className="text-brand-cyan hover:underline font-medium">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" onClick={(e) => e.preventDefault()} className="text-brand-cyan hover:underline font-medium">
                Privacy Policy
              </a>.
            </span>
          </button>
        </div>
      </div>

      {/* Step Footer Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-white/5 mt-2 gap-4">
        <Button
          onClick={onBack}
          variant="secondary"
          leftIcon={<ArrowLeft size={16} />}
          disabled={isSubmitting}
          className="flex-1 sm:flex-initial"
        >
          Back
        </Button>
        <Button
          onClick={handleSubmitClick}
          variant="primary"
          isLoading={isSubmitting}
          disabled={!agreedToTerms}
          className="flex-1 sm:flex-initial min-w-[120px]"
        >
          Complete Registration
        </Button>
      </div>
    </div>
  );
};

export default StepReviewSubmit;

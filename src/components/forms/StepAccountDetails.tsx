import React, { useEffect, useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import { Mail, Key, ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import type { AccountDetailsData } from '../../types';
import { cn } from '../../lib/utils';

interface StepAccountDetailsProps {
  onNext: () => void;
  onBack: () => void;
}

export const StepAccountDetails: React.FC<StepAccountDetailsProps> = ({ onNext, onBack }) => {
  const {
    register,
    trigger,
    watch,
    formState: { errors, isValidating },
  } = useFormContext<AccountDetailsData>();

  const emailRef = useRef<HTMLInputElement | null>(null);

  // Watch password fields for live validation checklist
  const password = watch('password') || '';
  const confirmPassword = watch('confirmPassword') || '';
  const email = watch('email') || '';

  // Password rules checks
  const rules = {
    length: password.length >= 8,
    number: /[0-9]/.test(password),
    uppercase: /[A-Z]/.test(password),
    special: /[^a-zA-Z0-9]/.test(password),
    match: password !== '' && password === confirmPassword
  };

  // Determine if the form inputs are filled and appear valid
  const isFilled = email && password && confirmPassword;
  const isPasswordValid = rules.length && rules.number && rules.uppercase && rules.special;
  const isFormValid = isFilled && isPasswordValid && rules.match;

  // Auto-focus email on mount
  useEffect(() => {
    if (emailRef.current) {
      emailRef.current.focus();
    }
  }, []);

  const { ref: emailRegisteredRef, ...emailRegisterProps } = register('email');

  const handleNextClick = async () => {
    // Validate only Step 2 fields
    const result = await trigger(['email', 'password', 'confirmPassword']);
    if (result) {
      onNext();
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Visual Instruction Header */}
      <div className="text-left mb-2">
        <h3 className="text-lg font-bold text-zinc-100">Security & Credentials</h3>
        <p className="text-sm text-zinc-400 mt-1">Set up your login details. Choose a secure, strong password.</p>
      </div>

      {/* Input Group */}
      <div className="flex flex-col gap-1">
        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          icon={<Mail size={16} />}
          error={errors.email?.message}
          {...emailRegisterProps}
          ref={(e) => {
            emailRegisteredRef(e);
            emailRef.current = e;
          }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            icon={<Key size={16} />}
            error={errors.password?.message}
            {...register('password')}
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            icon={<Key size={16} />}
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
        </div>

        {/* Dynamic Password Strength Indicators */}
        <div className="bg-zinc-950/20 border border-white/5 rounded-xl p-4 mt-2 text-left">
          <span className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase block mb-2 select-none">
            Password Requirements
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <span className={cn(
                "w-4 h-4 rounded-full flex items-center justify-center border transition-all duration-300 shrink-0",
                rules.length ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "border-white/5 text-zinc-600"
              )}>
                {rules.length ? <Check size={10} className="stroke-[3]" /> : <X size={10} />}
              </span>
              <span className={cn(rules.length && "text-zinc-200")}>At least 8 characters</span>
            </div>

            <div className="flex items-center gap-2">
              <span className={cn(
                "w-4 h-4 rounded-full flex items-center justify-center border transition-all duration-300 shrink-0",
                rules.number ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "border-white/5 text-zinc-600"
              )}>
                {rules.number ? <Check size={10} className="stroke-[3]" /> : <X size={10} />}
              </span>
              <span className={cn(rules.number && "text-zinc-200")}>At least one number</span>
            </div>

            <div className="flex items-center gap-2">
              <span className={cn(
                "w-4 h-4 rounded-full flex items-center justify-center border transition-all duration-300 shrink-0",
                rules.uppercase ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "border-white/5 text-zinc-600"
              )}>
                {rules.uppercase ? <Check size={10} className="stroke-[3]" /> : <X size={10} />}
              </span>
              <span className={cn(rules.uppercase && "text-zinc-200")}>One uppercase letter</span>
            </div>

            <div className="flex items-center gap-2">
              <span className={cn(
                "w-4 h-4 rounded-full flex items-center justify-center border transition-all duration-300 shrink-0",
                rules.special ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "border-white/5 text-zinc-600"
              )}>
                {rules.special ? <Check size={10} className="stroke-[3]" /> : <X size={10} />}
              </span>
              <span className={cn(rules.special && "text-zinc-200")}>One special character</span>
            </div>

            <div className="flex items-center gap-2 sm:col-span-2 pt-1.5 border-t border-white/5 mt-1.5">
              <span className={cn(
                "w-4 h-4 rounded-full flex items-center justify-center border transition-all duration-300 shrink-0",
                rules.match ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "border-white/5 text-zinc-600"
              )}>
                {rules.match ? <Check size={10} className="stroke-[3]" /> : <X size={10} />}
              </span>
              <span className={cn(rules.match && "text-zinc-200")}>Passwords match</span>
            </div>
          </div>
        </div>
      </div>

      {/* Step Footer Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-white/5 mt-2 gap-4">
        <Button
          onClick={onBack}
          variant="secondary"
          leftIcon={<ArrowLeft size={16} />}
          className="flex-1 sm:flex-initial"
        >
          Back
        </Button>
        <Button
          onClick={handleNextClick}
          variant="primary"
          rightIcon={<ArrowRight size={16} />}
          disabled={!isFormValid || isValidating}
          className="flex-1 sm:flex-initial"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export default StepAccountDetails;

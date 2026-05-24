import React, { useEffect, useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import { User, Calendar, ArrowRight } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import type { PersonalInfoData } from '../../types';

interface StepPersonalInfoProps {
  onNext: () => void;
}

export const StepPersonalInfo: React.FC<StepPersonalInfoProps> = ({ onNext }) => {
  const {
    register,
    trigger,
    formState: { errors, isValidating },
    watch,
  } = useFormContext<PersonalInfoData>();

  const firstNameRef = useRef<HTMLInputElement | null>(null);

  // Watch fields to dynamically check if button should be active
  const firstName = watch('firstName');
  const lastName = watch('lastName');
  const dob = watch('dob');

  // Next button is active only when values are filled out
  const isFilled = firstName && lastName && dob;

  // Auto-focus the first input field on mount
  useEffect(() => {
    if (firstNameRef.current) {
      firstNameRef.current.focus();
    }
  }, []);

  // Hook up react-hook-form reference and custom local ref
  const { ref: firstNameRegisteredRef, ...firstNameRegisterProps } = register('firstName');

  const handleNextClick = async () => {
    // Validate only Step 1 fields
    const result = await trigger(['firstName', 'lastName', 'dob']);
    if (result) {
      onNext();
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Visual Instruction Header */}
      <div className="text-left mb-2">
        <h3 className="text-lg font-bold text-zinc-100">Tell us about yourself</h3>
        <p className="text-sm text-zinc-400 mt-1">Please enter your legal name and birthdate to get started.</p>
      </div>

      {/* Input Group */}
      <div className="flex flex-col gap-1.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="First Name"
            placeholder="Jane"
            icon={<User size={16} />}
            error={errors.firstName?.message}
            {...firstNameRegisterProps}
            ref={(e) => {
              firstNameRegisteredRef(e);
              firstNameRef.current = e;
            }}
          />
          <Input
            label="Last Name"
            placeholder="Doe"
            icon={<User size={16} />}
            error={errors.lastName?.message}
            {...register('lastName')}
          />
        </div>
        
        <Input
          label="Date of Birth"
          type="date"
          icon={<Calendar size={16} />}
          error={errors.dob?.message}
          {...register('dob')}
          className="appearance-none [color-scheme:dark]" // Dark theme native date picker drop
        />
      </div>

      {/* Step Footer Navigation */}
      <div className="flex justify-end pt-4 border-t border-white/5 mt-2">
        <Button
          onClick={handleNextClick}
          variant="primary"
          rightIcon={<ArrowRight size={16} />}
          disabled={!isFilled || isValidating}
          className="w-full sm:w-auto"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export default StepPersonalInfo;

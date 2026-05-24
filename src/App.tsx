import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import type { Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';
import { Terminal } from 'lucide-react';

// Layout & UI
import BackgroundGrid from './components/layout/BackgroundGrid';
import ProgressIndicator from './components/layout/ProgressIndicator';
import GlassCard from './components/ui/GlassCard';
import Navbar from './components/layout/Navbar';
import Hero from './components/layout/Hero';
import BentoGrid from './components/layout/BentoGrid';
import CustomCursor from './components/ui/CustomCursor';

// Form Steps
import StepPersonalInfo from './components/forms/StepPersonalInfo';
import StepAccountDetails from './components/forms/StepAccountDetails';
import StepReviewSubmit from './components/forms/StepReviewSubmit';
import SuccessScreen from './components/forms/SuccessScreen';

// Schemas & Types
import { personalInfoSchema, accountDetailsSchema } from './schemas/registrationSchema';
import type { RegistrationFormData, Step } from './types';
import { z } from 'zod';

// Define steps metadata
const STEPS: Step[] = [
  { id: 'personal', title: 'Personal Information', subtitle: 'Tell us a bit about who you are.' },
  { id: 'account', title: 'Account Security', subtitle: 'Secure your developer workspace credentials.' },
  { id: 'review', title: 'Review & Submit', subtitle: 'Confirm all details and launch your workspace.' },
];

export const App: React.FC = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<RegistrationFormData | null>(null);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward

  // Schema switcher for multi-step validation
  const getStepSchema = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return personalInfoSchema;
      case 1:
        return accountDetailsSchema;
      default:
        return z.object({});
    }
  };

  // Shared form instance with dynamic resolver
  const methods = useForm<RegistrationFormData>({
    resolver: (values, context, options) => {
      const activeSchema = getStepSchema(currentStepIndex);
      const resolver = zodResolver(activeSchema) as unknown as Resolver<RegistrationFormData>;
      return resolver(values, context, options);
    },
    mode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      dob: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const { reset } = methods;

  const handleNext = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setDirection(1);
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setDirection(-1);
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleNavigateToStep = (stepIndex: number) => {
    if (stepIndex >= 0 && stepIndex < STEPS.length) {
      setDirection(stepIndex > currentStepIndex ? 1 : -1);
      setCurrentStepIndex(stepIndex);
      toast.success(`Jumping back to edit ${STEPS[stepIndex].id === 'personal' ? 'Personal Details' : 'Credentials'}`);
    }
  };

  const handleSubmitFinal = (data: RegistrationFormData) => {
    // Log finalized payload for review
    console.log('🚀 Registration payload successfully submitted:', data);
    
    setSubmittedData(data);
    setIsSubmitted(true);
    
    toast.success('Registration completed successfully! Welcome aboard.');
  };

  const handleRestart = () => {
    // Reset wizard state and clear inputs
    setIsSubmitted(false);
    setSubmittedData(null);
    setDirection(1);
    setCurrentStepIndex(0);
    reset(); // Reset form values cleanly
    toast.success('Wizard restarted. Forms cleared!');
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden">
      {/* Visual Trailer Cursor */}
      <CustomCursor />

      {/* Floating Glass Navigation */}
      <Navbar />

      {/* Background blobs & grids */}
      <BackgroundGrid />

      {/* Styled React Toast Notifications Container */}
      <Toaster
        position="top-right"
        toastOptions={{
          className: 'glass-card border border-white/10 text-white text-sm rounded-xl',
          duration: 3000,
          style: {
            background: 'rgba(15, 15, 17, 0.85)',
            backdropFilter: 'blur(8px)',
            color: '#e4e4e7',
          },
          success: {
            iconTheme: {
              primary: '#06b6d4', // brand-cyan
              secondary: '#18181b',
            },
          },
        }}
      />

      {/* Hero Intro Header Section */}
      <Hero />

      {/* Tech Stack Bento Grid Section */}
      <BentoGrid />

      {/* Registration Wizard Form Section */}
      <section 
        id="register-wizard" 
        className="w-full flex-1 flex flex-col items-center justify-center py-16 px-4 md:py-24 relative z-10 scroll-mt-24"
      >
        <FormProvider {...methods}>
          <div className="w-full max-w-lg">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                // Multi-step Registration Form view
                <motion.div
                  key="form-container"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="w-full"
                >
                  {/* Glowing Top Progress indicator */}
                  <ProgressIndicator
                    steps={STEPS}
                    currentStepIndex={currentStepIndex}
                    onStepClick={handleNavigateToStep}
                  />

                  {/* Card containing step content */}
                  <GlassCard>
                    <AnimatePresence mode="wait" custom={direction} initial={false}>
                      <motion.div
                        key={currentStepIndex}
                        custom={direction}
                        variants={{
                          enter: (dir: number) => ({
                            x: dir > 0 ? 30 : -30,
                            opacity: 0
                          }),
                          center: {
                            x: 0,
                            opacity: 1
                          },
                          exit: (dir: number) => ({
                            x: dir > 0 ? -30 : 30,
                            opacity: 0
                          })
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { type: "spring", stiffness: 380, damping: 32 },
                          opacity: { duration: 0.18 }
                        }}
                        className="w-full"
                      >
                        {currentStepIndex === 0 && (
                          <StepPersonalInfo
                            onNext={handleNext}
                          />
                        )}
                        {currentStepIndex === 1 && (
                          <StepAccountDetails
                            onNext={handleNext}
                            onBack={handleBack}
                          />
                        )}
                        {currentStepIndex === 2 && (
                          <StepReviewSubmit
                            onBack={handleBack}
                            onNavigateToStep={handleNavigateToStep}
                            onSubmit={handleSubmitFinal}
                          />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </GlassCard>
                </motion.div>
              ) : (
                // Success screen view on completion
                <motion.div
                  key="success-container"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="w-full"
                >
                  <GlassCard className="border-emerald-500/20 shadow-emerald-500/5">
                    <SuccessScreen
                      data={submittedData!}
                      onRestart={handleRestart}
                    />
                  </GlassCard>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </FormProvider>
      </section>

      {/* Modern SaaS Footer */}
      <footer className="w-full max-w-lg mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 py-8 px-4 text-center sm:text-left select-none text-[11px] text-zinc-500 font-medium relative z-10 border-t border-white/[0.03]">
        <div className="flex items-center gap-1.5 hover:text-zinc-400 transition-colors justify-center sm:justify-start">
          <Terminal size={12} className="stroke-[2.5]" />
          <span>Onboarding Sprint Project</span>
        </div>
        <div className="flex gap-4 justify-center sm:justify-end">
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-zinc-400 transition-colors">Documentation</a>
          <span>&middot;</span>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-zinc-400 transition-colors">Support API</a>
        </div>
      </footer>
    </div>
  );
};

export default App;

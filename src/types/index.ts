import { z } from 'zod';
import { personalInfoSchema, accountDetailsSchema } from '../schemas/registrationSchema';

// Derive TypeScript types from schemas
export type PersonalInfoData = z.infer<typeof personalInfoSchema>;

// Need to omit confirmPassword from final payload if we want a clean submission
export type AccountDetailsData = z.infer<typeof accountDetailsSchema>;

// Unified type representing the entire form wizard state
export interface RegistrationFormData extends PersonalInfoData, Omit<AccountDetailsData, 'confirmPassword'> {
  confirmPassword?: string; // Optional for final state storage, required during input
}

export type StepId = 'personal' | 'account' | 'review';

export interface Step {
  id: StepId;
  title: string;
  subtitle: string;
}

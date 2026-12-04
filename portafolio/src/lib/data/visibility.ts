import type { Profile } from './profile';

export const hasCases = (p: Profile): boolean => p.cases.length > 0;

export const hasCv = (p: Profile): boolean => (p.cvUrl?.trim() ?? '') !== '';

export const hasLearning = (p: Profile): boolean => (p.learning?.length ?? 0) > 0;

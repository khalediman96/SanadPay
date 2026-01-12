/* src/types/onboarding.types.ts */
export interface OnboardingScreen {
  id: number;
  title: string;
  subtitle: string;
  mainText: string;
  features?: string[];
  buttonText: string;
  icon: string;
  backgroundColor: string;
}

export interface OnboardingData {
  screens: OnboardingScreen[];
}

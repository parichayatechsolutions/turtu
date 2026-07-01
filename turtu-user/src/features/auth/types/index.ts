export type User = {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  user: User;
  accessToken: string;
  refreshToken?: string;
};
export type AuthStatus = 'idle' | 'authenticating' | 'authenticated' | 'unauthenticated';

export type AuthState = {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  status: AuthStatus;
  hasSeenOnboarding: boolean;
};

export type Step = 'phone' | 'otp' | 'name' | 'suspended' | 'lockout';

export interface LoginScreenProps {
  onAuthenticated?: () => void;
}

export interface PhoneScreenProps {
  phone: string;
  onPhoneChange: (v: string) => void;
  onContinue: () => void;
  onGoogleSignIn: () => void;
  isLoading?: boolean;
}

export interface OtpScreenProps {
  phone: string;
  onBack: () => void;
  onVerified: (isNewUser: boolean) => void;
  onLockout: (reason: 'otp' | 'resend') => void;
}

export interface SuspendedScreenProps {
  onBack: () => void;
  onContactSupport?: () => void;
}

export interface LockoutScreenProps {
  reason: 'otp' | 'resend';
  onUseDifferentNumber: () => void;
}

export interface FirstUserNameScreenProps {
  onContinue: (name: string) => void;
}

export interface SplashScreenProps {
  onFinish: () => void;
}

export interface PhoneInputProps {
  value: string;
  onChange: (v: string) => void;
  error?: string;
}

export interface OtpInputProps {
  value: string[];
  onChange: (v: string[]) => void;
  hasError?: boolean;
  isSuccess?: boolean;
  shakeRef?: React.MutableRefObject<(() => void) | null>;
}

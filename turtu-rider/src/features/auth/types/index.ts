export type AuthStatus = 'idle' | 'authenticated' | 'unauthenticated' | 'pending';
export type DutyStatus = 'on-duty' | 'off-duty';

export type User = {
  id: string;
  name: string;
  email?: string;
  avatarUrl?: string;
  phone?: string;
};

export type AuthState = {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  status: AuthStatus;
  dutyStatus: DutyStatus;
  isForceUpdate: boolean;
  lockoutUntil: number | null;
  isSuspended: boolean;
  hasSeenOnboarding: boolean;
};

export interface SplashScreenProps {
  onFinish?: () => void;
}

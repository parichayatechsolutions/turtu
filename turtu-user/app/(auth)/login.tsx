import { LoginScreen } from '@/features/auth/screens/login-screen';

export default function LoginRoute() {
  // Navigation back to (app) is handled by the root auth gate
  // once the store flips to `authenticated`.
  return <LoginScreen />;
}
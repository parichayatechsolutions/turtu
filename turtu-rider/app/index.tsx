import { Redirect } from 'expo-router';

export default function Index() {
  // Directly route to the new rider screen for testing
  return <Redirect href="/(app)/(tabs)" />;
}

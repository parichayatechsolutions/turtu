import { OtpHandoverScreen } from '@/features/otp-handover/screens/otp-handover-screen';
import { Stack } from 'expo-router';
import React from 'react';

export default function OtpHandoverRoute() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <OtpHandoverScreen />
    </>
  );
}

import { DeliveredScreen } from '@/features/delivered/screens/DeliveredScreen';
import { Stack } from 'expo-router';
import React from 'react';

export default function DeliveredRoute() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <DeliveredScreen />
    </>
  );
}

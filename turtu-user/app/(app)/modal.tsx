import { useRouter } from 'expo-router';
import { Screen, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { X } from '@/icons';

export default function ModalScreen() {
  const router = useRouter();
  return (
    <Screen padding="xl">
      <Stack gap="2xl" align="center" justify="center" style={{ flex: 1 }}>
        <ThemedText variant="h1">This is a modal</ThemedText>
        <ThemedText variant="body" color="textSecondary" style={{ textAlign: 'center' }}>
          Modal screens slide up from the bottom on iOS and Android.
        </ThemedText>
        <Button
          title="Close"
          variant="primary"
          leftIcon={X}
          fullWidth
          onPress={() => router.back()}
        />
      </Stack>
    </Screen>
  );
}
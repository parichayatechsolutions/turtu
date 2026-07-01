import { useRef } from 'react';
import { View, Switch, ScrollView } from 'react-native';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { TextInput } from '@/components/ui/text-input';
import { Icon, Camera } from '@/icons';
import { Image } from 'expo-image';
import { useTheme } from '@/theme';
import type { Address } from '@/features/checkout/types';

type Props = {
  isContactless: boolean;
  onContactlessChange: (val: boolean) => void;
  gateInstructions: string;
  onGateInstructionsChange: (val: string) => void;
  selectedAddress: Address | undefined;
  scrollViewRef: React.RefObject<ScrollView | null>;
  cardY: number;
  onCardLayout: (y: number) => void;
};

export function DeliveryPreferencesCard({
  isContactless,
  onContactlessChange,
  gateInstructions,
  onGateInstructionsChange,
  selectedAddress,
  scrollViewRef,
  cardY,
  onCardLayout,
}: Props) {
  const theme = useTheme();

  return (
    <Card
      shadow="cardMd"
      style={{ marginBottom: theme.spacing.md }}
      onLayout={(e) => onCardLayout(e.nativeEvent.layout.y)}
    >
      <Row align="center" justify="space-between">
        <Row align="center" gap="sm" style={{ flex: 1, paddingRight: 16 }}>
          <View style={{ width: 44, height: 44, backgroundColor: theme.colors.background, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
            <Image
              source={require('@assets/images/slider-icon.png')}
              style={{ width: 24, height: 24 }}
              contentFit="contain"
            />
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText variant="bodyStrong" color="text">Contactless delivery</ThemedText>
            <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
              Partner will leave order at your door
            </ThemedText>
          </View>
        </Row>
        <Switch
          value={isContactless}
          onValueChange={onContactlessChange}
          trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
          style={{ transform: [{ scale: 0.8 }] }}
        />
      </Row>

      {isContactless && (
        <View>
          <View style={{ height: 1.5, overflow: 'hidden', marginTop: 12, marginBottom: 12 }}>
            <View style={{ height: 3, borderWidth: 1.5, borderStyle: 'dashed', borderColor: theme.colors.border }} />
          </View>
          <TextInput
            placeholder="Where exactly should the partner leave it? (e.g. on doormat, on shoe rack)"
            value={gateInstructions}
            onChangeText={onGateInstructionsChange}
            onFocus={() => {
              setTimeout(() => scrollViewRef.current?.scrollTo({ y: cardY, animated: true }), 100);
            }}
            style={{
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderWidth: 1,
              borderRadius: 8,
              height: 80,
              paddingTop: 12,
              paddingBottom: 12,
              textAlignVertical: 'top',
              paddingHorizontal: 12,
            }}
            multiline
          />
          <Row
            align="center"
            gap="sm"
            style={{ padding: 10, borderRadius: 8, marginTop: 12, backgroundColor: theme.colors.successSurface }}
          >
            <View style={{ width: 36, height: 36, backgroundColor: theme.colors.success, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }}>
              <Icon icon={Camera} size={20} color={theme.colors.primaryOn} />
            </View>
            <ThemedText variant="small" color="success" style={{ flex: 1 }}>
              <ThemedText variant="small" color="text" style={{ fontWeight: 'bold' }}>Photo proof: </ThemedText>
              Partner will take a photo when delivered
            </ThemedText>
          </Row>
        </View>
      )}

      {selectedAddress?.isRestrictedGate && (
        <View style={{ marginTop: 16 }}>
          <ThemedText variant="small" color="text" style={{ fontWeight: '600', marginBottom: 8 }}>
            Gate Entry Instructions
          </ThemedText>
          <TextInput
            placeholder="e.g., Call upon arrival, leave with security..."
            value={gateInstructions}
            onChangeText={onGateInstructionsChange}
            onFocus={() => {
              setTimeout(() => scrollViewRef.current?.scrollTo({ y: cardY + 100, animated: true }), 100);
            }}
          />
        </View>
      )}
    </Card>
  );
}

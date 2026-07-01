import { Animated, Easing, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Card } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, MapPin, Repeat } from '@/icons';
import { AddressRow } from './AddressRow';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize } from '@/theme';
import type { ContactAddress } from '@/features/PickAndDrop/types';
import { useRef } from 'react';

type PickupCardProps = {
  pickup: ContactAddress | null;
  onSwap: () => void;
  onEdit: () => void;
};

export function PickupCard({ pickup, onSwap, onEdit }: PickupCardProps) {
  const theme = useTheme();
  const spinValue = useRef(new Animated.Value(0)).current;

  const handleSwap = () => {
    spinValue.setValue(0);
    Animated.timing(spinValue, {
      toValue: 1,
      duration: 500,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
    onSwap();
  };

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg']
  });

  return (
    <Card style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleWrap}>
          <View style={[styles.titleIcon, { backgroundColor: theme.colors.successSurface }]}>
            <Icon icon={MapPin} size="sm" color="primary" />
          </View>
          <ThemedText variant="bodyStrong">Picking up from</ThemedText>
        </View>
        <TouchableOpacity style={[styles.swapBtn, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]} onPress={handleSwap}>
          <Animated.View style={{ transform: [{ rotate: spin }] }}>
            <Icon icon={Repeat} size={14} color="text" />
          </Animated.View>
          <ThemedText variant="small" style={{ fontWeight: '700' }}>Swap</ThemedText>
        </TouchableOpacity>
      </View>

      <AddressRow
        address={pickup || undefined}
        type="pickup"
        onEdit={onEdit}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  titleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  titleIcon: {
    width: pickAndDropSize.iconSm,
    height: pickAndDropSize.iconSm,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swapBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: pickAndDropSize.gapXs,
    paddingHorizontal: pickAndDropSize.chipPaddingH,
    paddingVertical: pickAndDropSize.pillPaddingH,
    borderWidth: pickAndDropSize.borderWidthThin,
    borderRadius: radii.sm,
  },
});

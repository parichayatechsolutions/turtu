import { useState } from 'react';
import { View, StyleSheet, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { ErrorStateView } from '../Components/ErrorStateView';
import { ItemsOosIllustration } from '../Components/ErrorStateIllustrations';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme, spacing, radii } from '@/theme';
import { Check, Repeat } from '@/icons';

export type ItemsOosScreenProps = {
  onContinue?: () => void;
  onPickAlternatives?: () => void;
};

export function ItemsOosScreen({ onContinue, onPickAlternatives }: ItemsOosScreenProps) {
  const theme = useTheme();
  const toast = useToast();
  const router = useRouter();

  const [tiramisuStatus, setTiramisuStatus] = useState<'OOS' | 'SWAPPED'>('OOS');
  const [croissantStatus, setCroissantStatus] = useState<'OOS' | 'SWAPPED'>('OOS');

  const handlePrimary = () => {
    if (onContinue) {
      onContinue();
    } else {
      toast.show('Proceeding to payment with available items', 'success');
    }
  };

  const handleSecondary = () => {
    if (onPickAlternatives) {
      onPickAlternatives();
    } else {
      setTiramisuStatus('SWAPPED');
      setCroissantStatus('SWAPPED');
      toast.show('Replaced all items with suggested alternatives. Bill updated!', 'success');
    }
  };

  const handleSupport = () => {
    toast.show('Opening live chat with support about out-of-stock items...', 'success');
  };

  return (
    <ErrorStateView
      severity="warn"
      severityLabel="ITEMS NO LONGER AVAILABLE"
      errorCode="E_INV_OOS"
      illustration={<ItemsOosIllustration />}
      headline="Some items are out of stock"
      headlineEmphasis="out of stock"
      body="Magnolia Bakery just updated their inventory while you were checking out. We've removed the unavailable items and suggested similar in-stock alternatives."
      bodyBold={['Magnolia Bakery', 'out of stock']}
      header={{
        title: 'Review items',
        subtitle: 'Some items are out of stock',
        onBack: () => {
          if (onContinue) {
            onContinue();
          } else {
            router.back();
          }
        }
      }}
      reassure={{
        icon: 'success',
        text: 'Cart total adjusted. Removed items refunded if pre-paid · stock checked again right before placing order.',
        boldParts: ['Cart total adjusted.']
      }}
      primaryCta={{
        text: 'Continue with available',
        icon: Check,
        style: 'forest',
        onPress: handlePrimary
      }}
      secondaryCta={{
        text: 'Pick all alternatives',
        icon: Repeat,
        onPress: handleSecondary
      }}
      onSupportPress={handleSupport}
    >
      {/* OOS Item List */}
      <View style={[styles.oosList, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
        {/* Item 1 */}
        <View style={[styles.oosItem, { borderBottomColor: theme.colors.border }]}>
          <View style={[styles.oosThumbWrap, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}>
            <Image
              source={require('@assets/images/emojis/cake.png')}
              style={{ width: 22, height: 22 }}
              resizeMode="contain"
            />
          </View>
          <View style={styles.oosInfo}>
            <ThemedText
              variant="bodySmallStrong"
              style={[
                styles.oosName,
                tiramisuStatus === 'OOS' && { textDecorationLine: 'line-through', textDecorationColor: theme.colors.danger },
              ]}
            >
              {tiramisuStatus === 'SWAPPED' ? 'Chocolate Fudge Cake — 500g' : 'Tiramisu Cake — 500g'}
            </ThemedText>
            <ThemedText
              variant="caption"
              style={[styles.oosStatus, { color: tiramisuStatus === 'SWAPPED' ? theme.colors.success : theme.colors.danger }]}
            >
              {tiramisuStatus === 'SWAPPED' ? 'SWAPPED WITH ALT · ₹420' : 'OUT OF STOCK · ₹450'}
            </ThemedText>
          </View>
          {tiramisuStatus === 'OOS' && (
            <Pressable
              onPress={() => {
                setTiramisuStatus('SWAPPED');
                toast.show('Swapped with Chocolate Fudge Cake (+₹20)', 'success');
              }}
              style={({ pressed }) => [styles.actionButton, { backgroundColor: theme.colors.surfaceMuted, opacity: pressed ? 0.7 : 1 }]}
            >
              <ThemedText variant="captionStrong" style={{ color: theme.colors.steel, fontSize: 10.5 }}>
                FIND SIMILAR
              </ThemedText>
            </Pressable>
          )}
        </View>

        {/* Item 2 */}
        <View style={styles.oosItem}>
          <View style={[styles.oosThumbWrap, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}>
            <Image
              source={require('@assets/images/emojis/croissant.png')}
              style={{ width: 22, height: 22 }}
              resizeMode="contain"
            />
          </View>
          <View style={styles.oosInfo}>
            <ThemedText
              variant="bodySmallStrong"
              style={[
                styles.oosName,
                croissantStatus === 'OOS' && { textDecorationLine: 'line-through', textDecorationColor: theme.colors.danger },
              ]}
            >
              Chocolate Croissants × 4
            </ThemedText>
            <ThemedText
              variant="caption"
              style={[styles.oosStatus, { color: croissantStatus === 'SWAPPED' ? theme.colors.success : theme.colors.textSecondary }]}
            >
              {croissantStatus === 'SWAPPED' ? '↳ SWAPPED WITH BUTTER CROISSANTS · ₹240' : '↳ ALT: BUTTER CROISSANTS · ₹240'}
            </ThemedText>
          </View>
          {croissantStatus === 'OOS' && (
            <Pressable
              onPress={() => {
                setCroissantStatus('SWAPPED');
                toast.show('Swapped with Butter Croissants', 'success');
              }}
              style={({ pressed }) => [styles.actionButton, { backgroundColor: theme.colors.surfaceMuted, opacity: pressed ? 0.7 : 1 }]}
            >
              <ThemedText variant="captionStrong" style={{ color: theme.colors.steel, fontSize: 10.5 }}>
                SWAP
              </ThemedText>
            </Pressable>
          )}
        </View>
      </View>
    </ErrorStateView>
  );
}

const styles = StyleSheet.create({
  oosList: {
    borderWidth: 1,
    borderRadius: radii.cardMd,
    padding: spacing.sm,
  },
  oosItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 2,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  oosThumbWrap: {
    width: 40,
    height: 40,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  oosInfo: {
    flex: 1,
  },
  oosName: {
    fontSize: 12.5,
    lineHeight: 16,
  },
  oosStatus: {
    fontSize: 10.5,
    fontWeight: '700',
    marginTop: 2,
  },
  actionButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

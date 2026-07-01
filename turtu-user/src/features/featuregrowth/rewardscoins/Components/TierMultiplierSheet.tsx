import {
  StyleSheet,
  View,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { useToast } from '@/components/ui/toast';

interface TierMultiplierSheetProps {
  visible: boolean;
  onClose: () => void;
}

export function TierMultiplierSheet({
  visible,
  onClose,
}: TierMultiplierSheetProps) {
  const theme = useTheme();
  const toast = useToast();

  const handleLoyaltyHubPress = () => {
    onClose();
    toast.show('→ Loyalty Hub (Screen 45)', 'success');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.sheetOverlay} />
      </TouchableWithoutFeedback>
      <View style={[styles.sheet, { backgroundColor: theme.colors.surface }]}>
        <View style={[styles.sheetHandle, { backgroundColor: theme.colors.border }]} />
        <View style={styles.sheetContent}>
          <View style={styles.sheetHeader}>
            <View>
              <ThemedText variant="h3" color="text">
                Tier coin multipliers
              </ThemedText>
              <ThemedText variant="micro" color="textSecondary" style={{ marginTop: 2 }}>
                Higher tier = more coins per order
              </ThemedText>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]}
            >
              <ThemedText variant="microStrong" color="textSecondary">
                ✕
              </ThemedText>
            </TouchableOpacity>
          </View>

          <View style={[styles.tierCard, { borderColor: theme.colors.border }]}>
            <LinearGradient
              colors={['#C9A87C', '#8B7355']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.tierBadge}
            >
              <ThemedText style={styles.tierEmoji}>🥉</ThemedText>
            </LinearGradient>
            <View style={styles.tierInfo}>
              <ThemedText variant="bodySmallStrong" color="text">
                Bronze
              </ThemedText>
              <ThemedText variant="micro" color="textSecondary" style={{ marginTop: 2 }}>
                Base rate ·{' '}
                <ThemedText variant="microStrong" color="text">
                  5 coins / ₹100
                </ThemedText>
              </ThemedText>
            </View>
          </View>

          <View
            style={[
              styles.tierCard,
              styles.tierCardCurrent,
              {
                borderColor: theme.colors.primary,
                backgroundColor: theme.colors.successSurface,
              },
            ]}
          >
            <LinearGradient
              colors={[theme.colors.border, theme.colors.textSecondary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.tierBadge}
            >
              <ThemedText style={styles.tierEmoji}>🥈</ThemedText>
            </LinearGradient>
            <View style={styles.tierInfo}>
              <View style={styles.tierNameRow}>
                <ThemedText variant="bodySmallStrong" color="text">
                  Silver
                </ThemedText>
                <View style={[styles.currentTierPill, { backgroundColor: theme.colors.primary }]}>
                  <ThemedText variant="microStrong" style={{ color: theme.palette.white, fontSize: 8 }}>
                    YOU'RE HERE
                  </ThemedText>
                </View>
              </View>
              <ThemedText variant="micro" color="textSecondary" style={{ marginTop: 2 }}>
                1.25× boost ·{' '}
                <ThemedText variant="microStrong" color="text">
                  6.25 coins / ₹100
                </ThemedText>
              </ThemedText>
            </View>
          </View>

          <View style={[styles.tierCard, styles.tierCardLocked, { borderColor: theme.colors.border }]}>
            <LinearGradient
              colors={[theme.palette.amber, theme.palette.gold]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.tierBadge}
            >
              <ThemedText style={styles.tierEmoji}>🥇</ThemedText>
            </LinearGradient>
            <View style={styles.tierInfo}>
              <ThemedText variant="bodySmallStrong" color="textMuted">
                Gold
              </ThemedText>
              <ThemedText variant="micro" color="textMuted" style={{ marginTop: 2 }}>
                1.5× boost · 7.5 coins / ₹100
              </ThemedText>
              <ThemedText variant="micro" color="textMuted" style={{ marginTop: 4 }}>
                Unlock at{' '}
                <ThemedText variant="microStrong" color="text">
                  25 orders
                </ThemedText>{' '}
                · 7 to go
              </ThemedText>
            </View>
          </View>

          <View style={[styles.tierCard, styles.tierCardLocked, { borderColor: theme.colors.border }]}>
            <LinearGradient
              colors={['#E0E0E0', '#A0A0A0']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.tierBadge}
            >
              <ThemedText style={styles.tierEmoji}>💎</ThemedText>
            </LinearGradient>
            <View style={styles.tierInfo}>
              <ThemedText variant="bodySmallStrong" color="textMuted">
                Platinum
              </ThemedText>
              <ThemedText variant="micro" color="textMuted" style={{ marginTop: 2 }}>
                2× boost · 10 coins / ₹100
              </ThemedText>
              <ThemedText variant="micro" color="textMuted" style={{ marginTop: 4 }}>
                Unlock at{' '}
                <ThemedText variant="microStrong" color="text">
                  75 orders
                </ThemedText>{' '}
                · 57 to go
              </ThemedText>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleLoyaltyHubPress}
            style={[styles.tierHubBtn, { backgroundColor: theme.palette.midnight }]}
          >
            <ThemedText variant="labelStrong" style={{ color: theme.palette.white }}>
              View loyalty hub →
            </ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheetOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0, 29, 47, 0.55)',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '88%',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.14,
    shadowRadius: 32,
    elevation: 12,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    marginVertical: 12,
    alignSelf: 'center',
  },
  sheetContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tierCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 8,
  },
  tierCardCurrent: {
    borderWidth: 1.5,
  },
  tierCardLocked: {
    opacity: 0.6,
  },
  tierBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tierEmoji: {
    fontSize: 22,
  },
  tierInfo: {
    flex: 1,
  },
  tierNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentTierPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  tierHubBtn: {
    width: '100%',
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
});

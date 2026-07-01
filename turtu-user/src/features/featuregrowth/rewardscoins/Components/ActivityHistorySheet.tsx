import {
  StyleSheet,
  View,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
  ScrollView,
  Platform,
} from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { ArrowUp, ArrowDown } from '@/icons';
import { type ActivityItem } from '@/features/featuregrowth/Types';
import { GoldCoinMini } from '@/features/featuregrowth/rewardscoins/Components/CoinMini';

interface ActivityHistorySheetProps {
  visible: boolean;
  onClose: () => void;
  activities: ActivityItem[];
}

export function ActivityHistorySheet({
  visible,
  onClose,
  activities,
}: ActivityHistorySheetProps) {
  const theme = useTheme();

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
                Coins activity
              </ThemedText>
              <ThemedText variant="micro" color="textSecondary" style={{ marginTop: 2 }}>
                Last{' '}
                <ThemedText variant="microStrong" color="text">
                  90 days
                </ThemedText>{' '}
                · {activities.length} events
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

          <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 400 }}>
            <View style={[styles.activityCard, { marginHorizontal: 0, borderWidth: 0 }]}>
              {activities.map((act, idx) => {
                const isEarn = act.type === 'credit';
                return (
                  <View
                    key={act.id}
                    style={[
                      styles.activityRow,
                      { borderBottomColor: theme.colors.border },
                      idx === activities.length - 1 && { borderBottomWidth: 0 },
                    ]}
                  >
                    <View
                      style={[
                        styles.activityIconCircle,
                        {
                          backgroundColor: isEarn
                            ? theme.colors.successSurface
                            : theme.colors.dangerSurface,
                        },
                      ]}
                    >
                      {isEarn ? (
                        <ArrowUp size={14} color={theme.colors.success} />
                      ) : (
                        <ArrowDown size={14} color={theme.colors.danger} />
                      )}
                    </View>

                    <View style={styles.activityInfo}>
                      <ThemedText variant="bodySmallStrong" color="text">
                        {act.title}
                      </ThemedText>
                      <ThemedText
                        variant="micro"
                        color="textSecondary"
                        style={{
                          fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
                          marginTop: 2,
                        }}
                      >
                        {act.date} · {act.meta || (isEarn ? 'EARNED' : 'REDEEMED')}
                      </ThemedText>
                    </View>

                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <ThemedText
                        variant="bodySmallStrong"
                        style={[
                          { fontFamily: 'Fraunces_600SemiBold' },
                          isEarn ? { color: theme.colors.success } : { color: theme.colors.danger },
                        ]}
                      >
                        {isEarn ? '+' : '-'} {act.amount.toLocaleString()}
                      </ThemedText>
                      <GoldCoinMini size={13} />
                    </View>
                  </View>
                );
              })}
            </View>
          </ScrollView>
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
  activityCard: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
  },
  activityIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  activityInfo: {
    flex: 1,
  },
});

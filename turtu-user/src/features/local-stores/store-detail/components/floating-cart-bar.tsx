import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

type FloatingCartBarProps = {
  itemCount: number;
  totalInPaise: number;
  storeName?: string;
  deliveryMinutes?: number;
  onPress: () => void;
};

export function FloatingCartBar({
  itemCount,
  totalInPaise,
  storeName,
  deliveryMinutes,
  onPress,
}: FloatingCartBarProps) {
  const theme = useTheme();

  if (itemCount <= 0) return null;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.bar,
        { backgroundColor: theme.colors.secondary, ...theme.shadows.dark },
      ]}
    >
      {/* Count badge */}
      <View style={[styles.badge, { backgroundColor: theme.colors.accent }]}>
        <ThemedText
          variant="bodyStrong"
          style={{ color: theme.colors.textOnAccent, fontSize: 13 }}
        >
          {itemCount}
        </ThemedText>
      </View>

      {/* Text */}
      <View style={styles.textBlock}>
        <ThemedText
          variant="bodyStrong"
          style={{ color: theme.colors.textOnDark, fontSize: 12, lineHeight: 16 }}
        >
          {itemCount} item{itemCount > 1 ? 's' : ''} · ₹{(totalInPaise / 100).toLocaleString('en-IN')}
        </ThemedText>
        <ThemedText
          style={{ color: theme.palette.darkText2, fontSize: 10, marginTop: 1 }}
        >
          {storeName ? `${storeName} · ${deliveryMinutes} min delivery` : 'Multi-store order · Multiple deliveries'}
        </ThemedText>
      </View>

      {/* CTA */}
      <ThemedText
        variant="labelRegular"
        style={{ color: theme.colors.accent }}
      >
        VIEW CART →
      </ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    borderRadius: 14,
    padding: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    zIndex: 15,
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  textBlock: {
    flex: 1,
  },
});

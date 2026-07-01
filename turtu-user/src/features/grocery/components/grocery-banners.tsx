import { View, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Thermometer, ChevronRight, ShoppingBag } from '@/icons';
import { Row } from '@/components/layout';

export function GroceryWelcomePromo() {
  const theme = useTheme();
  return (
    <LinearGradient
      colors={[theme.colors.accent, theme.colors.warning]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        marginHorizontal: theme.spacing.md,
        marginTop: theme.spacing.md,
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        overflow: 'hidden',
      }}
    >
      <View style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, backgroundColor: theme.colors.overlayTrack, borderRadius: 60 }} />
      <View style={{ position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, backgroundColor: theme.colors.border, borderRadius: 40 }} />

      <View style={{ width: 48, height: 48, backgroundColor: theme.colors.border, borderRadius: 14, alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
        <ThemedText style={{ fontSize: 24 }}>🎁</ThemedText>
      </View>

      <View style={{ flex: 1, zIndex: 2 }}>
        <ThemedText variant="h3" style={{ color: theme.colors.text, marginBottom: 2 }}>New here? Get ₹100 off</ThemedText>
        <ThemedText variant="caption" style={{ color: theme.colors.text }}>
          on your <ThemedText variant="caption" style={{ fontWeight: '700' }}>first grocery order above ₹299</ThemedText> · Use code <ThemedText variant="caption" style={{ fontWeight: '700' }}>FRESH100</ThemedText>
        </ThemedText>
      </View>
    </LinearGradient>
  );
}

export function GroceryColdChain() {
  const theme = useTheme();
  return (
    <LinearGradient
      colors={[theme.colors.infoSurface, theme.colors.infoBorder]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        marginHorizontal: theme.spacing.md,
        marginTop: theme.spacing.md,
        borderRadius: 14,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <View style={{ width: 36, height: 36, backgroundColor: theme.colors.info, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }}>
        <Icon icon={Thermometer} size="sm" color="surfaceInverse" />
      </View>
      <View style={{ flex: 1 }}>
        <ThemedText variant="caption" style={{ color: theme.colors.text }}>
          <ThemedText variant="caption" style={{ fontWeight: '700' }}>Cold-chain delivery active</ThemedText> · All dairy, frozen and fresh items in temperature-controlled vans.
        </ThemedText>
      </View>
    </LinearGradient>
  );
}

interface GroceryCartBarProps {
  itemCount: number;
  totalPrice: number;
  onPress: () => void;
}

export function GroceryCartBar({ itemCount, totalPrice, onPress }: GroceryCartBarProps) {
  const theme = useTheme();
  if (itemCount === 0) return null;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        position: 'absolute',
        bottom: 84, // Above standard bottom tab bar
        left: 8,
        right: 8,
        backgroundColor: theme.colors.surfaceInverse,
        borderRadius: 16,
        padding: 12,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        transform: [{ scale: pressed ? 0.98 : 1 }],
        shadowColor: theme.colors.text,
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.4,
        shadowRadius: 32,
        elevation: 10,
        zIndex: 25,
      })}
    >
      <View style={{ width: 36, height: 36, backgroundColor: theme.colors.primary, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }}>
        <Icon icon={ShoppingBag} size="sm" color="surfaceInverse" />
      </View>
      <View style={{ flex: 1 }}>
        <ThemedText variant="caption" style={{ color: theme.colors.textOnActive, opacity: 0.8 }}>{itemCount} items</ThemedText>
        <ThemedText variant="bodyStrong" style={{ color: theme.colors.textOnActive }}>₹{totalPrice}</ThemedText>
      </View>
      <Row align="center" gap="xs">
        <ThemedText variant="label" style={{ color: theme.colors.accent }}>View Cart</ThemedText>
        <Icon icon={ChevronRight} size="sm" color="accent" />
      </Row>
    </Pressable>
  );
}

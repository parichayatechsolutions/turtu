import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, ShoppingCart } from '@/icons';
import { Row } from '@/components/layout';

interface GroceryHeaderProps {
  cartItemCount: number;
}

export function GroceryHeader({ cartItemCount }: GroceryHeaderProps) {
  const theme = useTheme();
  const router = useRouter();

  return (
    <Row align="center" gap="md" style={{ paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm }}>
      <Pressable
        onPress={() => router.back()}
        hitSlop={8}
        style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
      >
        <BlurView
          intensity={40}
          tint="light"
          style={{
            width: 38,
            height: 38,
            borderRadius: theme.radii.md,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: theme.colors.overlayTrack,
            overflow: 'hidden',
          }}
        >
          <Icon icon={ArrowLeft} size="md" color="primaryOn" />
        </BlurView>
      </Pressable>

      <View style={{ flex: 1, overflow: 'hidden' }}>
        <ThemedText variant="h2" style={{ color: theme.colors.textOnDark, lineHeight: 22 }} numberOfLines={1}>Grocery</ThemedText>
      </View>

      <Pressable
        onPress={() => router.push('/(app)/grocery-cart' as any)}
        hitSlop={8}
        style={({ pressed }) => ({
          width: 38,
          height: 38,
          backgroundColor: theme.colors.warning, // Amber
          borderRadius: 12,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.8 : 1,
          shadowColor: theme.colors.warning,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 4,
        })}
      >
        <Icon icon={ShoppingCart} size="md" color="text" />
        {cartItemCount > 0 && (
          <View
            style={{
              position: 'absolute',
              top: -4,
              right: -4,
              backgroundColor: theme.colors.text,
              borderRadius: theme.radii.sm,
              minWidth: 18,
              height: 18,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 2,
              borderColor: theme.colors.textOnDark,
            }}
          >
            <ThemedText variant="label" style={{ color: theme.colors.textOnDark, fontSize: 9 }}>
              {cartItemCount > 99 ? '99+' : cartItemCount}
            </ThemedText>
          </View>
        )}
      </Pressable>
    </Row>
  );
}

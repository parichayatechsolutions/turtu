import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Truck } from '@/icons';

interface GroceryFreeDeliveryBannerProps {
  currentTotal: number;
  threshold: number;
}

export function GroceryFreeDeliveryBanner({ currentTotal, threshold }: GroceryFreeDeliveryBannerProps) {
  const theme = useTheme();
  const remaining = threshold - currentTotal;
  const progress = Math.min(100, Math.max(0, (currentTotal / threshold) * 100));

  if (currentTotal === 0 || remaining <= 0) {
    return null; // Don't show if empty or threshold met
  }

  return (
    <View style={{ 
      marginHorizontal: theme.spacing.md, 
      marginTop: theme.spacing.md,
      backgroundColor: theme.colors.surface, 
      borderRadius: 14, 
      paddingVertical: 12, 
      paddingHorizontal: 14,
      shadowColor: theme.colors.text,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.04,
      shadowRadius: 6,
      elevation: 2
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <View style={{ width: 32, height: 32, backgroundColor: theme.colors.successSurface, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }}>
          <Icon icon={Truck} size="sm" color="primary" />
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText variant="caption" style={{ fontSize: 12, lineHeight: 17, color: theme.colors.text }}>
            Add <ThemedText variant="captionStrong" style={{ color: theme.colors.primary }}>₹{remaining} more</ThemedText> for FREE delivery
          </ThemedText>
        </View>
      </View>
      
      <View style={{ height: 6, backgroundColor: theme.colors.surfaceMuted, borderRadius: 100, overflow: 'hidden' }}>
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primaryHover]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ width: `${progress}%`, height: '100%', borderRadius: 100 }}
        />
      </View>
    </View>
  );
}

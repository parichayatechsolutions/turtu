import { ScrollView, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';

const DEALS = [
  { id: '1', emoji: '🥛', imageUrl: require('@assets/images/grocery/cat_dairy_v3.png'), title: 'Up to 30% off\nDairy & Eggs', sub: 'Auto applied at checkout', variant: 'amber' as const },
  { id: '2', emoji: '🥬', imageUrl: require('@assets/images/grocery/cat_veg_v3.png'), title: 'Free delivery\nover ₹499', sub: 'Save ', code: '₹25', variant: 'green' as const },
  { id: '3', emoji: '🛒', imageUrl: require('@assets/images/grocery/cat_packaged_v3.png'), title: '₹100 off\norders ₹299+', sub: 'Code ', code: 'FRESH100', variant: 'steel' as const },
];

export function GroceryDeals() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <View>
      <Row justify="space-between" align="center" style={{ paddingHorizontal: theme.spacing.md, marginBottom: theme.spacing.sm }}>
        <ThemedText variant="h2">
          Today's <ThemedText variant="h2" style={{ color: theme.colors.primary, fontFamily: theme.typography.displayItalic.fontFamily }}>deals</ThemedText>
        </ThemedText>
        <Pressable hitSlop={8} onPress={() => router.push({ pathname: '/grocery/listing' as any, params: { filter: 'deals' } })}>
          <ThemedText variant="label" style={{ color: theme.colors.primary }}>View all</ThemedText>
        </Pressable>
      </Row>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: theme.spacing.md, gap: theme.spacing.sm }}>
        {DEALS.map(deal => {
          const isWhiteText = deal.variant !== 'amber';
          const gradientColors =
            deal.variant === 'amber' ? [theme.colors.accent, theme.colors.accentHover] as const :
              deal.variant === 'green' ? [theme.colors.primary, theme.colors.primaryHover] as const :
                [theme.colors.steel, theme.colors.surfaceInverse] as const;

          return (
            <Pressable key={deal.id} onPress={() => router.push({ pathname: '/grocery/listing' as any, params: { filter: 'deals' } })} style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.97 : 1 }] })}>
              <LinearGradient
                colors={gradientColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  width: 220,
                  height: 100,
                  borderRadius: 14,
                  padding: 14,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  overflow: 'hidden',
                }}
              >
                {/* Decorative backdrop circle */}
                <View style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, backgroundColor: theme.colors.surface, opacity: 0.15, borderRadius: 40 }} />
                {deal.imageUrl ? (
                  <Image 
                    source={deal.imageUrl} 
                    style={{ width: 56, height: 56, transform: [{ scale: 1.35 }] }} 
                    contentFit="contain" 
                  />
                ) : (
                  <ThemedText style={{ fontSize: 32 }}>{deal.emoji}</ThemedText>
                )}
                <View style={{ flex: 1, zIndex: 2 }}>
                  <ThemedText variant="bodyStrong" color={isWhiteText ? 'textOnDark' : 'text'} style={{ fontSize: 14, lineHeight: 18, marginBottom: 4 }}>
                    {deal.title}
                  </ThemedText>
                  <Row align="center">
                    <ThemedText variant="caption" color={isWhiteText ? 'textOnDark' : 'textSecondary'} style={{ opacity: isWhiteText ? 0.85 : 1 }}>
                      {deal.sub}
                    </ThemedText>
                    {deal.code && (
                      <View style={{ backgroundColor: isWhiteText ? theme.colors.overlayTrack : theme.colors.border, paddingHorizontal: 5, paddingVertical: 1, borderRadius: 3, marginLeft: 3 }}>
                        <ThemedText variant="captionStrong" color={isWhiteText ? 'textOnDark' : 'text'}>
                          {deal.code}
                        </ThemedText>
                      </View>
                    )}
                  </Row>
                </View>
              </LinearGradient>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

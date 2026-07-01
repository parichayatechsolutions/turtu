import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, pickAndDropSize } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { DarkCoinMini } from '@/features/featuregrowth/rewardscoins/Components/CoinMini';

interface FeaturedVoucherProps {
  onRedeemPress: () => void;
}

export function FeaturedVoucher({ onRedeemPress }: FeaturedVoucherProps) {
  const theme = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onRedeemPress}
      style={[
        styles.featuredCardOuter,
        {
          marginHorizontal: theme.spacing.lg,
          borderRadius: theme.radii.cardLg,
          marginBottom: pickAndDropSize.cardPadding,
          ...theme.shadows.card,
        },
      ]}
    >
      <LinearGradient
        colors={theme.gradients.heroStrip}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.featuredContainer,
          {
            borderRadius: theme.radii.cardLg,
            padding: pickAndDropSize.cardPadding,
          },
        ]}
      >
        <View style={[styles.featuredIconWrap, { backgroundColor: theme.palette.amber }]}>
          <ThemedText style={{ fontSize: 20 }}>🎁</ThemedText>
        </View>

        <View style={styles.featuredInfo}>
          <View style={[styles.featuredBadge, { backgroundColor: theme.palette.amber }]}>
            <ThemedText variant="microStrong" style={{ color: theme.palette.midnight, fontSize: 8 }}>
              PEAK VALUE
            </ThemedText>
          </View>
          <ThemedText variant="h2" style={{ color: theme.palette.white, marginTop: 4, lineHeight: 24 }}>
            Trade{' '}
            <ThemedText variant="displayItalicSmall" style={{ color: theme.palette.amber }}>
              500 coins
            </ThemedText>{' '}
            for{'\n'}₹50 off
          </ThemedText>
          <ThemedText variant="micro" style={{ color: 'rgba(255, 255, 255, 0.7)', marginTop: 2 }}>
            Use on any food order · valid 30 days
          </ThemedText>
        </View>

        <View
          style={[
            styles.featuredRedeemBtn,
            {
              backgroundColor: theme.palette.amber,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
              borderRadius: 100,
              paddingHorizontal: 14,
              paddingVertical: 8,
            },
          ]}
        >
          <ThemedText variant="smallStrong" style={{ color: theme.palette.midnight }}>
            500
          </ThemedText>
          <DarkCoinMini size={14} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  featuredCardOuter: {},
  featuredContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  featuredIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  featuredInfo: {
    flex: 1,
  },
  featuredBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  featuredRedeemBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
});

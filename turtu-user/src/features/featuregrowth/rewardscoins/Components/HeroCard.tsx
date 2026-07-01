import { useEffect } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated from 'react-native-reanimated';
import { useTheme, pickAndDropSize, useCoinFloatAnimation, usePulseRingAnimation } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Clock, ChevronRight } from '@/icons';

interface HeroCardProps {
  coinBalance: number;
  onWarningPress: () => void;
}

export function HeroCard({ coinBalance, onWarningPress }: HeroCardProps) {
  const theme = useTheme();
  const pulse = usePulseRingAnimation(2000);

  useEffect(() => {
    pulse.start();
  }, []);

  return (
    <View
      style={[
        styles.heroOuter,
        {
          marginHorizontal: theme.spacing.lg,
          marginBottom: pickAndDropSize.cardPadding,
        },
      ]}
    >
      <LinearGradient
        colors={[theme.palette.amber, theme.palette.gold]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.heroContainer,
          {
            borderRadius: theme.radii.hero,
            padding: theme.spacing.xl,
          },
        ]}
      >
        <Animated.Text
          style={[styles.coinDecor, useCoinFloatAnimation(0), { left: '8%', top: '12%' }]}
        >
          🪙
        </Animated.Text>
        <Animated.Text
          style={[styles.coinDecor, useCoinFloatAnimation(1000), { right: '12%', bottom: '24%' }]}
        >
          💰
        </Animated.Text>
        <Animated.Text
          style={[styles.coinDecor, useCoinFloatAnimation(500), { right: '22%', top: '22%' }]}
        >
          🪙
        </Animated.Text>

        <View style={styles.heroRow}>
          <View style={styles.heroCoinBadgeContainer}>
            <Animated.View
              style={[
                styles.pulseRing,
                pulse.animatedStyle,
                { borderColor: theme.palette.midnight },
              ]}
            />
            <View style={[styles.heroCoinBadge, { backgroundColor: theme.palette.midnight }]}>
              <ThemedText style={[styles.heroCoinSymbol, { color: theme.palette.amber }]}>₵</ThemedText>
            </View>
          </View>
          <View style={styles.heroBalanceWrap}>
            <ThemedText variant="label" style={{ color: theme.palette.midnight, opacity: 0.75 }}>
              YOUR BALANCE
            </ThemedText>
            <ThemedText variant="displayItalic" style={{ color: theme.palette.midnight }}>
              {coinBalance.toLocaleString()}
            </ThemedText>
            <ThemedText variant="bodySmallStrong" style={{ color: theme.palette.midnight, opacity: 0.85 }}>
              = ₹{Math.round(coinBalance * 0.1)} redeemable savings
            </ThemedText>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onWarningPress}
          style={[
            styles.warningPill,
            {
              backgroundColor: 'rgba(0, 29, 47, 0.85)',
              paddingHorizontal: pickAndDropSize.cardPadding,
              paddingVertical: pickAndDropSize.pillPaddingVMd,
              marginTop: theme.spacing.md,
            },
          ]}
        >
          <Clock size={11} color={theme.palette.amber} style={{ marginRight: theme.spacing.xs }} />
          <ThemedText variant="microStrong" style={{ color: theme.palette.white, flex: 1 }}>
            200 coins expire in 30 days
          </ThemedText>
          <ChevronRight size={11} color={theme.palette.amber} />
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  heroOuter: {},
  heroContainer: {
    position: 'relative',
    overflow: 'hidden',
  },
  coinDecor: {
    position: 'absolute',
    fontSize: 20,
    opacity: 0.25,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroCoinBadgeContainer: {
    position: 'relative',
    width: 50,
    height: 50,
    marginRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCoinBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2.5,
    opacity: 0.2,
  },
  heroCoinSymbol: {
    fontSize: 26,
    fontWeight: '700',
    fontFamily: 'Fraunces_700Bold',
  },
  heroBalanceWrap: {
    flex: 1,
  },
  warningPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 100,
  },
});

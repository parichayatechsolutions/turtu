import { useEffect } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import Animated from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, pickAndDropSize } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Star, Clock } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import { selectPending } from '@/features/featuregrowth/Store/Selectors';
import {
  useOrb1Animation,
  useOrb2Animation,
  useOrb3Animation,
  usePulseRingAnimation,
} from '@/theme/animations';

interface HeroCardProps {
  onPendingPress: () => void;
}

export function HeroCard({ onPendingPress }: HeroCardProps) {
  const theme = useTheme();
  const pending = useAppSelector(selectPending);

  const orb1 = useOrb1Animation(15);
  const orb2 = useOrb2Animation(15);
  const orb3 = useOrb3Animation(15);
  const pulse = usePulseRingAnimation();

  useEffect(() => {
    orb1.start();
    orb2.start();
    orb3.start();
    pulse.start();
  }, []);

  return (
    <View style={[styles.outerContainer, {
      marginHorizontal: theme.spacing.lg,
      marginBottom: pickAndDropSize.cardPadding,
    }]}>
      <LinearGradient
        colors={[theme.palette.amber, theme.palette.gold]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.container,
          {
            borderRadius: theme.radii.hero,
            padding: theme.spacing.xl,
          },
        ]}
      >
        <View style={StyleSheet.absoluteFill}>
          <Animated.Text style={[styles.coin1, orb1.animatedStyle]}>
            🪙
          </Animated.Text>
          <Animated.Text style={[styles.coin2, orb2.animatedStyle]}>
            💰
          </Animated.Text>
          <Animated.Text style={[styles.coin3, orb3.animatedStyle]}>
            🪙
          </Animated.Text>
        </View>

        <View style={[styles.iconContainer, { marginBottom: theme.spacing.md }]}>
          <Animated.View
            style={[
              styles.pulseRing,
              pulse.animatedStyle,
              { borderColor: theme.palette.midnight },
            ]}
          />
          <View
            style={[
              styles.iconCircle,
              theme.shadows.dark,
              { backgroundColor: theme.palette.midnight },
            ]}
          >
            <Star size={28} color={theme.palette.amber} />
          </View>
        </View>

        <ThemedText
          variant="displayItalic"
          style={[styles.headline, { color: theme.palette.midnight, marginBottom: theme.spacing.xs }]}
        >
          ₹100 per friend
        </ThemedText>
        <ThemedText
          variant="bodySmallStrong"
          style={[styles.subline, { color: theme.palette.midnight, marginBottom: theme.spacing.md }]}
        >
          When they place their first order on LocalBites
        </ThemedText>

        <TouchableOpacity
          onPress={onPendingPress}
          activeOpacity={0.8}
          style={[
            styles.pendingPill,
            {
              backgroundColor: 'rgba(0, 29, 47, 0.85)',
              paddingHorizontal: pickAndDropSize.cardPadding,
              paddingVertical: pickAndDropSize.pillPaddingVMd,
            },
          ]}
        >
          <Clock
            size={11}
            color={theme.palette.amber}
            style={[styles.pillIcon, { marginRight: theme.spacing.sm }]}
          />
          <ThemedText variant="microStrong" style={{ color: theme.palette.white }}>
            ₹{pending} PENDING PAYOUT
          </ThemedText>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {},
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
    height: 196,
  },
  coin1: {
    position: 'absolute',
    fontSize: 18,
    left: '8%',
    top: '10%',
    opacity: 0.3,
  },
  coin2: {
    position: 'absolute',
    fontSize: 24,
    right: '12%',
    bottom: '20%',
    opacity: 0.3,
  },
  coin3: {
    position: 'absolute',
    fontSize: 16,
    right: '20%',
    top: '20%',
    opacity: 0.25,
  },
  iconContainer: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  pulseRing: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headline: {
    textAlign: 'center',
  },
  subline: {
    textAlign: 'center',
    opacity: 0.85,
  },
  pendingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 100,
  },
  pillIcon: {},
});

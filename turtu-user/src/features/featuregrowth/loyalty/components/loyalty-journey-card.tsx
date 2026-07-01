import { StyleSheet, View, Pressable } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronRight } from '@/icons';
import { palette, fontFamilies } from '@/theme';
import type { LoyaltyJourneyStep } from '../types';

interface LoyaltyJourneyCardProps {
  theme: any;
  journeySteps: LoyaltyJourneyStep[];
  onPress: () => void;
}

export function LoyaltyJourneyCard({ theme, journeySteps, onPress }: LoyaltyJourneyCardProps) {
  // Use first 3 steps (Bronze, Silver, Gold) for the mini timeline
  const timelineSteps = journeySteps.slice(0, 3);

  return (
    <View style={styles.container}>
      <Row style={styles.sectionTitleRow}>
        <ThemedText style={styles.sectionTitle}>
          YOUR JOURNEY
        </ThemedText>
      </Row>

      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.pressableContainer,
          pressed && { transform: [{ scale: 0.98 }] },
        ]}
      >
        <View style={styles.card}>
          <Row justify="space-between" align="center" style={styles.header}>
            <ThemedText style={styles.title}>
              3 tiers in 16 months
            </ThemedText>
            <View style={styles.arrowWrap}>
              <Icon icon={ChevronRight} size="xs" color={palette.slate} strokeWidth={2.5} />
            </View>
          </Row>

          <View style={styles.timeline}>
            {/* Timeline Dashes (instead of continuous line) */}
            <View style={styles.timelineDashesContainer}>
              <View style={styles.dashLine} />
              <View style={styles.dashLine} />
            </View>

            <Row justify="space-between" style={styles.stepsRow}>
              {timelineSteps.map((step, index) => {
                const emoji = {
                  bronze: '🥉',
                  silver: '🥈',
                  gold: '🥇',
                  platinum: '💎',
                }[step.tier] || '🥉';

                return (
                  <View key={step.tier} style={styles.step}>
                    <View style={[
                      styles.dot, 
                      step.tier === 'bronze' && { backgroundColor: '#A86E3C' },
                      step.tier === 'silver' && { backgroundColor: '#A0B1C0' },
                      step.tier === 'gold' && { backgroundColor: palette.gold }
                    ]}>
                      <ThemedText style={styles.dotEmoji}>{emoji}</ThemedText>
                    </View>
                    <ThemedText style={styles.stepName}>
                      {step.tier.toUpperCase()}
                    </ThemedText>
                    <ThemedText style={styles.stepDate}>
                      {/* Shorten the date, assuming format "14 JAN 2024" to "JAN 2024" */}
                      {step.dateStr.split(' · ')[0].split(' ').slice(1).join(' ')}
                    </ThemedText>
                  </View>
                );
              })}
            </Row>
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitleRow: {
    marginHorizontal: 4,
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: fontFamilies.body,
    fontSize: 10.5,
    color: palette.slate,
    letterSpacing: 0.08 * 10.5,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  pressableContainer: {
    borderRadius: 16,
    elevation: 2,
    shadowColor: palette.midnight,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  card: {
    backgroundColor: palette.white,
    borderRadius: 16,
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontFamily: fontFamilies.display,
    fontSize: 18,
    fontWeight: '600',
    color: palette.midnight,
    letterSpacing: -0.01,
  },
  arrowWrap: {
    // using color directly in Icon component
  },
  timeline: {
    position: 'relative',
    paddingHorizontal: 8,
  },
  timelineDashesContainer: {
    position: 'absolute',
    top: 18,
    left: 45,
    right: 45,
    flexDirection: 'row',
    justifyContent: 'space-around',
    zIndex: 1,
  },
  dashLine: {
    width: 14,
    height: 1.5,
    backgroundColor: palette.mist,
  },
  stepsRow: {
    position: 'relative',
    zIndex: 2,
  },
  step: {
    alignItems: 'center',
    width: 60,
  },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  dotEmoji: {
    fontSize: 16,
  },
  stepName: {
    fontFamily: fontFamilies.body,
    fontSize: 10,
    fontWeight: '800',
    color: palette.midnight,
    letterSpacing: 0.5,
  },
  stepDate: {
    fontFamily: fontFamilies.body, // Swapped JetBrains Mono for brand body font
    fontSize: 8.5,
    fontWeight: '600',
    color: palette.slate,
    letterSpacing: 0.04,
    marginTop: 2,
  },
});

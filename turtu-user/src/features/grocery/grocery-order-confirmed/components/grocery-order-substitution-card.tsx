/**
 * GroceryOrderSubstitutionCard
 *
 * Displays the user's substitution preference set at checkout.
 */
import { View, StyleSheet, Pressable, Animated } from 'react-native';
import React, { useState, useRef, useEffect } from 'react';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Repeat } from '@/icons';
import { Card } from '@/components/layout';
import { useTheme, spacing, radii } from '@/theme';
import type { SubstitutionPreference } from '@/features/grocery/grocery-checkout/types';

type Props = {
  pref: SubstitutionPreference;
};

const PREF_LABELS: Record<SubstitutionPreference, { title: string; desc: string }> = {
  auto: {
    title: 'Auto-substitute (best alternative)',
    desc: "If anything goes out of stock at packing, we'll pick the closest match. Cheaper subs auto-refunded." },
  ask: {
    title: 'Ask me before substituting',
    desc: "We'll notify you if an item is unavailable and wait for your choice before packing." },
  none: {
    title: 'No substitutions',
    desc: 'Unavailable items will be removed from your order and refunded automatically.' } };

export function GroceryOrderSubstitutionCard({ pref }: Props) {
  const theme = useTheme();
  const info = PREF_LABELS[pref];
  
  // By default, the component is white. When tapped, it turns green and shows a celebration!
  const [isHighlighted, setIsHighlighted] = useState(false);

  // Confetti animation
  const confettiAnims = useRef(
    Array.from({ length: 15 }, () => ({
      y: new Animated.Value(0),
      x: new Animated.Value(0),
      opacity: new Animated.Value(0),
      scale: new Animated.Value(0) }))
  ).current;

  const handlePress = () => {
    if (isHighlighted) {
      setIsHighlighted(false);
      return;
    }
    
    setIsHighlighted(true);

    // Trigger celebration
    const drops = confettiAnims.map((a) =>
      Animated.sequence([
        Animated.parallel([
          Animated.timing(a.opacity, { toValue: 1, duration: 100, useNativeDriver: true }),
          Animated.timing(a.scale, { toValue: Math.random() * 0.5 + 0.5, duration: 200, useNativeDriver: true }),
          Animated.timing(a.y, { toValue: -50 - Math.random() * 50, duration: 400, useNativeDriver: true }),
          Animated.timing(a.x, { toValue: (Math.random() - 0.5) * 100, duration: 400, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(a.opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
          Animated.timing(a.y, { toValue: 20, duration: 400, useNativeDriver: true }),
        ])
      ])
    );

    Animated.parallel(drops).start();
  };

  return (
    <Pressable onPress={handlePress} style={{ marginBottom: spacing.md }}>
      <Card 
        shadow={isHighlighted ? undefined : "cardMd"} 
        style={[
          styles.card,
          isHighlighted && {
            backgroundColor: theme.colors.successSurface,
            borderColor: theme.colors.successBorder,
            borderWidth: 1 }
        ]}
      >
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start', position: 'relative' }}>
          
          {/* Confetti Particles */}
          {confettiAnims.map((a, i) => (
            <Animated.View
              key={i}
              style={{
                position: 'absolute',
                left: 10,
                top: 10,
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: i % 2 === 0 ? theme.colors.success : theme.colors.primary,
                opacity: a.opacity,
                transform: [{ translateX: a.x }, { translateY: a.y }, { scale: a.scale }],
                zIndex: 10 }}
            />
          ))}

          <View style={[styles.iconWrap, { backgroundColor: isHighlighted ? theme.colors.success : theme.colors.successSurface }]}>
            <Icon icon={Repeat} size="sm" color={isHighlighted ? theme.colors.primaryOn : theme.colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText style={[styles.prefLabel, { color: isHighlighted ? theme.colors.primary : theme.colors.textSecondary }]}>
            SUBSTITUTION PREFERENCE
          </ThemedText>
          <ThemedText variant="bodyStrong" style={{ marginBottom: spacing.xs }}>
            {info.title}
          </ThemedText>
          <ThemedText variant="caption" color="textSecondary" style={{ lineHeight: 18 }}>
            {info.desc}
          </ThemedText>
        </View>
      </View>
    </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { },
  iconWrap: {
    width: 36, height: 36,
    borderRadius: radii.lg,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0, marginTop: 2 },
  prefLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: spacing.xs } });

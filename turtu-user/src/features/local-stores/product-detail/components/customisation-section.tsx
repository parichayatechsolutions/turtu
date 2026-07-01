import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Card, Row, Stack } from '@/components/layout';
import { Icon, ChevronRight } from '@/icons';
import type { ProductDetail } from '@/features/local-stores/types';

type Props = {
  product: ProductDetail;
  isEggless: boolean;
  onToggleEggless: (val: boolean) => void;
  cakeMessage: string;
  onOpenMessageModal: () => void;
};

export function CustomisationSection({ product, isEggless, onToggleEggless, cakeMessage, onOpenMessageModal }: Props) {
  const theme = useTheme();

  // Animated toggle
  const toggleX = useSharedValue(isEggless ? 20 : 0);
  
  useEffect(() => {
    toggleX.value = withTiming(isEggless ? 20 : 0, { duration: 180 });
  }, [isEggless, toggleX]);

  const animatedToggleKnob = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: toggleX.value }],
    };
  });

  return (
    <Card style={[styles.card, { shadowColor: theme.colors.text }]}>
      <Row align="center" style={styles.header}>
        <ThemedText variant="h3" style={{ fontWeight: '500' }}>Customise</ThemedText>
        <View style={[styles.optionalPill, { backgroundColor: theme.colors.surfaceMuted }]}>
          <ThemedText variant="label" style={[styles.optionalText, { color: theme.colors.textSecondary }]}>OPTIONAL</ThemedText>
        </View>
      </Row>

      <Stack gap="sm">
        {/* Eggless toggle */}
        {product.egglessAvailable && (
          <Pressable 
            style={[styles.customRow, { backgroundColor: theme.colors.background }]} 
            onPress={() => onToggleEggless(!isEggless)}
          >
            <View style={styles.iconWrap}>
              <ThemedText style={{ fontSize: 18 }}>🥚</ThemedText>
            </View>
            <View style={styles.textWrap}>
              <ThemedText style={styles.title}>Make it eggless</ThemedText>
              <ThemedText variant="caption" color="textSecondary">
                Available on request <ThemedText variant="caption" color="primary" style={{ fontWeight: '700' }}>+ ₹{(product.egglessSurchargeInPaise / 100).toFixed(0)}</ThemedText>
              </ThemedText>
            </View>
            <View style={[styles.toggleTrack, { backgroundColor: isEggless ? theme.colors.primary : theme.colors.border }]}>
              <Animated.View style={[styles.toggleKnob, animatedToggleKnob, { shadowColor: theme.colors.text }]} />
            </View>
          </Pressable>
        )}

        {/* Cake message */}
        {product.customMessageAvailable && (
          <TouchableOpacity 
            activeOpacity={0.8}
            style={[styles.customRow, { backgroundColor: theme.colors.background }]} 
            onPress={onOpenMessageModal}
          >
            <View style={styles.iconWrap}>
              <ThemedText style={{ fontSize: 18 }}>✏️</ThemedText>
            </View>
            <View style={styles.textWrap}>
              <ThemedText style={styles.title}>Message on cake</ThemedText>
              <ThemedText variant="caption" color="textSecondary">
                Up to 30 characters · <ThemedText variant="caption" style={{ fontWeight: '700' }}>Free</ThemedText>
              </ThemedText>
            </View>
            <Row align="center" gap="xs">
              <View style={[styles.msgDisplay, !cakeMessage && styles.msgDisplayEmpty, { borderColor: theme.colors.border }]}>
                <ThemedText 
                  variant="caption" 
                  color={cakeMessage ? 'text' : 'textSecondary'}
                  style={!cakeMessage ? { fontStyle: 'italic', fontWeight: '500' } : { fontWeight: '600' }}
                  numberOfLines={1}
                >
                  {cakeMessage || 'Add message'}
                </ThemedText>
              </View>
              <Icon icon={ChevronRight} size="sm" color="textSecondary" />
            </Row>
          </TouchableOpacity>
        )}
      </Stack>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  header: {
    marginBottom: 10,
  },
  optionalPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 6,
  },
  optionalText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  customRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
  },
  iconWrap: {
    width: 36,
    height: 36,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
  },
  toggleTrack: {
    width: 44,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleKnob: {
    width: 20,
    height: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  msgDisplay: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    maxWidth: 130,
  },
  msgDisplayEmpty: {
    backgroundColor: 'white',
  },
});

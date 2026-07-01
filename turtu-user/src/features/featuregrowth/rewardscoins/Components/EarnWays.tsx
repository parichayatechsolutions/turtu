import React, { useEffect } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated from 'react-native-reanimated';
import { useTheme, useHighlightPulseAnimation } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Star, ShoppingCart, Users, Zap } from '@/icons';
import { useToast } from '@/components/ui/toast';

interface EarnWaysProps {
  onTierPress: () => void;
}

export function EarnWays({ onTierPress }: EarnWaysProps) {
  const theme = useTheme();
  const router = useRouter();
  const toast = useToast();
  const pulse = useHighlightPulseAnimation();

  useEffect(() => {
    const t = setTimeout(() => {
      pulse.trigger();
    }, 600);
    return () => clearTimeout(t);
  }, []);

  const handlePress = (action: () => void) => {
    pulse.trigger();
    action();
  };

  return (
    <View style={styles.earnWaysGrid}>
      {/* Tile 1: Order More */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => handlePress(() => (router as any).replace('/'))}
        style={[
          styles.earnTileOuter,
          {
            borderRadius: theme.radii.cardLg,
            ...theme.shadows.card,
          },
        ]}
      >
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            styles.glowOverlay,
            pulse.glowStyle,
            { borderColor: theme.palette.amber, borderRadius: theme.radii.cardLg },
          ]}
        />
        <Animated.View
          style={[
            styles.earnTileInner,
            pulse.animatedStyle,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radii.cardLg,
            },
          ]}
        >
          <LinearGradient
            colors={[theme.colors.success, theme.palette.pine]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.earnTileIcon}
          >
            <ShoppingCart size={14} color={theme.palette.white} />
          </LinearGradient>
          <ThemedText variant="bodySmallStrong" color="text">
            Order more
          </ThemedText>
          <ThemedText variant="microStrong" style={{ color: theme.palette.gold, marginTop: 2 }}>
            ₵5 / ₹100
          </ThemedText>
          <ThemedText variant="micro" color="textSecondary" style={{ textAlign: 'center', marginTop: 1 }}>
            Per ₹100 spent · all verticals
          </ThemedText>
        </Animated.View>
      </TouchableOpacity>

      {/* Tile 2: Refer Friend */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => handlePress(() => router.push('/refer-earn'))}
        style={[
          styles.earnTileOuter,
          {
            borderRadius: theme.radii.cardLg,
            ...theme.shadows.card,
          },
        ]}
      >
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            styles.glowOverlay,
            pulse.glowStyle,
            { borderColor: theme.palette.amber, borderRadius: theme.radii.cardLg },
          ]}
        />
        <Animated.View
          style={[
            styles.earnTileInner,
            pulse.animatedStyle,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radii.cardLg,
            },
          ]}
        >
          <LinearGradient
            colors={[theme.palette.amber, theme.palette.gold]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.earnTileIcon}
          >
            <Users size={14} color={theme.palette.midnight} />
          </LinearGradient>
          <ThemedText variant="bodySmallStrong" color="text">
            Refer a friend
          </ThemedText>
          <ThemedText variant="microStrong" style={{ color: theme.palette.gold, marginTop: 2 }}>
            ₵50 each
          </ThemedText>
          <ThemedText variant="micro" color="textSecondary" style={{ textAlign: 'center', marginTop: 1 }}>
            + ₹100 wallet bonus too
          </ThemedText>
        </Animated.View>
      </TouchableOpacity>

      {/* Tile 3: Gold Tier Multiplier */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => handlePress(onTierPress)}
        style={[
          styles.earnTileOuter,
          {
            borderRadius: theme.radii.cardLg,
            ...theme.shadows.card,
          },
        ]}
      >
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            styles.glowOverlay,
            pulse.glowStyle,
            { borderColor: theme.palette.amber, borderRadius: theme.radii.cardLg },
          ]}
        />
        <Animated.View
          style={[
            styles.earnTileInner,
            pulse.animatedStyle,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radii.cardLg,
            },
          ]}
        >
          <LinearGradient
            colors={['#C2B5F4', '#6E5BC5']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.earnTileIcon}
          >
            <Star size={14} color={theme.palette.white} />
          </LinearGradient>
          <ThemedText variant="bodySmallStrong" color="text">
            Reach Gold tier
          </ThemedText>
          <ThemedText variant="microStrong" style={{ color: theme.palette.gold, marginTop: 2 }}>
            2× boost
          </ThemedText>
          <ThemedText variant="micro" color="textSecondary" style={{ textAlign: 'center', marginTop: 1 }}>
            Double coins on every order
          </ThemedText>
        </Animated.View>
      </TouchableOpacity>

      {/* Tile 4: Special Promos */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => handlePress(() => toast.show('→ Promo offers', 'success'))}
        style={[
          styles.earnTileOuter,
          {
            borderRadius: theme.radii.cardLg,
            ...theme.shadows.card,
          },
        ]}
      >
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            styles.glowOverlay,
            pulse.glowStyle,
            { borderColor: theme.palette.amber, borderRadius: theme.radii.cardLg },
          ]}
        />
        <Animated.View
          style={[
            styles.earnTileInner,
            pulse.animatedStyle,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radii.cardLg,
            },
          ]}
        >
          <LinearGradient
            colors={[theme.colors.steel, theme.palette.midnight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.earnTileIcon}
          >
            <Zap size={14} color={theme.palette.white} />
          </LinearGradient>
          <ThemedText variant="bodySmallStrong" color="text">
            Special promos
          </ThemedText>
          <ThemedText variant="microStrong" style={{ color: theme.palette.gold, marginTop: 2 }}>
            ₵100+
          </ThemedText>
          <ThemedText variant="micro" color="textSecondary" style={{ textAlign: 'center', marginTop: 1 }}>
            Limited-time weekly drops
          </ThemedText>
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  earnWaysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 16,
  },
  earnTileOuter: {
    width: '48%',
    position: 'relative',
  },
  earnTileInner: {
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  glowOverlay: {
    borderWidth: 2.5,
  },
  earnTileIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
});

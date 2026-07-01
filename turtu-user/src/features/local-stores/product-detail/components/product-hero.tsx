import React, { useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star } from '@/icons';
import type { ProductDetail } from '@/features/local-stores/types';

type Props = {
  product: ProductDetail;
  selectedVariantId: string;
};

export function ProductHero({ product, selectedVariantId }: Props) {
  const theme = useTheme();
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);

  useEffect(() => {
    // Determine target scale and translation based on variant ID (mocking the shrink/grow effect from HTML)
    let targetScale = 1;
    let targetTranslateX = 0;
    
    if (selectedVariantId === '500g') {
      targetScale = 1;
      targetTranslateX = 0;
    } else if (selectedVariantId === '1kg') {
      targetScale = 1.15;
      targetTranslateX = 0;
    } else if (selectedVariantId === '1.5kg') {
      targetScale = 1.30;
      targetTranslateX = 0;
    }

    scale.value = withSpring(targetScale, { damping: 12, stiffness: 90 });
    translateX.value = withSpring(targetTranslateX, { damping: 12, stiffness: 90 });
  }, [selectedVariantId, scale, translateX]);

  const animatedEmojiStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { translateX: translateX.value },
      ],
    };
  });

  return (
    <View style={styles.heroContainer}>
      {/* Background Gradients (simplified for React Native with linear gradient or flat colors) */}
      <View style={[styles.heroBg, { backgroundColor: theme.colors.bgDonut }]} />
      <View style={styles.heroOverlay} />

      {product.hasImage && product.image ? (
        <Image source={product.image} style={styles.heroImage} resizeMode="cover" />
      ) : product.emoji ? (
        <Animated.Text style={[styles.heroEmoji, animatedEmojiStyle]}>
          {product.emoji}
        </Animated.Text>
      ) : (
        <View style={styles.fallbackContent}>
          <View style={[styles.fallbackLogo, { shadowColor: theme.colors.text }]}>
            <ThemedText variant="display" color="primary">{product.storeName[0]}</ThemedText>
          </View>
          <ThemedText variant="h3" style={styles.fallbackName}>{product.storeName}</ThemedText>
          <View style={[styles.fallbackNote, { borderColor: theme.colors.border }]}>
            <ThemedText variant="caption" style={{ fontWeight: '600' }}>📷 Photo coming soon</ThemedText>
          </View>
        </View>
      )}

      {product.isBestseller && (
        <View style={[styles.bestsellerTag, { backgroundColor: theme.colors.text, shadowColor: theme.colors.text }]}>
          <Icon icon={Star} size={12} color="warning" fill={theme.colors.accent} />
          <ThemedText variant="label" style={[styles.bestsellerText, { color: theme.colors.accent }]}>BESTSELLER</ThemedText>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  heroContainer: {
    height: 320,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroBg: {
    ...StyleSheet.absoluteFillObject,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,29,47,0.1)',
  },
  heroEmoji: {
    fontSize: 180,
    textShadowColor: 'rgba(0,29,47,0.30)',
    textShadowOffset: { width: 0, height: 8 },
    textShadowRadius: 24,
    zIndex: 0,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  fallbackContent: {
    alignItems: 'center',
    gap: 12,
    zIndex: 2,
  },
  fallbackLogo: {
    width: 100,
    height: 100,
    backgroundColor: 'white',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 4,
  },
  fallbackName: {
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  fallbackNote: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderStyle: 'dashed',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 100,
  },
  bestsellerTag: {
    position: 'absolute',
    top: 100,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 3,
    zIndex: 5,
  },
  bestsellerText: {
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  heroDots: {
    position: 'absolute',
    bottom: 14 + 20, // Add 20 since info card overlaps
    flexDirection: 'row',
    gap: 4,
    zIndex: 5,
  },
  heroDot: {
    width: 6,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 3,
  },
  heroDotActive: {
    backgroundColor: 'white',
    width: 18,
  },
});

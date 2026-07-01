import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import { Text } from '@/components/themed/themed-text';
import { Icon, Package, ShoppingCart, ShoppingBag } from '@/icons';
import { palette } from '@/theme';
import type { JobType } from '../types';

interface ClassificationBannerProps {
  type: JobType;
  classification: string;
  id: string;
}

export function ClassificationBanner({ type, classification, id }: ClassificationBannerProps) {
  // Render job icon based on type
  const getJobIcon = (jobType: JobType) => {
    switch (jobType) {
      case 'parcel':
        return Package;
      case 'grocery':
      case 'multi':
        return ShoppingCart;
      default:
        return ShoppingBag;
    }
  };

  // Get gradient colors for the classification banner (fully mapped to palette tokens)
  const getGradientColors = (jobType: JobType) => {
    switch (jobType) {
      case 'parcel':
        return { start: palette.infoBorder, end: palette.infoSurface };
      case 'grocery':
      case 'multi':
        return { start: palette.forest, end: palette.pine };
      default:
        return { start: palette.amber, end: palette.gold };
    }
  };

  const colors = getGradientColors(type);

  return (
    <View style={styles.classificationBanner}>
      <View style={StyleSheet.absoluteFill}>
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="banner-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <Stop offset="0%" stopColor={colors.start} />
              <Stop offset="100%" stopColor={colors.end} />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#banner-grad)" />
        </Svg>
      </View>
      <View style={styles.classificationIconWrap}>
        <Icon icon={getJobIcon(type)} color="textOnDark" size="sm" />
      </View>
      <Text variant="bodyStrong" style={styles.classificationText} numberOfLines={1} ellipsizeMode="tail">
        {classification}
      </Text>
      <Text variant="smallStrong" style={styles.classificationTag} numberOfLines={1} ellipsizeMode="tail">
        {id}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  classificationBanner: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    overflow: 'hidden',
  },
  classificationIconWrap: {
    width: 24,
    height: 24,
    borderRadius: 8,
    backgroundColor: palette.whiteOverlayDivider,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    zIndex: 1,
  },
  classificationText: {
    color: palette.white,
    fontSize: 14,
    flex: 1,
    zIndex: 1,
    marginRight: 8,
  },
  classificationTag: {
    color: palette.whiteOverlay85,
    fontSize: 11,
    backgroundColor: palette.whiteOverlayDivider,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    maxWidth: 100,
    zIndex: 1,
    flexShrink: 1,
  },
});

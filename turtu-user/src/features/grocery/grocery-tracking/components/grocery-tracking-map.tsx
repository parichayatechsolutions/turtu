import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Navigation, MapPin } from '@/icons';
import { GroceryTrackingPhase } from '../types';

interface MapProps {
  phase: GroceryTrackingPhase;
}

export function GroceryTrackingMap({ phase }: MapProps) {
  const theme = useTheme();
  const isMapActive = phase === 'out-for-delivery';
  const isCompleted = phase === 'delivered' || phase === 'cancelled';

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.mapBase }, isCompleted && { opacity: 0.5 }]}>
      {/* Light gradient over mapBase for depth */}
      <LinearGradient colors={['rgba(255,255,255,0.3)', 'transparent']} style={StyleSheet.absoluteFill} />
      
      {/* Very subtle grid */}
      <View style={[styles.gridOverlay, { backgroundColor: theme.colors.mapInkOverlay }]} />
      
      {/* Route Line Placeholder */}
      <View style={[styles.routeLine, { borderBottomColor: theme.palette.forest }]} />

      {/* Pins */}
      <View style={[styles.pin, { left: '18%', top: '60%' }]}>
        <View style={[styles.pinIcon, { backgroundColor: theme.palette.midnight, shadowColor: theme.palette.midnight }]}>
          <Icon icon={MapPin} size={14} color={theme.palette.amber} />
        </View>
        <View style={[styles.pinLabel, { backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight }]}>
          <ThemedText style={[styles.pinLabelText, { color: theme.palette.midnight }]}>DARK STORE</ThemedText>
        </View>
      </View>

      <View style={[styles.pin, { left: '78%', top: '60%' }]}>
        <View style={[styles.pinIcon, { backgroundColor: theme.palette.forest, shadowColor: theme.palette.midnight }]}>
          <Icon icon={MapPin} size={14} color={theme.palette.white} />
        </View>
        <View style={[styles.pinLabel, { backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight }]}>
          <ThemedText style={[styles.pinLabelText, { color: theme.palette.midnight }]}>HOME</ThemedText>
        </View>
      </View>

      {/* Partner */}
      {isMapActive && (
        <View style={[styles.partnerWrap, { left: '35%', top: '35%' }]}>
          <View style={[styles.partnerBubble, { backgroundColor: theme.palette.amber, shadowColor: theme.palette.midnight }]}>
            <ThemedText style={{ fontSize: 10, fontWeight: '700', color: theme.palette.midnight }}>Vinay R.</ThemedText>
          </View>
          <View style={[styles.partnerIconBox, { backgroundColor: theme.palette.midnight, borderColor: theme.palette.white, shadowColor: theme.palette.midnight }]}>
            <Icon icon={Navigation} size={16} color={theme.palette.white} fill={theme.palette.white} style={{ transform: [{ rotate: '45deg' }] }} />
          </View>
        </View>
      )}

      {/* Distance */}
      <View style={[styles.distanceBadge, { backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight }]}>
        <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.palette.forest, marginRight: 6 }} />
        <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.palette.midnight }}>1.2 km away</ThemedText>
      </View>

      {!isMapActive && (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.colors.whiteOverlayHeavy, alignItems: 'center', justifyContent: 'center' }]}>
          <ThemedText style={{ fontSize: 12, fontWeight: '600', color: theme.colors.textSecondary }}>
            🚚 Map activates when out for delivery
          </ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 160,
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.1, // Subtle grid-like overlay
  },
  routeLine: {
    position: 'absolute',
    top: '50%',
    left: '20%',
    right: '20%',
    height: 0,
    borderBottomWidth: 2,
    borderStyle: 'dashed',
    transform: [{ translateY: -10 }, { rotate: '-10deg' }],
  },
  pin: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -16 }, { translateY: -40 }],
  },
  pinIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderBottomRightRadius: 0,
    transform: [{ rotate: '-45deg' }],
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  pinLabel: {
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 6,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  pinLabelText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  partnerWrap: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -20 }, { translateY: -40 }],
    zIndex: 10,
  },
  partnerBubble: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100,
    marginBottom: 4,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  partnerIconBox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  distanceBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
    zIndex: 5,
  }
});

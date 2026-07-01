import { useState, useRef, useCallback } from 'react';
import { StyleSheet, View, TouchableOpacity, PanResponder, LayoutChangeEvent } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { SlidersHorizontal } from '@/icons';
import { useToast } from '@/components/ui/toast';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { setOfferFrequency } from '@/features/featuregrowth/Store/PushPreferencesSlice';

interface FrequencyCardProps {
  masterEnabled: boolean;
}

const TICKS = [0, 1, 2, 3, 4, 5];
const MAX_VAL = 5;

export function FrequencyCard({ masterEnabled }: FrequencyCardProps) {
  const theme = useTheme();
  const toast = useToast();
  const dispatch = useDispatch();

  const value = useSelector((state: RootState) => state.pushPreferences.offerFrequency);
  const [trackWidth, setTrackWidth] = useState(0);

  // Refs to avoid stale closures inside PanResponder
  const valueRef = useRef(value);
  const trackWidthRef = useRef(trackWidth);
  const startXRef = useRef(0); // pixel X where finger first landed on the track

  valueRef.current = value;
  trackWidthRef.current = trackWidth;

  const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

  const pixelToVal = (px: number) => {
    const tw = trackWidthRef.current;
    if (tw === 0) return valueRef.current;
    return Math.round(clamp(px / tw, 0, 1) * MAX_VAL);
  };

  const showToast = useCallback((v: number) => {
    toast.show(
      v === 0 ? 'No promotional notifications' : `Max ${v} offer${v > 1 ? 's' : ''} per day`,
      v === 0 ? 'warning' : 'info'
    );
  }, [toast]);

  // Build PanResponder once; refs keep it up-to-date
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: (evt) => {
        // Record exact pixel where finger landed — this is our fixed origin for the drag
        const x = clamp(evt.nativeEvent.locationX, 0, trackWidthRef.current);
        startXRef.current = x;
        const newVal = Math.round((x / (trackWidthRef.current || 1)) * MAX_VAL);
        dispatch(setOfferFrequency(newVal));
        valueRef.current = newVal;
      },

      onPanResponderMove: (_, gs) => {
        // Always compute from the original touch point + cumulative delta
        const newX = clamp(startXRef.current + gs.dx, 0, trackWidthRef.current);
        const newVal = Math.round((newX / (trackWidthRef.current || 1)) * MAX_VAL);
        dispatch(setOfferFrequency(newVal));
        valueRef.current = newVal;
      },

      onPanResponderRelease: (_, gs) => {
        const newX = clamp(startXRef.current + gs.dx, 0, trackWidthRef.current);
        const finalVal = Math.round((newX / (trackWidthRef.current || 1)) * MAX_VAL);
        dispatch(setOfferFrequency(finalVal));
        valueRef.current = finalVal;
        setTimeout(() => {
          showToast(finalVal);
        }, 80);
      },
    })
  ).current;

  const handleTick = (val: number) => {
    dispatch(setOfferFrequency(val));
    valueRef.current = val;
    showToast(val);
  };

  const onTrackLayout = (e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width);
    trackWidthRef.current = e.nativeEvent.layout.width;
  };

  // Thumb position: percentage of track width, clamped to not overflow
  const thumbPct = trackWidth > 0 ? (value / MAX_VAL) * trackWidth : 0;
  const fillPct = (value / MAX_VAL) * 100;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.colors.surface, ...theme.shadows.card },
        !masterEnabled && styles.disabled,
      ]}
      pointerEvents={masterEnabled ? 'auto' : 'none'}
    >
      {/* Header */}
      <View style={styles.topRow}>
        <View style={[styles.iconBox, { backgroundColor: theme.palette.amber }]}>
          <SlidersHorizontal size={18} color={theme.palette.midnight} />
        </View>
        <View style={styles.info}>
          <ThemedText variant="bodySmallStrong" color="text">Max offers per day</ThemedText>
          <ThemedText variant="micro" color="textSecondary" style={{ marginTop: 2 }}>
            Cap how many promotional pings you get
          </ThemedText>
        </View>
        <View style={styles.countWrap}>
          <ThemedText style={{ color: theme.palette.gold, fontSize: 22, fontWeight: '700', lineHeight: 26 }}>
            {value}
          </ThemedText>
          <ThemedText variant="micro" color="textSecondary" style={styles.perDayLabel}>PER DAY</ThemedText>
        </View>
      </View>

      {/* Slider — full touch area via PanResponder */}
      <View
        style={styles.sliderArea}
        {...panResponder.panHandlers}
        onLayout={onTrackLayout}
      >
        {/* Track */}
        <View style={[styles.track, { backgroundColor: theme.colors.border }]}>
          <View
            style={[
              styles.fill,
              { width: `${fillPct}%`, backgroundColor: theme.palette.amber },
            ]}
          />
        </View>
        {/* Thumb — absolutely positioned at pixel offset */}
        <View
          style={[
            styles.thumb,
            {
              left: thumbPct,
              borderColor: theme.palette.gold,
              backgroundColor: theme.colors.surface,
            },
          ]}
          pointerEvents="none"
        />
      </View>

      {/* Tick labels */}
      <View style={styles.ticks}>
        {TICKS.map((t) => (
          <TouchableOpacity key={t} onPress={() => handleTick(t)} style={styles.tick}>
            <ThemedText
              variant="micro"
              style={{
                fontWeight: '600',
                letterSpacing: 0.04,
                color: t === value ? theme.palette.gold : theme.colors.textMuted,
              }}
            >
              {t === MAX_VAL ? '5+' : t.toString()}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, borderRadius: 16, padding: 14, marginBottom: 14 },
  disabled: { opacity: 0.55 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  iconBox: { width: 38, height: 38, borderRadius: 12, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  info: { flex: 1 },
  countWrap: { alignItems: 'flex-end' },
  perDayLabel: { fontSize: 9, fontWeight: '700', letterSpacing: 0.06, textTransform: 'uppercase', marginTop: 2 },

  // Slider area — captures all touch events
  sliderArea: {
    height: 36,
    justifyContent: 'center',
    marginHorizontal: 4,
    marginBottom: 4,
  },
  track: {
    height: 8,
    borderRadius: 100,
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    top: 0, left: 0, bottom: 0,
    borderRadius: 100,
  },
  thumb: {
    position: 'absolute',
    top: '50%',
    marginTop: -11,  // half of 22px thumb height
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2.5,
    marginLeft: -11, // center on the left position
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 4,
  },

  ticks: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 4, marginTop: 4 },
  tick: { alignItems: 'center', paddingVertical: 4, paddingHorizontal: 6 },
});

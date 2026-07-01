import { StyleSheet, View, TouchableOpacity, Dimensions, Image } from 'react-native';
import { useEffect } from 'react';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import type { StoreCategory } from '../../types';
import Animated, { 
  SharedValue,
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  useAnimatedReaction,
  runOnJS,
  withTiming,
  withSequence,
  withRepeat,
} from 'react-native-reanimated';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';

type CategoryGridProps = {
  categories: StoreCategory[];
  onPressCategory: (category: StoreCategory) => void;
  reorderMode?: boolean;
  setScrollEnabled?: (enabled: boolean) => void;
  onReorderComplete?: (newOrder: StoreCategory[]) => void;
};

const SCREEN_WIDTH = Dimensions.get('window').width;
const COLUMNS = 4;
const PADDING = 16;
const GAP = 10;
const TILE_WIDTH = (SCREEN_WIDTH - PADDING * 2 - GAP * (COLUMNS - 1)) / COLUMNS;
const TILE_HEIGHT = 98;

function getPosition(index: number) {
  'worklet';
  return {
    x: (index % COLUMNS) * (TILE_WIDTH + GAP),
    y: Math.floor(index / COLUMNS) * (TILE_HEIGHT + GAP),
  };
}

export function CategoryGrid({ categories, onPressCategory, reorderMode, setScrollEnabled, onReorderComplete }: CategoryGridProps) {
  const positions = useSharedValue(
    Object.assign({}, ...categories.map((c, i) => ({ [c.id]: i })))
  );

  useEffect(() => {
    if (!reorderMode) {
      positions.value = Object.assign({}, ...categories.map((c, i) => ({ [c.id]: i })));
    }
  }, [categories, reorderMode]);

  const onDragEnd = (newPositions: Record<string, number>) => {
    if (onReorderComplete) {
      const newOrder = Object.keys(newPositions).sort((a, b) => newPositions[a] - newPositions[b]);
      const ordered = newOrder.map(id => categories.find(c => c.id === id)!).filter(Boolean);
      onReorderComplete(ordered);
    }
  };

  const containerHeight = Math.ceil(categories.length / COLUMNS) * (TILE_HEIGHT + GAP) - GAP;

  return (
    <View style={[styles.grid, { height: containerHeight }]}>
      {categories.map((cat) => (
        <SortableTile
          key={cat.id}
          id={cat.id}
          category={cat}
          positions={positions}
          reorderMode={!!reorderMode}
          setScrollEnabled={setScrollEnabled}
          onDragEnd={onDragEnd}
          onPress={() => onPressCategory(cat)}
        />
      ))}
    </View>
  );
}

type SortableTileProps = {
  id: string;
  category: StoreCategory;
  positions: SharedValue<Record<string, number>>;
  reorderMode: boolean;
  setScrollEnabled?: (enabled: boolean) => void;
  onDragEnd: (positions: Record<string, number>) => void;
  onPress: () => void;
};

function SortableTile({ id, category, positions, reorderMode, setScrollEnabled, onDragEnd, onPress }: SortableTileProps) {
  const theme = useTheme();
  
  const isDragging = useSharedValue(false);
  const position = getPosition(positions.value[id] || 0);
  const translateX = useSharedValue(position.x);
  const translateY = useSharedValue(position.y);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  
  const rotation = useSharedValue(0);

  useEffect(() => {
    if (reorderMode) {
      rotation.value = withRepeat(
        withSequence(
          withTiming(1.5, { duration: 90 }),
          withTiming(-1.5, { duration: 180 }),
          withTiming(0, { duration: 90 })
        ),
        -1,
        false
      );
    } else {
      rotation.value = withTiming(0, { duration: 90 });
    }
  }, [reorderMode]);

  useAnimatedReaction(
    () => positions.value[id],
    (newIndex, prevIndex) => {
      if (newIndex === undefined) return;
      const newPos = getPosition(newIndex);
      if (!isDragging.value) {
        if (reorderMode && prevIndex !== null && prevIndex !== undefined) {
          translateX.value = withSpring(newPos.x, { damping: 20, stiffness: 200 });
          translateY.value = withSpring(newPos.y, { damping: 20, stiffness: 200 });
        } else {
          translateX.value = newPos.x;
          translateY.value = newPos.y;
        }
      }
    }
  );

  const panGesture = Gesture.Pan()
    .enabled(reorderMode)
    .onStart(() => {
      isDragging.value = true;
      startX.value = translateX.value;
      startY.value = translateY.value;
      if (setScrollEnabled) runOnJS(setScrollEnabled)(false);
    })
    .onUpdate((e) => {
      translateX.value = startX.value + e.translationX;
      translateY.value = startY.value + e.translationY;

      const col = Math.round(translateX.value / (TILE_WIDTH + GAP));
      const row = Math.round(translateY.value / (TILE_HEIGHT + GAP));
      
      const hoveredIndex = Math.max(0, Math.min(Object.keys(positions.value).length - 1, row * COLUMNS + col));
      const currentIndex = positions.value[id];

      if (hoveredIndex !== currentIndex) {
        const newPositions = { ...positions.value };
        const otherId = Object.keys(newPositions).find(k => newPositions[k] === hoveredIndex);
        if (otherId) {
          newPositions[otherId] = currentIndex;
          newPositions[id] = hoveredIndex;
          positions.value = newPositions;
        }
      }
    })
    .onEnd(() => {
      isDragging.value = false;
      const finalPos = getPosition(positions.value[id]);
      translateX.value = withSpring(finalPos.x, { damping: 20, stiffness: 200 });
      translateY.value = withSpring(finalPos.y, { damping: 20, stiffness: 200 });
      if (setScrollEnabled) runOnJS(setScrollEnabled)(true);
      runOnJS(onDragEnd)(positions.value);
    });

  const tapGesture = Gesture.Tap()
    .onEnd(() => {
      runOnJS(onPress)();
    });

  const composed = Gesture.Simultaneous(panGesture, tapGesture);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      position: 'absolute',
      left: 0,
      top: 0,
      width: TILE_WIDTH,
      height: TILE_HEIGHT,
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotation.value}deg` },
        { scale: withSpring(isDragging.value ? 1.05 : 1, { damping: 20, stiffness: 300 }) }
      ],
      zIndex: isDragging.value ? 100 : 1,
    };
  });

  return (
    <GestureDetector gesture={composed}>
      <Animated.View
        style={[
          animatedStyle,
          styles.tile,
          { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text },
          category.storeCount === 0 && styles.tileEmpty,
          reorderMode && styles.reorderActiveTile
        ]}
      >
        <Image source={category.image} style={styles.catImage} resizeMode="contain" />
        {category.isNew && (
          <View style={[styles.newBadge, { backgroundColor: theme.colors.accent }]}>
            <ThemedText style={[styles.newBadgeText, { color: theme.colors.surfaceInverse }]}>NEW</ThemedText>
          </View>
        )}
        <ThemedText 
          style={[styles.catName, category.storeCount === 0 && { color: theme.colors.textSecondary }]}
          numberOfLines={2}
        >
          {category.name}
        </ThemedText>
        <ThemedText 
          variant="smallStrong" 
          color={category.storeCount === 0 ? "danger" : "textSecondary"}
          style={[styles.catCount, category.storeCount === 0 && { fontWeight: '700' }]}
        >
          {category.storeCount ? `${category.storeCount} stores` : 'No stores'}
        </ThemedText>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  grid: {
    marginHorizontal: PADDING,
    position: 'relative',
  },
  tile: {
    borderRadius: 14,
    paddingTop: 10,
    paddingBottom: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderWidth: 1.5,
    borderColor: 'transparent',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  tileEmpty: {
    opacity: 0.8,
  },
  reorderActiveTile: {
    borderStyle: 'dashed',
    borderColor: '#ccc', // A subtle indicator
  },
  catImage: {
    width: 36,
    height: 36,
    marginBottom: 6,
  },
  catName: {
    fontSize: 10.5,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 2,
    lineHeight: 12,
  },
  catCount: {
    fontSize: 9,
    fontWeight: '600',
  },
  newBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    paddingHorizontal: 4,
    paddingVertical: 1.5,
    borderRadius: 3,
    zIndex: 2,
  },
  newBadgeText: {
    fontSize: 7,
    fontWeight: '700',
    letterSpacing: 0.42,
  },
});

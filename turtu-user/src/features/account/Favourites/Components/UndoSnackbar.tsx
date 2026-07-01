import { useEffect, useRef } from 'react';
import { View, Pressable, Animated } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Heart } from '@/icons';
import { useTheme } from '@/theme';

type UndoSnackbarProps = {
  visible: boolean;
  itemName: string;
  onUndo: () => void;
  onDismiss: () => void;
};

const SNACK_DURATION = 5000;

export function UndoSnackbar({ visible, itemName, onUndo, onDismiss }: UndoSnackbarProps) {
  const theme = useTheme();
  const slideAnim = useRef(new Animated.Value(20)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, tension: 65, friction: 8 }),
        Animated.timing(opacityAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start();

      timerRef.current = setTimeout(onDismiss, SNACK_DURATION);
    } else {
      slideAnim.setValue(20);
      opacityAnim.setValue(0);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [visible, slideAnim, opacityAnim, onDismiss]);

  if (!visible) return null;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        bottom: 30,
        left: theme.spacing.lg,
        right: theme.spacing.lg,
        backgroundColor: theme.palette.midnight,
        borderRadius: theme.radii.card,
        paddingVertical: theme.spacing.md,
        paddingHorizontal: theme.spacing.lg,
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.md,
        ...theme.shadows.lg,
        zIndex: 70,
        opacity: opacityAnim,
        transform: [{ translateY: slideAnim }],
      }}
    >
      <Icon icon={Heart} size="sm" color={theme.palette.danger} fill={theme.palette.danger} />

      <View style={{ flex: 1 }}>
        <ThemedText
          variant="body"
          style={{ color: theme.colors.textOnDark }}
          numberOfLines={2}
        >
          <ThemedText variant="bodyStrong" style={{ color: theme.palette.amber }}>
            {itemName}
          </ThemedText>
          {' removed from favourites'}
        </ThemedText>
      </View>

      <Pressable
        onPress={() => {
          if (timerRef.current) clearTimeout(timerRef.current);
          onUndo();
        }}
        style={({ pressed }) => ({
          borderWidth: 1.5,
          borderColor: theme.palette.amberAlpha45,
          borderRadius: theme.radii.pill,
          paddingVertical: theme.spacing.xs + 1,
          paddingHorizontal: theme.spacing.md,
          opacity: pressed ? 0.8 : 1,
        })}
      >
        <ThemedText
          variant="labelStrong"
          style={{
            color: theme.palette.amber,
            letterSpacing: 0.6,
            textTransform: 'uppercase',
          }}
        >
          Undo
        </ThemedText>
      </Pressable>
    </Animated.View>
  );
}

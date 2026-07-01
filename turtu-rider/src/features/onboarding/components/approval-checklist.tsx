/**
 * ApprovalChecklist — verification checklist section.
 * Renders a staggered list of VerifItem rows, each with
 * an icon, name/meta, StatusChip, and optional reject detail + re-upload button.
 */
import React, { useEffect } from 'react';
import { View, Pressable, StyleSheet, type ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { User, Shield, FileText, Car, Bike, Upload } from '@/icons';
import { Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon } from '@/icons';
import { useTheme } from '@/theme';
import { StatusChip } from './approval-indicators';
import type { VerificationItem } from '@/features/onboarding/types';

// Drop-in-from-above entrance — elements appear above their resting position
// and glide smoothly down. Larger initialY = more dramatic entrance.
function useDropInAnimation(delayMs: number, initialY = -40) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(initialY);

  function start() {
    const ease = { duration: 600, easing: Easing.bezier(0.16, 1, 0.3, 1) };
    opacity.value = withDelay(delayMs, withTiming(1, { duration: 350 }));
    translateY.value = withDelay(delayMs, withTiming(0, ease));
  }

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return { start, animatedStyle };
}

// ---------------------------------------------------------------------------
// Icon map
// ---------------------------------------------------------------------------

type AnyIcon = React.ComponentType<{ size: number; color: string; strokeWidth: number }>;

const ITEM_ICON: Record<string, AnyIcon> = {
  profile: User as AnyIcon,
  aadhaar: Shield as AnyIcon,
  dl:      FileText as AnyIcon,
  rc:      Bike as AnyIcon,
  vehicle: Car as AnyIcon,
};

// ---------------------------------------------------------------------------
// VerifItem — single row
// ---------------------------------------------------------------------------

type VerifItemProps = {
  item: VerificationItem;
  onReupload: (key: string) => void;
  delay: number;
};

function VerifItem({ item, onReupload, delay }: VerifItemProps) {
  const theme = useTheme();
  const fade = useDropInAnimation(delay);
  useEffect(() => { fade.start(); }, []);

  const isApproved = item.status === 'approved';
  const isRejected = item.status === 'rejected';

  const icoStyle: ViewStyle = {
    width: 42,
    height: 42,
    borderRadius: theme.radii.card,
    backgroundColor: isApproved
      ? theme.colors.successSurface
      : isRejected
      ? theme.colors.dangerSurface
      : theme.colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  };

  const icoColor = isApproved
    ? theme.palette.forest
    : isRejected
    ? theme.colors.danger
    : theme.palette.steel;

  const IconComp = ITEM_ICON[item.key] ?? FileText;

  return (
    <Animated.View style={fade.animatedStyle}>
      <View
        style={[
          styles.row,
          {
            backgroundColor: theme.colors.surface,
            borderColor: isRejected ? theme.colors.dangerBorder : theme.colors.border,
          },
        ]}
      >
        <View style={icoStyle}>
          <IconComp size={22} color={icoColor} strokeWidth={1.75} />
        </View>

        <View style={{ flex: 1, minWidth: 0 }}>
          <ThemedText style={{ fontSize: 14, fontWeight: '700', color: theme.palette.midnight }}>
            {item.name}
          </ThemedText>
          <ThemedText style={{ fontSize: 11, color: theme.palette.slate, marginTop: 2 }}>
            {item.meta}
          </ThemedText>
        </View>

        <StatusChip status={item.status} />
      </View>

      {isRejected && (
        <View
          style={[
            styles.rejectDetail,
            {
              backgroundColor: theme.colors.dangerSurface,
              borderColor: theme.colors.dangerBorder,
            },
          ]}
        >
          <ThemedText style={{ fontSize: 11.5, color: theme.palette.darkRed, lineHeight: 17 }}>
            <ThemedText style={{ fontWeight: '700', color: theme.colors.danger }}>
              Reason:{' '}
            </ThemedText>
            {item.rejectReason ?? 'Document unclear or expired.'}
          </ThemedText>

          <Pressable
            onPress={() => onReupload(item.key)}
            style={({ pressed }) => [
              styles.reuploadBtn,
              {
                borderColor: theme.colors.danger,
                backgroundColor: theme.colors.surface,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Icon icon={Upload} size="sm" color={theme.colors.danger} />
            <ThemedText style={{ fontSize: 12.5, fontWeight: '700', color: theme.colors.danger }}>
              Re-upload {item.name}
            </ThemedText>
          </Pressable>
        </View>
      )}
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// ApprovalChecklist — public export
// ---------------------------------------------------------------------------

type ApprovalChecklistProps = {
  items: VerificationItem[];
  onReupload: (key: string) => void;
};

export function ApprovalChecklist({ items, onReupload }: ApprovalChecklistProps) {
  const theme = useTheme();

  return (
    <>
      <ThemedText
        style={{
          fontSize: 11,
          fontWeight: '700',
          color: theme.palette.slate,
          letterSpacing: 0.6,
          textTransform: 'uppercase',
          marginTop: 22,
          marginBottom: 11,
        }}
      >
        Verification checklist
      </ThemedText>

      <Stack gap="sm">
        {items.map((item, idx) => (
          <VerifItem
            key={item.key}
            item={item}
            onReupload={onReupload}
            delay={idx * 60 + 150}
          />
        ))}
      </Stack>
    </>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
  },
  rejectDetail: {
    borderRadius: 11,
    borderWidth: 1,
    padding: 11,
    marginTop: 4,
  },
  reuploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    width: '100%',
    height: 42,
    borderWidth: 1.5,
    borderRadius: 11,
    marginTop: 9,
  },
});

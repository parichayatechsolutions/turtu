/**
 * ApprovalTimeline — "What happens next" dark card with a 3-step timeline.
 * ApprovalLockNote — lock/unlock status banner.
 */
import { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { Check, Lock, Unlock } from '@/icons';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon } from '@/icons';
import { useTheme, useFadeUpAnimation } from '@/theme';
import type { ApprovalScreenMode } from '@/features/onboarding/types';

// ---------------------------------------------------------------------------
// TimelineStep — single row inside the dark card
// ---------------------------------------------------------------------------

type DotState = 'done' | 'now' | 'todo';

type TimelineStepProps = {
  dot: DotState;
  name: string;
  desc: string;
  stepNumber: number;
  isLast: boolean;
};

function TimelineStep({ dot, name, desc, stepNumber, isLast }: TimelineStepProps) {
  const theme = useTheme();

  const dotBg =
    dot === 'done'
      ? theme.palette.forest
      : dot === 'now'
      ? theme.palette.amber
      : 'rgba(255,255,255,0.12)';

  const dotColor =
    dot === 'done'
      ? 'white'
      : dot === 'now'
      ? theme.palette.midnight
      : 'rgba(255,255,255,0.5)';

  return (
    <Row gap="md" style={{ position: 'relative', paddingBottom: isLast ? 0 : 14, zIndex: 2 }}>
      {!isLast && (
        <View
          style={{
            position: 'absolute',
            left: 11,
            top: 24,
            bottom: 0,
            width: 2,
            backgroundColor: 'rgba(255,255,255,0.12)',
          }}
        />
      )}

      <View
        style={{
          width: 24,
          height: 24,
          borderRadius: 12,
          backgroundColor: dotBg,
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {dot === 'done' ? (
          <Check size={12} color={dotColor} strokeWidth={2.6} />
        ) : (
          <ThemedText style={{ fontSize: 11, fontWeight: '700', color: dotColor }}>
            {stepNumber}
          </ThemedText>
        )}
      </View>

      <View style={{ flex: 1 }}>
        <ThemedText style={{ fontSize: 13, fontWeight: '600', color: 'white' }}>
          {name}
        </ThemedText>
        <ThemedText
          style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 1, lineHeight: 15.4 }}
        >
          {desc}
        </ThemedText>
      </View>
    </Row>
  );
}

// ---------------------------------------------------------------------------
// ApprovalTimeline
// ---------------------------------------------------------------------------

type ApprovalTimelineProps = { mode: ApprovalScreenMode };

export function ApprovalTimeline({ mode }: ApprovalTimelineProps) {
  const fade = useFadeUpAnimation(300);
  useEffect(() => { fade.start(); }, []);

  const step2Done = mode === 'approved';
  const step3Active = mode === 'approved';

  return (
    <Animated.View style={fade.animatedStyle}>
      <View style={styles.card}>
        <View style={styles.glowOrb} />

        <ThemedText style={styles.sectionLabel}>What happens next</ThemedText>

        <TimelineStep
          dot="done"
          stepNumber={1}
          name="Application submitted"
          desc="All your details are in."
          isLast={false}
        />
        <TimelineStep
          dot={step2Done ? 'done' : 'now'}
          stepNumber={2}
          name={step2Done ? 'Details verified' : 'Team verifies your details'}
          desc={step2Done ? 'All checks passed.' : 'Usually under 24 hours.'}
          isLast={false}
        />
        <TimelineStep
          dot={step3Active ? 'now' : 'todo'}
          stepNumber={3}
          name="Go online & start earning"
          desc="Once approved, your duty toggle unlocks."
          isLast
        />
      </View>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// ApprovalLockNote
// ---------------------------------------------------------------------------

type ApprovalLockNoteProps = { mode: ApprovalScreenMode };

export function ApprovalLockNote({ mode }: ApprovalLockNoteProps) {
  const theme = useTheme();
  const isOk = mode === 'approved';

  const bg = isOk ? theme.colors.successSurface : theme.colors.warningSurface;
  const border = isOk ? theme.colors.successBorder : theme.colors.warningBorder;
  const iconColor = isOk ? theme.palette.forest : theme.palette.gold;
  const textColor = isOk ? theme.palette.pine : '#7A5A05';

  const content =
    mode === 'approved'
      ? {
          strong: "You're all set!",
          rest: ' Your duty toggle is unlocked. Tap below to enter the app and go online.',
        }
      : mode === 'rejected'
      ? {
          strong: 'Still locked.',
          rest: ' Re-upload the rejected document above — your toggle unlocks once everything is approved.',
        }
      : {
          strong: "You can't go online yet.",
          rest: ' The duty toggle unlocks automatically once all your documents and vehicle are approved.',
        };

  return (
    <Row
      align="center"
      gap="md"
      style={[styles.lockNote, { backgroundColor: bg, borderColor: border }]}
    >
      <Icon icon={isOk ? Unlock : Lock} size="md" color={iconColor} />
      <ThemedText style={{ fontSize: 11.5, lineHeight: 17.25, color: textColor, flex: 1 }}>
        <ThemedText style={{ fontWeight: '700', color: textColor }}>{content.strong}</ThemedText>
        {content.rest}
      </ThemedText>
    </Row>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#001D2F',
  },
  glowOrb: {
    position: 'absolute',
    top: -30,
    right: -20,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,192,31,0.28)',
    opacity: 0.8,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    position: 'relative',
    zIndex: 2,
    marginBottom: 13,
  },
  lockNote: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
  },
});

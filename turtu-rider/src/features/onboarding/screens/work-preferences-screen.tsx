import { useState, useMemo } from 'react';
import { View, StyleSheet, Pressable, ScrollView, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Check, Clock, Timer, Sunrise, Sun, Sunset, Moon, Infinity as InfinityIcon } from 'lucide-react-native';

import { Screen, Stack, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button, useToast } from '@/components/ui';
import { useTheme } from '@/theme';
import { RootState } from '@/store';

import { OnboardingHeader } from '../components/onboarding-header';
import { setWorkPreferences, submitApplication } from '../store/onboarding-slice';
import { useSubmitWorkPreferencesMutation } from '../services/onboarding-api';
import { CommitmentType, ShiftType } from '../types';

export function WorkPreferencesScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const { show } = useToast();

  const preferences = useSelector((state: RootState) => state.onboarding.workPreferences);

  const [commitment, setCommitment] = useState<CommitmentType | null>(preferences.commitment);
  const [shifts, setShifts] = useState<ShiftType[]>(preferences.shifts);

  const [submitPrefs, { isLoading }] = useSubmitWorkPreferencesMutation();

  const toggleShift = (shift: ShiftType) => {
    if (shift === 'flexible') {
      if (shifts.includes('flexible')) {
        setShifts([]);
      } else {
        setShifts(['flexible']);
      }
    } else {
      let newShifts = shifts.filter(s => s !== 'flexible');
      if (newShifts.includes(shift)) {
        newShifts = newShifts.filter(s => s !== shift);
      } else {
        newShifts.push(shift);
      }
      setShifts(newShifts);
    }
  };

  const hasAll = commitment !== null && shifts.length > 0;

  const handleSubmit = async () => {
    if (!hasAll) return;

    dispatch(setWorkPreferences({ commitment, shifts }));

    try {
      await submitPrefs({ commitment, shifts }).unwrap();
      const generatedId = 'app_' + Math.random().toString(36).substring(2, 11);
      dispatch(submitApplication(generatedId) as any);
      show('Application submitted — sent to admin', 'success');
      setTimeout(() => router.replace('/(auth)/approval-pending'), 600);
    } catch (error) {
      show('Failed to submit preferences. Try again.', 'warning');
      console.error('Failed to submit preferences:', error);
    }
  };

  const getShiftLabel = (s: ShiftType) => {
    switch (s) {
      case 'morning': return 'Morning';
      case 'afternoon': return 'Afternoon';
      case 'evening': return 'Evening';
      case 'night': return 'Night';
      case 'flexible': return 'Flexible';
    }
  };

  const getCommitmentLabel = (c: CommitmentType | null) => {
    switch (c) {
      case 'fulltime': return 'Full-time';
      case 'parttime': return 'Part-time';
      default: return '—';
    }
  };

  return (
    <Screen padding="none" edges={['bottom']} style={{ backgroundColor: theme.colors.background }}>
      <OnboardingHeader
        title="How you'll ride"
        subtitle="Step 4 of 4 · Work preferences"
        currentStep={4}
        totalSteps={4}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText variant="h1" style={{ fontSize: 21, fontWeight: '500', color: theme.palette.midnight, letterSpacing: -0.01 }}>Set your schedule</ThemedText>
        <ThemedText style={{ fontSize: 12.5, color: theme.palette.slate, marginTop: 4, lineHeight: 18.75 }}>
          You can change this anytime. It helps us send you jobs that fit your routine.
        </ThemedText>

        <ThemedText style={{ fontSize: 12, fontWeight: '700', color: theme.palette.midnight, marginTop: 24, marginBottom: 4 }}>
          Commitment <ThemedText style={{ color: theme.colors.danger }}>*</ThemedText>
        </ThemedText>
        <ThemedText style={{ fontSize: 11.5, color: theme.palette.slate, marginBottom: 11 }}>
          Choose how much you plan to ride with Turtu.
        </ThemedText>

        <View style={{ flexDirection: 'row', gap: 11 }}>
          <Pressable
            style={[styles.commitCard, commitment === 'fulltime' && styles.commitCardActive, { borderColor: commitment === 'fulltime' ? theme.palette.forest : theme.colors.border }]}
            onPress={() => setCommitment('fulltime')}
          >
            {commitment === 'fulltime' && (
              <View style={[styles.commitCheck, { backgroundColor: theme.palette.forest }]}>
                <Check size={14} color="white" strokeWidth={3} />
              </View>
            )}
            <View style={[styles.commitIco, { backgroundColor: commitment === 'fulltime' ? theme.palette.forest : theme.palette.paper }]}>
              <Clock size={24} color={commitment === 'fulltime' ? 'white' : theme.palette.steel} />
            </View>
            <ThemedText style={{ fontSize: 15, fontWeight: '700', color: theme.palette.midnight }}>Full-time</ThemedText>
            <ThemedText style={{ fontSize: 11, color: theme.palette.slate, marginTop: 3, lineHeight: 15.4 }}>5+ hours a day, most days</ThemedText>
          </Pressable>

          <Pressable
            style={[styles.commitCard, commitment === 'parttime' && styles.commitCardActive, { borderColor: commitment === 'parttime' ? theme.palette.forest : theme.colors.border }]}
            onPress={() => setCommitment('parttime')}
          >
            {commitment === 'parttime' && (
              <View style={[styles.commitCheck, { backgroundColor: theme.palette.forest }]}>
                <Check size={14} color="white" strokeWidth={3} />
              </View>
            )}
            <View style={[styles.commitIco, { backgroundColor: commitment === 'parttime' ? theme.palette.forest : theme.palette.paper }]}>
              <Timer size={24} color={commitment === 'parttime' ? 'white' : theme.palette.steel} />
            </View>
            <ThemedText style={{ fontSize: 15, fontWeight: '700', color: theme.palette.midnight }}>Part-time</ThemedText>
            <ThemedText style={{ fontSize: 11, color: theme.palette.slate, marginTop: 3, lineHeight: 15.4 }}>A few hours, when you're free</ThemedText>
          </Pressable>
        </View>

        <ThemedText style={{ fontSize: 12, fontWeight: '700', color: theme.palette.midnight, marginTop: 24, marginBottom: 4 }}>
          Preferred shift <ThemedText style={{ color: theme.colors.danger }}>*</ThemedText>
        </ThemedText>
        <ThemedText style={{ fontSize: 11.5, color: theme.palette.slate, marginBottom: 11 }}>
          Pick one or more — we'll prioritise jobs in these windows.
        </ThemedText>

        <View style={{ gap: 10 }}>
          {[
            { id: 'morning', label: 'Morning', time: '6:00 AM – 12:00 PM', icon: Sunrise },
            { id: 'afternoon', label: 'Afternoon', time: '12:00 PM – 5:00 PM', icon: Sun },
            { id: 'evening', label: 'Evening', time: '5:00 PM – 10:00 PM', icon: Sunset, tag: 'PEAK' },
            { id: 'night', label: 'Night', time: '10:00 PM – 2:00 AM', icon: Moon },
            { id: 'flexible', label: 'Flexible', time: 'Any time — surprise me', icon: InfinityIcon },
          ].map((shift) => {
            const isSelected = shifts.includes(shift.id as ShiftType);
            const IconComp = shift.icon;

            return (
              <Pressable
                key={shift.id}
                style={[styles.shiftChip, isSelected && styles.shiftChipActive, { borderColor: isSelected ? theme.palette.forest : theme.colors.border }]}
                onPress={() => toggleShift(shift.id as ShiftType)}
              >
                <View style={[styles.shiftIco, { backgroundColor: isSelected ? theme.palette.amber : theme.palette.paper }]}>
                  <IconComp size={22} color={isSelected ? theme.palette.midnight : theme.palette.steel} />
                </View>
                <View style={{ flex: 1 }}>
                  <Row align="center">
                    <ThemedText style={{ fontSize: 14, fontWeight: '700', color: theme.palette.midnight }}>{shift.label}</ThemedText>
                    {shift.tag && (
                      <View style={[styles.shiftTag, { backgroundColor: '#FEF7E6' }]}>
                        <ThemedText style={{ fontSize: 9.5, fontWeight: '700', color: theme.palette.gold, letterSpacing: 0.3 }}>{shift.tag}</ThemedText>
                      </View>
                    )}
                  </Row>
                  <ThemedText style={{ fontSize: 11.5, color: theme.palette.slate, marginTop: 1, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' }}>
                    {shift.time}
                  </ThemedText>
                </View>
                <View style={[styles.shiftBox, isSelected && { backgroundColor: theme.palette.forest, borderColor: theme.palette.forest }, { borderColor: theme.colors.border }]}>
                  {isSelected && <Check size={14} color="white" strokeWidth={3} />}
                </View>
              </Pressable>
            );
          })}
        </View>

        {hasAll && (
          <View style={[styles.summary, { backgroundColor: theme.palette.midnight }]}>
            <View style={[styles.summaryGlow, { backgroundColor: 'rgba(0,141,103,0.4)' }]} />
            <ThemedText style={{ fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.6)', letterSpacing: 0.8, textTransform: 'uppercase' }}>
              Your preferences
            </ThemedText>
            <Row align="center" justify="space-between" style={{ marginTop: 11 }}>
              <ThemedText style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>Commitment</ThemedText>
              <ThemedText style={{ fontSize: 13, fontWeight: '700', color: theme.palette.amber }}>
                {getCommitmentLabel(commitment)}
              </ThemedText>
            </Row>
            <Row align="center" justify="space-between" style={{ marginTop: 11 }}>
              <ThemedText style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>Preferred shifts</ThemedText>
              <ThemedText style={{ fontSize: 13, fontWeight: '700', color: theme.palette.amber, maxWidth: 200, textAlign: 'right' }}>
                {shifts.map(getShiftLabel).join(', ')}
              </ThemedText>
            </Row>
          </View>
        )}
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.bottomCta, { borderTopColor: theme.colors.border, paddingBottom: Math.max(insets.bottom, 20) }]}>
        <Button
          title={hasAll ? "Finish setup" : "Choose your preferences"}
          size="lg"
          fullWidth
          disabled={!hasAll}
          loading={isLoading}
          onPress={handleSubmit}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: {
    padding: 20,
    paddingBottom: 140, // Ensure enough padding so inputs clear the absolute CTA
  },
  groupLabel: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  commitCard: {
    flex: 1,
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderRadius: 15,
    padding: 16,
    paddingHorizontal: 14,
    position: 'relative',
  },
  commitCardActive: {
    backgroundColor: '#DEF3DF',
  },
  commitIco: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  commitCheck: {
    position: 'absolute',
    top: 11,
    right: 11,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  shiftChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderRadius: 14,
    padding: 13,
    paddingHorizontal: 14,
  },
  shiftChipActive: {
    backgroundColor: '#DEF3DF',
  },
  shiftIco: {
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shiftBox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shiftTag: {
    paddingVertical: 3,
    paddingHorizontal: 7,
    borderRadius: 999,
    marginLeft: 6,
  },
  summary: {
    borderRadius: 16,
    padding: 16,
    marginTop: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  summaryGlow: {
    position: 'absolute',
    top: -30,
    right: -20,
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  bottomCta: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 14,
    backgroundColor: 'white',
    borderTopWidth: 1,
  },
});

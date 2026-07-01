import { useState, useMemo, useRef, useEffect } from 'react';
import { View, StyleSheet, Pressable, Platform, TextInput as RNTextInput, Keyboard } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { ArrowRight } from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';

import { Screen, Stack, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { TextInput } from '@/components/ui/text-input';
import { useToast } from '@/components/ui/toast';
import { useTheme } from '@/theme';
import { OnboardingHeader } from '../components/onboarding-header';
import { VehicleTypeCard } from '../components/vehicle-type-card';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setVehicleDetails } from '../store/onboarding-slice';
import { useSubmitVehicleMutation } from '../services/onboarding-api';
import { VehicleType } from '../types';

const VEHICLE_TYPES: Array<{ type: VehicleType; title: string; description: string }> = [
  { type: 'bike', title: 'Motorcycle', description: 'Petrol two-wheeler' },
  { type: 'scooter', title: 'Scooter', description: 'Geared / non-geared' },
  { type: 'ebike', title: 'E-bike', description: 'Electric two-wheeler' },
  { type: 'bicycle', title: 'Bicycle', description: 'No registration needed' },
];

const formatRegNumber = (val: string) => {
  const cleaned = val.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (cleaned.length <= 2) return cleaned;
  if (cleaned.length <= 4) return `${cleaned.slice(0, 2)} ${cleaned.slice(2)}`;

  const stateRto = `${cleaned.slice(0, 2)} ${cleaned.slice(2, 4)}`;
  const remainder = cleaned.slice(4);
  const lettersMatch = remainder.match(/^[A-Z]+/);

  if (lettersMatch) {
    const letters = lettersMatch[0].slice(0, 3);
    const numbers = remainder.slice(letters.length).slice(0, 4);
    return `${stateRto} ${letters}${numbers ? ' ' + numbers : ''}`;
  } else {
    const numbers = remainder.slice(0, 4);
    return `${stateRto} ${numbers}`;
  }
};

function RingAnimation() {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.7);

  useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.3, { duration: 2000, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
    opacity.value = withRepeat(
      withTiming(0, { duration: 2000, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          top: -7,
          left: -7,
          right: -7,
          bottom: -7,
          borderWidth: 2,
          borderColor: 'rgba(255,192,31,0.4)',
          borderRadius: 999,
        },
        animatedStyle,
      ]}
    />
  );
}

export function VehicleScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const vehicleState = useAppSelector((state) => state.onboarding.vehicle);
  const { show } = useToast();

  const [submitVehicle, { isLoading }] = useSubmitVehicleMutation();

  const [type, setTypeState] = useState<VehicleType | null>(vehicleState.type);

  const setType = (t: VehicleType | null) => {
    setTypeState(t);
    if (t) {
      const typeObj = VEHICLE_TYPES.find(v => v.type === t);
      if (typeObj) show(`${typeObj.title} selected`);
    }
  };

  const [regNum, setRegNum] = useState(vehicleState.registrationNumber);
  const [make, setMake] = useState(vehicleState.make);
  const [model, setModel] = useState(vehicleState.model);
  const [submitted, setSubmitted] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSub = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow', () => setKeyboardVisible(true));
    const hideSub = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide', () => setKeyboardVisible(false));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const makeRef = useRef<RNTextInput>(null);
  const modelRef = useRef<RNTextInput>(null);

  // Validation
  const needsReg = type && type !== 'bicycle';
  const regOk = !needsReg || regNum.replace(/\s/g, '').length >= 8;
  const isValid = type && regOk && make.trim().length > 0 && model.trim().length > 0;

  const handleSubmit = async () => {
    Keyboard.dismiss();
    if (!isValid) return;

    const payload = {
      type,
      registrationNumber: needsReg ? regNum : '',
      make: make.trim(),
      model: model.trim(),
    };

    dispatch(setVehicleDetails(payload));

    try {
      await submitVehicle(payload).unwrap();
      setSubmitted(true);
      show('Request sent to admin for approval', 'success');
    } catch (error) {
      show('Failed to submit vehicle. Try again.', 'warning');
      console.error('Failed to submit vehicle:', error);
    }
  };

  if (submitted) {
    return (
      <Screen padding="none" style={{ backgroundColor: theme.palette.paper }}>
        <View style={styles.submittedOverlay}>
          <View style={[styles.subIconWrap, { backgroundColor: '#FEF7E6' }]}>
            <RingAnimation />
            <Svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <Circle cx="12" cy="12" r="9" stroke={theme.palette.gold} strokeWidth="2" />
              <Path d="M12 7.5v5l3 2" stroke={theme.palette.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </View>

          <ThemedText variant="h1" style={{ fontSize: 24, fontWeight: '500', marginBottom: 8, textAlign: 'center', color: theme.palette.midnight }}>Sent for approval</ThemedText>
          <ThemedText style={{ fontSize: 13.5, textAlign: 'center', lineHeight: 21, maxWidth: 280, color: theme.palette.slate }}>
            Your vehicle details are with our verification team. We'll notify you once they're approved — usually within 24 hours.
          </ThemedText>

          <View style={[styles.subCard, { borderColor: theme.colors.border }]}>
            <Row align="center" style={styles.subRow}>
              <ThemedText style={{ fontSize: 12, color: theme.palette.slate }}>Vehicle</ThemedText>
              <ThemedText style={{ fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace', fontSize: 12.5, fontWeight: '700', color: theme.palette.midnight }}>
                {make} {model}
              </ThemedText>
            </Row>
            {needsReg && (
              <Row align="center" style={[styles.subRow, { borderTopWidth: 1, borderTopColor: theme.colors.border }]}>
                <ThemedText style={{ fontSize: 12, color: theme.palette.slate }}>Registration</ThemedText>
                <ThemedText style={{ fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace', fontSize: 12.5, fontWeight: '700', color: theme.palette.midnight }}>
                  {regNum}
                </ThemedText>
              </Row>
            )}
            <Row align="center" style={[styles.subRow, { borderTopWidth: 1, borderTopColor: theme.colors.border }]}>
              <ThemedText style={{ fontSize: 12, color: theme.palette.slate }}>Status</ThemedText>
              <View style={[styles.subStatusBadge, { backgroundColor: '#FEF7E6' }]}>
                <ThemedText style={{ fontSize: 11, color: theme.palette.gold, fontWeight: '700' }}>Pending review</ThemedText>
              </View>
            </Row>
          </View>

          <Button
            title="Continue to work preferences"
            size="lg"
            fullWidth
            onPress={() => router.push('/(auth)/onboarding/work-preferences')}
            rightIcon={ArrowRight}
            style={{ marginTop: 24 }}
          />
        </View>
      </Screen>
    );
  }

  return (
    <Screen padding="none" edges={['bottom']} style={{ backgroundColor: theme.colors.background }}>
      <OnboardingHeader
        title="Your vehicle"
        subtitle="Step 3 of 4 · Vehicle details"
        currentStep={3}
        totalSteps={4}
      />

      <KeyboardAwareScrollView
        style={[styles.flex, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
        extraScrollHeight={20}
      >
        <ThemedText variant="h1" style={{ letterSpacing: -0.24, fontSize: 21 }}>Tell us what you ride</ThemedText>
        <ThemedText variant="small" color="textMuted" style={{ marginTop: 4, lineHeight: 18 }}>
          These details are matched against your RC and verified by our team.
        </ThemedText>

        <ThemedText variant="caption" style={styles.groupLabel}>
          VEHICLE TYPE <ThemedText color="danger">*</ThemedText>
        </ThemedText>

        <View style={styles.typeGrid}>
          {VEHICLE_TYPES.map((v) => (
            <View key={v.type} style={{ width: '48%', marginBottom: 11 }}>
              <VehicleTypeCard
                type={v.type}
                title={v.title}
                description={v.description}
                selected={type === v.type}
                onSelect={() => {
                  setType(v.type);
                  if (v.type === 'bicycle') setRegNum('');
                }}
              />
            </View>
          ))}
        </View>

        {needsReg && (
          <View style={{ marginTop: 14 }}>
            <ThemedText variant="caption" style={styles.groupLabel}>
              REGISTRATION NUMBER <ThemedText color="danger">*</ThemedText>
            </ThemedText>
            <TextInput
              placeholder="e.g. KA 01 AB 1234"
              value={regNum}
              onChangeText={(text) => setRegNum(formatRegNumber(text))}
              autoCapitalize="characters"
              maxLength={14}
              style={{ fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace', fontSize: 16, fontWeight: '700', letterSpacing: 1.5 }}
              returnKeyType="next"
              onSubmitEditing={() => setTimeout(() => makeRef.current?.focus(), 100)}
              blurOnSubmit={false}
            />
            <ThemedText variant="caption" color="textMuted" style={{ marginTop: 6 }}>
              Enter exactly as printed on your RC.
            </ThemedText>
          </View>
        )}

        <ThemedText variant="caption" style={[styles.groupLabel, { marginTop: 22 }]}>
          MAKE & MODEL <ThemedText color="danger">*</ThemedText>
        </ThemedText>
        <Row gap="md">
          <View style={{ flex: 1 }}>
            <ThemedText variant="bodySmallStrong" style={styles.fieldLabel}>Make</ThemedText>
            <TextInput
              ref={makeRef}
              placeholder="e.g. Honda"
              value={make}
              onChangeText={setMake}
              returnKeyType="next"
              onSubmitEditing={() => setTimeout(() => modelRef.current?.focus(), 100)}
              blurOnSubmit={false}
            />
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText variant="bodySmallStrong" style={styles.fieldLabel}>Model</ThemedText>
            <TextInput
              ref={modelRef}
              placeholder="e.g. Activa 6G"
              value={model}
              onChangeText={setModel}
              returnKeyType="done"
              onSubmitEditing={() => setTimeout(handleSubmit, 100)}
            />
          </View>
        </Row>

        <View style={[styles.approveNote, { borderColor: '#F6DFA0' }]}>
          <View style={styles.approveIco}>
            <Svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <Circle cx="12" cy="12" r="9" stroke={theme.palette.gold} strokeWidth="2" />
              <Path d="M12 7.5v5l3 2" stroke={theme.palette.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </View>
          <ThemedText variant="caption" style={{ color: '#7A5A05', lineHeight: 18, flex: 1 }}>
            <ThemedText variant="caption" style={{ color: theme.palette.gold, fontWeight: '700' }}>Admin approval required. </ThemedText>
            Your vehicle details are reviewed against your RC by the Turtu team before you can start riding. This usually takes under 24 hours.
          </ThemedText>
        </View>
      </KeyboardAwareScrollView>

      {/* Bottom CTA */}
      {!isKeyboardVisible && (
        <View style={[styles.bottomCta, { borderTopColor: theme.colors.border, paddingBottom: Math.max(insets.bottom, 20) }]}>
          <Button
            title="Submit for approval"
            size="lg"
            fullWidth
            disabled={!isValid}
            loading={isLoading}
            onPress={handleSubmit}
          />
        </View>
      )}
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
    letterSpacing: 1.2,
    marginTop: 22,
    marginBottom: 10,
  },
  fieldLabel: {
    marginBottom: 7,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  approveNote: {
    flexDirection: 'row',
    gap: 9,
    backgroundColor: '#FEF7E6',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginTop: 22,
  },
  approveIco: {
    marginTop: 1,
  },
  bottomCta: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  submittedOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
  },
  subIconWrap: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  subCard: {
    width: '100%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginTop: 22,
  },
  subRow: {
    justifyContent: 'space-between',
    paddingVertical: 7,
  },
  subStatusBadge: {
    paddingVertical: 3,
    paddingHorizontal: 9,
    borderRadius: 99,
  },
});

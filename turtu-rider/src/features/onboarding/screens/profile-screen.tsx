import { useState, useMemo, useRef, useEffect } from 'react';
import { View, StyleSheet, Pressable, Platform, TextInput as RNTextInput, Keyboard } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Camera, Image as ImageIcon, Phone, ArrowRight } from 'lucide-react-native';

import { Screen, Stack, Row, Card, Divider } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button, TextInput, BottomSheet, useToast } from '@/components/ui';
import { Icon } from '@/icons';
import { useTheme } from '@/theme';

import { OnboardingHeader } from '../components/onboarding-header';
import { PhotoUploader } from '../components/photo-uploader';
import { useUpdateProfileMutation } from '../services/onboarding-api';

import { useAppDispatch } from '@/store/hooks';
import { completeOnboarding } from '@/features/auth/store/auth-slice';
import { setProfile } from '../store/onboarding-slice';

export function ProfileScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { show } = useToast();
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  const dobRef = useRef<RNTextInput>(null);
  const ecNameRef = useRef<RNTextInput>(null);
  const ecPhoneRef = useRef<RNTextInput>(null);

  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [ecName, setEcName] = useState('');
  const [ecPhone, setEcPhone] = useState('');
  const [photoSelected, setPhotoSelected] = useState(false);
  const [photoUri, setPhotoUri] = useState<string>();

  const [showPhotoSheet, setShowPhotoSheet] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSub = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow', () => setKeyboardVisible(true));
    const hideSub = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide', () => setKeyboardVisible(false));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleTakePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') return show('Camera permission is required.', 'warning');

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
      });

      if (!result.canceled) {
        setPhotoUri(result.assets[0].uri);
        setPhotoSelected(true);
        show('Photo captured successfully', 'success');
      }
    } catch (error) {
      console.log('Error taking photo:', error);
    } finally {
      setShowPhotoSheet(false);
    }
  };

  const handlePickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') return show('Gallery permission is required.', 'warning');

      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
      });

      if (!result.canceled) {
        setPhotoUri(result.assets[0].uri);
        setPhotoSelected(true);
        show('Photo selected from gallery', 'success');
      }
    } catch (error) {
      console.log('Error picking image:', error);
    } finally {
      setShowPhotoSheet(false);
    }
  };

  const handleDobChange = (text: string) => {
    let cleaned = text.replace(/\D/g, '');
    if (cleaned.length > 8) cleaned = cleaned.slice(0, 8);

    let formatted = cleaned;
    if (cleaned.length > 4) {
      formatted = `${cleaned.slice(0, 2)} / ${cleaned.slice(2, 4)} / ${cleaned.slice(4)}`;
    } else if (cleaned.length > 2) {
      formatted = `${cleaned.slice(0, 2)} / ${cleaned.slice(2)}`;
    }
    setDob(formatted);
  };

  const dobError = useMemo(() => {
    if (dob.length > 0 && dob.length < 14) return 'Please enter a complete date (DD / MM / YYYY).';
    if (dob.length === 14) {
      const parts = dob.split(' / ');
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10);
      const year = parseInt(parts[2], 10);

      if (month < 1 || month > 12) return 'Invalid month.';
      if (day < 1 || day > 31) return 'Invalid day.';

      const date = new Date(year, month - 1, day);
      if (date.getFullYear() !== year || date.getMonth() + 1 !== month || date.getDate() !== day) {
        return 'Invalid date.';
      }

      const today = new Date();
      let age = today.getFullYear() - year;
      const m = today.getMonth() - (month - 1);
      if (m < 0 || (m === 0 && today.getDate() < day)) {
        age--;
      }

      if (age < 18) return 'You must be 18 or older to ride.';
    }
    return undefined;
  }, [dob]);

  // Validation
  const isNameValid = fullName.length >= 2 || fullName.length === 0;

  let ecPhoneError: string | undefined;
  if (ecPhone.length > 0) {
    if (/^[0-5]/.test(ecPhone)) {
      ecPhoneError = 'Invalid mobile number.';
    } else if (ecPhone.length !== 10) {
      ecPhoneError = 'Emergency contact must be 10 digits.';
    }
  }

  const isEcPhoneValid = ecPhone.length === 0 || ecPhoneError === undefined;
  const isValid = fullName.length >= 2 && dob.length === 14 && !dobError && ecName.length > 0 && ecPhone.length === 10 && ecPhoneError === undefined;

  const initials = useMemo(() => {
    if (!fullName) return '';
    const parts = fullName.split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return fullName.substring(0, 2).toUpperCase();
  }, [fullName]);

  const dispatch = useAppDispatch();

  const handleContinue = async () => {
    Keyboard.dismiss();
    if (!isValid) return;

    try {
      await updateProfile({
        fullName,
        dob,
        photoUrl: photoUri,
        emergencyContactName: ecName,
        emergencyContactPhone: ecPhone,
      }).unwrap();

      dispatch(
        setProfile({
          fullName,
          dob,
          photoUrl: photoUri,
          emergencyContactName: ecName,
          emergencyContactPhone: ecPhone,
        })
      );

      show('Profile saved successfully', 'success');
      setTimeout(() => router.push('/(auth)/onboarding/documents'), 600);
    } catch (error) {
      show('Failed to save profile. Try again.', 'warning');
      console.error('Failed to update profile:', error);
    }
  };

  return (
    <Screen padding="none" edges={['bottom']} style={{ backgroundColor: theme.colors.background }}>
      {/* Top Nav */}
      <OnboardingHeader
        title="Set up your profile"
        subtitle="Tell us about you"
        currentStep={1}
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
        <ThemedText variant="h1" style={{ letterSpacing: -0.24 }}>Your details</ThemedText>
        <ThemedText variant="small" color="textMuted" style={{ marginTop: 4 }}>
          This is how customers and the Turtu team will recognise you.
        </ThemedText>

        <PhotoUploader
          initials={photoSelected && !photoUri ? initials : undefined}
          photoUrl={photoUri}
          onPress={() => setShowPhotoSheet(true)}
        />

        <Stack gap="lg" style={{ marginTop: 18 }}>
          <View>
            <ThemedText variant="bodySmallStrong" style={styles.label}>
              Full name <ThemedText variant="bodySmallStrong" color="danger">*</ThemedText>
            </ThemedText>
            <TextInput
              placeholder="As per your ID"
              value={fullName}
              onChangeText={setFullName}
              error={!isNameValid ? 'Please enter your full name (at least 2 characters).' : undefined}
              returnKeyType="next"
              onSubmitEditing={() => setTimeout(() => dobRef.current?.focus(), 100)}
              blurOnSubmit={false}
            />
          </View>

          <View>
            <ThemedText variant="bodySmallStrong" style={styles.label}>
              Date of birth <ThemedText variant="bodySmallStrong" color="danger">*</ThemedText>
            </ThemedText>
            <TextInput
              ref={dobRef}
              placeholder="DD / MM / YYYY"
              value={dob}
              onChangeText={handleDobChange}
              keyboardType="numeric"
              maxLength={14}
              style={{ fontFamily: 'monospace' }}
              error={dobError}
              returnKeyType="next"
              onSubmitEditing={() => setTimeout(() => ecNameRef.current?.focus(), 100)}
              blurOnSubmit={false}
            />
            <ThemedText variant="caption" color="textMuted" style={{ marginTop: 6 }}>
              You must be 18 or older to ride with Turtu.
            </ThemedText>
          </View>

          <View style={[styles.ecBlock, { borderColor: theme.colors.border }]}>
            <Row align="flex-start" gap="md">
              <View style={[styles.ecIconBadge, { backgroundColor: '#FEF2F2' }]}>
                <Icon icon={Phone} color={theme.colors.danger} size="sm" />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText variant="bodyStrong">
                  Emergency contact <ThemedText color="danger">*</ThemedText>
                </ThemedText>
                <ThemedText variant="caption" color="textMuted" style={{ marginTop: 2, lineHeight: 18 }}>
                  We'll reach this person if you ever trigger SOS while on a delivery.
                </ThemedText>
              </View>
            </Row>

            <Stack gap="lg" style={{ marginTop: 16 }}>
              <View>
                <ThemedText variant="bodySmallStrong" style={styles.label}>
                  Contact name <ThemedText variant="bodySmallStrong" color="danger">*</ThemedText>
                </ThemedText>
                <TextInput
                  ref={ecNameRef}
                  placeholder="e.g. Lakshmi (wife)"
                  value={ecName}
                  onChangeText={setEcName}
                  returnKeyType="next"
                  onSubmitEditing={() => setTimeout(() => ecPhoneRef.current?.focus(), 100)}
                  blurOnSubmit={false}
                />
              </View>

              <View>
                <ThemedText variant="bodySmallStrong" style={styles.label}>
                  Contact number <ThemedText variant="bodySmallStrong" color="danger">*</ThemedText>
                </ThemedText>
                <TextInput
                  ref={ecPhoneRef}
                  placeholder="Mobile number"
                  value={ecPhone}
                  onChangeText={setEcPhone}
                  keyboardType="phone-pad"
                  maxLength={10}
                  error={ecPhoneError}
                  returnKeyType="done"
                  onSubmitEditing={() => setTimeout(handleContinue, 100)}
                  leftAccessory={
                    <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 16 }}>
                      <ThemedText variant="bodyStrong" style={{ fontSize: 16 }}>+91</ThemedText>
                      <View style={{ width: 1, height: 24, backgroundColor: theme.colors.border, marginLeft: 12, marginRight: -4 }} />
                    </View>
                  }
                />
              </View>
            </Stack>
          </View>
        </Stack>
      </KeyboardAwareScrollView>

      {/* Bottom CTA */}
      {!isKeyboardVisible && (
        <View style={[styles.bottomCta, { borderTopColor: theme.colors.border, paddingBottom: Math.max(insets.bottom, 20) }]}>
          <Button
            title={isLoading ? "Saving..." : (isValid ? "Continue to documents" : "Continue")}
            size="lg"
            fullWidth
            disabled={!isValid}
            loading={isLoading}
            onPress={handleContinue}
            rightIcon={isLoading ? undefined : ArrowRight}
          />
        </View>
      )}

      <BottomSheet
        visible={showPhotoSheet}
        onClose={() => setShowPhotoSheet(false)}
        title="Add profile photo"
      >
        <Stack gap="sm">
          <Pressable
            style={[styles.srcOpt, { borderColor: theme.colors.border }]}
            onPress={handleTakePhoto}
          >
            <View style={[styles.srcIco, { backgroundColor: theme.palette.frost }]}>
              <Icon icon={Camera} color={theme.palette.forest} size="md" />
            </View>
            <View>
              <ThemedText variant="bodyStrong">Take a photo</ThemedText>
              <ThemedText variant="caption" color="textMuted">Use your camera</ThemedText>
            </View>
          </Pressable>

          <Pressable
            style={[styles.srcOpt, { borderColor: theme.colors.border }]}
            onPress={handlePickImage}
          >
            <View style={[styles.srcIco, { backgroundColor: theme.palette.frost }]}>
              <Icon icon={ImageIcon} color={theme.palette.forest} size="md" />
            </View>
            <View>
              <ThemedText variant="bodyStrong">Choose from gallery</ThemedText>
              <ThemedText variant="caption" color="textMuted">Pick an existing photo</ThemedText>
            </View>
          </Pressable>
        </Stack>
      </BottomSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: {
    padding: 20,
    paddingBottom: 140, // Ensure enough padding so inputs clear the absolute CTA
  },
  label: {
    fontWeight: '600',
    marginBottom: 7,
  },
  ecBlock: {
    marginTop: 10,
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 16,
  },
  ecIconBadge: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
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
  srcOpt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderWidth: 1.5,
    borderRadius: 14,
  },
  srcIco: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

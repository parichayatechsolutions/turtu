import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, TextInput, ActivityIndicator, Image, Alert, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '@/components/layout/screen';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Camera, ChevronRight, Copy, AlertTriangle, ShieldCheck, Mail, ChevronDown, Phone, Trash2, Calendar } from '@/icons';
import { useTheme } from '@/theme';
import { useToast } from '@/components/ui/toast';
import { PhotoSheet, DobSheet, PhoneModal, EmailModal, DeleteAccountModal } from '../Components/EditProfileModals';

// Mock initial data
const INITIAL_DATA = {
  firstName: 'Arjun',
  lastName: 'Sharma',
  email: 'arjun.sharma@gmail.com',
  phone: '+91 98765 43210',
  dob: '14 March 1992',
  gender: 'male',
  emailVerified: false,
  photoUri: null as string | null,
};

export function EditProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { colors, palette, typography } = useTheme();
  const styles = getStyles(colors, palette);
  const { show } = useToast();

  const [form, setForm] = useState(INITIAL_DATA);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  
  // Modals state
  const [activeModal, setActiveModal] = useState<'none' | 'photo' | 'dob' | 'phone' | 'email' | 'delete'>('none');
  const [pendingPhotoAction, setPendingPhotoAction] = useState<string | null>(null);

  useEffect(() => {
    if (params.openPhotoSheet === 'true') {
      setActiveModal('photo');
    }
  }, [params.openPhotoSheet]);

  const isDirty = JSON.stringify(form) !== JSON.stringify(INITIAL_DATA);
  const isFormValid = form.firstName.trim().length >= 2;

  const handleSave = () => {
    if (!isDirty || !isFormValid) return;
    
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      show('Profile updated successfully', 'success');
      
      setTimeout(() => {
        setIsSaved(false);
        // Ideally update INITIAL_DATA here or global state
      }, 2000);
    }, 1200);
  };

  const initial = form.firstName ? form.firstName.charAt(0).toUpperCase() : '?';

  const executePhotoAction = async (action: string) => {
    if (action === 'remove') {
      setForm({ ...form, photoUri: null });
      show('Photo removed', 'success');
      return;
    }

    try {
      let result;
      if (action === 'camera') {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission needed', 'Sorry, we need camera permissions to make this work!');
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      } else if (action === 'gallery') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission needed', 'Sorry, we need camera roll permissions to make this work!');
          return;
        }
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      }

      if (result && !result.canceled && result.assets && result.assets.length > 0) {
        setForm({ ...form, photoUri: result.assets[0].uri });
        show('Photo updated successfully', 'success');
      }
    } catch (error) {
      console.log('Error picking image:', error);
      show('Failed to update photo', 'error');
    }
  };

  const handlePhotoAction = (action: string) => {
    setActiveModal('none');
    
    if (Platform.OS === 'ios') {
      setPendingPhotoAction(action);
    } else {
      executePhotoAction(action);
    }
  };

  const handlePhotoSheetDismiss = () => {
    if (Platform.OS === 'ios' && pendingPhotoAction) {
      executePhotoAction(pendingPhotoAction);
      setPendingPhotoAction(null);
    }
  };

  return (
    <Screen edges={['top', 'bottom']} padding="none">
      {/* Top Nav */}
      <View style={styles.topNav}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <Icon icon={ArrowLeft} color="text" size="md" />
        </TouchableOpacity>
        <ThemedText variant="h2" style={styles.topNavTitle}>Edit profile</ThemedText>
        <TouchableOpacity 
          style={[
            styles.navSaveBtn, 
            isSaved ? styles.navSaveBtnSaved : (isDirty && isFormValid ? styles.navSaveBtnActive : styles.navSaveBtnDisabled)
          ]} 
          onPress={handleSave}
          disabled={!isDirty || !isFormValid || isSaving || isSaved}
        >
          {isSaving ? (
            <ActivityIndicator size="small" color={palette.white} />
          ) : (
            <ThemedText variant="smallStrong" style={[styles.navSaveBtnText, (!isDirty || !isFormValid) && { color: colors.textSecondary }, (isDirty && isFormValid || isSaved) && { color: palette.white }]}>
              {isSaved ? 'SAVED' : 'SAVE'}
            </ThemedText>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollBody} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <TouchableOpacity style={styles.avatarWrap} onPress={() => setActiveModal('photo')}>
            {form.photoUri ? (
              <Image source={{ uri: form.photoUri }} style={styles.avatarLarge} />
            ) : (
              <LinearGradient colors={[palette.amber, palette.gold]} style={styles.avatarLarge}>
                <ThemedText variant="heroTitle" style={styles.avatarInitial}>{initial}</ThemedText>
              </LinearGradient>
            )}
            <View style={[styles.avatarBadge, { backgroundColor: palette.midnight }]}>
              <Icon icon={Camera} color="warning" size="xs" />
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActiveModal('photo')}>
            <ThemedText variant="labelStrong" style={styles.changePhotoLink}>CHANGE PHOTO</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Personal Info */}
        <ThemedText variant="labelStrong" style={styles.sectionTitle}>PERSONAL INFO</ThemedText>
        <View style={styles.formCard}>
          <View style={styles.fieldRowSplit}>
            <View style={styles.fieldCell}>
              <View style={styles.fieldLabelRow}>
                <ThemedText variant="labelStrong" style={styles.fieldLabel}>FIRST NAME</ThemedText>
                <ThemedText variant="labelStrong" style={styles.requiredStar}>*</ThemedText>
              </View>
              <TextInput 
                style={[typography.bodyStrong, styles.fieldInput]} 
                value={form.firstName} 
                onChangeText={(t) => setForm({...form, firstName: t.replace(/[^A-Za-z ]/g, '')})}
                maxLength={50}
                placeholder="Required"
                placeholderTextColor={colors.textSecondary}
              />
              {form.firstName.length > 0 && form.firstName.length < 2 && (
                <ThemedText variant="caption" style={{ color: palette.danger, marginTop: 4 }}>Min 2 chars</ThemedText>
              )}
            </View>
            <View style={styles.fieldCell}>
              <View style={styles.fieldLabelRow}>
                <ThemedText variant="labelStrong" style={styles.fieldLabel}>LAST NAME</ThemedText>
              </View>
              <TextInput 
                style={[typography.bodyStrong, styles.fieldInput]} 
                value={form.lastName} 
                onChangeText={(t) => setForm({...form, lastName: t.replace(/[^A-Za-z ]/g, '')})}
                maxLength={50}
                placeholder="Optional"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
          </View>

          <View style={styles.fieldRow}>
            <View style={styles.fieldLabelRow}>
              <ThemedText variant="labelStrong" style={styles.fieldLabel}>EMAIL</ThemedText>
              {form.emailVerified ? (
                <View style={[styles.badgeVerified, { backgroundColor: palette.frost }]}>
                  <Icon icon={ShieldCheck} color="success" size="xs" />
                  <ThemedText style={[styles.badgeText, { color: palette.pine }]}>VERIFIED</ThemedText>
                </View>
              ) : (
                <View style={[styles.badgeUnverified, { backgroundColor: palette.warningSurface }]}>
                  <ThemedText style={[styles.badgeText, { color: palette.gold }]}>UNVERIFIED</ThemedText>
                </View>
              )}
            </View>
            <View style={styles.fieldInputRow}>
              <Icon icon={Mail} color="textSecondary" size="sm" />
              <TextInput 
                style={[styles.fieldInput, { flex: 1 }]} 
                value={form.email} 
                onChangeText={(t) => setForm({...form, email: t})}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {!form.emailVerified && (
                <TouchableOpacity style={[styles.actionLink, { backgroundColor: palette.gold, borderColor: palette.gold }]} onPress={() => setActiveModal('email')}>
                  <ThemedText variant="labelStrong" style={{ color: palette.midnight }}>VERIFY</ThemedText>
                </TouchableOpacity>
              )}
            </View>
            <ThemedText variant="caption" style={styles.fieldHelper}>Verify to enable order receipts via email</ThemedText>
          </View>

          <View style={styles.fieldRow}>
            <View style={styles.fieldLabelRow}>
              <ThemedText variant="labelStrong" style={styles.fieldLabel}>PHONE NUMBER</ThemedText>
              <View style={[styles.badgeVerified, { backgroundColor: palette.frost }]}>
                <Icon icon={ShieldCheck} color="success" size="xs" />
                <ThemedText style={[styles.badgeText, { color: palette.pine }]}>VERIFIED</ThemedText>
              </View>
            </View>
            <View style={styles.fieldInputRow}>
              <Icon icon={Phone} color="textSecondary" size="sm" />
              <ThemedText style={[styles.fieldInputText, { flex: 1, color: colors.textSecondary }]}>{form.phone}</ThemedText>
              <TouchableOpacity style={styles.actionLink} onPress={() => setActiveModal('phone')}>
                <ThemedText variant="labelStrong" style={{ color: colors.text }}>CHANGE</ThemedText>
              </TouchableOpacity>
            </View>
            <ThemedText variant="caption" style={styles.fieldHelper}>Phone change requires OTP re-verification</ThemedText>
          </View>

          <View style={styles.fieldRow}>
            <View style={styles.fieldLabelRow}>
              <ThemedText variant="labelStrong" style={styles.fieldLabel}>DATE OF BIRTH</ThemedText>
            </View>
            <TouchableOpacity style={styles.fieldInputRow} onPress={() => setActiveModal('dob')}>
              <Icon icon={Calendar} color="textSecondary" size="sm" />
              <ThemedText variant="bodyStrong" style={[styles.fieldInputText, { flex: 1 }]}>{form.dob}</ThemedText>
              <Icon icon={ChevronDown} color="textSecondary" size="sm" />
            </TouchableOpacity>
            <ThemedText variant="caption" style={styles.fieldHelper}>Used for birthday rewards · Visible only to you</ThemedText>
          </View>

          <View style={[styles.fieldRow, { borderBottomWidth: 0 }]}>
            <View style={styles.fieldLabelRow}>
              <ThemedText variant="labelStrong" style={styles.fieldLabel}>GENDER</ThemedText>
              <ThemedText variant="labelStrong" style={{ color: colors.textSecondary, marginLeft: 'auto' }}>OPTIONAL</ThemedText>
            </View>
            <View style={styles.genderRow}>
              {['male', 'female', 'other'].map(g => (
                <TouchableOpacity 
                  key={g} 
                  style={[styles.genderPill, form.gender === g && { backgroundColor: palette.midnight, borderColor: palette.midnight }]}
                  onPress={() => setForm({...form, gender: g})}
                >
                  <ThemedText variant="smallStrong" style={[styles.genderPillText, form.gender === g && { color: palette.white }]}>
                    {g === 'other' ? 'Other / prefer not to say' : g.charAt(0).toUpperCase() + g.slice(1)}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Account Info */}
        <ThemedText variant="labelStrong" style={styles.sectionTitle}>ACCOUNT INFO</ThemedText>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <ThemedText variant="smallStrong" style={styles.infoLabel}>User ID</ThemedText>
            <View style={styles.infoValRow}>
              <ThemedText style={styles.infoMono}>LB-839224</ThemedText>
              <TouchableOpacity style={styles.copyBtn} onPress={() => show('User ID copied', 'success')}>
                <Icon icon={Copy} color="textSecondary" size="xs" />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.infoRow}>
            <ThemedText variant="smallStrong" style={styles.infoLabel}>Member since</ThemedText>
            <ThemedText variant="small" style={{ color: colors.text }}>Jan 2024</ThemedText>
          </View>
          <View style={styles.infoRow}>
            <ThemedText variant="smallStrong" style={styles.infoLabel}>Account type</ThemedText>
            <ThemedText variant="small" style={{ color: colors.text }}>Standard · <ThemedText style={{ color: palette.gold, fontWeight: '700' }}>Try Plus</ThemedText></ThemedText>
          </View>
          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <ThemedText variant="smallStrong" style={styles.infoLabel}>Total orders</ThemedText>
            <ThemedText variant="small" style={{ color: colors.text }}>47 across 4 verticals</ThemedText>
          </View>
        </View>

        {/* Danger Zone */}
        <View style={[styles.dangerZone, { borderColor: palette.dangerSurface }]}>
          <View style={styles.dangerZoneTitleRow}>
            <Icon icon={AlertTriangle} color="danger" size="xs" />
            <ThemedText variant="labelStrong" style={{ color: palette.danger }}>DANGER ZONE</ThemedText>
          </View>
          <TouchableOpacity style={styles.dangerBtn} onPress={() => setActiveModal('delete')}>
            <View style={[styles.dangerIconWrap, { backgroundColor: palette.dangerSurface }]}>
              <Icon icon={Trash2} color="danger" size="sm" />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText variant="smallStrong" style={{ color: palette.danger }}>Delete my account</ThemedText>
              <ThemedText variant="caption" style={{ color: colors.textSecondary, marginTop: 2 }}>Permanently remove your data, orders, and wallet balance. This cannot be undone.</ThemedText>
            </View>
            <Icon icon={ChevronRight} color="danger" size="sm" />
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* Modals */}
      <PhotoSheet 
        visible={activeModal === 'photo'} 
        onClose={() => setActiveModal('none')} 
        onDismiss={handlePhotoSheetDismiss}
        onSelectAction={handlePhotoAction}
      />
      
      <DobSheet 
        visible={activeModal === 'dob'} 
        onClose={() => setActiveModal('none')} 
        onConfirm={(d: any) => {
          const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
          setForm({...form, dob: `${d.day} ${monthNames[d.month - 1]} ${d.year}`});
          setActiveModal('none');
          show('Date of birth updated', 'success');
        }} 
        currentDob={form.dob}
      />

      <PhoneModal 
        visible={activeModal === 'phone'} 
        onClose={() => setActiveModal('none')} 
        phoneTarget="+91 88812 34567"
        onConfirm={() => {
          setForm({...form, phone: '+91 88812 34567'});
          setActiveModal('none');
          show('Phone updated · +91 88812 34567', 'success');
        }}
      />

      <EmailModal 
        visible={activeModal === 'email'} 
        onClose={() => setActiveModal('none')} 
        email={form.email}
        onResend={() => {
          show('Verification link resent', 'success');
        }}
      />

      <DeleteAccountModal 
        visible={activeModal === 'delete'} 
        onClose={() => setActiveModal('none')} 
        onConfirm={() => {
          setActiveModal('none');
          show('Account deletion scheduled · 30-day grace period', 'error');
          setTimeout(() => router.back(), 2000);
        }}
      />

    </Screen>
  );
}

const getStyles = (colors: any, palette: any) => StyleSheet.create({
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  iconBtn: {
    width: 38,
    height: 38,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topNavTitle: {
    flex: 1,
    color: colors.text,
    marginLeft: 12,
  },
  navSaveBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 64,
  },
  navSaveBtnDisabled: {
    backgroundColor: colors.surface,
  },
  navSaveBtnActive: {
    backgroundColor: palette.midnight,
    elevation: 2,
    shadowColor: palette.midnight,
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  navSaveBtnSaved: {
    backgroundColor: palette.forest,
  },
  navSaveBtnText: {
    letterSpacing: 0.6,
  },
  scrollBody: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingVertical: 16,
    paddingBottom: 40,
  },
  avatarSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 24,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: palette.white,
    elevation: 4,
    shadowColor: palette.midnight,
    shadowOpacity: 0.15,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
  },
  avatarInitial: {
    fontSize: 40,
    lineHeight: 48,
    color: palette.midnight,
  },
  avatarBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  changePhotoLink: {
    color: palette.forest,
  },
  sectionTitle: {
    color: colors.textSecondary,
    marginHorizontal: 16,
    marginBottom: 8,
    marginTop: 8,
  },
  formCard: {
    marginHorizontal: 16,
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingVertical: 4,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  fieldRow: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  fieldRowSplit: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: 14,
  },
  fieldCell: {
    flex: 1,
  },
  fieldLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 6,
    marginBottom: 4,
  },
  fieldLabel: {
    color: colors.textSecondary,
  },
  requiredStar: {
    color: palette.danger,
  },
  fieldInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  fieldInput: {
    color: colors.text,
    paddingVertical: 4,
    paddingHorizontal: 0,
  },
  fieldInputText: {
    color: colors.text,
    paddingVertical: 4,
  },
  badgeVerified: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeUnverified: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 9,
    letterSpacing: 0.4,
    color: palette.white,
  },
  actionLink: {
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 6,
  },
  fieldHelper: {
    color: colors.textSecondary,
    marginTop: 4,
  },
  genderRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 6,
  },
  genderPill: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  genderPillText: {
    fontSize: 12,
    textAlign: 'center',
    color: colors.text,
  },
  infoCard: {
    marginHorizontal: 16,
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingVertical: 4,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    color: colors.textSecondary,
  },
  infoValRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoMono: {
    fontSize: 12,
    color: colors.text,
    letterSpacing: 0.4,
  },
  copyBtn: {
    padding: 4,
  },
  dangerZone: {
    marginHorizontal: 16,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
  },
  dangerZoneTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  dangerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dangerIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

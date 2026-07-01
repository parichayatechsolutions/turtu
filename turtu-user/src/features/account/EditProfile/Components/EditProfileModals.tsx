import React, { useState, useEffect, useRef } from 'react';
import { Modal, View, StyleSheet, TouchableOpacity, ScrollView, TouchableWithoutFeedback, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X, Camera, Image as ImageIcon, Trash2, Mail, Phone, AlertTriangle, AlertCircle, Trash } from '@/icons';
import { useTheme } from '@/theme';

// ----------------------------------------------------------------------
// Base Components
// ----------------------------------------------------------------------

function CenterModal({ visible, onClose, children }: { visible: boolean; onClose: () => void; children: React.ReactNode }) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.overlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>{children}</View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function BottomSheet({ visible, onClose, onDismiss, title, children }: { visible: boolean; onClose: () => void; onDismiss?: () => void; title: string; children: React.ReactNode }) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} onDismiss={onDismiss}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={[styles.overlay, { justifyContent: 'flex-end', padding: 0 }]}>
          <TouchableWithoutFeedback>
            <View style={[styles.sheetContent, { backgroundColor: colors.surface }]}>
              <View style={styles.sheetHandle} />
              <View style={styles.sheetHeader}>
                <ThemedText style={styles.sheetTitle}>{title}</ThemedText>
                <TouchableOpacity style={styles.sheetCloseBtn} onPress={onClose}>
                  <Icon icon={X} color="textSecondary" size="sm" />
                </TouchableOpacity>
              </View>
              {children}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

// ----------------------------------------------------------------------
// Specific Modals
// ----------------------------------------------------------------------

export function PhotoSheet({ visible, onClose, onDismiss, onSelectAction }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <BottomSheet visible={visible} onClose={onClose} onDismiss={onDismiss} title="Change profile photo">
      <TouchableOpacity style={styles.photoOption} onPress={() => onSelectAction('camera')}>
        <LinearGradient colors={[palette.steel, palette.midnight]} style={styles.photoOptionIcon}>
          <Icon icon={Camera} color="textOnDark" size="sm" />
        </LinearGradient>
        <View style={styles.photoOptionText}>
          <ThemedText variant="smallStrong" style={styles.photoOptionTitle}>Take photo</ThemedText>
          <ThemedText variant="caption" style={styles.photoOptionSub}>Use camera</ThemedText>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.photoOption} onPress={() => onSelectAction('gallery')}>
        <LinearGradient colors={[palette.forest, palette.pine]} style={styles.photoOptionIcon}>
          <Icon icon={ImageIcon} color="textOnDark" size="sm" />
        </LinearGradient>
        <View style={styles.photoOptionText}>
          <ThemedText variant="smallStrong" style={styles.photoOptionTitle}>Choose from gallery</ThemedText>
          <ThemedText variant="caption" style={styles.photoOptionSub}>Pick existing photo</ThemedText>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.photoOption} onPress={() => onSelectAction('remove')}>
        <View style={[styles.photoOptionIcon, { backgroundColor: palette.dangerSurface }]}>
          <Icon icon={Trash2} color="danger" size="sm" />
        </View>
        <View style={styles.photoOptionText}>
          <ThemedText variant="smallStrong" style={[styles.photoOptionTitle, { color: palette.danger }]}>Remove photo</ThemedText>
          <ThemedText variant="caption" style={styles.photoOptionSub}>Use initials again</ThemedText>
        </View>
      </TouchableOpacity>
    </BottomSheet>
  );
}

export function DobSheet({ visible, onClose, onConfirm, currentDob }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  
  // Dummy implementation for DOB Picker. Ideally use a real wheel picker, but using scrollviews for now.
  const [day, setDay] = useState(14);
  const [month, setMonth] = useState(3);
  const [year, setYear] = useState(1992);
  
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Date of birth">
      <View style={styles.dobPickerGrid}>
        <View style={styles.dobCol}>
          <ThemedText variant="labelStrong" style={styles.dobColLabel}>DAY</ThemedText>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
            {Array.from({length: 31}, (_, i) => i + 1).map(d => (
              <TouchableOpacity key={d} onPress={() => setDay(d)} style={[styles.dobCell, day === d && styles.dobCellSelected]}>
                <ThemedText style={[styles.dobCellText, day === d && styles.dobCellTextSelected]}>{d}</ThemedText>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        <View style={styles.dobCol}>
          <ThemedText variant="labelStrong" style={styles.dobColLabel}>MONTH</ThemedText>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
            {months.map((m, i) => (
              <TouchableOpacity key={m} onPress={() => setMonth(i + 1)} style={[styles.dobCell, month === i + 1 && styles.dobCellSelected]}>
                <ThemedText style={[styles.dobCellTextNormal, month === i + 1 && styles.dobCellTextSelected]}>{m}</ThemedText>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        <View style={styles.dobCol}>
          <ThemedText variant="labelStrong" style={styles.dobColLabel}>YEAR</ThemedText>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
            {Array.from({length: 80}, (_, i) => 2010 - i).map(y => (
              <TouchableOpacity key={y} onPress={() => setYear(y)} style={[styles.dobCell, year === y && styles.dobCellSelected]}>
                <ThemedText style={[styles.dobCellText, year === y && styles.dobCellTextSelected]}>{y}</ThemedText>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
      <View style={styles.modalActions}>
        <TouchableOpacity style={[styles.modalBtn, { backgroundColor: colors.surfaceInverse }]} onPress={onClose}>
          <ThemedText variant="smallStrong" style={[styles.modalBtnText, { color: colors.background }]}>CANCEL</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.modalBtn, { backgroundColor: palette.midnight }]} onPress={() => onConfirm({day, month, year})}>
          <ThemedText variant="smallStrong" style={[styles.modalBtnText, { color: palette.white }]}>SET DATE OF BIRTH</ThemedText>
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
}

export function PhoneModal({ visible, onClose, onConfirm, phoneTarget }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(23);
  const inputRefs = useRef<Array<TextInput | null>>([null, null, null, null]);

  useEffect(() => {
    if (visible) {
      setOtp(['', '', '', '']);
      setTimer(23);
    }
  }, [visible]);

  useEffect(() => {
    if (timer > 0 && visible) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer, visible]);

  const isValid = otp.every(d => d.length === 1);

  return (
    <CenterModal visible={visible} onClose={onClose}>
      <View style={[styles.modalIconWrap, { backgroundColor: palette.warningSurface }]}>
        <Icon icon={Phone} color="warning" size="md" />
      </View>
      <ThemedText style={styles.modalTitle}>Verify new phone</ThemedText>
      <ThemedText style={styles.modalSub}>
        Enter OTP sent to <ThemedText style={{ fontWeight: '700', color: colors.text }}>{phoneTarget}</ThemedText>. Standard message rates may apply.
      </ThemedText>
      
      <View style={styles.otpRow}>
        {[0, 1, 2, 3].map((idx) => (
          <TextInput
            key={idx}
            ref={(el) => { inputRefs.current[idx] = el; }}
            style={[styles.otpCell, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }, !!otp[idx] && { backgroundColor: palette.frost, borderColor: palette.forest, color: palette.pine }]}
            maxLength={1}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            value={otp[idx]}
            onChangeText={(v) => {
              const digit = v.replace(/\D/g, '');
              const newOtp = [...otp];
              newOtp[idx] = digit;
              setOtp(newOtp);
              
              if (digit !== '' && idx < 3) {
                inputRefs.current[idx + 1]?.focus();
              }
            }}
            onKeyPress={({ nativeEvent }) => {
              if (nativeEvent.key === 'Backspace' && otp[idx] === '' && idx > 0) {
                inputRefs.current[idx - 1]?.focus();
              }
            }}
          />
        ))}
      </View>

      <ThemedText style={styles.resendText}>
        Didn't receive? <ThemedText style={{ color: palette.forest, fontWeight: '700' }}>{timer > 0 ? `Resend in 0:${timer.toString().padStart(2, '0')}` : 'Resend now'}</ThemedText>
      </ThemedText>

      <View style={styles.modalActions}>
        <TouchableOpacity style={[styles.modalBtn, { backgroundColor: colors.surfaceInverse }]} onPress={onClose}>
          <ThemedText variant="smallStrong" style={[styles.modalBtnText, { color: colors.background }]}>CANCEL</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.modalBtn, { backgroundColor: isValid ? palette.midnight : colors.surfaceInverse, opacity: isValid ? 1 : 0.5 }]} 
          onPress={onConfirm}
          disabled={!isValid}
        >
          <ThemedText variant="smallStrong" style={[styles.modalBtnText, { color: isValid ? palette.white : colors.background }]}>VERIFY</ThemedText>
        </TouchableOpacity>
      </View>
    </CenterModal>
  );
}

export function EmailModal({ visible, onClose, onResend, email }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <CenterModal visible={visible} onClose={onClose}>
      <View style={[styles.modalIconWrap, { backgroundColor: colors.surfaceInverse }]}>
        <Icon icon={Mail} color="background" size="md" />
      </View>
      <ThemedText style={styles.modalTitle}>Verify your email</ThemedText>
      <ThemedText style={styles.modalSub}>
        We've sent a verification link to <ThemedText style={{ fontWeight: '700', color: colors.text }}>{email}</ThemedText>. Click the link in your inbox to verify.
      </ThemedText>
      <View style={styles.modalActions}>
        <TouchableOpacity style={[styles.modalBtn, { backgroundColor: colors.surfaceInverse }]} onPress={onClose}>
          <ThemedText variant="smallStrong" style={[styles.modalBtnText, { color: colors.background }]}>GOT IT</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.modalBtn, { backgroundColor: palette.midnight }]} onPress={onResend}>
          <ThemedText variant="smallStrong" style={[styles.modalBtnText, { color: palette.white }]}>RESEND</ThemedText>
        </TouchableOpacity>
      </View>
    </CenterModal>
  );
}

export function DeleteAccountModal({ visible, onClose, onConfirm }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  const [step, setStep] = useState(1);
  const [confirmText, setConfirmText] = useState('');

  useEffect(() => {
    if (visible) {
      setStep(1);
      setConfirmText('');
    }
  }, [visible]);

  const isValid = confirmText === 'DELETE';

  if (step === 2) {
    return (
      <CenterModal visible={visible} onClose={onClose}>
        <View style={[styles.modalIconWrap, { backgroundColor: palette.dangerSurface }]}>
          <Icon icon={Trash} color="danger" size="md" />
        </View>
        <ThemedText style={styles.modalTitle}>Type DELETE to confirm</ThemedText>
        <ThemedText style={styles.modalSub}>
          Type <ThemedText style={{ fontWeight: '700', color: colors.text }}>DELETE</ThemedText> in capital letters below to permanently remove your account.
        </ThemedText>
        
        <TextInput
          style={[styles.confirmInput, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }, isValid && { borderColor: palette.danger, backgroundColor: palette.dangerSurface, color: palette.danger }]}
          placeholder="DELETE"
          placeholderTextColor={colors.textSecondary}
          value={confirmText}
          onChangeText={setConfirmText}
          autoCapitalize="characters"
        />

        <View style={styles.modalActions}>
          <TouchableOpacity style={[styles.modalBtn, { backgroundColor: colors.surfaceInverse }]} onPress={onClose}>
            <ThemedText variant="smallStrong" style={[styles.modalBtnText, { color: colors.background }]}>CANCEL</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.modalBtn, { backgroundColor: palette.danger, opacity: isValid ? 1 : 0.5 }]} 
            onPress={onConfirm}
            disabled={!isValid}
          >
            <ThemedText variant="smallStrong" style={[styles.modalBtnText, { color: palette.white }]}>DELETE FOREVER</ThemedText>
          </TouchableOpacity>
        </View>
      </CenterModal>
    );
  }

  return (
    <CenterModal visible={visible} onClose={onClose}>
      <View style={[styles.modalIconWrap, { backgroundColor: palette.dangerSurface }]}>
        <Icon icon={AlertCircle} color="danger" size="md" />
      </View>
      <ThemedText style={styles.modalTitle}>Delete your account?</ThemedText>
      <ThemedText style={styles.modalSub}>
        This <ThemedText style={{ fontWeight: '700', color: colors.text }}>permanently deletes</ThemedText> the items below. You'll need to create a new account to use LocalBites again.
      </ThemedText>
      
      <View style={[styles.deleteChecklist, { backgroundColor: colors.surfaceMuted }]}>
        <View style={styles.checklistRow}>
          <Icon icon={X} color="danger" size="xs" />
          <ThemedText style={styles.checklistText}>
            <ThemedText style={{ fontWeight: '700', color: colors.text }}>47 orders</ThemedText> across food, grocery, parcel, stores
          </ThemedText>
        </View>
        <View style={styles.checklistRow}>
          <Icon icon={X} color="danger" size="xs" />
          <ThemedText style={styles.checklistText}>
            <ThemedText style={{ fontWeight: '700', color: colors.text }}>₹450 wallet balance</ThemedText> · <ThemedText style={{ fontWeight: '700', color: colors.text }}>1,240 LocalCoins</ThemedText>
          </ThemedText>
        </View>
        <View style={styles.checklistRow}>
          <Icon icon={X} color="danger" size="xs" />
          <ThemedText style={styles.checklistText}>
            <ThemedText style={{ fontWeight: '700', color: colors.text }}>3 saved addresses</ThemedText> · <ThemedText style={{ fontWeight: '700', color: colors.text }}>2 cards</ThemedText> + UPI
          </ThemedText>
        </View>
        <View style={styles.checklistRow}>
          <Icon icon={X} color="danger" size="xs" />
          <ThemedText style={styles.checklistText}>
            <ThemedText style={{ fontWeight: '700', color: colors.text }}>12 favourite stores</ThemedText> · 28 saved dishes
          </ThemedText>
        </View>
      </View>

      <View style={styles.modalActions}>
        <TouchableOpacity style={[styles.modalBtn, { backgroundColor: colors.surfaceInverse }]} onPress={onClose}>
          <ThemedText variant="smallStrong" style={[styles.modalBtnText, { color: colors.background }]}>KEEP ACCOUNT</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.modalBtn, { backgroundColor: palette.danger }]} onPress={() => setStep(2)}>
          <ThemedText variant="smallStrong" style={[styles.modalBtnText, { color: palette.white }]}>CONTINUE</ThemedText>
        </TouchableOpacity>
      </View>
    </CenterModal>
  );
}

const getStyles = (colors: any, palette: any) => StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 50,
    shadowOffset: { width: 0, height: 20 },
    elevation: 10,
    width: '100%',
    maxWidth: 320,
    alignSelf: 'center',
  },
  modalIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontFamily: 'Fraunces',
    fontSize: 19,
    fontWeight: '500',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 6,
    letterSpacing: -0.01,
  },
  modalSub: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  modalBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBtnText: {
    textTransform: 'uppercase',
  },
  sheetContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 14,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    backgroundColor: colors.divider,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 14,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sheetTitle: {
    fontFamily: 'Fraunces',
    fontSize: 19,
    fontWeight: '500',
    color: colors.text,
  },
  sheetCloseBtn: {
    width: 32,
    height: 32,
    backgroundColor: colors.surfaceMuted,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
    borderRadius: 12,
    marginBottom: 4,
  },
  photoOptionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoOptionText: {
    flex: 1,
  },
  photoOptionTitle: {
    color: colors.text,
  },
  photoOptionSub: {
    color: colors.textSecondary,
  },
  dobPickerGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
    height: 220,
  },
  dobCol: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dobColLabel: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  dobCell: {
    padding: 7,
    borderRadius: 6,
    alignItems: 'center',
  },
  dobCellSelected: {
    backgroundColor: palette.midnight,
  },
  dobCellText: {
    fontFamily: 'JetBrains Mono',
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
  },
  dobCellTextNormal: {
    fontFamily: 'DM Sans',
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  dobCellTextSelected: {
    color: palette.white,
  },
  otpRow: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginBottom: 14,
  },
  otpCell: {
    width: 44,
    height: 50,
    borderWidth: 1.5,
    borderRadius: 10,
    textAlign: 'center',
    fontFamily: 'JetBrains Mono',
    fontSize: 20,
    fontWeight: '700',
  },
  resendText: {
    textAlign: 'center',
    fontSize: 11,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  deleteChecklist: {
    borderRadius: 10,
    padding: 10,
    marginBottom: 14,
    width: '100%',
  },
  checklistRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    paddingVertical: 5,
  },
  checklistText: {
    fontSize: 11,
    color: colors.textSecondary,
    lineHeight: 16,
    flex: 1,
  },
  confirmInput: {
    width: '100%',
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontFamily: 'JetBrains Mono',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 14,
    letterSpacing: 1,
  },
});

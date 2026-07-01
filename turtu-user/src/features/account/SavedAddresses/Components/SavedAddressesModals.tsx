import React, { useState, useEffect } from 'react';
import { Modal, View, StyleSheet, TouchableOpacity, ScrollView, TouchableWithoutFeedback, TextInput, KeyboardAvoidingView, Platform, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X, Trash2, MapPin, Navigation, Home, Briefcase, Star, AlertTriangle, Crosshair } from '@/icons';
import { useTheme } from '@/theme';
import * as Location from 'expo-location';
import { useToast } from '@/components/ui/toast/ToastContext';

// Generic BottomSheet
function BottomSheet({ visible, onClose, title, children }: { visible: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={[styles.overlay, { justifyContent: 'flex-end', padding: 0 }]}>
            <TouchableWithoutFeedback>
              <View style={styles.sheet}>
                <View style={styles.sheetHandle} />
                <View style={[styles.sheetContent, { flexShrink: 1 }]}>
                  <View style={styles.sheetHeader}>
                    <ThemedText variant="h2" style={styles.sheetTitle}>{title}</ThemedText>
                    <TouchableOpacity style={styles.sheetCloseBtn} onPress={onClose}>
                      <Icon icon={X} color="textSecondary" size="sm" />
                    </TouchableOpacity>
                  </View>
                  {children}
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// Delete Confirmation Modal
export function DeleteAddressModal({ visible, onClose, onConfirm, addressLabel }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <View style={[styles.modalIconWrap, { backgroundColor: colors.dangerSurface }]}>
              <Icon icon={Trash2} color="danger" size="md" />
            </View>
            <ThemedText variant="h2" style={styles.modalTitle}>Delete this address?</ThemedText>
            <ThemedText variant="body" style={styles.modalSub}>
              Remove <ThemedText variant="bodyStrong" style={{ color: colors.text }}>{addressLabel}</ThemedText> from your saved addresses. You can always add it again later.
            </ThemedText>
            
            <View style={styles.modalActions}>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: colors.surface }]} onPress={onClose}>
                <ThemedText variant="bodyStrong" style={{ color: colors.text }}>Keep</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: palette.danger }]} onPress={onConfirm}>
                <ThemedText variant="bodyStrong" style={{ color: palette.white }}>Delete</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

// Address Sheet
export function AddressSheet({ visible, onClose, onSave, initialData, isEdit }: any) {
  const { colors, palette, typography } = useTheme();
  const styles = getStyles(colors, palette);
  const { show } = useToast();

  const [form, setForm] = useState({
    type: 'home',
    customLabel: '',
    flat: '',
    landmark: '',
    pincode: '',
    fullAddress: '5th Cross, Koramangala 1st Block',
    isDefault: false
  });

  const [inCoverage, setInCoverage] = useState(true);

  useEffect(() => {
    if (visible) {
      if (initialData) {
        setForm({
          type: initialData.type || 'home',
          customLabel: initialData.customLabel || '',
          flat: initialData.flat || '',
          landmark: initialData.landmark || '',
          pincode: initialData.pincode || '',
          fullAddress: initialData.fullAddress || '',
          isDefault: initialData.isDefault || false
        });
        setInCoverage(initialData.inCoverage ?? true);
      } else {
        setForm({
          type: 'home',
          customLabel: '',
          flat: '',
          landmark: '',
          pincode: '',
          fullAddress: '',
          isDefault: false
        });
        setInCoverage(true);
      }
    }
  }, [visible, initialData]);

  useEffect(() => {
    const text = form.fullAddress.toLowerCase();
    const unsupportedCities = ['mumbai', 'delhi', 'pune', 'hyderabad', 'chennai', 'kolkata', 'mysore', 'hubli', 'mangalore', 'kochi', 'ahmedabad', 'surat', 'jaipur'];
    if (unsupportedCities.some(city => text.includes(city))) {
      setInCoverage(false);
    } else if (text.includes('bangalore') || text.includes('bengaluru') || text.includes('belagavi')) {
      setInCoverage(true);
    } else {
      setInCoverage(true);
    }
  }, [form.fullAddress]);

  const handleLocateMe = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        show('Permission to access location was denied', 'error');
        return;
      }
      
      show('Fetching location...', 'info');
      const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      
      const geocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude
      });
      
      if (geocode && geocode.length > 0) {
        const place = geocode[0];
        const address = [place.name, place.street, place.subregion, place.city, place.region].filter(Boolean).join(', ');
        setForm(f => ({ 
          ...f, 
          fullAddress: address,
          pincode: place.postalCode || f.pincode
        }));
        show(`Location detected: ${place.city || 'Current GPS'}`, 'success');
      } else {
        setForm(f => ({ ...f, fullAddress: `Lat: ${location.coords.latitude.toFixed(4)}, Lng: ${location.coords.longitude.toFixed(4)}` }));
        show('Location coordinates detected', 'success');
      }
    } catch (err) {
      show('Failed to fetch location', 'error');
    }
  };

  const isFormValid = 
    form.flat.trim().length > 0 &&
    form.fullAddress.trim().length > 0 &&
    (form.type !== 'other' || (form.customLabel.length >= 2 && form.customLabel.length <= 20)) &&
    inCoverage;

  return (
    <BottomSheet visible={visible} onClose={onClose} title={isEdit ? "Edit address" : "Add new address"}>
      <>
        <ScrollView showsVerticalScrollIndicator={false} style={{ flexShrink: 1 }} contentContainerStyle={{ paddingBottom: 16 }}>
          
          {/* Mock Interactive Map */}
          <View style={styles.bigMap}>
            <LinearGradient colors={colors.surface === palette.white ? [colors.infoSurface, colors.infoBorder] : [palette.darkElevated, palette.darkSurface]} style={StyleSheet.absoluteFill} />
            <View style={styles.mapPinCenter}>
              <Icon icon={MapPin} color="danger" size="md" />
            </View>
            <TouchableOpacity style={styles.locateBtn} onPress={handleLocateMe}>
              <Icon icon={Crosshair} color="primary" size="xs" />
              <ThemedText variant="labelStrong" style={{ color: colors.text }}>LOCATE ME</ThemedText>
            </TouchableOpacity>
          </View>

          {!inCoverage && (
            <View style={[styles.coverageWarning, { backgroundColor: colors.dangerSurface, borderColor: colors.dangerBorder, borderWidth: 1 }]}>
              <Icon icon={AlertTriangle} color="danger" size="xs" />
              <ThemedText variant="caption" style={{ color: palette.danger, flex: 1 }}>
                <ThemedText variant="captionStrong" style={{ color: palette.danger }}>Out of LocalBites coverage</ThemedText> · We currently deliver only within Bengaluru. Pick an address inside the city to continue.
              </ThemedText>
            </View>
          )}

          {/* Form Fields */}
          <View style={styles.sfRow}>
            <View style={styles.sfLabelRow}>
              <ThemedText variant="labelStrong" style={styles.sfLabel}>FLAT / HOUSE NO.</ThemedText>
              <ThemedText variant="labelStrong" style={styles.sfRequired}>*</ThemedText>
            </View>
            <TextInput 
              style={[typography.bodyStrong, styles.sfInput]} 
              placeholder="e.g. 5th Cross, Apt 401"
              placeholderTextColor={colors.textPlaceholder}
              value={form.flat} 
              onChangeText={t => setForm({...form, flat: t})}
            />
          </View>

          <View style={styles.sfRow}>
            <View style={styles.sfLabelRow}>
              <ThemedText variant="labelStrong" style={styles.sfLabel}>FULL ADDRESS</ThemedText>
              <ThemedText variant="labelStrong" style={styles.sfRequired}>*</ThemedText>
            </View>
            <TextInput 
              style={[typography.bodyStrong, styles.sfInput]} 
              placeholder="Auto-filled from map pin"
              placeholderTextColor={colors.textPlaceholder}
              value={form.fullAddress} 
              onChangeText={t => setForm({...form, fullAddress: t})}
            />
          </View>

          <View style={styles.splitRow}>
            <View style={{ flex: 1 }}>
              <View style={styles.sfLabelRow}>
                <ThemedText variant="labelStrong" style={styles.sfLabel}>PINCODE</ThemedText>
              </View>
              <TextInput 
                style={[typography.bodyStrong, styles.sfInput]} 
                placeholder="560034"
                placeholderTextColor={colors.textPlaceholder}
                keyboardType="number-pad"
                maxLength={6}
                value={form.pincode} 
                onChangeText={t => setForm({...form, pincode: t.replace(/\D/g, '')})}
              />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.sfLabelRow}>
                <ThemedText variant="labelStrong" style={styles.sfLabel}>LANDMARK</ThemedText>
              </View>
              <TextInput 
                style={[typography.bodyStrong, styles.sfInput]} 
                placeholder="Near coffee shop"
                placeholderTextColor={colors.textPlaceholder}
                value={form.landmark} 
                onChangeText={t => setForm({...form, landmark: t})}
              />
            </View>
          </View>

          <View style={styles.sfRow}>
            <View style={styles.sfLabelRow}>
              <ThemedText variant="labelStrong" style={styles.sfLabel}>SAVE AS</ThemedText>
              <ThemedText variant="labelStrong" style={styles.sfRequired}>*</ThemedText>
            </View>
            <View style={styles.typeRow}>
              <TouchableOpacity style={[styles.typePill, form.type === 'home' && styles.typePillSelected]} onPress={() => setForm({...form, type: 'home'})}>
                <Icon icon={Home} color={form.type === 'home' ? 'accent' : 'textSecondary'} size="sm" />
                <ThemedText variant="smallStrong" style={{ color: form.type === 'home' ? colors.surface : colors.text }}>Home</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.typePill, form.type === 'work' && styles.typePillSelected]} onPress={() => setForm({...form, type: 'work'})}>
                <Icon icon={Briefcase} color={form.type === 'work' ? 'accent' : 'textSecondary'} size="sm" />
                <ThemedText variant="smallStrong" style={{ color: form.type === 'work' ? colors.surface : colors.text }}>Work</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.typePill, form.type === 'other' && styles.typePillSelected]} onPress={() => setForm({...form, type: 'other'})}>
                <Icon icon={Star} color={form.type === 'other' ? 'accent' : 'textSecondary'} size="sm" />
                <ThemedText variant="smallStrong" style={{ color: form.type === 'other' ? colors.surface : colors.text }}>Other</ThemedText>
              </TouchableOpacity>
            </View>
          </View>

          {form.type === 'other' && (
            <View style={styles.sfRow}>
              <View style={styles.sfLabelRow}>
                <ThemedText variant="labelStrong" style={styles.sfLabel}>CUSTOM LABEL</ThemedText>
                <ThemedText variant="labelStrong" style={styles.sfRequired}>*</ThemedText>
              </View>
              <TextInput 
                style={[typography.bodyStrong, styles.sfInput]} 
                placeholder="e.g. Mom's place, Gym"
                placeholderTextColor={colors.textPlaceholder}
                maxLength={20}
                value={form.customLabel} 
                onChangeText={t => setForm({...form, customLabel: t})}
              />
            </View>
          )}

          {!inCoverage && (
            <View style={styles.toggleRow}>
              <View style={styles.toggleRowText}>
                <ThemedText variant="bodyStrong" style={{ color: colors.text }}>Make default</ThemedText>
                <ThemedText variant="caption" style={{ color: colors.textSecondary }}>Not available (Out of coverage)</ThemedText>
              </View>
              <Switch disabled value={false} />
            </View>
          )}
          
          {inCoverage && (
            <View style={styles.toggleRow}>
              <View style={styles.toggleRowText}>
                <ThemedText variant="bodyStrong" style={{ color: colors.text }}>Make default</ThemedText>
                <ThemedText variant="caption" style={{ color: colors.textSecondary }}>Use this address at checkout</ThemedText>
              </View>
              <Switch 
                value={form.isDefault} 
                onValueChange={(v) => setForm({...form, isDefault: v})} 
                trackColor={{ false: colors.border, true: palette.forest }}
                thumbColor={colors.surface}
              />
            </View>
          )}

        </ScrollView>
      <View style={styles.sheetStickyBottom}>
        <TouchableOpacity style={[styles.sheetBtn, styles.sheetBtnCancel]} onPress={onClose}>
          <ThemedText variant="bodyStrong" style={{ color: colors.text, textTransform: 'uppercase' }}>CANCEL</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.sheetBtn, styles.sheetBtnConfirm, !isFormValid && { opacity: 0.5 }]} 
          disabled={!isFormValid}
          onPress={() => onSave(form)}
        >
          <ThemedText variant="bodyStrong" style={{ color: colors.surface, textTransform: 'uppercase' }}>SAVE ADDRESS</ThemedText>
        </TouchableOpacity>
      </View>
      </>
    </BottomSheet>
  );
}

const getStyles = (colors: any, palette: any) => StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,29,47,0.55)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  modal: { width: '100%', maxWidth: 320, backgroundColor: colors.surface, borderRadius: 20, overflow: 'hidden', elevation: 10, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 20, shadowOffset: { width: 0, height: 10 } },
  modalContent: { padding: 20 },
  modalIconWrap: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginHorizontal: 'auto', marginBottom: 12, alignSelf: 'center' },
  modalTitle: { color: colors.text, textAlign: 'center', marginBottom: 6 },
  modalSub: { color: colors.textSecondary, textAlign: 'center', marginBottom: 16 },
  modalActions: { flexDirection: 'row', gap: 8 },
  modalBtn: { flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  
  sheet: { width: '100%', backgroundColor: colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '92%', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 32, shadowOffset: { width: 0, height: -8 }, elevation: 20 },
  sheetHandle: { width: 36, height: 4, backgroundColor: colors.border, borderRadius: 2, alignSelf: 'center', marginTop: 12 },
  sheetContent: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: Platform.OS === 'ios' ? 34 : 24 },
  sheetHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  sheetTitle: { color: colors.text },
  sheetCloseBtn: { width: 32, height: 32, backgroundColor: colors.background, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  
  bigMap: { width: '100%', height: 180, borderRadius: 14, overflow: 'hidden', marginBottom: 14, backgroundColor: colors.surfaceMuted },
  mapPinCenter: { position: 'absolute', top: '50%', left: '50%', transform: [{ translateX: -12 }, { translateY: -24 }] },
  locateBtn: { position: 'absolute', top: 12, right: 12, backgroundColor: colors.surface, borderRadius: 10, paddingVertical: 6, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 5, elevation: 4, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } },
  
  coverageWarning: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, padding: 10, borderRadius: 10, marginBottom: 12 },
  
  sfRow: { marginBottom: 12 },
  splitRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  sfLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  sfLabel: { color: colors.textSecondary, letterSpacing: 0.6 },
  sfRequired: { color: palette.danger },
  sfInput: { backgroundColor: colors.background, borderWidth: 1.5, borderColor: colors.border, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 14, color: colors.text },
  
  typeRow: { flexDirection: 'row', gap: 6, marginTop: 6 },
  typePill: { flex: 1, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border, borderRadius: 12, paddingVertical: 10, alignItems: 'center', gap: 4 },
  typePillSelected: { backgroundColor: colors.surfaceActive, borderColor: colors.surfaceActive },
  
  toggleRow: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: colors.background, borderRadius: 12, marginBottom: 12, gap: 12 },
  toggleRowText: { flex: 1 },
  
  sheetStickyBottom: { flexDirection: 'row', gap: 8, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.border },
  sheetBtn: { flex: 1, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  sheetBtnCancel: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border },
  sheetBtnConfirm: { backgroundColor: colors.surfaceActive },
});

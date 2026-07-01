import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/layout/screen';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Plus, Check, Trash2, Home, Briefcase, Star, MapPin, AlertCircle, Edit3, Circle } from '@/icons';
import { useTheme } from '@/theme';
import { useToast } from '@/components/ui/toast';
import { AddressSheet, DeleteAddressModal } from '../Components/SavedAddressesModals';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppSelector } from '@/store/hooks';
import { selectUser } from '@/features/auth/store/selectors';
import { AddressEmptyScreen } from '@/features/empty-states';

const INITIAL_ADDRESSES: any[] = [];

export function SavedAddressesScreen() {
  const router = useRouter();
  const { openAdd, openEdit, editData } = useLocalSearchParams<{ openAdd?: string, openEdit?: string, editData?: string }>();
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  const { show } = useToast();

  const [addresses, setAddresses] = useState<any[]>(INITIAL_ADDRESSES);
  
  // Modals state
  const [activeModal, setActiveModal] = useState<'add' | 'edit' | 'delete' | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<any>(null);

  useEffect(() => {
    if (openAdd === 'true') {
      setSelectedAddress(null);
      setActiveModal('add');
    } else if (openEdit === 'true' && editData) {
      try {
        const parsed = JSON.parse(decodeURIComponent(editData as string));
        setSelectedAddress(parsed);
        setActiveModal('edit');
      } catch (e) {
        console.error('Failed to parse editData', e);
      }
    }
  }, [openAdd, openEdit, editData]);

  const handleMakeDefault = (id: string) => {
    const updated = addresses.map(a => ({ ...a, isDefault: a.id === id }));
    setAddresses(updated);
    const newDefault = updated.find(a => a.id === id);
    show(`${newDefault?.label} set as default · Used at checkout`, 'success');
  };

  const handleSaveAddress = (formData: any) => {
    const isNew = activeModal === 'add';
    const label = formData.type === 'other' ? formData.customLabel : (formData.type.charAt(0).toUpperCase() + formData.type.slice(1));
    
    let updated = [...addresses];
    
    const addressObj = {
      id: isNew ? Math.random().toString() : selectedAddress?.id,
      type: formData.type,
      label,
      customLabel: formData.customLabel,
      isDefault: formData.isDefault,
      line1: formData.fullAddress,
      line2: `Bengaluru ${formData.pincode}`,
      distance: '0.0 km',
      inCoverage: true,
      flat: formData.flat,
      fullAddress: formData.fullAddress,
      pincode: formData.pincode,
      landmark: formData.landmark
    };

    if (isNew) {
      updated.push(addressObj);
    } else {
      updated = updated.map(a => a.id === addressObj.id ? addressObj : a);
    }

    // Handle single address or explicit default
    if (updated.length === 1 || addressObj.isDefault) {
      updated = updated.map(a => ({ ...a, isDefault: a.id === addressObj.id }));
    }

    setAddresses(updated);
    setActiveModal(null);
    show(`${label} ${isNew ? 'added' : 'updated'} successfully`, 'success');
  };

  const handleDelete = () => {
    const updated = addresses.filter(a => a.id !== selectedAddress?.id);
    // If we deleted the default, assign next available to default
    if (selectedAddress?.isDefault && updated.length > 0) {
      updated[0].isDefault = true;
    }
    setAddresses(updated);
    setActiveModal(null);
    show(`${selectedAddress?.label} deleted`, 'success');
  };

  const allServiceable = addresses.every(a => a.inCoverage);

  return (
    <Screen edges={['top', 'bottom']} padding="none">
      <View style={styles.topNav}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <Icon icon={ArrowLeft} color="text" size="md" />
        </TouchableOpacity>
        <View style={styles.topNavTitleWrap}>
          <ThemedText variant="h2" style={styles.topNavTitle}>Saved addresses</ThemedText>
          <ThemedText variant="caption" style={styles.topNavSub}>
            <ThemedText variant="captionStrong" style={{ color: colors.text }}>{addresses.length}</ThemedText> addresses · Used at checkout
          </ThemedText>
        </View>
        <TouchableOpacity 
          style={[styles.iconBtn, { backgroundColor: colors.surfaceActive, borderColor: colors.surfaceActive }]} 
          onPress={() => {
            if (addresses.length >= 10) {
              show('Address book full. Delete an old address to add a new one.', 'error');
            } else {
              setSelectedAddress(null);
              setActiveModal('add');
            }
          }}
        >
          <Icon icon={Plus} color="accent" size="md" />
        </TouchableOpacity>
      </View>

      {addresses.length === 0 ? (
        <View style={{ flex: 1 }}>
          <AddressEmptyScreen onAddAddress={() => setActiveModal('add')} />
        </View>
      ) : (
      <ScrollView style={styles.bodyScroll} contentContainerStyle={{ paddingBottom: 32 }}>
        {addresses.length > 0 && allServiceable && (
          <View style={styles.coverageInfo}>
            <View style={styles.coverageInfoIcon}>
              <Icon icon={Check} color="white" size="xs" />
            </View>
            <ThemedText variant="caption" style={styles.coverageInfoText}>
              <ThemedText variant="captionStrong" style={{ color: colors.text }}>LocalBites delivers across Bengaluru</ThemedText> · All {addresses.length} addresses are within our coverage zone
            </ThemedText>
          </View>
        )}

        {addresses.length > 0 && (
          <ThemedText variant="labelStrong" style={styles.sectionTitle}>YOUR ADDRESSES</ThemedText>
        )}

        {[...addresses].sort((a, b) => (a.isDefault === b.isDefault ? 0 : a.isDefault ? -1 : 1)).map(addr => (
          <View key={addr.id} style={styles.addrCard}>
            <View style={styles.addrContent}>
              <View style={styles.addrMap}>
                <LinearGradient colors={colors.surface === palette.white ? [colors.infoSurface, colors.infoBorder] : [palette.darkElevated, palette.darkSurface]} style={StyleSheet.absoluteFill} />
                <View style={[styles.addrPinDot, { borderColor: colors.surface, backgroundColor: addr.type === 'home' ? palette.forest : addr.type === 'work' ? palette.steel : palette.amber }]} />
              </View>
              <View style={styles.addrInfo}>
                <View style={styles.addrHeaderRow}>
                  <View style={[styles.addrTypeIcon, addr.type === 'home' ? styles.bgHome : addr.type === 'work' ? styles.bgWork : styles.bgOther]}>
                    <Icon icon={addr.type === 'home' ? Home : addr.type === 'work' ? Briefcase : Star} color={addr.type === 'other' ? 'textOnAccent' : 'primaryOn'} size="xs" />
                  </View>
                  <ThemedText variant="bodyStrong" style={styles.addrLabel}>{addr.label}</ThemedText>
                  {addr.isDefault && (
                    <View style={styles.addrDefaultBadge}>
                      <ThemedText variant="labelStrong" style={{ fontSize: 9, color: palette.pine }}>DEFAULT</ThemedText>
                    </View>
                  )}
                </View>
                <ThemedText variant="smallStrong" style={styles.addrLine1} numberOfLines={2}>{addr.line1}</ThemedText>
                <ThemedText variant="caption" style={styles.addrLine2}>{addr.line2}</ThemedText>
                <View style={styles.addrDistance}>
                  <Icon icon={MapPin} color="textSecondary" size="xs" />
                  <ThemedText variant="caption" style={{ color: colors.textSecondary }}>
                    <ThemedText variant="captionStrong" style={{ color: colors.text }}>{addr.distance}</ThemedText> from current location
                  </ThemedText>
                </View>
              </View>
            </View>
            
            <View style={styles.addrActions}>
              <TouchableOpacity 
                style={[styles.addrActionBtn, (!addr.inCoverage || addr.isDefault) && { opacity: 0.5 }]} 
                disabled={!addr.inCoverage || addr.isDefault}
                onPress={() => handleMakeDefault(addr.id)}
              >
                <Icon icon={addr.isDefault ? Check : Circle} color={addr.isDefault ? 'textSecondary' : 'primary'} size="xs" />
                <ThemedText variant="smallStrong" style={{ color: addr.isDefault ? colors.textSecondary : palette.forest }}>{addr.isDefault ? 'Default' : 'Make default'}</ThemedText>
              </TouchableOpacity>
              <View style={styles.actionDivider} />
              <TouchableOpacity style={styles.addrActionBtn} onPress={() => { setSelectedAddress(addr); setActiveModal('edit'); }}>
                <Icon icon={Edit3} color="text" size="xs" />
                <ThemedText variant="smallStrong" style={{ color: colors.text }}>Edit</ThemedText>
              </TouchableOpacity>
              <View style={styles.actionDivider} />
              <TouchableOpacity style={styles.addrActionBtn} onPress={() => { setSelectedAddress(addr); setActiveModal('delete'); }}>
                <Icon icon={Trash2} color="danger" size="xs" />
                <ThemedText variant="smallStrong" style={{ color: palette.danger }}>Delete</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {addresses.length < 10 && (
          <TouchableOpacity style={styles.addNewCard} onPress={() => { setSelectedAddress(null); setActiveModal('add'); }}>
            <View style={styles.addNewIcon}>
              <Icon icon={Plus} color="textSecondary" size="sm" />
            </View>
            <View style={styles.addNewText}>
              <ThemedText variant="bodyStrong" style={styles.addNewTitle}>Add a new address</ThemedText>
              <ThemedText variant="caption" style={styles.addNewSub}>Use current location or pick on map</ThemedText>
            </View>
          </TouchableOpacity>
        )}
      </ScrollView>
      )}

      {/* Modals */}
      <AddressSheet 
        visible={activeModal === 'add' || activeModal === 'edit'} 
        onClose={() => setActiveModal(null)} 
        onSave={handleSaveAddress}
        initialData={activeModal === 'edit' ? selectedAddress : null}
        isEdit={activeModal === 'edit'}
      />
      <DeleteAddressModal
        visible={activeModal === 'delete'}
        onClose={() => setActiveModal(null)}
        onConfirm={handleDelete}
        addressLabel={selectedAddress?.label}
      />
    </Screen>
  );
}

const getStyles = (colors: any, palette: any) => StyleSheet.create({
  topNav: { backgroundColor: colors.surface, paddingTop: 16, paddingBottom: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { width: 38, height: 38, backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  topNavTitleWrap: { flex: 1 },
  topNavTitle: { color: colors.text, letterSpacing: -0.01 },
  topNavSub: { color: colors.textSecondary, marginTop: 2 },
  bodyScroll: { flex: 1, backgroundColor: colors.background, paddingTop: 12 },
  coverageInfo: { marginHorizontal: 16, marginBottom: 12, backgroundColor: colors.successSurface, borderWidth: 1, borderColor: colors.successBorder, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 10 },
  coverageInfoIcon: { width: 28, height: 28, backgroundColor: palette.forest, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  coverageInfoText: { flex: 1, color: palette.pine },
  sectionTitle: { color: colors.textSecondary, marginHorizontal: 16, marginTop: 4, marginBottom: 8 },
  addrCard: { marginHorizontal: 16, marginBottom: 12, backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.border, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 1 } },
  addrContent: { flexDirection: 'row', gap: 12, padding: 14 },
  addrMap: { width: 78, height: 78, borderRadius: 12, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  addrPinDot: { width: 18, height: 18, borderRadius: 9, borderWidth: 3.5 },
  addrInfo: { flex: 1 },
  addrHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  addrTypeIcon: { width: 22, height: 22, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  bgHome: { backgroundColor: palette.forest },
  bgWork: { backgroundColor: palette.steel },
  bgOther: { backgroundColor: palette.amber },
  addrLabel: { color: colors.text },
  addrDefaultBadge: { marginLeft: 'auto', backgroundColor: colors.successSurface, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  addrLine1: { color: colors.text, marginBottom: 2 },
  addrLine2: { color: colors.textSecondary, marginBottom: 2 },
  addrDistance: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  addrActions: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.background },
  addrActionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 10 },
  actionDivider: { width: 1, backgroundColor: colors.border },
  addNewCard: { marginHorizontal: 16, marginBottom: 12, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border, borderStyle: 'dashed', borderRadius: 16, paddingVertical: 18, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  addNewIcon: { width: 38, height: 38, backgroundColor: colors.background, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  addNewText: { flex: 1 },
  addNewTitle: { color: colors.text },
  addNewSub: { color: colors.textSecondary, marginTop: 2 },
});

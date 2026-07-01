import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Contact, IdCard, Car, Check, AlertTriangle } from '@/icons';
import { palette } from '@/theme/colors';
import { DocumentStatus } from '../types/ProfileTypes';

type Props = {
  aadhaar: DocumentStatus;
  drivingLicense: DocumentStatus;
  vehicleRc: DocumentStatus;
  onReupload: (doc: 'aadhaar' | 'drivingLicense' | 'vehicleRc') => void;
};

export const KycDocumentsCard = ({ aadhaar, drivingLicense, vehicleRc, onReupload }: Props) => {
  const renderStatusPill = (status: DocumentStatus['status'], isReuploadable = false, onReuploadPress?: () => void) => {
    if (status === 'verified') {
      return (
        <View style={[styles.statusPill, styles.verifiedPill]}>
          <Icon icon={Check} size={10} color={palette.forest} strokeWidth={3} />
          <ThemedText style={[styles.statusText, { color: palette.forest }]}>Verified</ThemedText>
        </View>
      );
    }
    if (status === 'pending') {
      return (
        <View style={[styles.statusPill, styles.pendingPill]}>
          <ThemedText style={[styles.statusText, { color: palette.gold }]}>Pending</ThemedText>
        </View>
      );
    }
    if (status === 'expiring') {
      if (isReuploadable && onReuploadPress) {
        return (
          <TouchableOpacity onPress={onReuploadPress}>
            <ThemedText style={[styles.statusText, { color: palette.forest, textDecorationLine: 'underline', fontSize: 11.5 }]}>
              Re-upload
            </ThemedText>
          </TouchableOpacity>
        );
      }
      return (
        <View style={[styles.statusPill, styles.expiringPill]}>
          <Icon icon={AlertTriangle} size={10} color={palette.danger} strokeWidth={2.4} />
          <ThemedText style={[styles.statusText, { color: palette.danger }]}>Expiring</ThemedText>
        </View>
      );
    }
    return null;
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>KYC & documents</ThemedText>
      </View>

      <View style={styles.docRow}>
        <View style={styles.iconBox}>
          <Icon icon={Contact} size={20} color={palette.slate} strokeWidth={2} />
        </View>
        <View style={styles.infoCol}>
          <ThemedText style={styles.docName}>Aadhaar / KYC</ThemedText>
          <ThemedText style={[styles.docMeta, styles.mono]}>{aadhaar.meta}</ThemedText>
        </View>
        {renderStatusPill(aadhaar.status, true, () => onReupload('aadhaar'))}
      </View>

      <View style={styles.docRow}>
        <View style={styles.iconBox}>
          <Icon icon={IdCard} size={20} color={palette.slate} strokeWidth={2} />
        </View>
        <View style={styles.infoCol}>
          <ThemedText style={styles.docName}>Driving Licence</ThemedText>
          <ThemedText style={[styles.docMeta, drivingLicense.status === 'expiring' ? styles.boldMeta : null]}>
            {drivingLicense.meta}
          </ThemedText>
        </View>
        {renderStatusPill(drivingLicense.status, true, () => onReupload('drivingLicense'))}
      </View>

      <View style={[styles.docRow, { borderBottomWidth: 0 }]}>
        <View style={styles.iconBox}>
          <Icon icon={Car} size={20} color={palette.slate} strokeWidth={2} />
        </View>
        <View style={styles.infoCol}>
          <ThemedText style={styles.docName}>Vehicle RC</ThemedText>
          <ThemedText style={[styles.docMeta, styles.mono]}>{vehicleRc.meta}</ThemedText>
        </View>
        {renderStatusPill(vehicleRc.status, true, () => onReupload('vehicleRc'))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderColor: palette.mist,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 14,
  },
  header: {
    paddingTop: 14,
    paddingHorizontal: 15,
    paddingBottom: 4,
  },
  title: {
    fontSize: 13,
    fontFamily: 'DMSans_700Bold',
    color: palette.midnight,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: palette.mist,
    gap: 12,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: palette.paper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCol: {
    flex: 1,
  },
  docName: {
    fontSize: 14,
    fontFamily: 'DMSans_700Bold',
    color: palette.midnight,
  },
  docMeta: {
    fontSize: 11,
    fontFamily: 'DMSans_400Regular',
    color: palette.slate,
    marginTop: 1,
  },
  boldMeta: {
    fontFamily: 'DMSans_700Bold',
  },
  mono: {
    fontFamily: 'JetBrainsMono_600SemiBold',
  },
  statusPill: {
    paddingVertical: 3,
    paddingHorizontal: 9,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  verifiedPill: {
    backgroundColor: palette.frost,
  },
  pendingPill: {
    backgroundColor: palette.warningSurface,
  },
  expiringPill: {
    backgroundColor: palette.dangerSurface,
  },
  statusText: {
    fontSize: 9.5,
    fontFamily: 'DMSans_700Bold',
  },
});

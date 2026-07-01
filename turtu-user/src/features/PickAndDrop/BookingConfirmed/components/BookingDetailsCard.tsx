import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Copy, MapPin, Shield } from 'lucide-react-native';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface BookingDetailsCardProps {
  bookingId: string;
  size: string;
  isFragile: boolean;
  parcelsCount: number;
  selectedTier: string;
  pickupName: string;
  dropName: string;
  distanceKm: number;
  payerMode: string;
  totalPrice: string;
}

export const BookingDetailsCard: React.FC<BookingDetailsCardProps> = ({
  bookingId,
  size,
  isFragile,
  parcelsCount,
  selectedTier,
  pickupName,
  dropName,
  distanceKm,
  payerMode,
  totalPrice,
}) => {
  // Format tier display
  const tierDisplay = selectedTier === 'free' ? 'Basic cover' : 
                      selectedTier === '2k' ? '₹2K cover' :
                      selectedTier === '5k' ? '₹5K cover' :
                      selectedTier === '10k' ? '₹10K cover' :
                      selectedTier === 'high' ? 'High value cover' : '';

  const handleCopyId = async () => {
    await Clipboard.setStringAsync(bookingId || 'LBP47K2N9');
    Alert.alert('Copied!', 'Booking ID copied to clipboard.');
  };

  return (
    <View style={styles.card}>
      <View style={styles.bookingIdRow}>
        <View>
          <Text style={styles.bookingIdLabel}>BOOKING ID</Text>
          <Text style={styles.bookingIdValue}>#{bookingId || 'LBP47K2N9'}</Text>
        </View>
        <TouchableOpacity style={styles.copyBtn} onPress={handleCopyId}>
          <Copy color={palette.midnight} size={11} strokeWidth={2.4} />
          <Text style={styles.copyBtnText}>Copy</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bookingChips}>
        <View style={styles.bChip}>
          <Text style={styles.bChipText}>{size.charAt(0).toUpperCase() + size.slice(1)}{parcelsCount > 1 ? ` · ${parcelsCount} parcels` : ''}</Text>
        </View>
        {isFragile && (
          <View style={[styles.bChip, styles.bChipFragile]}>
            <Text style={[styles.bChipText, { color: palette.gold }]}>Fragile</Text>
          </View>
        )}
        {selectedTier && selectedTier !== 'free' && (
          <View style={[styles.bChip, styles.bChipCover]}>
            <Text style={[styles.bChipText, { color: palette.pine }]}>{tierDisplay}</Text>
          </View>
        )}
      </View>

      <View style={styles.bookingMetaRow}>
        <View style={styles.bookingMetaIcon}>
          <MapPin color={palette.steel} size={14} />
        </View>
        <View style={styles.bookingMetaTextWrap}>
          <Text style={styles.bookingMetaText}>
            <Text style={{ fontWeight: '700' }}>{pickupName}</Text> → <Text style={{ fontWeight: '700' }}>{dropName}</Text>
          </Text>
          <Text style={styles.bookingMetaSub}>{distanceKm} km route</Text>
        </View>
      </View>

      <View style={styles.bookingMetaRow}>
        <View style={[styles.bookingMetaIcon, { backgroundColor: palette.upiText }]}>
          <Text style={{ fontSize: 9, fontWeight: '700', color: palette.white }}>UPI</Text>
        </View>
        <View style={styles.bookingMetaTextWrap}>
          <Text style={[styles.bookingMetaText, { fontWeight: '700' }]}>
            {payerMode === 'receiver' ? 'Receiver pays — link sent' : 'Sender paid via UPI'}
          </Text>
          <Text style={styles.bookingMetaSub}>
            {payerMode === 'receiver' ? '10 min to pay · Web UPI / Card' : '9876543210@paytm · Payment received'}
          </Text>
        </View>
        <Text style={styles.bookingMetaAmount}>{payerMode === 'receiver' ? 'Pending' : `₹${totalPrice}`}</Text>
      </View>

      <View style={styles.policyStrip}>
        <Shield color={palette.steel} size={14} style={{ marginTop: 1 }} />
        <Text style={styles.policyText}>
          <Text style={{ fontWeight: '700', color: palette.midnight }}>Payment mode locked</Text> after booking confirmation. To change, cancel and rebook.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.white,
    borderRadius: radii.cardLg,
    padding: 14,
    marginBottom: spacing[3],
    ...shadows.card,
  },
  bookingIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: palette.mist,
    borderStyle: 'dashed',
  },
  bookingIdLabel: {
    ...typography.labelStrong,
    color: palette.slate,
    letterSpacing: 0.8,
  },
  bookingIdValue: {
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: '700',
    color: palette.midnight,
  },
  copyBtn: {
    backgroundColor: palette.paper,
    borderWidth: 1,
    borderColor: palette.mist,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  copyBtnText: {
    ...typography.captionStrong,
    color: palette.midnight,
  },
  bookingChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  bChip: {
    backgroundColor: palette.paper,
    borderWidth: 1,
    borderColor: palette.mist,
    borderRadius: radii.pill,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  bChipText: {
    ...typography.captionStrong,
    color: palette.midnight,
  },
  bChipFragile: {
    backgroundColor: palette.warningSurface,
    borderColor: palette.gold,
  },
  cashBadge: {
    backgroundColor: palette.warningSurface,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  bChipCover: {
    backgroundColor: palette.frost,
    borderColor: palette.sage,
  },
  bookingMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.paper,
    borderRadius: radii.lg,
    padding: 8,
    paddingHorizontal: 10,
    marginBottom: 6,
  },
  bookingMetaIcon: {
    width: 28,
    height: 28,
    backgroundColor: palette.white,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  bookingMetaTextWrap: {
    flex: 1,
  },
  bookingMetaText: {
    ...typography.small,
    color: palette.midnight,
  },
  bookingMetaSub: {
    fontSize: 10,
    color: palette.slate,
    fontWeight: '500',
    marginTop: 1,
  },
  bookingMetaAmount: {
    ...typography.bodyStrong,
    color: palette.midnight,
  },
  policyStrip: {
    backgroundColor: palette.paper,
    borderRadius: radii.lg,
    padding: 9,
    paddingHorizontal: 12,
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  policyText: {
    fontSize: 10.5,
    color: palette.slate,
    lineHeight: 15,
    flex: 1,
  },
});

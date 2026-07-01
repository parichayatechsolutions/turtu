import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows, pickAndDropSize } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { Phone, MessageSquare, Star } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { TrackingStatus } from '@/features/PickAndDrop/types';

interface PartnerCardProps {
  status: TrackingStatus;
}

export function PartnerCard({ status }: PartnerCardProps) {
  // Hide partner card if failed pickup
  if (status === 'failed_pickup') return null;

  const handleCall = () => Linking.openURL('tel:+1234567890');
  const handleMessage = () => Linking.openURL('sms:+1234567890');

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.avatarWrap}>
          <LinearGradient colors={[palette.forest, palette.pine]} style={StyleSheet.absoluteFillObject} />
          <Text style={styles.avatarText}>V</Text>
        </View>
        <View style={styles.infoWrap}>
          <Text style={styles.name}>Vinay R.</Text>
          <Text style={styles.vehicle}>Honda Activa · <Text style={{ fontWeight: '800', color: palette.midnight }}>KA01AB1234</Text></Text>
          <View style={styles.ratingBadge}>
            <Star color={palette.gold} fill={palette.gold} size={10} />
            <Text style={styles.ratingText}>4.9 (420+ trips)</Text>
          </View>
        </View>
      </View>
      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleMessage}>
          <MessageSquare color={palette.midnight} size={16} strokeWidth={2.5} />
          <Text style={styles.actionBtnText}>Message</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.actionBtnPrimary]} onPress={handleCall}>
          <Phone color={palette.white} size={16} strokeWidth={2.5} />
          <Text style={[styles.actionBtnText, { color: palette.white }]}>Call</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing[4],
    marginTop: spacing[3],
    backgroundColor: palette.white,
    borderRadius: radii.cardLg,
    padding: spacing[4],
    ...shadows.card,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatarWrap: {
    width: 50,
    height: 50,
    borderRadius: radii.pill,
    borderWidth: 3,
    borderColor: palette.frost,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  avatarText: {
    fontFamily: 'Fraunces-Medium',
    fontSize: 20,
    color: palette.white,
    zIndex: 2,
  },
  infoWrap: {
    flex: 1,
  },
  name: {
    ...typography.smallStrong,
    fontSize: 14,
    marginBottom: 2,
  },
  vehicle: {
    ...typography.caption,
    fontSize: 11,
    color: palette.slate,
  },
  ratingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: palette.frost,
    flexDirection: 'row',
    alignItems: 'center',
    gap: pickAndDropSize.gapXs,
    paddingHorizontal: pickAndDropSize.pillPaddingH,
    paddingVertical: pickAndDropSize.pillPaddingV,
    borderRadius: radii.sm,
    marginTop: spacing.xs,
  },
  ratingText: {
    ...typography.caption,
    fontSize: 10,
    fontWeight: '700',
    color: palette.pine,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  actionBtn: {
    flex: 1,
    height: spacing['10'],
    backgroundColor: palette.white,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderColor: palette.mist,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: pickAndDropSize.gapSm,
  },
  actionBtnText: {
    ...typography.labelStrong,
    color: palette.midnight,
  },
  actionBtnPrimary: {
    backgroundColor: palette.midnight,
    borderColor: palette.midnight,
  },
});

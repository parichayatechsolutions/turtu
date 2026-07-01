import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share } from 'react-native';
import { Link2, ChevronRight } from 'lucide-react-native';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows, pickAndDropSize } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface ShareTrackingCardProps {
  receiverName?: string;
}

export const ShareTrackingCard: React.FC<ShareTrackingCardProps> = ({ receiverName = 'Priya' }) => {
  const trackingUrl = "https://localbites.app/track/p47k2n9";

  const handleShareGeneric = async () => {
    try {
      await Share.share({ message: `Track your Turtu delivery here: ${trackingUrl}` });
    } catch (e) {}
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleShareGeneric} activeOpacity={0.7}>
      <View style={styles.iconWrap}>
        <Link2 color={palette.pine} size={18} strokeWidth={2.5} />
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.title}>Share live tracking with {receiverName}</Text>
        <Text style={styles.sub}>
          Active for <Text style={styles.subBold}>2 hr after delivery</Text> · expires at 12:18 PM
        </Text>
      </View>
      <ChevronRight color={palette.slate} size={18} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.white,
    borderRadius: radii.cardLg,
    padding: spacing[3],
    paddingHorizontal: spacing[4],
    marginBottom: spacing[3],
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    ...shadows.card,
  },
  iconWrap: {
    width: pickAndDropSize.iconXl,
    height: pickAndDropSize.iconXl,
    backgroundColor: palette.frost,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
  title: {
    ...typography.smallStrong,
    color: palette.midnight,
    marginBottom: 2,
  },
  sub: {
    ...typography.caption,
    fontSize: 10,
    color: palette.slate,
  },
  subBold: {
    fontWeight: '700',
    color: palette.midnight,
  },
});

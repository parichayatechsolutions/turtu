/**
 * SurgeBanner
 *
 * Yellow info banner shown when surge pricing is active in the user's area.
 * Matches the HTML reference's amber warning panel with a bolt icon.
 */
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Zap } from '@/icons';
import { useTheme } from '@/theme';

type Props = {
  surgeFeeRupees: number;
};

export function SurgeBanner({ surgeFeeRupees }: Props) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor: theme.colors.warningSurface,
          borderColor: theme.colors.warningBorder,
          borderRadius: theme.radii.cardLg,
        },
      ]}
    >
      <View
        style={[
          styles.iconWrap,
          { borderRadius: theme.radii.md, backgroundColor: theme.colors.warning },
        ]}
      >
        <Icon icon={Zap} size="sm" color="#fff" />
      </View>

      <View style={styles.text}>
        <ThemedText variant="bodyStrong" style={{ color: theme.palette.brownAlert }}>
          High demand in your area · ₹{surgeFeeRupees} surge fee
        </ThemedText>
        <ThemedText variant="caption" style={{ color: theme.palette.brownAlert, marginTop: 2, lineHeight: 18 }}>
          Orders are taking longer than usual. We've added a small surge to keep
          delivery partners coming.
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  iconWrap: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  text: {
    flex: 1,
  },
});

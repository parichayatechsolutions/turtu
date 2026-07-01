import { StyleSheet, View } from 'react-native';
import { useTheme, pickAndDropSize, liveTrackingSize } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';

export function HowItWorks() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { marginBottom: pickAndDropSize.cardPadding }]}>
      <ThemedText
        variant="labelStrong"
        color="textSecondary"
        style={[
          styles.sectionTitle,
          {
            marginHorizontal: theme.spacing.lg,
            marginBottom: theme.spacing.sm,
          },
        ]}
      >
        HOW IT WORKS
      </ThemedText>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            marginHorizontal: theme.spacing.lg,
            borderRadius: theme.radii.cardLg,
            paddingHorizontal: pickAndDropSize.cardPadding,
            paddingVertical: theme.spacing.lg,
            ...theme.shadows.card,
          },
        ]}
      >
        {/* Step 1 */}
        <View style={styles.row}>
          <View style={[styles.timelineCol, { marginRight: theme.spacing.md }]}>
            <View
              style={[
                styles.numCircle,
                { backgroundColor: theme.palette.midnight },
              ]}
            >
              <ThemedText
                variant="h3"
                style={[styles.numText, { color: theme.palette.amber }]}
              >
                1
              </ThemedText>
            </View>
            <View
              style={[
                styles.line,
                {
                  backgroundColor: theme.colors.border,
                  height: liveTrackingSize.pinBodySize,
                  width: liveTrackingSize.stepperTrackHeight,
                  marginVertical: theme.spacing.xs,
                },
              ]}
            />
          </View>
          <View style={[styles.textCol, { paddingTop: theme.spacing.xs, paddingBottom: theme.spacing.lg }]}>
            <ThemedText variant="bodySmallStrong" color="text">
              Share your code{' '}
              <ThemedText variant="bodySmallStrong" style={{ color: theme.palette.gold }}>
                ARJUN100
              </ThemedText>
            </ThemedText>
            <ThemedText variant="caption" color="textSecondary">
              WhatsApp, SMS, or any app — friends use it at signup
            </ThemedText>
          </View>
        </View>

        {/* Step 2 */}
        <View style={styles.row}>
          <View style={[styles.timelineCol, { marginRight: theme.spacing.md }]}>
            <View
              style={[
                styles.numCircle,
                { backgroundColor: theme.palette.midnight },
              ]}
            >
              <ThemedText
                variant="h3"
                style={[styles.numText, { color: theme.palette.amber }]}
              >
                2
              </ThemedText>
            </View>
            <View
              style={[
                styles.line,
                {
                  backgroundColor: theme.colors.border,
                  height: liveTrackingSize.pinBodySize,
                  width: liveTrackingSize.stepperTrackHeight,
                  marginVertical: theme.spacing.xs,
                },
              ]}
            />
          </View>
          <View style={[styles.textCol, { paddingTop: theme.spacing.xs, paddingBottom: theme.spacing.lg }]}>
            <ThemedText variant="bodySmallStrong" color="text">
              They place their first order
            </ThemedText>
            <ThemedText variant="caption" color="textSecondary">
              Min order value{' '}
              <ThemedText variant="captionStrong" color="text">
                ₹199
              </ThemedText>
              . Any vertical: food / grocery / parcel / stores
            </ThemedText>
          </View>
        </View>

        {/* Step 3 */}
        <View style={styles.row}>
          <View style={[styles.timelineCol, { marginRight: theme.spacing.md }]}>
            <View
              style={[
                styles.numCircle,
                { backgroundColor: theme.palette.midnight },
              ]}
            >
              <ThemedText
                variant="h3"
                style={[styles.numText, { color: theme.palette.amber }]}
              >
                3
              </ThemedText>
            </View>
          </View>
          <View style={[styles.textCol, { paddingTop: theme.spacing.xs, paddingBottom: theme.spacing.lg }]}>
            <ThemedText variant="bodySmallStrong" color="text">
              You both get{' '}
              <ThemedText variant="bodySmallStrong" style={{ color: theme.palette.gold }}>
                ₹100
              </ThemedText>{' '}
              wallet credit
            </ThemedText>
            <ThemedText variant="caption" color="textSecondary">
              Auto-credited to your{' '}
              <ThemedText variant="captionStrong" color="text">
                LocalBites Wallet
              </ThemedText>{' '}
              within 24 hours of delivery
            </ThemedText>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  sectionTitle: {
    fontSize: 10.5,
  },
  card: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    position: 'relative',
  },
  timelineCol: {
    width: 36,
    alignItems: 'center',
  },
  numCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  numText: {
    fontFamily: 'Fraunces_600SemiBold',
    fontSize: 16,
  },
  line: {
    zIndex: 1,
  },
  textCol: {
    flex: 1,
  },
});

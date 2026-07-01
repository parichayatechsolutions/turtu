import { StyleSheet, View } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row, Card } from '@/components/layout';
import { Icon, Home, Phone } from '@/icons';
import type { OrderConfirmed } from '@/features/OrderConfirmed/types';

type Props = {
  order: OrderConfirmed;
};

export function AddressCard({ order }: Props) {
  const theme = useTheme();
  const { address } = order;
  const isContactless = order.status === 'contactless';

  return (
    <Card padding="md" radius="cardLg" style={{ marginTop: spacing.md }}>
      <ThemedText variant="label" color="textSecondary" style={styles.sectionLabel}>
        DELIVERING TO
      </ThemedText>

      <Row align="flex-start" gap="sm">
        <View style={[styles.iconBox, { backgroundColor: theme.colors.successSurface }]}>
          <Icon icon={Home} size="sm" color="primary" strokeWidth={2.2} />
        </View>

        <View style={{ flex: 1 }}>
          <Row align="center" gap="xs" style={{ marginBottom: spacing.xs }}>
            <View style={[styles.labelBadge, { backgroundColor: theme.colors.successSurface }]}>
              <ThemedText variant="label" style={{ color: theme.palette.pine, fontSize: 9, letterSpacing: 0.6 }}>
                {address.label}
              </ThemedText>
            </View>
            {isContactless && (
              <View style={[styles.contactlessBadge, { backgroundColor: theme.palette.infoSurface }]}>
                <ThemedText variant="label" style={{ color: theme.palette.steel, fontSize: 9, letterSpacing: 0.4 }}>
                  CONTACTLESS
                </ThemedText>
              </View>
            )}
          </Row>

          <ThemedText variant="small" style={{ marginBottom: spacing.xs }}>
            <ThemedText variant="smallStrong">{address.line1}</ThemedText>
            {address.line2 ? `, ${address.line2}` : ''}
          </ThemedText>

          <ThemedText variant="small" color="textSecondary">
            {address.contactName === 'You' ? 'Arjun' : address.contactName} - {address.contactPhone || '+91 9876543210'}
          </ThemedText>

          {/* Contactless note */}
          {isContactless && order.contactlessNote ? (
            <View style={[styles.contactlessNote, { borderColor: theme.colors.infoBorder, backgroundColor: theme.colors.infoSurface }]}>
              <ThemedText variant="small" style={{ color: theme.palette.steel, lineHeight: 18 }}>
                <ThemedText variant="smallStrong" style={{ color: theme.palette.steel }}>Note: </ThemedText>
                {order.contactlessNote}
              </ThemedText>
            </View>
          ) : null}
        </View>
      </Row>
    </Card>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  iconBox: {
    width: 36, height: 36,
    borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  labelBadge: {
    borderRadius: radii.xs,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  contactlessBadge: {
    borderRadius: radii.xs,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  contactlessNote: {
    marginTop: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1,
    padding: spacing.sm,
  },
});

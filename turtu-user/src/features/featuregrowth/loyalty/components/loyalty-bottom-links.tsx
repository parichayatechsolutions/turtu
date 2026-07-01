import { StyleSheet, Pressable, View } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, HelpCircle, ShoppingCart, ChevronRight } from '@/icons';
import { palette, fontFamilies } from '@/theme';

interface LoyaltyBottomLinksProps {
  theme: any;
  onRulesPress: () => void;
  onOrderPress: () => void;
}

export function LoyaltyBottomLinks({ theme, onRulesPress, onOrderPress }: LoyaltyBottomLinksProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Pressable
          onPress={onRulesPress}
          style={({ pressed }) => [
            styles.row,
            styles.borderBottom,
            pressed && { backgroundColor: palette.paper },
          ]}
        >
          <Row align="center" gap="md" style={styles.innerRow}>
            <Icon icon={HelpCircle} size="sm" color={palette.midnight} />
            <ThemedText style={styles.linkText}>
              How tier rules work
            </ThemedText>
          </Row>
          <Icon icon={ChevronRight} size="xs" color={palette.slate} />
        </Pressable>

        <Pressable
          onPress={onOrderPress}
          style={({ pressed }) => [
            styles.row,
            pressed && { backgroundColor: palette.paper },
          ]}
        >
          <Row align="center" gap="md" style={styles.innerRow}>
            <Icon icon={ShoppingCart} size="sm" color={palette.midnight} />
            <ThemedText style={styles.linkText}>
              Order to climb tiers faster
            </ThemedText>
          </Row>
          <Icon icon={ChevronRight} size="xs" color={palette.slate} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  card: {
    backgroundColor: palette.white,
    borderWidth: 1.5,
    borderColor: palette.mist,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: palette.midnight,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  borderBottom: {
    borderBottomWidth: 1.5,
    borderBottomColor: palette.mist,
  },
  innerRow: {
    flex: 1,
  },
  linkText: {
    fontFamily: fontFamilies.body,
    fontSize: 13,
    fontWeight: '700',
    color: palette.midnight,
  },
});

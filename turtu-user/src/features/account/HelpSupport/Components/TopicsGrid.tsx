import { StyleSheet, View, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import {
  Icon,
  LayoutGrid,
  CreditCard,
  RotateCw,
  User,
  Truck,
  Shield,
} from '@/icons';
import type { TopicKey } from '@/features/account/HelpSupport/Types';

type TopicsGridProps = {
  articleCounts: Record<TopicKey, number>;
  onTopicPress: (key: TopicKey) => void;
};

export function TopicsGrid({ articleCounts, onTopicPress }: TopicsGridProps) {
  const theme = useTheme();

  const TOPIC_CONFIG: Record<
    TopicKey,
    {
      icon: typeof LayoutGrid;
      bgColors: [string, string];
      iconColor: string;
      label: string;
    }
  > = {
    orders: {
      icon: LayoutGrid,
      bgColors: [theme.palette.steel, theme.palette.midnight],
      iconColor: theme.palette.white,
      label: 'Orders',
    },
    payments: {
      icon: CreditCard,
      bgColors: [theme.palette.forest, theme.palette.pine],
      iconColor: theme.palette.white,
      label: 'Payments',
    },
    refunds: {
      icon: RotateCw,
      bgColors: [theme.palette.amber, theme.palette.gold],
      iconColor: theme.palette.midnight,
      label: 'Refunds',
    },
    account: {
      icon: User,
      bgColors: [theme.palette.upiBg, theme.palette.upiText],
      iconColor: theme.palette.white,
      label: 'Account',
    },
    delivery: {
      icon: Truck,
      bgColors: [theme.palette.codBg, theme.palette.codText],
      iconColor: theme.palette.white,
      label: 'Delivery',
    },
    safety: {
      icon: Shield,
      bgColors: [theme.palette.sage, theme.palette.forest],
      iconColor: theme.palette.white,
      label: 'Safety',
    },
  };

  const TOPIC_KEYS: TopicKey[] = [
    'orders',
    'payments',
    'refunds',
    'account',
    'delivery',
    'safety',
  ];

  return (
    <View style={styles.grid}>
      {TOPIC_KEYS.map((key) => {
        const cfg = TOPIC_CONFIG[key];
        return (
          <Pressable
            key={key}
            onPress={() => onTopicPress(key)}
            style={({ pressed }) => [
              styles.tile,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
              },
              pressed && {
                borderColor: theme.palette.forest,
                backgroundColor: theme.palette.frost,
                transform: [{ scale: 0.96 }],
              },
            ]}
            accessibilityLabel={`${cfg.label} - ${articleCounts[key]} articles`}
            accessibilityRole="button"
          >
            <View
              style={[styles.iconWrap, { backgroundColor: cfg.bgColors[0] }]}
            >
              <Icon
                icon={cfg.icon}
                color={cfg.iconColor}
                size={18}
                strokeWidth={2.4}
              />
            </View>
            <ThemedText variant="captionStrong" color="text" style={styles.label}>
              {cfg.label}
            </ThemedText>
            <ThemedText variant="label" color="textSecondary" style={styles.count}>
              {articleCounts[key]} articles
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    marginHorizontal: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tile: {
    width: '31%',
    flexBasis: '31%',
    flexGrow: 1,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  label: {
    textAlign: 'center',
  },
  count: {
    marginTop: 3,
  },
});

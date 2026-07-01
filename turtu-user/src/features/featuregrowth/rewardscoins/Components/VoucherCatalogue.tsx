import { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { type Voucher } from '@/features/featuregrowth/Types';
import { GoldCoinMini } from '@/features/featuregrowth/rewardscoins/Components/CoinMini';

interface VoucherCatalogueProps {
  coinBalance: number;
  onVoucherRedeemPress: (v: Voucher) => void;
  filteredVouchers: Voucher[];
}

export function VoucherCatalogue({
  coinBalance,
  onVoucherRedeemPress,
  filteredVouchers,
}: VoucherCatalogueProps) {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState<'all' | 'vouchers' | 'delivery' | 'boosters'>('all');

  const getEmojiForVoucher = (id: string) => {
    if (id === 'v1') return '🎟';
    if (id === 'v2') return '🎁';
    if (id === 'v3') return '🚚';
    if (id === 'v4') return '🚀';
    if (id === 'v5') return '⚡';
    return '💎';
  };

  const renderVoucherTitle = (name: string) => {
    if (name.includes(' · ')) {
      const parts = name.split(' · ');
      return (
        <ThemedText variant="bodySmallStrong" color="text" numberOfLines={1}>
          {parts[0]} ·{' '}
          <ThemedText
            variant="bodySmallStrong"
            style={{ color: theme.palette.gold }}
          >
            {parts[1]}
          </ThemedText>
        </ThemedText>
      );
    }
    if (name.startsWith('2× ')) {
      return (
        <ThemedText variant="bodySmallStrong" color="text" numberOfLines={1}>
          2×{' '}
          <ThemedText
            variant="bodySmallStrong"
            style={{ color: theme.palette.gold }}
          >
            coins boost
          </ThemedText>
        </ThemedText>
      );
    }
    return <ThemedText variant="bodySmallStrong" color="text" numberOfLines={1}>{name}</ThemedText>;
  };

  const displayedVouchers = filteredVouchers.filter(
    (v) => activeTab === 'all' || v.category === activeTab
  );

  return (
    <View style={styles.container}>
      {/* Category Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsRow}
        contentContainerStyle={{ paddingHorizontal: theme.spacing.lg }}
      >
        {(['all', 'vouchers', 'delivery', 'boosters'] as const).map((tab) => {
          const isSelected = activeTab === tab;
          const label =
            tab === 'all'
              ? 'All'
              : tab === 'vouchers'
              ? '🎟 Vouchers'
              : tab === 'delivery'
              ? '🚚 Free delivery'
              : '⚡ Boosters';

          const count =
            tab === 'all'
              ? filteredVouchers.length
              : filteredVouchers.filter((v) => v.category === tab).length;

          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tab,
                {
                  backgroundColor: isSelected ? theme.palette.midnight : theme.colors.surface,
                  borderColor: isSelected ? theme.palette.midnight : theme.colors.border,
                  flexDirection: 'row',
                  alignItems: 'center',
                },
                { marginRight: theme.spacing.xs },
              ]}
            >
              <ThemedText
                variant="smallStrong"
                style={{ color: isSelected ? theme.palette.white : theme.colors.text }}
              >
                {label}
              </ThemedText>
              <View
                style={{
                  backgroundColor: isSelected
                    ? 'rgba(255, 192, 31, 0.25)'
                    : theme.colors.surfaceMuted,
                  borderRadius: 100,
                  paddingHorizontal: 6,
                  paddingVertical: 1,
                  marginLeft: 6,
                }}
              >
                <ThemedText
                  variant="microStrong"
                  style={{
                    color: isSelected ? theme.palette.amber : theme.colors.textSecondary,
                    fontSize: 8,
                  }}
                >
                  {count}
                </ThemedText>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Voucher Cards Grid */}
      <View style={styles.vouchersGrid}>
        {displayedVouchers.map((v) => {
          const isLocked = coinBalance < v.cost;
          return (
            <TouchableOpacity
              key={v.id}
              activeOpacity={0.85}
              onPress={() => onVoucherRedeemPress(v)}
              style={[
                styles.voucherCard,
                {
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.radii.cardLg,
                  ...theme.shadows.card,
                },
                isLocked && styles.voucherCardLocked,
              ]}
            >
              {v.tag && (
                <View
                  style={[
                    styles.stockPill,
                    {
                      backgroundColor:
                        v.tag === 'HOT'
                          ? theme.colors.warningSurface
                          : theme.colors.dangerSurface,
                    },
                  ]}
                >
                  <ThemedText
                    variant="microStrong"
                    style={{
                      color: v.tag === 'HOT' ? theme.colors.warning : theme.colors.danger,
                      fontSize: 7.5,
                    }}
                  >
                    {v.tag}
                  </ThemedText>
                </View>
              )}

              <View style={styles.voucherIconRow}>
                <View
                  style={[
                    styles.voucherIconCircle,
                    {
                      backgroundColor:
                        v.category === 'delivery'
                          ? theme.colors.successSurface
                          : v.category === 'boosters'
                          ? '#F5E6D3'
                          : theme.colors.warningSurface,
                    },
                  ]}
                >
                  <ThemedText style={{ fontSize: 16 }}>{getEmojiForVoucher(v.id)}</ThemedText>
                </View>
              </View>

              {renderVoucherTitle(v.name)}
              <ThemedText
                variant="micro"
                color="textSecondary"
                style={{ marginTop: 2, minHeight: 26 }}
                numberOfLines={2}
              >
                {v.description}
              </ThemedText>

              <View style={[styles.voucherCostRow, { borderColor: theme.colors.border }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <GoldCoinMini />
                  <ThemedText
                    variant="smallStrong"
                    color="text"
                    style={{ marginLeft: 4, fontFamily: 'Fraunces_600SemiBold' }}
                  >
                    {v.cost.toLocaleString()}
                  </ThemedText>
                </View>
                <View style={[styles.savingBadge, { backgroundColor: theme.colors.surfaceMuted }]}>
                  <ThemedText
                    variant="microStrong"
                    style={{ fontSize: 7.5, color: theme.colors.success }}
                  >
                    {v.discountText}
                  </ThemedText>
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => onVoucherRedeemPress(v)}
                style={[
                  styles.voucherCTA,
                  {
                    backgroundColor: isLocked ? theme.colors.surfaceMuted : theme.palette.midnight,
                    borderColor: isLocked ? theme.colors.border : theme.palette.midnight,
                    borderWidth: 1.5,
                    borderRadius: theme.radii.md,
                  },
                ]}
              >
                <ThemedText
                  variant="microStrong"
                  style={{
                    color: isLocked ? theme.colors.textMuted : theme.palette.amber,
                    textTransform: isLocked ? 'none' : 'uppercase',
                  }}
                >
                  {isLocked ? `Need ${(v.cost - coinBalance).toLocaleString()} more` : 'REDEEM'}
                </ThemedText>
              </TouchableOpacity>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  tabsRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  tabText: {},
  vouchersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 8,
    marginBottom: 16,
  },
  voucherCard: {
    width: '48%',
    padding: 12,
    position: 'relative',
  },
  voucherCardLocked: {
    opacity: 0.65,
  },
  stockPill: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    borderRadius: 3,
  },
  voucherIconRow: {
    marginBottom: 8,
  },
  voucherIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  voucherCostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderStyle: 'dashed',
  },
  savingBadge: {
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  voucherCTA: {
    paddingVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

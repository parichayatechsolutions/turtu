import { StyleSheet, View, Pressable } from 'react-native';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check, Lock } from '@/icons';
import { palette } from '@/theme';
import type { LoyaltyPerk } from '../types';

interface LoyaltyPerksListProps {
  theme: any;
  activePerks: LoyaltyPerk[];
  lockedPerks: LoyaltyPerk[];
  tierName: string;
  onPerkPress: (perk: LoyaltyPerk) => void;
  onHeaderPress: () => void;
}

export function LoyaltyPerksList({
  theme,
  activePerks,
  lockedPerks,
  tierName,
  onPerkPress,
  onHeaderPress,
}: LoyaltyPerksListProps) {
  const allPerks = [...activePerks, ...lockedPerks];

  const renderDesc = (desc: string, isLocked: boolean) => {
    const parts = desc.split(/(7\.5 coins per ₹100|₹290|24-hour head start|Priya|₹150 off|75 orders)/g);
    return parts.map((part, index) => {
      const isBold = /^(7\.5 coins per ₹100|₹290|24-hour head start|Priya|₹150 off|75 orders)$/.test(part);
      
      // If locked, entire text is secondary except for the bold parts which can be 'text'
      const textColor = isLocked ? 'textSecondary' : (isBold ? 'text' : 'textSecondary');
      
      return (
        <ThemedText key={index} variant={isBold ? 'bodySmallStrong' : 'bodySmall'} color={textColor as any}>
          {part}
        </ThemedText>
      );
    });
  };

  return (
    <View style={styles.container}>
      <Row justify="space-between" align="center" style={styles.sectionTitleRow}>
        <ThemedText variant="labelStrong" color="textSecondary" style={{ letterSpacing: 0.8 }}>
          YOUR {tierName.toUpperCase()} PERKS
        </ThemedText>
        <Pressable onPress={onHeaderPress} style={styles.sectionTitleAction}>
          <ThemedText variant="labelStrong" style={{ color: palette.forest, letterSpacing: 0.4 }}>
            {activePerks.length} ACTIVE
          </ThemedText>
        </Pressable>
      </Row>

      <View style={styles.perksCard}>
        {allPerks.map((perk, index) => {
          const isLocked = perk.isLocked;
          const isLast = index === allPerks.length - 1;

          return (
            <Pressable
              key={perk.id}
              style={[
                styles.perkRow,
                !isLast && styles.perkRowBorder,
              ]}
              onPress={() => onPerkPress(perk)}
            >
              <Row align="flex-start" style={{ width: '100%' }}>
                <Row gap="md" style={{ flex: 1, paddingRight: 8 }}>
                  <View
                    style={[
                      styles.perkIconWrap,
                      isLocked ? styles.perkIconWrapLocked : styles.perkIconWrapActive,
                    ]}
                  >
                    <ThemedText style={[styles.perkIconEmoji, isLocked && { opacity: 0.6 }]}>
                      {perk.icon}
                    </ThemedText>
                  </View>
                  
                  <View style={styles.perkInfo}>
                    <Row align="center" gap="sm" style={styles.perkNameRow}>
                      <ThemedText
                        variant="bodyStrong"
                        color={isLocked ? 'textSecondary' : 'text'}
                      >
                        {perk.name}
                      </ThemedText>
                      {perk.tag && (
                        <View style={[styles.tagBadge, isLocked ? styles.tagLocked : styles.tagActive]}>
                          <ThemedText variant="microStrong" style={isLocked ? styles.tagTextLocked : styles.tagTextActive}>
                            {perk.tag}
                          </ThemedText>
                        </View>
                      )}
                    </Row>
                    <ThemedText variant="bodySmall" color="textSecondary" style={{ lineHeight: 16 }}>
                      {renderDesc(perk.desc, isLocked || false)}
                    </ThemedText>
                  </View>
                </Row>

                <View style={styles.actionIconWrap}>
                  <Icon
                    icon={isLocked ? Lock : Check}
                    size="sm"
                    color={isLocked ? 'textSecondary' : 'success'}
                    strokeWidth={isLocked ? 2 : 2.5}
                  />
                </View>
              </Row>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitleRow: {
    marginBottom: 8,
    marginHorizontal: 4,
  },
  sectionTitleAction: {
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  perksCard: {
    backgroundColor: palette.white,
    borderRadius: 16,
    padding: 16,
    elevation: 3,
    shadowColor: 'rgba(0,29,47,0.08)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
  },
  perkRow: {
    paddingVertical: 12,
  },
  perkRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: palette.mist,
  },
  perkIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  perkIconWrapActive: {
    backgroundColor: '#F5B01B', // Gold background
  },
  perkIconWrapLocked: {
    backgroundColor: palette.paper,
    borderWidth: 1.5,
    borderColor: palette.mist,
    borderStyle: 'dashed',
  },
  perkIconEmoji: {
    fontSize: 18,
  },
  perkInfo: {
    flex: 1,
  },
  perkNameRow: {
    marginBottom: 2,
    flexWrap: 'wrap',
  },
  tagBadge: {
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tagActive: {
    backgroundColor: palette.frost, // var(--frost)
  },
  tagTextActive: {
    color: palette.pine, // var(--pine)
  },
  tagLocked: {
    backgroundColor: '#E0E0E0', // platinum tag color
  },
  tagTextLocked: {
    color: palette.white,
  },
  actionIconWrap: {
    paddingTop: 8,
  },
});

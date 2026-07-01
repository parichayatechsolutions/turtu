import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronRight } from '@/icons';
import { useTheme } from '@/theme';

export type MenuIconStyle = 'steel' | 'forest' | 'gold' | 'sage' | 'amber' | 'danger';

export interface MenuItem {
  id: string;
  title: string;
  subTitle: React.ReactNode;
  icon: any;
  iconStyle: MenuIconStyle;
  badge?: {
    text: string;
    type?: 'normal' | 'amber' | 'danger';
    isPulsing?: boolean; // simple boolean for pulsing
  };
  onPress: () => void;
}

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
}

export function MenuSection({ title, items }: MenuSectionProps) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);

  const getIconBackground = (style: MenuIconStyle): readonly [string, string, ...string[]] => {
    switch (style) {
      case 'steel': return [palette.steel, palette.midnight];
      case 'forest': return [palette.forest, palette.pine];
      case 'gold': return [palette.amber, palette.gold];
      case 'sage': return [palette.sage, palette.forest];
      case 'amber': return [palette.amber, palette.amber];
      case 'danger': return [palette.danger, palette.danger];
      default: return [palette.steel, palette.midnight];
    }
  };

  const getIconColor = (style: MenuIconStyle) => {
    if (style === 'gold' || style === 'amber') return 'textOnAccent';
    if (style === 'danger') return 'textOnDark';
    return 'textOnDark';
  };

  return (
    <View>
      <ThemedText variant="labelStrong" style={styles.sectionTitle}>{title}</ThemedText>
      <View style={[styles.menuCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <TouchableOpacity 
              key={item.id} 
              style={[styles.menuRow, !isLast && { borderBottomColor: colors.divider, borderBottomWidth: 1 }]}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <LinearGradient colors={getIconBackground(item.iconStyle)} style={styles.menuIcon}>
                <Icon icon={item.icon} color={getIconColor(item.iconStyle) as any} size="sm" />
              </LinearGradient>
              
              <View style={styles.menuTextContainer}>
                <View style={styles.titleRow}>
                  <ThemedText variant="smallStrong" style={styles.menuTitle}>{item.title}</ThemedText>
                </View>
                <ThemedText variant="caption" style={styles.menuSub}>{item.subTitle}</ThemedText>
              </View>
              {item.badge && (
                <View style={[
                  styles.badge, 
                  item.badge.type === 'amber' && { backgroundColor: colors.warningSurface },
                  item.badge.type === 'danger' && { backgroundColor: colors.dangerSurface },
                  { marginRight: 4 }
                ]}>
                  <ThemedText style={[
                    styles.badgeText,
                    item.badge.type === 'amber' && { color: colors.warning },
                    item.badge.type === 'danger' && { color: colors.danger },
                  ]}>
                    {item.badge.text}
                  </ThemedText>
                </View>
              )}

              <Icon icon={ChevronRight} color="textMuted" size="sm" />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const getStyles = (colors: any, palette: any) => StyleSheet.create({
  sectionTitle: {
    color: colors.textSecondary,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  menuCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 1 },
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 12,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTextContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  menuTitle: {
    color: colors.text,
  },
  menuSub: {
    fontSize: 10.5,
    color: colors.textSecondary,
    marginTop: 2,
    lineHeight: 14,
  },
  badge: {
    backgroundColor: colors.successSurface,
    borderRadius: 100,
    paddingVertical: 2,
    paddingHorizontal: 8,
  },
  badgeText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: colors.success,
    letterSpacing: 0.4,
  },
});

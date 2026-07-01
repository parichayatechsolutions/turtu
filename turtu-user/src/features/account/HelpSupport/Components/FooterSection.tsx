import { StyleSheet, View, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Bug, Users, Info, ChevronRight } from '@/icons';
import {
  FOOTER_LINKS,
  APP_VERSION,
  APP_ORIGIN,
  APP_COPYRIGHT,
} from '@/features/account/HelpSupport/Data/MockData';

const LINK_ICONS: Record<string, typeof Bug> = {
  bug: Bug,
  community: Users,
  about: Info,
};

type FooterSectionProps = {
  onLinkPress: (id: string) => void;
};

export function FooterSection({ onLinkPress }: FooterSectionProps) {
  const theme = useTheme();

  return (
    <View>
      {/* Links card */}
      <View style={[styles.card, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.surfaceInverse }]}>
        {FOOTER_LINKS.map((link, i) => (
          <Pressable
            key={link.id}
            onPress={() => onLinkPress(link.id)}
            style={({ pressed }) => [
              styles.link,
              i > 0 && { borderTopWidth: 1, borderTopColor: theme.colors.border },
              pressed && { backgroundColor: theme.colors.surfaceMuted },
            ]}
            accessibilityLabel={link.label}
            accessibilityRole="button"
          >
            <Icon
              icon={LINK_ICONS[link.id]}
              color={theme.palette.steel}
              size={16}
              strokeWidth={2.4}
            />
            <ThemedText variant="smallStrong" color="text" style={styles.linkText}>
              {link.label}
            </ThemedText>
            <Icon
              icon={ChevronRight}
              color={theme.palette.slate}
              size={13}
              strokeWidth={2.4}
            />
          </Pressable>
        ))}
      </View>

      {/* Version / meta */}
      <View style={styles.meta}>
        <ThemedText variant="caption" color="textSecondary">
          v <ThemedText variant="captionStrong" color="textSecondary">{APP_VERSION}</ThemedText> · Built
          in {APP_ORIGIN} · {APP_COPYRIGHT}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 14,
    padding: 14,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 8,
  },
  linkText: {
    flex: 1,
  },
  meta: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
});

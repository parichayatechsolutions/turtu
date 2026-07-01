import { View, Pressable } from 'react-native';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, RotateCw, Store, Share2, Trash2 } from '@/icons';
import { useTheme } from '@/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type OptionsSheetProps = {
  visible: boolean;
  merchantName: string;
  onClose: () => void;
  onOrderAgain?: () => void;
  onVisitPage?: () => void;
  onShare?: () => void;
  onRemove?: () => void;
};

const OPTIONS = [
  { key: 'order', icon: RotateCw, label: 'Order again', sub: 'Repeat your last order', variant: 'forest' as const },
  { key: 'visit', icon: Store, label: 'Visit page', sub: 'See menu, hours & reviews', variant: 'steel' as const },
  { key: 'share', icon: Share2, label: 'Share with friends', sub: 'Send a link via any app', variant: 'gold' as const },
  { key: 'remove', icon: Trash2, label: 'Remove from favourites', sub: "You can always re-add later", variant: 'danger' as const },
];

export function OptionsSheet({ visible, merchantName, onClose, onOrderAgain, onVisitPage, onShare, onRemove }: OptionsSheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const handlers: Record<string, (() => void) | undefined> = {
    order: onOrderAgain,
    visit: onVisitPage,
    share: onShare,
    remove: onRemove,
  };

  const bgMap = {
    forest: theme.colors.successSurface,
    steel: theme.palette.infoSurface,
    gold: theme.palette.warningSurface,
    danger: theme.palette.dangerSurface,
  };

  const colorMap = {
    forest: theme.palette.forest,
    steel: theme.palette.steel,
    gold: theme.palette.gold,
    danger: theme.palette.danger,
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title={merchantName}>
      <View>

        {OPTIONS.map((opt) => (
          <Pressable
            key={opt.key}
            onPress={() => {
              handlers[opt.key]?.();
              onClose();
            }}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              gap: theme.spacing.lg,
              paddingVertical: theme.spacing.md,
              paddingHorizontal: theme.spacing.md,
              borderRadius: theme.radii.card,
              marginBottom: theme.spacing.xs,
              backgroundColor: pressed ? theme.colors.surfaceMuted : 'transparent',
            })}
          >
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: theme.radii.md + 2,
                backgroundColor: bgMap[opt.variant],
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon icon={opt.icon} size="sm" color={colorMap[opt.variant]} />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText
                variant="bodyStrong"
                style={{
                  color: opt.variant === 'danger' ? theme.palette.danger : theme.colors.text,
                }}
              >
                {opt.label}
              </ThemedText>
              <ThemedText variant="small" color="textSecondary" style={{ marginTop: 2 }}>
                {opt.sub}
              </ThemedText>
            </View>
          </Pressable>
        ))}
      </View>
    </BottomSheet>
  );
}

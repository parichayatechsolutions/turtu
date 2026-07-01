import { View, Pressable, Image } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Heart, ShoppingCart, Clock, MoreHorizontal, Bookmark, Star } from '@/icons';
import { useTheme } from '@/theme';
import { palette } from '@/theme/colors';
import type { FavouriteMerchant } from '@/features/account/Favourites/Types';

type MerchantCardProps = {
  merchant: FavouriteMerchant;
  onPress: (m: FavouriteMerchant) => void;
  onOrder?: (m: FavouriteMerchant) => void;
  onVisitMenu?: (m: FavouriteMerchant) => void;
  onMore?: (m: FavouriteMerchant) => void;
  onRemove?: (m: FavouriteMerchant) => void;
};

const THUMB_GRADIENTS: Record<string, string> = {
  meghana: palette.codBg,
  truffles: palette.warningSurface,
  empire: palette.frost,
  a2b: palette.frost,
  smallys: palette.warningSurface,
  onesta: palette.codBg,
  'glens-r': palette.warningSurface,
  mast: palette.warningSurface,
  magnolia: palette.paper,
  sapna: palette.upiBg,
  tanishq: palette.warningSurface,
  trends: palette.upiBg,
};

export function MerchantCard({ merchant, onPress, onOrder, onVisitMenu, onMore, onRemove }: MerchantCardProps) {
  const theme = useTheme();
  const isOpen = merchant.status === 'open' || merchant.status === 'closing-soon';
  const isStore = merchant.vertical === 'store';

  return (
    <Pressable
      onPress={() => onPress(merchant)}
      style={({ pressed }) => ({
        marginHorizontal: theme.spacing.lg,
        marginBottom: theme.spacing.md,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radii.cardLg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        overflow: 'hidden',
        ...theme.shadows.card,
        opacity: pressed ? 0.98 : 1,
      })}
    >
      {/* Top section */}
      <View
        style={{
          padding: theme.spacing.md,
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.md,
        }}
      >
        {/* Thumb */}
        <View style={{ width: 52, height: 52 }}>
          <View
            style={{
              flex: 1,
              borderRadius: theme.radii.card,
              backgroundColor: THUMB_GRADIENTS[merchant.id] ?? theme.colors.surfaceMuted,
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {merchant.imageUrl ? (
              <Image source={merchant.imageUrl} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
            ) : (
              <ThemedText style={{ fontSize: 26 }}>{merchant.emoji}</ThemedText>
            )}
          </View>
          {/* Status dot */}
          <View
            style={{
              position: 'absolute',
              top: -2,
              right: -2,
              width: 14,
              height: 14,
              borderRadius: 7,
              borderWidth: 2,
              borderColor: theme.colors.surface,
              backgroundColor: isOpen ? theme.palette.forest : theme.colors.textSecondary,
            }}
          />
        </View>

        {/* Info */}
        <View style={{ flex: 1, minWidth: 0 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, marginBottom: 2 }}>
            <ThemedText
              variant="bodyStrong"
              style={{ flex: 1 }}
              numberOfLines={1}
            >
              {merchant.name}
            </ThemedText>
            {/* Status pill */}
            <View
              style={{
                backgroundColor: isOpen ? theme.colors.successSurface : theme.colors.surfaceMuted,
                paddingVertical: 2,
                paddingHorizontal: theme.spacing.sm,
                borderRadius: theme.radii.pill,
                flexShrink: 0,
              }}
            >
              <ThemedText
                variant="labelStrong"
                style={{
                  color: isOpen ? theme.palette.pine : theme.colors.textSecondary,
                  letterSpacing: 0.4,
                  textTransform: 'uppercase',
                }}
              >
                {merchant.status === 'closed' && merchant.statusLabel
                  ? `CLOSED · ${merchant.statusLabel}`
                  : merchant.status === 'open' && merchant.statusLabel
                  ? `OPEN · ${merchant.statusLabel}`
                  : isOpen ? 'OPEN' : 'CLOSED'}
              </ThemedText>
            </View>
          </View>

          <ThemedText variant="small" color="textSecondary" numberOfLines={1} style={{ lineHeight: 16 }}>
            {merchant.tags}
            {merchant.orderCount ? (
              <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>
                {` · ${merchant.orderCount} orders here`}
              </ThemedText>
            ) : merchant.lastOrdered ? (
              <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>
                {` · Last ordered ${merchant.lastOrdered}`}
              </ThemedText>
            ) : null}
          </ThemedText>

          {/* Rating + ETA + Distance */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, marginTop: theme.spacing.xs }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 3,
                backgroundColor: theme.palette.forest,
                paddingVertical: 1,
                paddingHorizontal: theme.spacing.xs,
                borderRadius: theme.radii.xs,
              }}
            >
              <Icon icon={Star} size={10} color={theme.colors.textOnDark} fill={theme.colors.textOnDark} />
              <ThemedText variant="labelStrong" style={{ color: theme.colors.textOnDark }}>
                {merchant.rating.toFixed(1)}
              </ThemedText>
            </View>
            <ThemedText variant="caption" style={{ color: theme.colors.border }}>·</ThemedText>
            {merchant.etaMinutes > 0 && (
              <>
                <ThemedText variant="caption" style={{ color: theme.colors.textSecondary }}>
                  <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                    {merchant.etaMinutes} min
                  </ThemedText>
                </ThemedText>
                <ThemedText variant="caption" style={{ color: theme.colors.border }}>·</ThemedText>
              </>
            )}
            {merchant.etaMinutes === 0 && merchant.statusLabel?.includes('appt') ? (
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                By appt
              </ThemedText>
            ) : null}
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary }}>
              {merchant.distanceKm} km
            </ThemedText>
          </View>
        </View>

        {/* Heart button */}
        <Pressable
          onPress={() => onRemove?.(merchant)}
          style={({ pressed }) => ({
            width: 36,
            height: 36,
            borderRadius: 18,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.7 : 1,
          })}
          hitSlop={8}
        >
          <Icon icon={Heart} size="sm" color={theme.palette.danger} fill={theme.palette.danger} />
        </Pressable>
      </View>

      {/* Action bar */}
      <View
        style={{
          flexDirection: 'row',
          borderTopWidth: 1,
          borderTopColor: theme.colors.border,
          backgroundColor: theme.colors.surfaceMuted,
        }}
      >
        {/* Primary action */}
        {isStore ? (
          <ActionButton
            icon={Bookmark}
            label="Visit store"
            color={theme.palette.forest}
            onPress={() => onOrder?.(merchant)}
            theme={theme}
          />
        ) : isOpen ? (
          <ActionButton
            icon={ShoppingCart}
            label="Order"
            color={theme.palette.forest}
            onPress={() => onOrder?.(merchant)}
            theme={theme}
          />
        ) : (
          <ActionButton
            icon={Clock}
            label="Schedule"
            color={theme.colors.textSecondary}
            onPress={() => onOrder?.(merchant)}
            theme={theme}
          />
        )}

        <View style={{ width: 1, backgroundColor: theme.colors.border }} />

        <ActionButton
          label={isStore ? 'Catalogue' : 'View menu'}
          onPress={() => onVisitMenu?.(merchant)}
          color={theme.colors.text}
          theme={theme}
        />

        <View style={{ width: 1, backgroundColor: theme.colors.border }} />

        <Pressable
          onPress={() => onMore?.(merchant)}
          style={({ pressed }) => ({
            paddingVertical: theme.spacing.sm + 1,
            paddingHorizontal: theme.spacing.lg,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Icon icon={MoreHorizontal} size="sm" color={theme.colors.text} />
        </Pressable>
      </View>
    </Pressable>
  );
}

function ActionButton({ icon, label, color, onPress, theme }: { icon?: any; label: string; color: string; onPress: () => void; theme: any }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.spacing.xs,
        paddingVertical: theme.spacing.sm + 1,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      {icon && <Icon icon={icon} size="xs" color={color} />}
      <ThemedText
        style={{
          fontSize: 10.5,
          fontWeight: '700',
          color,
          letterSpacing: 0.4,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}

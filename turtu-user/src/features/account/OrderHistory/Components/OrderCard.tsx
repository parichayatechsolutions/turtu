import { View, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, MapPin, FileText, HelpCircle, RotateCw, Star, Store, ArrowUpRight } from '@/icons';
import { useTheme } from '@/theme';
import { palette } from '@/theme/colors';
import type { RepoOrder } from '@/services/OrderRepo';

type OrderCardProps = {
  order: RepoOrder;
  onPress: (order: RepoOrder) => void;
  onTrack?: (order: RepoOrder) => void;
  onReorder?: (order: RepoOrder) => void;
  onRate?: (order: RepoOrder) => void;
  onBill?: (order: RepoOrder) => void;
  onHelp?: (order: RepoOrder) => void;
  onVisit?: (order: RepoOrder) => void;
};

const VERTICAL_CONFIG: Record<string, { icon: any; gradient: readonly [string, string]; tagColor: string; tag: string }> = {
  food: { icon: require('@assets/images/icons/food-icon.png'), gradient: [palette.codBg, palette.codText] as const, tagColor: palette.codText, tag: 'Food · Delivery' },
  grocery: { icon: require('@assets/images/icons/cart-icon.png'), gradient: [palette.frost, palette.sage] as const, tagColor: palette.forest, tag: 'Grocery' },
  parcel: { icon: require('@assets/images/icons/parcel-icon.png'), gradient: ['#FFE9A8', palette.gold] as const, tagColor: palette.gold, tag: 'Parcel' },
  stores: { icon: require('@assets/images/icons/stores-icon.png'), gradient: [palette.upiBg, palette.upiText] as const, tagColor: palette.upiText, tag: 'Local store' },
};

const STATUS_CONFIG: Record<string, { label: string; bg: string; color: string }> = {
  live: { label: 'LIVE', bg: palette.frost, color: palette.pine },
  completed: { label: 'DELIVERED', bg: palette.paper, color: palette.slate },
  cancelled: { label: 'CANCELLED', bg: palette.dangerSurface, color: palette.danger },
  refunded: { label: 'REFUNDED', bg: palette.warningSurface, color: palette.gold },
};

function formatDate(iso: string): string {
  const date = new Date(iso);
  const day = date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }).toUpperCase();
  const time = date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  return `${day} · ${time}`;
}

function formatAmount(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function OrderCard({ order, onPress, onTrack, onReorder, onRate, onBill, onHelp, onVisit }: OrderCardProps) {
  const theme = useTheme();
  const vc = VERTICAL_CONFIG[order.vertical] ?? VERTICAL_CONFIG.food;
  const sc = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.completed;

  const isMultiStore = (order.storeCount ?? 0) > 1;
  const itemPreview = order.items.slice(0, 3);
  const remainingItems = order.items.length - 3;

  return (
    <Pressable
      onPress={() => onPress(order)}
      style={({ pressed }) => ({
        marginHorizontal: theme.spacing.lg,
        marginBottom: theme.spacing.md,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radii.card + 2,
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
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.md,
          padding: theme.spacing.md,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        }}
      >
        {/* Vertical icon */}
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: theme.radii.card,
            backgroundColor: vc.gradient[0],
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Image source={vc.icon} style={{ width: 24, height: 24 }} contentFit="contain" />
        </View>

        <View style={{ flex: 1 }}>
          {isMultiStore ? (
            <ThemedText
              style={{
                fontSize: 9,
                fontWeight: '700',
                color: vc.tagColor,
                letterSpacing: 0.6,
                textTransform: 'uppercase',
                marginBottom: 2,
              }}
            >
              Local stores · {order.storeCount} stores
            </ThemedText>
          ) : (
            <ThemedText
              style={{
                fontSize: 9,
                fontWeight: '700',
                color: vc.tagColor,
                letterSpacing: 0.6,
                textTransform: 'uppercase',
                marginBottom: 2,
              }}
            >
              {order.vertical === 'grocery'
                ? `GROCERY · ${order.items.reduce((acc, item) => acc + item.quantity, 0)} ITEMS`
                : vc.tag}
            </ThemedText>
          )}
          <ThemedText
            variant="bodyStrong"
            style={{ fontSize: 14, lineHeight: 17 }}
            numberOfLines={1}
          >
            {order.merchantName}
          </ThemedText>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 }}>
            <ThemedText
              style={{
                fontFamily: theme.fontFamilies.body,
                fontSize: 9.5,
                fontWeight: '700',
                color: theme.colors.text,
                letterSpacing: 0.4,
              }}
            >
              {order.orderId}
            </ThemedText>
          </View>
        </View>

        {/* Right section: Status pill & Help */}
        <View style={{ alignItems: 'flex-end', gap: 6 }}>
          <View
            style={{
              backgroundColor: sc.bg,
              paddingVertical: 4,
              paddingHorizontal: theme.spacing.sm,
              borderRadius: theme.radii.pill,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
            }}
          >
            {order.status === 'live' && (
              <View
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: theme.palette.forest,
                }}
              />
            )}
            <ThemedText
              style={{
                fontSize: 9.5,
                fontWeight: '700',
                color: sc.color,
                letterSpacing: 0.4,
              }}
            >
              {order.status === 'live' && order.trackingPhase
                ? order.trackingPhase.toUpperCase().replace(/-/g, ' ')
                : sc.label}
            </ThemedText>
          </View>
        </View>
      </View>

      {/* Items preview */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.md,
          padding: theme.spacing.md,
        }}
      >
        <View style={{ flexDirection: 'row' }}>
          {itemPreview.map((item, i) => (
              <View
              key={i}
              style={{
                width: 30,
                height: 30,
                borderRadius: theme.radii.sm,
                backgroundColor: theme.colors.surfaceMuted,
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: i > 0 ? -8 : 0,
                borderWidth: 2,
                borderColor: theme.colors.surface,
                overflow: 'hidden',
              }}
            >
              {item.imageUrl ? (
                <Image source={item.imageUrl} style={{ width: 22, height: 22 }} contentFit="contain" />
              ) : (
                <ThemedText style={{ fontSize: 13 }}>{item.emoji ?? '📦'}</ThemedText>
              )}
            </View>
          ))}
          {remainingItems > 0 && (
            <View
              style={{
                width: 30,
                height: 30,
                borderRadius: theme.radii.sm,
                backgroundColor: theme.colors.surfaceMuted,
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: -8,
                borderWidth: 2,
                borderColor: theme.colors.surface,
              }}
            >
              <ThemedText
                style={{
                  fontSize: 10,
                  fontWeight: '700',
                  color: theme.colors.textMuted,
                }}
              >
                +{remainingItems}
              </ThemedText>
            </View>
          )}
        </View>

        <ThemedText
          variant="small"
          color="textSecondary"
          style={{ flex: 1, lineHeight: 16 }}
          numberOfLines={2}
        >
          {order.items.map((i) => i.name).join(', ')}
        </ThemedText>

        <View style={{ alignItems: 'flex-end' }}>
          <ThemedText
            style={{
              fontFamily: theme.fontFamilies.display,
              fontSize: 16,
              fontWeight: '600',
              color: order.status === 'refunded' ? theme.palette.gold
                : order.status === 'cancelled' ? theme.colors.textMuted
                : theme.colors.text,
              lineHeight: 16,
              letterSpacing: -0.16,
              textDecorationLine: order.status === 'cancelled' ? 'line-through' : 'none',
            }}
          >
            {order.status === 'refunded' ? `+ ${formatAmount(order.totalAmount)}` : formatAmount(order.totalAmount)}
          </ThemedText>
          <ThemedText
            style={{
              fontFamily: theme.fontFamilies.body,
              fontSize: 9,
              fontWeight: '600',
              color: theme.colors.textMuted,
              letterSpacing: 0.4,
              marginTop: 4,
            }}
          >
            {formatDate(order.orderDate)}
          </ThemedText>
        </View>
      </View>

      {/* Actions */}
      <View
        style={{
          flexDirection: 'row',
          borderTopWidth: 1,
          borderTopColor: theme.colors.border,
          backgroundColor: theme.colors.border,
          gap: 1,
        }}
      >
        {order.status === 'live' && onTrack && (
          <ActionButton icon={MapPin} label={isMultiStore ? `Track ${order.storeCount} stores` : 'Track'} color={theme.palette.forest} onPress={() => onTrack(order)} />
        )}
        {order.status === 'live' && onBill && (
          <ActionButton icon={FileText} label="View bill" color={theme.colors.text} onPress={() => onBill(order)} />
        )}

        {order.status === 'completed' && !order.rated && onRate && (
          <ActionButton icon={Star} label="Rate now" color={theme.palette.gold} onPress={() => onRate(order)} />
        )}
        {(order.status === 'completed' || order.status === 'cancelled' || order.status === 'refunded') && onReorder && (
          <ActionButton icon={RotateCw} label={order.vertical === 'grocery' ? 'Reorder all' : 'Reorder'} color={theme.palette.forest} onPress={() => onReorder(order)} />
        )}
        {order.status === 'completed' && order.rated && onBill && (
          <ActionButton icon={FileText} label="View bill" color={theme.colors.text} onPress={() => onBill(order)} />
        )}
        {order.status === 'refunded' && onBill && (
          <ActionButton icon={FileText} label="Refund details" color={theme.colors.text} onPress={() => onBill(order)} />
        )}
        {order.status === 'completed' && order.vertical === 'stores' && onVisit && (
          <ActionButton icon={Store} label="Visit store" color={theme.palette.forest} onPress={() => onVisit(order)} />
        )}
        {onHelp && (
          <ActionButton icon={HelpCircle} label="Help" color={theme.colors.text} onPress={() => onHelp(order)} />
        )}
      </View>
    </Pressable>
  );
}

type ActionButtonProps = {
  icon: any;
  label: string;
  color: string;
  onPress: () => void;
};

function ActionButton({ icon, label, color, onPress }: ActionButtonProps) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        paddingVertical: theme.spacing.sm + 1,
        opacity: pressed ? 0.7 : 1,
        backgroundColor: theme.colors.surfaceMuted,
      })}
    >
      <Icon icon={icon} size={11} color={color} />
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
